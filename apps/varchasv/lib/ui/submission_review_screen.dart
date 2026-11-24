import 'package:flutter/material.dart';
import '../sync/api_client.dart';

class SubmissionReviewScreen extends StatefulWidget{
  const SubmissionReviewScreen({super.key,required this.api});
  final ApiClient? api;
  @override
  State<SubmissionReviewScreen> createState()=>_SubmissionReviewState();
}
class _SubmissionReviewState extends State<SubmissionReviewScreen>{
  List<Map<String,dynamic>> _rows=[];
  bool _busy=false;
  String? _error;
  @override
  void initState(){super.initState();_load();}
  Future<void> _load()async{
    if(widget.api==null)return;
    setState((){_busy=true;_error=null;});
    try{final result=await widget.api!.get('/gst/provider-attempts');if(mounted)setState(()=>_rows=(result['data'] as List).cast<Map<String,dynamic>>());}
    catch(_){if(mounted)setState(()=>_error='Submission reviews could not be loaded. Check your connection and permissions.');}
    finally{if(mounted)setState(()=>_busy=false);}
  }
  @override
  Widget build(BuildContext context)=>Scaffold(
    appBar:AppBar(title:const Text('Submission review'),actions:[IconButton(tooltip:'Refresh',onPressed:_busy||widget.api==null?null:_load,icon:const Icon(Icons.refresh))]),
    body:ListView(padding:const EdgeInsets.all(16),children:[
      const Text('These submissions may already have been accepted. Another send is blocked. Verify the document or return in the provider portal and retain its reference for reconciliation. This screen does not resend or clear an uncertain outcome.'),
      const SizedBox(height:16),
      if(widget.api==null)const Text('Connect to the server to view submission reviews.'),
      if(_busy)const LinearProgressIndicator(),
      if(_error!=null)Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),
      if(!_busy&&_error==null&&widget.api!=null&&_rows.isEmpty)const Text('No submissions require review.'),
      for(final row in _rows)Card(child:ListTile(
        title:Text('${row['operation']} · ${row['status']}'),
        subtitle:SelectableText('${row['provider']}\nReference: ${row['resource'] ?? row['id']}\nRecorded: ${row['created_at']}'),
      )),
    ]),
  );
}
