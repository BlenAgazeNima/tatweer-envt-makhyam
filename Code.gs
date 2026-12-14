const TABS={Trips:['id','code','name','location','date','closed'],Members:['trip','token','name','access','memberId'],Inventory:['trip','id','name','type','owner','planned','packed','recovered','used'],Cleanup:['trip','id','task','owner','done'],Reports:['trip','id','location','description','date']};
function setup(){if(PropertiesService.getScriptProperties().getProperty("DB"))return;const ss=SpreadsheetApp.getActiveSpreadsheet();if(!ss)throw Error('Run setup from a spreadsheet-bound script');PropertiesService.getScriptProperties().setProperty('DB',ss.getId());Object.keys(TABS).forEach(n=>{let s=ss.getSheetByName(n);if(!s){s=ss.insertSheet(n);s.appendRow(TABS[n]);s.setFrozenRows(1);}});}
function doGet(){return HtmlService.createHtmlOutputFromFile('Index').setTitle('Makhyam | مخيم').addMetaTag('viewport','width=device-width, initial-scale=1');}
function sheet_(n){return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('DB')).getSheetByName(n);}
function rows_(n){return sheet_(n).getDataRange().getValues().slice(1).map((r,i)=>Object.assign({_row:i+2},Object.fromEntries(TABS[n].map((k,j)=>[k,r[j] instanceof Date?r[j].toISOString():r[j]]))));}
function id_(){return Utilities.getUuid();} function str_(v,max=150){let s=String(v||'').trim();if(!s||s.length>max)throw Error('Invalid text');return s;} function cell_(v){return typeof v==='string'&&/^[=+\-@]/.test(v)?"'"+v:v;}
function add_(n,o){sheet_(n).appendRow(TABS[n].map(k=>cell_(o[k]===undefined?'':o[k])));}
function update_(n,r,o){sheet_(n).getRange(r._row,1,1,TABS[n].length).setValues([TABS[n].map(k=>cell_(o[k]===undefined?r[k]:o[k]))]);}
function qty_(v){let x=Number(v);if(!Number.isInteger(x)||x<0||x>10000)throw Error('Invalid quantity');return x;}
// Existing membership tokens stay valid. Public IDs are separate from session keys.
function roster_(tripId){
  const sh=sheet_('Members');
  const headers=sh.getRange(1,4,1,2).getValues()[0];
  if(headers[0]!=='access'||headers[1]!=='memberId'){
    if(sh.getLastColumn()>3)throw Error('Members columns D and E must be free for access settings.');
    sh.getRange(1,4,1,2).setValues([['access','memberId']]);
  }
  const people=rows_('Members').filter(m=>m.trip===tripId);
  let hasHost=people.some(m=>m.access==='organizer');
  people.forEach(m=>{
    if(!m.access||!m.memberId){
      if(!m.access){m.access=hasHost?'member':'organizer';hasHost=true;}
      if(!m.memberId)m.memberId=id_();
      sh.getRange(m._row,4,1,2).setValues([[m.access,m.memberId]]);
    }
  });
  return people;
}
function active_(m){return m.access==='organizer'||m.access==='member';}
function waiting_(m){return {access:m.access,person:String(m.name)};}
function state_(trip,me,people){
  if(!active_(me))return waiting_(me);
  const host=me.access==='organizer';
  const publicPerson=m=>({name:String(m.name),id:m.memberId,role:m.access});
  const clean=n=>rows_(n).filter(r=>r.trip===trip.id).map(r=>{delete r._row;return r;});
  return {
    access:me.access,person:String(me.name),
    trip:{id:trip.id,name:trip.name,location:trip.location,date:trip.date,closed:trip.closed,code:host?trip.code:''},
    members:people.filter(active_).map(publicPerson),
    requests:host?people.filter(m=>m.access==='pending').map(publicPerson):[],
    items:clean('Inventory'),tasks:clean('Cleanup'),reports:clean('Reports')
  };
}
function action(a,p){
  p=p||{};
  const lock=LockService.getScriptLock();
  lock.waitLock(20000);
  try{
    let trip,people,me;
    if(a==='create'||a==='join'){
      const name=str_(p.person,60);
      if(a==='create'){
        trip={id:id_(),code:id_().replace(/-/g,'').slice(0,20),name:str_(p.name),location:str_(p.location),date:str_(p.date,30),closed:false};
        roster_(trip.id);
        add_('Trips',trip);
        ['Collect visible litter','Pack waste for proper disposal','Check fire is fully extinguished if used','Inspect campsite for forgotten equipment'].forEach(task=>add_('Cleanup',{trip:trip.id,id:id_(),task,owner:'',done:false}));
      }else{
        trip=rows_('Trips').find(r=>r.code===str_(p.code,60).toLowerCase());
        if(!trip||trip.closed)throw Error('Check the invitation code. Completed trips are closed to new requests.');
      }
      people=roster_(trip.id);
      if(a==='join'&&!people.some(m=>m.access==='organizer'))throw Error('Ask the trip organizer for help.');
      if(people.some(m=>(active_(m)||m.access==='pending')&&String(m.name).trim().toLowerCase()===name.toLowerCase()))throw Error('That name is in use. Add an initial or use your private return key.');
      me={trip:trip.id,token:id_(),memberId:id_(),name,access:a==='create'?'organizer':'pending'};
      add_('Members',me);people.push(me);
      return {token:me.token,state:state_(trip,me,people)};
    }
    const token=str_(p.token,100);
    const record=rows_('Members').find(m=>m.token===token);
    if(!record)throw Error('Invalid return key. Check the key and try again.');
    trip=rows_('Trips').find(r=>r.id===record.trip);
    if(!trip)throw Error('Trip not found');
    people=roster_(trip.id);
    me=people.find(m=>m.token===token);
    const state=()=>state_(trip,me,people);
    if(a==='read')return state();
    if(!active_(me))return waiting_(me);
    if(['close','reopen','rotate','approve','decline','removeMember'].includes(a)&&me.access!=='organizer')throw Error('Only the organizer can do that.');
    if(trip.closed&&a!=='reopen')throw Error('Trip is closed');
    if(a==='rotate'){
      trip.code=id_().replace(/-/g,'').slice(0,20);
      sheet_('Trips').getRange(trip._row,2,1,1).setValues([[trip.code]]);
      return state();
    }
    if(['approve','decline','removeMember'].includes(a)){
      const target=people.find(m=>m.memberId===p.id);
      if(!target||target.access!==(a==='removeMember'?'member':'pending'))throw Error('Membership changed. Refresh the trip.');
      if(a==='removeMember'&&!people.some(m=>m!==target&&active_(m)&&m.name===target.name)){
        ['Cleanup','Inventory'].forEach(n=>rows_(n).filter(r=>r.trip===trip.id&&r.owner===target.name).forEach(r=>update_(n,r,{owner:''})));
      }
      target.access={approve:'member',decline:'declined',removeMember:'removed'}[a];
      sheet_('Members').getRange(target._row,4,1,1).setValues([[target.access]]);
      return state();
    }
    const own=n=>{
      const r=rows_(n).find(r=>r.trip===trip.id&&r.id===p.id);
      if(!r)throw Error('Record not found');return r;
    };
    const owner=()=>{
      const v=String(p.owner||'');
      if(v&&!people.some(m=>active_(m)&&String(m.name)===v))throw Error('Refresh the trip and select a current member.');
      return v;
    };

if(a==='item'){let type=p.type;if(!['equipment','consumable'].includes(type))throw Error('Invalid type');add_('Inventory',{trip:trip.id,id:id_(),name:str_(p.name),type,owner:owner(),planned:qty_(p.planned),packed:0,recovered:0,used:0});}
    else if(a==='template'){[['Tent pegs','equipment',16],['Chairs','equipment',4],['Reusable containers','equipment',6],['Lanterns','equipment',2],['Water bottles','equipment',6],['Food portions','consumable',6]].forEach(([name,type,planned])=>{if(!rows_('Inventory').some(r=>r.trip===trip.id&&r.name===name))add_('Inventory',{trip:trip.id,id:id_(),name,type,planned,packed:0,recovered:0,used:0,owner:''});});}
    else if(a==='counts'){let r=own('Inventory'),packed=qty_(p.packed),recovered=qty_(p.recovered),used=r.type==='consumable'?qty_(p.used):0;if(recovered+used>packed)throw Error('Recovered plus consumed cannot exceed packed');update_('Inventory',r,{packed,recovered,used,owner:owner(),planned:qty_(p.planned)});}
    else if(a==='deleteItem'){sheet_('Inventory').deleteRow(own('Inventory')._row);}
    else if(a==='task'){add_('Cleanup',{trip:trip.id,id:id_(),task:str_(p.task),owner:owner(),done:false});}
    else if(a==='taskUpdate'){update_('Cleanup',own('Cleanup'),{owner:owner(),done:p.done===true});}
    else if(a==='report'){add_('Reports',{trip:trip.id,id:id_(),location:str_(p.location),description:str_(p.description,1000),date:new Date().toISOString()});}
    else if(a==='close'){let s=state();if(!s.items.some(i=>i.packed>0)||s.items.some(i=>i.packed!==i.recovered+i.used)||s.tasks.some(t=>!t.done))throw Error('Resolve all packed items and cleanup tasks first');update_('Trips',trip,{closed:true});trip.closed=true;}
    else if(a==='reopen'){update_('Trips',trip,{closed:false});trip.closed=false;}else throw Error('Unknown action');return state();}finally{try{SpreadsheetApp.flush();}finally{lock.releaseLock();}}}
