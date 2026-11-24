import 'package:flutter/material.dart';
import '../sync/api_client.dart';

/// Year creation is explicit and online; opening a year never relaxes posting-date or close controls.
class FinancialYearsScreen extends StatefulWidget {
  const FinancialYearsScreen({super.key, required this.api});
  final ApiClient? api;
  @override
  State<FinancialYearsScreen> createState()=>_FinancialYearsState();
}

class _FinancialYearsState extends State<FinancialYearsScreen>{
  final _year=TextEditingController();
  List<Map<String,dynamic>> _years=[];
  bool _busy=false;
  String? _error;
  String? _message;
  @override
  void initState(){super.initState();final now=DateTime.now().toUtc().add(const Duration(hours:5,minutes:30));_year.text='${now.month>=4?now.year+1:now.year}';_load();}
  @override
  void dispose(){_year.dispose();super.dispose();}
  String _failure(Object error)=>error is ApiException ? switch(error.code){
    'offline'=>'The server did not answer. Retry to check the same request safely.',
    'missing_permission'=>'You do not have permission to manage financial years.',
    'invalid_year_range'=>'Enter a supported financial year.',
    _=>'The financial year could not be opened. Refresh and retry.',
  }:'The financial year could not be loaded. Check the connection and retry.';
  Future<void> _load()async{
    if(widget.api==null)return;
    setState(()=>_busy=true);
    try{
      final data=await widget.api!.get('/fiscal-years');
      final rows=(data['data'] as List).cast<Map<String,dynamic>>();
      if(mounted)setState(()=>_years=rows);
    }catch(e){if(mounted)setState(()=>_error=_failure(e));}
    finally{if(mounted)setState(()=>_busy=false);}
  }
  Future<void> _open()async{
    final year=int.tryParse(_year.text.trim());
    if(year==null||year<2000||year>2098){setState(()=>_error='Enter a starting year from 2000 to 2098.');return;}
    final confirmed=await showDialog<bool>(context:context,builder:(ctx)=>AlertDialog(
      title:const Text('Open financial year?'),
      content:Text('1 April $year to 31 March ${year+1}. This configures the year; posting windows and locked periods still apply.'),
      actions:[TextButton(onPressed:()=>Navigator.pop(ctx,false),child:const Text('Cancel')),FilledButton(onPressed:()=>Navigator.pop(ctx,true),child:const Text('Confirm opening'))],
    ));
    if(confirmed!=true||!mounted)return;
    setState((){_busy=true;_error=null;_message=null;});
    try{
      final result=await widget.api!.post('/fiscal-years',{'fromYear':year});
      if(!mounted)return;
      setState(()=>_message=(result['opened'] as List).isEmpty?'That financial year is already configured.':'Financial year opened.');
      await _load();
    }catch(e){if(mounted)setState(()=>_error=_failure(e));}
    finally{if(mounted)setState(()=>_busy=false);}
  }
  @override
  Widget build(BuildContext context)=>Scaffold(
    appBar:AppBar(title:const Text('Financial years'),actions:[IconButton(tooltip:'Refresh',onPressed:_busy||widget.api==null?null:_load,icon:const Icon(Icons.refresh))]),
    body:ListView(padding:const EdgeInsets.all(16),children:[
      if(widget.api==null)const Text('Connect to the server to view and open financial years.'),
      const Text('Open a year before posting into it. Existing period locks and the future-posting window remain in force.'),
      const SizedBox(height:16),
      TextField(controller:_year,enabled:!_busy,keyboardType:TextInputType.number,decoration:const InputDecoration(labelText:'Starting year',hintText:'2027',helperText:'An April–March financial year, for example 2027–28.')),
      const SizedBox(height:12),
      FilledButton(onPressed:_busy||widget.api==null?null:_open,child:const Text('Open financial year')),
      if(_busy)const LinearProgressIndicator(),
      if(_error!=null)Padding(padding:const EdgeInsets.symmetric(vertical:12),child:Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error))),
      if(_message!=null)Padding(padding:const EdgeInsets.symmetric(vertical:12),child:Text(_message!)),
      const SizedBox(height:16),
      for(final year in _years)Card(child:ListTile(title:Text('${year['label']}'),subtitle:Text('${year['startsOn']} to ${year['endsOn']}'),trailing:Text(year['closed']==true?'Closed':'Configured'))),
    ]),
  );
}
