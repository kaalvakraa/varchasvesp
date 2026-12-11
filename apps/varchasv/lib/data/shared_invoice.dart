import '../domain/gstin.dart';

/// A local reading of a supplier invoice for comparison with the original PDF.
class SharedInvoice {
  SharedInvoice.read(String text) {
    final rows = text.split('\n').map((row) => row.trim()).toList();
    String? unique(String pattern) {
      final label = RegExp(pattern, caseSensitive: false);
      final values = rows
          .map((row) => label.firstMatch(row)?.group(1)?.trim())
          .nonNulls
          .toSet();
      return values.length == 1 ? values.single : null;
    }

    supplier = unique(r'^(?:supplier|seller)(?: name)?\s*:\s*(.{1,100})$');
    final supplierGstin = unique(
      r'^(?:supplier|seller) GSTIN\s*:\s*([A-Z0-9]{15})$',
    )?.toUpperCase();
    gstin = supplierGstin != null && gstinError(supplierGstin) == null
        ? supplierGstin
        : null;
    number = unique(
      r'^(?:tax )?invoice\s+(?:no\.?|number)\s*[:#]\s*([a-z0-9][a-z0-9./_-]{0,29})$',
    );
    date = _invoiceDate(unique(r'^invoice date\s*:\s*(\S+)$'));
    total = _amount(
      unique(
        r'^(?:grand total|total payable|amount payable)\s*:\s*(?:₹|INR\s*)?([\d,]+(?:\.\d{1,2})?)$',
      ),
    );
    final header = rows.indexWhere(
      (row) => RegExp(
        r'^description\s+hsn\s+(?:qty|quantity)\s+rate\s+gst$',
        caseSensitive: false,
      ).hasMatch(row),
    );
    final linePattern = RegExp(
      r'^(.{1,200}?)\s+(\d{4,8})\s+(\d+(?:\.\d{1,4})?)\s+([\d,]+(?:\.\d{1,4})?)\s+(\d+(?:\.\d+)?)\s*%$',
    );
    final extracted = <SharedInvoiceLine>[];
    if (header >= 0) {
      for (final row in rows.skip(header + 1).take(100)) {
        final match = linePattern.firstMatch(row);
        if (match == null) break;
        final rate = _amount(match[4]);
        if (rate == null) break;
        extracted.add(
          SharedInvoiceLine(match[1]!, match[2]!, match[3]!, rate, match[5]!),
        );
      }
    }
    lines = List.unmodifiable(extracted);
  }

  late final String? supplier, gstin, number, date, total;
  late final List<SharedInvoiceLine> lines;

  static String? _amount(String? value) {
    if (value == null) return null;
    final number = RegExp(
      r'^(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3})(?:\.\d{1,4})?$',
    );
    return number.hasMatch(value) ? value.replaceAll(',', '') : null;
  }

  static String? _invoiceDate(String? value) {
    if (value == null) return null;
    final dayFirst = RegExp(r'^(\d{2})[/-](\d{2})[/-](\d{4})$')
        .firstMatch(value);
    final iso = dayFirst == null
        ? value
        : [dayFirst[3], dayFirst[2], dayFirst[1]].join('-');
    if (!RegExp(r'^\d{4}-\d{2}-\d{2}$').hasMatch(iso)) return null;
    final parsed = DateTime.tryParse(iso);
    return parsed?.toIso8601String().startsWith(
              '$iso'
              'T',
            ) ==
            true
        ? iso
        : null;
  }
}

class SharedInvoiceLine {
  const SharedInvoiceLine(
    this.description,
    this.hsn,
    this.quantity,
    this.rate,
    this.gst,
  );

  final String description, hsn, quantity, rate, gst;
}
