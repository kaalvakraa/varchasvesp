import 'package:flutter/material.dart';
import 'package:uuid/uuid.dart';

import '../data/shared_invoice.dart';
import '../l10n/gen/app_localizations.dart';
import '../sync/api_client.dart';

class SharedInvoiceReview extends StatefulWidget {
  const SharedInvoiceReview({
    super.key,
    required this.text,
    required this.error,
    this.api,
  });

  final String? text;
  final String? error;
  final ApiClient? api;

  @override
  State<SharedInvoiceReview> createState() => _SharedInvoiceReviewState();
}

class _SharedInvoiceReviewState extends State<SharedInvoiceReview> {
  final _clientId = const Uuid().v4();
  bool _sending = false;
  bool _sent = false;
  bool _posted = false;
  String? _notice;
  ({String id, Map<String, Object> bill})? _approval;

  Future<({String id, Map<String, Object> bill})?> _approvalFor(
    ApiClient api,
    Map<String, dynamic> result,
    SharedInvoice invoice,
  ) async {
    final reading = result['reading'];
    final id = result['id'];
    if (reading is! Map ||
        id is! String ||
        reading['supplierId'] is! String ||
        result['state'] != 'review' ||
        invoice.number == null ||
        invoice.number!.length > 16 ||
        invoice.date == null ||
        invoice.total == null) {
      return null;
    }
    final lines = reading['lines'];
    if (lines is! List ||
        lines.isEmpty ||
        lines.length != invoice.lines.length) {
      return null;
    }
    final items = <Map<String, String>>[];
    for (final line in lines) {
      if (line is! Map ||
          line['itemId'] is! String ||
          line['qty'] is! String ||
          line['rate'] is! String ||
          line['gstRate'] is! String) {
        return null;
      }
      items.add({
        'itemId': line['itemId'] as String,
        'qty': line['qty'] as String,
        'rate': line['rate'] as String,
        'gstRate': line['gstRate'] as String,
      });
    }
    final me = await api
        .get('/auth/me')
        .catchError((Object _) => <String, dynamic>{});
    final permissions = me['permissions'];
    if (me['role'] != 'owner' ||
        permissions is! List ||
        !permissions.contains('purchase.approve') ||
        !permissions.contains('purchase.create')) {
      return null;
    }
    final indiaNow = DateTime.now().toUtc().add(
      const Duration(hours: 5, minutes: 30),
    );
    final postingDate = indiaNow.toIso8601String().substring(0, 10);
    if (invoice.date!.compareTo(postingDate) > 0) return null;
    return (
      id: id,
      bill: {
        'supplierId': reading['supplierId'] as String,
        'supplierInvoiceNo': invoice.number!,
        'supplierInvoiceDate': invoice.date!,
        'date': postingDate,
        'confirmedTotal': invoice.total!,
        'lines': items,
      },
    );
  }

  Future<void> _send(SharedInvoice invoice) async {
    final api = widget.api;
    if (api == null || _sending || _sent) return;
    setState(() {
      _sending = true;
      _notice = null;
    });
    try {
      final result = await api.post('/purchase-bill-drafts', {
        'clientId': _clientId,
        'fields': {
          'vendorName': invoice.supplier,
          'vendorGstin': invoice.gstin,
          'invoiceNo': invoice.number,
          'date': invoice.date,
          'total': invoice.total,
          'lines': [
            for (final line in invoice.lines)
              {
                'description': line.description,
                'hsn': line.hsn,
                'qty': line.quantity,
                'rate': line.rate,
                'gstRate': line.gst,
              },
          ],
        },
      });
      final approval = await _approvalFor(api, result, invoice);
      if (!mounted) return;
      setState(() {
        _sent = true;
        _approval = approval;
        _notice = 'Draft sent. An owner can review it under Purchase bills in the ERP.';
      });
    } on ApiException catch (error) {
      if (!mounted) return;
      setState(
        () => _notice = error.status == 403
            ? 'Your ERP permissions do not allow creating purchase drafts.'
            : 'Could not send the draft. Try again from this screen.',
      );
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  Future<void> _approve() async {
    final api = widget.api;
    final approval = _approval;
    if (api == null || approval == null || _sending || _posted) return;
    final password = await showDialog<String>(
      context: context,
      builder: (_) => _OwnerApprovalDialog(
        total: approval.bill['confirmedTotal'].toString(),
        date: approval.bill['date'].toString(),
      ),
    );
    if (!mounted || password == null || _sending || _posted) return;
    setState(() {
      _sending = true;
      _notice = null;
    });
    try {
      await api.post('/auth/step-up', {'password': password});
      await api.post(
        '/purchase-bill-drafts/${approval.id}/approve',
        approval.bill,
      );
      if (!mounted) return;
      setState(() {
        _posted = true;
        _notice = 'Purchase bill posted.';
      });
    } on ApiException catch (error) {
      if (!mounted) return;
      setState(
        () => _notice = switch (error.code) {
          'bill_draft_total_mismatch' => 'The calculated total differs from the supplier total. Review the draft in the ERP.',
          'wrong_password' => 'The password was incorrect.',
          _ => 'Could not confirm the posting. Check the draft in the ERP or retry from this screen.',
        },
      );
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  String get _errorMessage => switch (widget.error) {
    'unsupported' => 'On-device PDF reading requires Android 15 or later.',
    'too_large' => 'Share a PDF with at most 20 pages and 10 MB.',
    'protected' => 'Share a copy of the PDF that can open without a password.',
    'no_text' =>
      'This PDF has no selectable text. Ask the supplier for a digital copy.',
    'timeout' => 'Reading took too long. Try sharing the PDF again.',
    _ => 'The shared PDF could not be opened. Try sharing it again.',
  };

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context);
    final source = widget.text;
    final invoice = source == null ? null : SharedInvoice.read(source);
    return Scaffold(
      appBar: AppBar(title: Text(l10n.purchaseReadButton)),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            if (invoice == null)
              Text(_errorMessage)
            else ...[
              const Text(
                'Compare these details with the supplier PDF before entering the bill.',
              ),
              const SizedBox(height: 16),
              _field(l10n.purchaseSupplier, invoice.supplier),
              _field(l10n.assetsFormSupplierGstin, invoice.gstin),
              _field(l10n.purchaseBillsInvoiceNo, invoice.number),
              _field(l10n.purchaseBillsInvoiceDate, invoice.date),
              _field(l10n.purchaseTotal, invoice.total),
              for (final line in invoice.lines)
                ListTile(
                  title: Text(line.description),
                  subtitle: Text(
                    'HSN ${line.hsn} · ${l10n.purchaseQty} ${line.quantity} · ${l10n.purchaseRate} ${line.rate} · GST ${line.gst}%',
                  ),
                ),
              ExpansionTile(
                tilePadding: EdgeInsets.zero,
                title: const Text('Text from PDF'),
                children: [SelectableText(source ?? '')],
              ),
              if (invoice.supplier != null ||
                  invoice.gstin != null ||
                  invoice.number != null ||
                  invoice.lines.isNotEmpty)
                FilledButton(
                  onPressed: widget.api == null || _sending || _sent
                      ? null
                      : () => _send(invoice),
                  child: Text(
                    _sending ? 'Sending draft…' : 'Send to ERP for approval',
                  ),
                ),
              if (_notice != null) Text(_notice!),
              if (_approval != null && !_posted)
                FilledButton(
                  onPressed: _sending ? null : _approve,
                  child: const Text('Approve and post'),
                ),
              if (widget.api == null)
                const Text('Connect this device to send a purchase draft.'),
            ],
          ],
        ),
      ),
    );
  }

  Widget _field(String label, String? value) => ListTile(
    contentPadding: EdgeInsets.zero,
    title: Text(label),
    subtitle: Text(value ?? '—'),
  );
}

class _OwnerApprovalDialog extends StatefulWidget {
  const _OwnerApprovalDialog({required this.total, required this.date});

  final String total;
  final String date;

  @override
  State<_OwnerApprovalDialog> createState() => _OwnerApprovalDialogState();
}

class _OwnerApprovalDialogState extends State<_OwnerApprovalDialog> {
  final _password = TextEditingController();

  @override
  void dispose() {
    _password.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: const Text('Approve and post purchase bill'),
    content: Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Post ₹${widget.total} on ${widget.date}.'),
        TextField(
          controller: _password,
          obscureText: true,
          autocorrect: false,
          enableSuggestions: false,
          decoration: const InputDecoration(labelText: 'Owner password'),
          onChanged: (_) => setState(() {}),
        ),
      ],
    ),
    actions: [
      TextButton(
        onPressed: () => Navigator.pop(context),
        child: const Text('Cancel'),
      ),
      FilledButton(
        onPressed: _password.text.isEmpty
            ? null
            : () => Navigator.pop(context, _password.text),
        child: const Text('Confirm posting'),
      ),
    ],
  );
}
