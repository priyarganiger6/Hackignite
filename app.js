'use strict';
const $=i=>document.getElementById(i),DAYS=['Mon','Tue','Wed','Thu','Fri'],
esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
PT=['09:00','10:00','11:00','12:00','14:00','15:00','16:00'],EN=['10:00','11:00','12:00','13:00','15:00','16:00','17:00'],
tl=(p,l=1)=>PT[p]+'-'+EN[p+l-1],KEY='schedulx-v1';
const IC={dash:'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
db:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
cal:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/>',
cpu:'<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
sync:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
pulse:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
dl:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
up:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
cog:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',menu:'<path d="M4 12h16M4 6h16M4 18h16"/>',panel:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
ok:'<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
build:'<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
gauge:'<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',printer:'<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>'};
const ic=(n,s=18)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
let user='Operator',U={theme:'cyan',min:false,calm:false},chat=[],wipe=false;
let S,page='cc',tt={mode:'batch',sel:null},alertHtml='',rs=null,dt='Batches';
const B=id=>S.batches.find(x=>x.id===id),F=id=>S.faculty.find(x=>x.id===id)||{name:id},R=id=>S.rooms.find(x=>x.id===id);
function seed(){
 const nm=['Prof. Shalini Menon','Dr. Karthik Subramanian','Prof. Arjun Nair','Dr. Meera Iyer','Prof. Suresh Rao','Dr. Lakshmi Hegde','Dr. Rajeshwari Pillai','Prof. Vikram Shetty','Dr. Pranav Verma','Dr. Anita Kamath','Prof. Rohan Bhat','Dr. Divya Prabhu'];
 const D={AIDS:['AI',['Foundations of Machine Learning','Probability & Statistical Inference','Data Engineering','Deep Learning Basics'],'ML & Tensor Compute Lab'],
 CSE:['CS',['Data Structures','Operating Systems','Database Systems','Computer Networks'],'Systems Programming Lab'],
 ECE:['EC',['Signals & Systems','Digital Electronics','Analog Circuits','Communication Theory'],'Embedded Systems Lab']};
 const bs=[['AIDS-A','AI&DS Year 2 · Section A','AIDS',56,34],['AIDS-B','AI&DS Year 3 · Section B','AIDS',46,30],['CSE-A','CSE Year 2 · Section A','CSE',58,34],['CSE-B','CSE Year 2 · Section B','CSE',54,32],['ECE-A','ECE Year 2 · Section A','ECE',52,32],['ECE-B','ECE Year 3 · Section B','ECE',48,30]]
 .map(([id,name,dept,size,lab])=>({id,name,dept,size,lab}));
 const subjects=[];bs.forEach((b,bi)=>{const [pre,th,lab]=D[b.dept];
  th.forEach((n,k)=>subjects.push({code:pre+(201+k),name:n,batch:b.id,fac:'F'+String((bi*3+k)%12+1).padStart(2,'0'),type:'theory',per:[3,3,2,1][k]}));
  subjects.push({code:pre+'201L',name:lab,batch:b.id,fac:'F'+String((bi*3+4)%12+1).padStart(2,'0'),type:'lab',per:1})});
 return{batches:bs,faculty:nm.map((n,i)=>({id:'F'+String(i+1).padStart(2,'0'),name:n,cap:[7,8].includes(i)?14:16})),
 rooms:[['C-201','cls',60],['C-202','cls',60],['C-203','cls',60],['C-204','cls',60],['C-301','cls',40],['Lab-1','lab',36],['Lab-2','lab',36],['Lab-3','lab',36]].map(([id,type,cap])=>({id,type,cap})),
 subjects,sessions:[],out:[],log:[],stats:null,required:0}}
function blocks(){let n=0;const o=[];S.subjects.forEach(s=>{for(let i=0;i<(s.type==='lab'?1:s.per);i++)o.push({id:++n,sub:s.code+s.batch,code:s.code,name:s.name,batch:s.batch,fac:s.fac,type:s.type,len:s.type==='lab'?2:1})});return o}
function viol(ss,b,d,p,room,ign,fast){const v=[],r=R(room),lab=b.type==='lab',add=(c,m,o)=>v.push([c,m,o]);
 if(!r){add('ROOM_TYPE',()=>'Unknown room');return v}
 if(p+b.len>7)add('RANGE',()=>'Session runs past the last period');
 if(b.len>1&&p<4&&p+b.len>4)add('LUNCH_SPLIT',()=>'2h block would split the 13:00–14:00 break');
 if(fast&&v.length)return v;
 if(r.type!==(lab?'lab':'cls'))add('ROOM_TYPE',()=>`${room} is a ${r.type==='lab'?'laboratory':'classroom'}; ${b.code} needs a ${lab?'laboratory':'classroom'}`);
 const bt=B(b.batch),sz=bt?(lab?bt.lab:bt.size):0;if(sz>r.cap)add('CAPACITY',()=>`${room} capacity ${r.cap} is below batch size ${sz}`);
 for(const o of S.out){if(o.day!==d)continue;
  if(o.kind==='fac'&&o.id===b.fac)add('FACULTY_UNAVAILABLE',()=>`${F(b.fac).name} is unavailable on ${DAYS[d]}`);
  if(o.kind==='room'&&o.id===room)add('ROOM_OUTAGE',()=>`${room} is out of service on ${DAYS[d]}`)}
 if(fast&&v.length)return v;
 for(const s of ss){if(s.id===ign||s.day!==d||s.p>=p+b.len||p>=s.p+s.len)continue;
  if(s.fac===b.fac)add('FACULTY_CLASH',()=>`${F(b.fac).name} double-booked: ${s.code} (${s.batch}) on ${DAYS[d]} P${s.p+1}`,s.id);
  if(s.room===room)add('ROOM_CLASH',()=>`${room} double-booked by ${s.batch} (${s.code}) on ${DAYS[d]} P${s.p+1}`,s.id);
  if(s.batch===b.batch)add('BATCH_CLASH',()=>`${b.batch} scheduled simultaneously for ${s.code} and ${b.code} on ${DAYS[d]} P${s.p+1}`,s.id);
  if(fast&&v.length)return v}
 return v}
function validateAll(){const o=[];S.sessions.forEach(s=>viol(S.sessions,s,s.day,s.p,s.room,s.id).forEach(([c,m,x])=>{if(x!==undefined&&x<s.id)return;o.push({code:c,msg:m(),sid:s.id})}));return o}
function gaps(){let g=0;S.batches.forEach(b=>DAYS.forEach((_,d)=>{const ps=[];S.sessions.filter(s=>s.batch===b.id&&s.day===d).forEach(s=>{for(let i=0;i<s.len;i++)ps.push(s.p+i)});if(ps.length>1){const mn=Math.min(...ps),mx=Math.max(...ps);for(let p=mn;p<=mx;p++)if(!ps.includes(p)&&p!==3.5)g++}}));return g}
function solve(){const t0=performance.now();let nodes=0;const rem=blocks(),placed=[];const req=rem.reduce((a,b)=>a+b.len,0);
 const opts=(b,all)=>{const o=[];for(let d=0;d<5;d++)for(let p=0;p<=7-b.len;p++){if(b.type!=='lab'&&placed.some(s=>s.sub===b.sub&&s.day===d))continue;
  const rs_=S.rooms.filter(r=>r.type===(b.type==='lab'?'lab':'cls')),off=(d+p+b.id)%rs_.length;
  for(let k=0;k<rs_.length;k++){const r=rs_[(k+off)%rs_.length];if(!viol(placed,b,d,p,r.id,0,true).length){o.push([d,p,r.id]);if(!all)break}}}return o};
 const bt=()=>{if(!rem.length)return true;if(nodes>60000)return false;let bi=-1,bo=null;
  for(let i=0;i<rem.length;i++){const o=opts(rem[i]);if(!o.length)return false;if(!bo||o.length<bo.length){bi=i;bo=o}}
  const b=rem.splice(bi,1)[0];
  const load=d=>placed.filter(s=>s.batch===b.batch&&s.day===d).length;
  bo.sort((x,y)=>(load(x[0])*3+x[1]*.1)-(load(y[0])*3+y[1]*.1));
  for(const[d,p,r]of bo){nodes++;placed.push({...b,day:d,p,room:r});if(bt())return true;placed.pop()}
  rem.push(b);return false};
 const ok=bt();S.sessions=placed;S.required=req;
 const ms=performance.now()-t0,g=gaps();
 S.stats={ms:+ms.toFixed(2),nodes,placed:placed.reduce((a,b)=>a+b.len,0),req,hard:validateAll().length,soft:Math.max(0,100-g*2),gaps:g,ok};
 log(ok?`Zero-clash timetable generated · ${S.stats.placed}/${req} periods · ${S.stats.ms} ms`:'Solver could not place every session; review constraints')}
const log=m=>{S.log.unshift({t:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),m});S.log=S.log.slice(0,30);save()};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function toast(m,er){const t=document.createElement('div');t.className='t'+(er?' er':'');t.textContent=m;$('toast').appendChild(t);setTimeout(()=>t.remove(),4200)}
function init(){try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||!S.sessions){S=seed();solve()}}
/* ---------- helpers ---------- */
const bars=(items)=>`<div class="bar">${items.map(([l,v,m,cap])=>`<div title="${esc(l)}: ${v}"${cap?` style="background:linear-gradient(var(--el),var(--el)) bottom/100% ${cap/m*100}% no-repeat"`:''}><i data-h="${Math.min(100,v/m*100)}" style="height:0"></i>${esc(l)}</div>`).join('')}</div>`;
const roomUtil=()=>S.rooms.map(r=>[r.id,Math.round(S.sessions.filter(s=>s.room===r.id).reduce((a,s)=>a+s.len,0)/35*100),100]);
const facLoad=()=>S.faculty.map(f=>[f.id,S.sessions.filter(s=>s.fac===f.id).reduce((a,s)=>a+s.len,0),16,f.cap]);
const periods=()=>S.sessions.reduce((a,s)=>a+s.len,0);
const head=(k,t,sub,right='')=>`<header class="ph"><div><div class="kick">${k}</div><h1>${t}</h1><p>${sub}</p></div><div class="acts">${right}</div></header>`;
const NAV=[['cc','Command Center','dash'],['dt','Institutional Data','db'],['tt','Timetable','cal'],['sv','Generate Schedule','cpu'],['cf','Conflict Center','alert'],['rs','Smart Rescheduling','sync'],['ai','Jarvis · AI Assistant','bot'],['an','Analytics','pulse'],['ex','Export Center','dl'],['st','Settings','cog']];
const closeMenus=()=>document.querySelectorAll('.menu').forEach(m=>m.classList.remove('on'));
const go=p=>{page=p;closeMenus();document.querySelectorAll('.nav').forEach(n=>{n.classList.toggle('on',n.dataset.p===p);n.setAttribute('aria-current',n.dataset.p===p?'page':'false')});$('crumb').textContent=NAV.find(n=>n[0]===p)[1];$('aside').classList.remove('open');$('scrim').classList.remove('on');const v=$('view');if(p==='ai')jclose();$('jfab').style.display=p==='ai'?'none':'';render();v.scrollTop=0;v.classList.remove('pg');void v.offsetWidth;v.classList.add('pg')};
/* ---------- pages ---------- */
const P={};
P.cc=()=>{const st=S.stats||{},pr=periods(),pct=S.required?Math.round(pr/S.required*100):0,cs=validateAll(),ru=Math.round(pr/(S.rooms.length*35)*100);
 const depts=[...new Set(S.batches.map(b=>b.dept))].map(d=>[d,S.sessions.filter(s=>B(s.batch)&&B(s.batch).dept===d).reduce((a,s)=>a+s.len,0)]),dm=Math.max(1,...depts.map(d=>d[1]));
 const kp=[['Scheduled sessions',pr,'','cal'],['Faculty',S.faculty.length,'','users'],['Classrooms & labs',S.rooms.length,'','build'],['Student batches',S.batches.length,'','layers'],['Detected conflicts',cs.length,'','alert'],['Room utilization',ru,'%','gauge']];
 const li=(a,e)=>a.length?a.map(l=>`<div class="li"><span>${esc(l.m)}</span><time>${l.t}</time></div>`).join(''):`<div class="empty">${e}</div>`;
 const fo=S.out.filter(o=>o.kind==='fac');
 return `<header class="ph"><div><div class="kick">Command Center</div><h1>Welcome back, ${esc(user)}</h1><p>Demo Institute of Engineering &amp; Computing · Fall 2026 · Odd Semester <span class="badge mute">Sample dataset</span></p></div><div class="acts"><span class="badge">● All systems operational</span></div></header>
 <h2 class="sec" style="margin-top:0">Key performance indicators</h2>
 <div class="kpis">${kp.map(k=>`<div class="kpi"><div class="ki">${ic(k[3],20)}</div><div><small>${k[0]}</small><b data-n="${k[1]}" data-s="${k[2]}">${k[1]}${k[2]}</b></div></div>`).join('')}</div>
 <h2 class="sec">Analytics</h2>
 <div class="grid2"><div class="card"><div class="kick">Space telemetry</div><h3>Room &amp; lab utilization (%)</h3>${bars(roomUtil())}</div><div class="card"><div class="kick">Faculty load</div><h3>Weekly periods vs cap</h3>${bars(facLoad())}</div></div>
 <div class="grid2"><div class="card"><div class="kick">Departments</div><h3>Timetable distribution (periods / week)</h3>${bars(depts.map(d=>[d[0],d[1],dm]))}</div>
 <div class="card"><div class="kick">Progress</div><h3>Scheduling completion</h3><div class="prog"><div class="ring" style="--p:${pct}"><b>${pct}%</b></div><div><div>${pr} of ${S.required} periods placed</div><div style="color:var(--mu)">Solve time ${st.ms} ms · ${st.nodes} nodes</div><div style="color:var(--mu)">Soft quality ${st.soft}/100 · ${st.gaps} idle gaps</div></div></div></div></div>
 <h2 class="sec">Monitoring</h2>
 <div class="row"><div class="card"><h3>Recent scheduling activity</h3>${li(S.log.slice(0,5),'No activity yet')}</div>
 <div class="card"><h3>Pending conflicts</h3>${cs.length?cs.slice(0,4).map(c=>`<div class="li"><span><span class="badge er">${c.code}</span> ${esc(c.msg)}</span></div>`).join(''):`<div class="empty">${ic('ok')} No pending conflicts</div>`}</div>
 <div class="card"><h3>Faculty availability</h3><div class="days">${DAYS.map((d,i)=>`<div><small>${d}</small><b>${S.faculty.length-fo.filter(o=>o.day===i).length}/${S.faculty.length}</b></div>`).join('')}</div><div style="color:var(--mu);margin-top:10px;font-size:12px">${fo.length?fo.map(o=>esc(F(o.id).name)+' · '+DAYS[o.day]).join('; '):'No faculty outages recorded.'}</div></div></div>
 <div class="row"><div class="card"><h3>System status</h3>${[['Scheduling engine','Online'],['Data store','Browser storage'],['Constraint validation',cs.length?cs.length+' conflicts':'Passing'],['Last solve',(st.ms||0)+' ms']].map(r=>`<div class="li"><span><span class="dot" style="display:inline-block;margin-right:8px;background:${r[0]==='Constraint validation'&&cs.length?'var(--er)':'var(--ok)'}"></span>${r[0]}</span><time>${r[1]}</time></div>`).join('')}</div>
 <div class="card"><h3>Recent rescheduling operations</h3>${li(S.log.filter(l=>/Rescheduled|Moved|Outage/.test(l.m)).slice(0,4),'No rescheduling operations yet')}</div></div>
 <h2 class="sec">Quick actions</h2>
 <div class="qa"><button class="btn" onclick="regen()">${ic('cpu')} Generate new timetable</button><button class="btn" onclick="dt='CSV Import / Export';go('dt')">${ic('up')} Import institutional data</button><button class="btn" onclick="go('cf')">${ic('alert')} Resolve conflicts</button><button class="btn" onclick="go('ai')">${ic('bot')} Open Jarvis</button><button class="btn" onclick="ics()">${ic('dl')} Export timetable</button></div>`};
P.tt=()=>{const m=tt.mode,list=m==='batch'?S.batches.map(b=>[b.id,b.id]):m==='faculty'?S.faculty.map(f=>[f.id,f.id]):S.rooms.map(r=>[r.id,r.id]);
 if(!list.some(l=>l[0]===tt.sel))tt.sel=list[0][0];
 const mine=s=>m==='batch'?s.batch===tt.sel:m==='faculty'?s.fac===tt.sel:s.room===tt.sel;
 let rows='';for(let p=0;p<7;p++){if(p===4)rows+=`<tr><td colspan="6"><div class="break">13:00 – 14:00 · MIDDAY BREAK (NON-TEACHING WINDOW)</div></td></tr>`;
  rows+=`<tr><td class="pl"><div class="mono" style="border:1px solid var(--bd);border-radius:8px;padding:6px;font-size:10px">Period ${p+1}<br>${tl(p)}</div></td>`;
  for(let d=0;d<5;d++){const s=S.sessions.find(s=>mine(s)&&s.day===d&&p>=s.p&&p<s.p+s.len);
   if(!s)rows+=`<td><div class="slot" ondragover="event.preventDefault();this.classList.add('over')" ondragleave="this.classList.remove('over')" ondrop="drop(event,${d},${p})">Open slot</div></td>`;
   else{const bad=validateAll().some(c=>c.sid===s.id),first=p===s.p;
    rows+=`<td><div class="ses ${s.type==='lab'?'lab':''} ${bad?'bad':''}" id="s${s.id}" draggable="true" ondragstart="event.dataTransfer.setData('t','${s.id}')" onclick="edit(${s.id})" title="${esc(s.name)} · ${esc(F(s.fac).name)} · ${s.room}"><b>${s.code}</b> <span style="float:right" class="badge">${first?(s.type==='lab'?'2H LAB':s.room):'CONT.'}</span><br>${esc(s.name)}<br><span style="color:var(--mu)">${m==='faculty'?s.batch:esc(F(s.fac).name)} ${m==='room'?'· '+s.batch:''}</span></div></td>`}}
  rows+='</tr>'}
 return head('Interactive schedule matrix','Weekly Timetable · '+({batch:'Batch',faculty:'Faculty',room:'Room'}[m])+' View','Drag a session card to another period, or click to edit with instant constraint validation.',`<div class="tabs"><button class="btn pri" onclick="ics()">Export .ICS</button><button class="btn warn" onclick="testClash()">Test Clash Detection</button></div>`)+
 `<div class="tabs">${['batch','faculty','room'].map(x=>`<button class="btn ${m===x?'on':''}" onclick="tt.mode='${x}';tt.sel=null;render()">${x[0].toUpperCase()+x.slice(1)}</button>`).join('')}<span style="width:18px"></span>${list.map(l=>`<button class="btn ${l[0]===tt.sel?'on':''}" onclick="tt.sel='${l[0]}';render()">${l[1]}</button>`).join('')}</div>${alertHtml}
 <small style="color:var(--mu)">■ Lecture · <span style="color:var(--lab)">■</span> 2h consecutive lab · <span style="color:var(--er)">■</span> Conflict · Live validation: ${validateAll().length} clashes</small>
 <div class="tw"><table class="tt"><tr><th class="pl">PERIOD</th>${DAYS.map(d=>`<th>${d.toUpperCase()}</th>`).join('')}</tr>${rows}</table></div>`};
P.sv=()=>{const st=S.stats||{};return head('CSP + MRV backtracking engine','Generate Zero-Clash Timetable','Runs Minimum Remaining Values ordering with forward domain pruning, and a load-balancing value order, over all stored records.',`<button class="btn" onclick="resetData()">Reset Sample Dataset</button><button class="btn pri" onclick="regen()">Run CSP Solver</button>`)+
 `<div class="kpis">${[['Departments',new Set(S.batches.map(b=>b.dept)).size],['Student Batches',S.batches.length],['Faculty Pool',S.faculty.length],['Rooms & Labs',S.rooms.length],['Subjects',S.subjects.length],['Required periods/wk',S.required]].map(m=>`<div class="card"><small>${m[0]}</small><br><b class="hd" style="font-size:20px">${m[1]}</b></div>`).join('')}</div>
 <div class="row"><div class="card"><div class="kick">Enforced hard constraints</div><ul style="padding-left:18px;line-height:1.8;color:var(--mu)"><li>No faculty double-booking</li><li>No student batch overlaps</li><li>No room/lab double-booking</li><li>Room capacity ≥ batch size</li><li>Lab vs classroom type enforcement</li><li>Contiguous 2h lab blocks (no lunch split)</li></ul></div><div class="card"><div class="kick">Soft optimisation</div><ul style="padding-left:18px;line-height:1.8;color:var(--mu)"><li>Spread a subject across different weekdays</li><li>Balance daily load per batch</li><li>Reduce student idle gaps (scored)</li></ul></div></div>
 <div class="card"><h3>Measured Solver Performance</h3><div class="row" style="margin-top:8px">${[['Generation time',st.ms+' ms'],['Periods scheduled',st.placed+' / '+st.req],['Nodes explored',st.nodes],['Hard violations',validateAll().length],['Soft quality',st.soft+'/100']].map(m=>`<div><small style="color:var(--mu)">${m[0]}</small><br><b class="mono">${m[1]}</b></div>`).join('')}</div></div>`};
P.rs=()=>{const sel=(id,arr)=>`<select id="${id}">${arr.map(a=>`<option value="${a[0]}">${esc(a[1])}</option>`).join('')}</select>`;
 return head('Minimal-ripple dynamic rescheduling','Smart Rescheduler','Mark a faculty member or room unavailable. The engine searches real feasible alternatives and ranks them by disruption.')+
 `<div class="card"><div class="row"><div><label for="rk">Outage type</label><select id="rk" onchange="rsFill()"><option value="fac">Faculty unavailable</option><option value="room">Classroom / lab outage</option></select></div><div><label for="re">Resource</label><select id="re">${S.faculty.map(f=>`<option value="${f.id}">${esc(f.name)} (${f.id})</option>`).join('')}</select></div><div><label for="rd">Day</label>${sel('rd',DAYS.map((d,i)=>[i,d]))}</div><div style="display:flex;align-items:end"><button class="btn pri" onclick="analyze()">Analyze impact</button></div></div></div><div id="rsout">${rs?rsHtml():''}</div>`};
window.rsFill=()=>{const k=$('rk').value;$('re').innerHTML=(k==='fac'?S.faculty.map(f=>`<option value="${f.id}">${esc(f.name)} (${f.id})</option>`):S.rooms.map(r=>`<option value="${r.id}">${r.id}</option>`)).join('')};
function alts(scn,blk){S.out.push(scn);const c=[];let n=0;
 for(let d=0;d<5;d++)for(let p=0;p<=7-blk.len;p++)for(const r of S.rooms){n++;if(d===blk.day&&p===blk.p&&r.id===blk.room)continue;
  if(blk.type!=='lab'&&S.sessions.some(s=>s.sub===blk.sub&&s.id!==blk.id&&s.day===d))continue;
  if(viol(S.sessions,blk,d,p,r.id,blk.id,true).length)continue;
  c.push({d,p,room:r.id,score:+((d!==blk.day?2:0)+Math.abs(p-blk.p)*.5+(r.id!==blk.room?1:0)+(r.cap-(B(blk.batch).size))/200).toFixed(2)})}
 S.out.pop();return{c:c.sort((a,b)=>a.score-b.score).slice(0,3),n}}
window.analyze=()=>{const kind=$('rk').value,id=$('re').value,day=+$('rd').value,scn={kind,id,day};
 const aff=S.sessions.filter(s=>(kind==='fac'?s.fac===id:s.room===id)&&s.day===day);
 $('rsout').innerHTML=`<div class="card scan"><div class="kick">Scanning</div>Engine evaluating timetable slots…</div>`;
 aff.forEach(a=>{const e=$('s'+a.id);if(e)e.classList.add('hit')});
 setTimeout(()=>{rs={scn,items:aff.map(a=>({a,...alts(scn,a)}))};$('rsout').innerHTML=rsHtml()},900)};
function rsHtml(){const{scn,items}=rs,aff=items.length;
 if(!aff)return `<div class="card"><span class="badge">No impact</span> No scheduled sessions are affected by this outage.<div class="tabs" style="margin-top:10px"><button class="btn" onclick="applyOutage()">Record outage anyway</button></div></div>`;
 return `<div class="card"><div class="kick">Impact analysis</div><h3>${aff} session(s) affected on ${DAYS[scn.day]}</h3><small style="color:var(--mu)">Engine evaluated ${items.reduce((a,i)=>a+i.n,0)} candidate placements.</small></div>`+
 items.map((it,ix)=>`<div class="card"><b>${it.a.code}</b> · ${esc(it.a.name)} · ${it.a.batch} · ${esc(F(it.a.fac).name)} · ${it.a.room} · ${DAYS[it.a.day]} ${tl(it.a.p,it.a.len)}
 <div class="row" style="margin-top:10px">${it.c.map((c,k)=>`<div class="alt">${k===0?'<span class="badge">Recommended</span>':''}<h3>${DAYS[c.d]} · ${tl(c.p,it.a.len)}</h3><div>Room ${c.room}</div><small style="color:var(--mu)">Disruption score ${c.score} · 1 session affected · 0 downstream ripples</small><br><button class="btn pri" style="margin-top:8px" onclick="applyAlt(${ix},${k})">Apply</button></div>`).join('')||'<div class="alt">No feasible alternative found. Consider freeing a slot manually.</div>'}</div></div>`).join('')}
window.applyAlt=(ix,k)=>{const it=rs.items[ix],c=it.c[k],s=S.sessions.find(x=>x.id===it.a.id);
 if(!S.out.some(o=>o.kind===rs.scn.kind&&o.id===rs.scn.id&&o.day===rs.scn.day))S.out.push(rs.scn);
 const v=viol(S.sessions,s,c.d,c.p,c.room,s.id);if(v.length){toast('Rejected: '+v[0][1](),1);return}
 Object.assign(s,{day:c.d,p:c.p,room:c.room});S.stats.hard=validateAll().length;log(`Rescheduled ${s.code} (${s.batch}) to ${DAYS[c.d]} P${c.p+1} (${c.room}); ${S.stats.hard} hard conflicts`);
 toast(`Applied · validation: ${S.stats.hard} hard conflicts`);rs.items[ix]={a:s,c:[],n:0,done:true};analyzeAgain()};
function analyzeAgain(){const{scn}=rs;rs=null;render();$('rk').value=scn.kind;rsFill();$('re').value=scn.id;$('rd').value=scn.day;analyze()}
window.applyOutage=()=>{S.out.push(rs.scn);log('Outage recorded');save();toast('Outage recorded')};
P.cf=()=>{const cs=validateAll(),rules=[['FACULTY_CLASH','Faculty Double-Booking','A faculty member cannot teach two sessions in the same period.'],['ROOM_CLASH','Room / Lab Collision','Two sessions cannot occupy the same room.'],['BATCH_CLASH','Student Batch Overlap','A batch cannot attend two courses at once.'],['ROOM_TYPE','Room Type','Labs need laboratories; lectures need classrooms.'],['CAPACITY','Room Capacity','Room capacity must be ≥ batch size.'],['LUNCH_SPLIT','Lab Lunch Split','2h blocks cannot straddle the midday break.'],['FACULTY_UNAVAILABLE','Faculty / Room Availability','Sessions cannot use an unavailable faculty or room.']];
 return head('Live constraint monitor',cs.length?cs.length+' Hard Violations Detected':'All Hard Constraints Satisfied · Zero Clashes','Auditing '+S.sessions.length+' stored session blocks against '+rules.length+' hard rules.',`<button class="btn" onclick="toast('Validation complete: '+validateAll().length+' conflicts');render()">Re-run Full Validation</button><button class="btn pri" onclick="go('rs')">Open Smart Rescheduler</button>`)+
 `<div class="card"><div class="kick">Violation telemetry</div><h3>Detected Conflicts (${cs.length})</h3>${cs.map(c=>`<details style="border:1px solid var(--er);border-radius:8px;padding:8px;margin:6px 0"><summary><span class="badge er">${c.code}</span> ${esc(c.msg)}</summary><div style="margin-top:6px;color:var(--mu)">Suggestion: open the Smart Rescheduler or move the session in the Timetable Matrix.</div></details>`).join('')||'<div style="border:1px solid var(--bd);border-radius:10px;padding:26px;text-align:center"><b>Zero Hard Violations Confirmed</b><br><small style="color:var(--mu)">Every batch, faculty member and room assignment passes all hard constraints.</small></div>'}</div>
 ${S.out.length?`<div class="card"><div class="kick">Active outages</div>${S.out.map(o=>`<span class="badge er">${o.kind==='fac'?F(o.id).name:o.id} · ${DAYS[o.day]}</span> `).join('')}<br><button class="btn" style="margin-top:8px" onclick="S.out=[];save();render()">Clear outages</button></div>`:''}
 <div class="kick" style="margin:6px 0">Rule engine audit</div><div class="row">${rules.map(r=>{const bad=cs.some(c=>c.code===r[0]);return `<div class="card"><span class="kick mono">${r[0]}</span> <span class="badge ${bad?'er':''}" style="float:right">${bad?'FAIL':'PASS'}</span><h3>${r[1]}</h3><small style="color:var(--mu)">${r[2]}</small></div>`}).join('')}</div>`};
P.dt=()=>{const tabs=['Batches','Faculty & Availability','Rooms & Labs','Subjects','CSV Import / Export'];let body='';
 const tb=(h,rows)=>`<table class="dt"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows}</table>`;
 if(dt==='Batches')body=`<div class="row" style="grid-template-columns:minmax(240px,320px) 1fr"><div class="card"><h3>Add / Update Batch</h3><label for="bi">Batch ID</label><input id="bi" placeholder="e.g. CSE-C"><label for="bn">Batch name</label><input id="bn"><label for="bd">Dept</label><input id="bd" value="CSE"><label for="bz">Class size</label><input id="bz" type="number" value="55"><label for="bl">Lab size</label><input id="bl" type="number" value="32"><button class="btn pri" style="margin-top:12px;width:100%" onclick="addBatch()">Save Batch</button></div><div class="card" style="flex:1.4">${tb(['ID','Name','Dept','Class','Lab',''],S.batches.map(b=>`<tr><td class="mono" style="color:var(--tl)">${esc(b.id)}</td><td>${esc(b.name)}</td><td>${esc(b.dept)}</td><td>${b.size}</td><td>${b.lab}</td><td><button class="btn" aria-label="Delete ${esc(b.id)}" onclick="delBatch('${esc(b.id)}')">🗑</button></td></tr>`).join(''))}</div></div>`;
 else if(dt.startsWith('Faculty'))body=`<div class="card">${tb(['ID','Name','Weekly cap','Assigned'],S.faculty.map(f=>`<tr><td class="mono">${f.id}</td><td>${esc(f.name)}</td><td>${f.cap}</td><td>${facLoad().find(x=>x[0]===f.id)[1]}</td></tr>`).join(''))}<small style="color:var(--mu)">Availability is Mon–Fri; outages are recorded through the Smart Rescheduler.</small></div>`;
 else if(dt.startsWith('Rooms'))body=`<div class="card">${tb(['ID','Type','Capacity'],S.rooms.map(r=>`<tr><td class="mono">${r.id}</td><td>${r.type==='lab'?'Laboratory':'Classroom'}</td><td>${r.cap}</td></tr>`).join(''))}</div>`;
 else if(dt==='Subjects')body=`<div class="card">${tb(['Code','Subject','Batch','Faculty','Type','Periods/wk'],S.subjects.map(s=>`<tr><td class="mono">${s.code}</td><td>${esc(s.name)}</td><td>${s.batch}</td><td>${esc(F(s.fac).name)}</td><td>${s.type}</td><td>${s.type==='lab'?2:s.per}</td></tr>`).join(''))}</div>`;
 else body=`<div class="card"><h3>CSV</h3><div class="tabs"><button class="btn pri" onclick="csvOut('sessions')">Export timetable CSV</button><button class="btn" onclick="csvOut('batches')">Export batches CSV</button></div><label for="csvf">Import batches (columns: id,name,dept,size,lab)</label><input id="csvf" type="file" accept=".csv" onchange="csvIn(this)"></div>`;
 return head('Local institutional repository','Institution Data &amp; CSV Workspace','Add or edit batches directly or via CSV. Re-run the solver after changing data.',`<button class="btn warn" onclick="resetData()">Reset Sample Dataset</button>`)+`<div class="tabs">${tabs.map(t=>`<button class="btn ${dt===t?'on':''}" onclick="dt='${t}';render()">${t}</button>`).join('')}</div>`+body};
P.an=()=>{const day=DAYS.map((d,i)=>[d,S.sessions.filter(s=>s.day===i).reduce((a,s)=>a+s.len,0),16]);
 return head('Analytics','Schedule Analytics','Computed from the live stored timetable.')+`<div class="row"><div class="card"><div class="kick">Daily balance</div><h3>Scheduled Periods Across Weekdays</h3>${bars(day)}</div><div class="card"><div class="kick">Room utilization</div><h3>Classroom &amp; Lab Occupancy (%)</h3>${bars(roomUtil())}</div></div><div class="card"><div class="kick">All faculty</div><h3>Teaching Load vs Weekly Limit</h3>${bars(facLoad())}</div>`};
/* ---------- actions ---------- */
function render(){$('view').innerHTML=P[page]();requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll('i[data-h]').forEach(i=>i.style.height=i.dataset.h+'%')));
 if(!U.calm&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('.kpi b[data-n]').forEach(b=>{const n=+b.dataset.n,s=b.dataset.s||'',t0=performance.now();if(!n)return;(function f(t){const k=Math.min(1,(t-t0)/650);b.textContent=Math.round(n*(1-Math.pow(1-k,3)))+s;if(k<1)requestAnimationFrame(f)})(t0)})}
window.regen=()=>{toast('Running CSP solver…');setTimeout(()=>{solve();toast(S.stats.ok?`Timetable generated in ${S.stats.ms} ms`:'Solver incomplete',!S.stats.ok);render()},60)};
window.resetData=()=>{S=seed();solve();rs=null;alertHtml='';toast('Sample dataset restored');render()};
window.drop=(e,d,p)=>{e.preventDefault();tryMove(+e.dataTransfer.getData('t'),d,p)};
function tryMove(id,d,p,room,fac){const s=S.sessions.find(x=>x.id===id);if(!s)return;
 const b={...s};if(fac)b.fac=fac;let rooms=[room||s.room,...S.rooms.map(r=>r.id)],v=null,ch=null;
 for(const r of (room?[room]:rooms)){const x=viol(S.sessions,b,d,p,r,id);if(!v)v=x;if(!x.length){ch=r;break}}
 if(!ch){alertHtml=`<div class="alert"><b style="color:var(--er)">⚠ Move Blocked — Hard Constraint Violation Detected</b><div style="margin-top:6px">${v.map(x=>`<div><span class="badge er">${x[0]}</span> ${esc(x[1]())}</div>`).join('')}</div></div>`;toast('Constraint violation detected: '+v[0][0],1);render();return false}
 Object.assign(s,{day:d,p,room:ch,fac:b.fac});alertHtml='';log(`Moved ${s.code} (${s.batch}) to ${DAYS[d]} P${p+1} (${ch}); validated with ${validateAll().length} hard conflicts`);toast('Session moved and validated');render();
 const e=$('s'+id);if(e)e.animate([{transform:'scale(.9)',opacity:.3},{transform:'none',opacity:1}],{duration:400});return true}
window.testClash=()=>{const a=S.sessions[0],o=S.sessions.find(s=>s.id!==a.id&&s.batch!==a.batch&&s.fac!==a.fac&&!(s.day===a.day&&s.p===a.p));if(!o)return;const bk={...o};tryMoveForce(o,a)};
function tryMoveForce(o,a){const v=viol(S.sessions,{...o},a.day,a.p,a.room,o.id);alertHtml=`<div class="alert"><b style="color:var(--er)">⚠ Test: moving ${o.code} into ${DAYS[a.day]} P${a.p+1} (${a.room}) would be blocked</b>${v.map(x=>`<div><span class="badge er">${x[0]}</span> ${esc(x[1]())}</div>`).join('')||'<div>No violation found for this probe.</div>'}<small>Nothing was changed.</small></div>`;toast(v.length?'Constraint violation detected: '+v[0][0]:'Probe found no violation',!!v.length);render()}
window.edit=id=>{const s=S.sessions.find(x=>x.id===id);$('ed').dataset.id=id;$('edt').textContent=`${s.code} · ${s.batch} — ${s.name}`;
 $('ed1').innerHTML=DAYS.map((d,i)=>`<option value="${i}" ${i===s.day?'selected':''}>${d}</option>`).join('');
 $('ed2').innerHTML=PT.map((_,p)=>`<option value="${p}" ${p===s.p?'selected':''}>P${p+1} (${tl(p,s.len)})</option>`).join('');
 $('ed3').innerHTML=S.rooms.map(r=>`<option ${r.id===s.room?'selected':''} value="${r.id}">${r.id} — ${r.type==='lab'?'lab':'classroom'}, cap ${r.cap}</option>`).join('');
 $('ed4').innerHTML=S.faculty.map(f=>`<option ${f.id===s.fac?'selected':''} value="${f.id}">${esc(f.name)} (${f.id})</option>`).join('');$('ed').classList.add('on')};
window.applyEdit=()=>{const id=+$('ed').dataset.id;$('ed').classList.remove('on');tryMove(id,+$('ed1').value,+$('ed2').value,$('ed3').value,$('ed4').value)};
window.addBatch=()=>{const id=$('bi').value.trim();if(!id)return toast('Batch ID required',1);const o={id,name:$('bn').value||id,dept:$('bd').value,size:+$('bz').value,lab:+$('bl').value},i=S.batches.findIndex(b=>b.id===id);i<0?S.batches.push(o):S.batches[i]=o;save();toast('Batch saved. Re-run the solver to schedule it.');render()};
window.delBatch=id=>{S.batches=S.batches.filter(b=>b.id!==id);S.subjects=S.subjects.filter(s=>s.batch!==id);S.sessions=S.sessions.filter(s=>s.batch!==id);save();render()};
const dl=(n,t,m)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:m}));a.download=n;a.click()};
window.csvOut=k=>{const rows=k==='batches'?[['id','name','dept','size','lab'],...S.batches.map(b=>[b.id,b.name,b.dept,b.size,b.lab])]:[['batch','code','subject','faculty','room','day','period','length'],...S.sessions.map(s=>[s.batch,s.code,s.name,F(s.fac).name,s.room,DAYS[s.day],s.p+1,s.len])];dl(k+'.csv',rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n'),'text/csv')};
window.csvIn=i=>{const f=i.files[0];if(!f)return;f.text().then(t=>{let n=0;t.trim().split(/\r?\n/).slice(1).forEach(l=>{const c=l.split(',').map(x=>x.replace(/^"|"$/g,''));if(c[0]&&!isNaN(+c[3])){const o={id:c[0],name:c[1],dept:c[2],size:+c[3],lab:+c[4]||30},k=S.batches.findIndex(b=>b.id===o.id);k<0?S.batches.push(o):S.batches[k]=o;n++}});save();toast(n+' batch rows imported');render()})};
window.ics=()=>{const d0=new Date();d0.setDate(d0.getDate()+((8-d0.getDay())%7||7));const z=n=>String(n).padStart(2,'0');
 const ev=S.sessions.map(s=>{const d=new Date(d0);d.setDate(d.getDate()+s.day);const ds=d.getFullYear()+z(d.getMonth()+1)+z(d.getDate()),st=PT[s.p].replace(':',''),en=EN[s.p+s.len-1].replace(':','');return`BEGIN:VEVENT\nUID:sx${s.id}@schedulx\nDTSTAMP:${ds}T000000\nDTSTART:${ds}T${st}00\nDTEND:${ds}T${en}00\nRRULE:FREQ=WEEKLY;COUNT=16\nSUMMARY:${s.code} ${s.name} (${s.batch})\nLOCATION:${s.room}\nEND:VEVENT`}).join('\n');
 dl('schedulx.ics',`BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//SCHEDULX//EN\n${ev}\nEND:VCALENDAR`,'text/calendar')};
/* ---------- boot ---------- */

function answer(q){const s=q.toLowerCase(),dn=['monday','tuesday','wednesday','thursday','friday'],dayI=DAYS.findIndex((d,i)=>s.includes(d.toLowerCase())||s.includes(dn[i])),pm=s.match(/\bp\s?([1-7])\b|period\s?([1-7])/),per=pm?(+(pm[1]||pm[2])-1):-1,cs=validateAll();
 if(/free|vacant|empty|available room/.test(s)){const d=dayI<0?0:dayI,p=per<0?0:per,fr=S.rooms.filter(r=>!S.out.some(o=>o.kind==='room'&&o.id===r.id&&o.day===d)&&!S.sessions.some(x=>x.room===r.id&&x.day===d&&x.p<=p&&p<x.p+x.len));return `Free on ${DAYS[d]} P${p+1} (${tl(p)}): ${fr.length?fr.map(r=>`<b>${r.id}</b> (${r.type==='lab'?'lab':'cap '+r.cap})`).join(', '):'no rooms are free.'}`}
 if(/conflict|clash|violation/.test(s))return cs.length?`${cs.length} hard conflict(s):`+cs.slice(0,3).map(c=>`<br>• <b>${c.code}</b> ${esc(c.msg)}`).join('')+`<br><a href="#" onclick="go('cf');return false">Open the Conflict Center</a>`:`No hard conflicts. All ${S.sessions.length} session blocks pass the hard constraints.`;
 if(/outage|unavailable|absent|leave/.test(s))return S.out.length?'Recorded outages: '+S.out.map(o=>`<b>${esc(o.kind==='fac'?F(o.id).name:o.id)}</b> on ${DAYS[o.day]}`).join(', '):'No outages recorded. Use <a href="#" onclick="go(\'rs\');return false">Smart Rescheduling</a> to analyse one.';
 if(/utili|\broom|\blab\b|classroom/.test(s)){const u=roomUtil().sort((a,b)=>b[1]-a[1]);return `Busiest: <b>${u[0][0]}</b> (${u[0][1]}%). Least used: <b>${u[u.length-1][0]}</b> (${u[u.length-1][1]}%). Average ${Math.round(u.reduce((a,x)=>a+x[1],0)/u.length)}%.`}
 if(/faculty|teacher|workload|load|busiest|professor/.test(s)){const L=facLoad(),m=s.match(/f\d\d/i);if(m){const f=L.find(x=>x[0]===m[0].toUpperCase());if(f)return `${esc(F(f[0]).name)} teaches <b>${f[1]}</b> periods per week (cap ${f[3]}).`}const o=[...L].sort((a,b)=>b[1]-a[1]);return `Busiest: <b>${esc(F(o[0][0]).name)}</b> (${o[0][1]}/${o[0][3]} periods). Lightest: <b>${esc(F(o[o.length-1][0]).name)}</b> (${o[o.length-1][1]}).`}
 const bt=S.batches.find(b=>s.includes(b.id.toLowerCase()));if(bt){const n=S.sessions.filter(x=>x.batch===bt.id).reduce((a,x)=>a+x.len,0);return `<b>${bt.id}</b> has ${n} periods per week: `+DAYS.map((d,i)=>d+' '+S.sessions.filter(x=>x.batch===bt.id&&x.day===i).reduce((a,x)=>a+x.len,0)).join(', ')+'.'}
 if(/batch|section/.test(s))return `There are ${S.batches.length} batches: ${S.batches.map(b=>b.id).join(', ')}.`;
 if(/generate|solve|regenerate|schedule/.test(s))return `The solver last ran in ${S.stats.ms} ms and placed ${S.stats.placed}/${S.stats.req} periods. <a href="#" onclick="go('sv');return false">Open Generate Schedule</a>.`;
 if(/export|download|ics|csv|pdf/.test(s))return `Use the <a href="#" onclick="go('ex');return false">Export Center</a> for .ics, CSV, JSON backup and print/PDF.`;
 return 'I can answer questions about conflicts, free rooms (e.g. "free rooms Tuesday P2"), faculty workload, room utilization, batches, outages and exports.'}
const jhi={r:'bot',h:"Hi, I'm <b>Jarvis</b>. Ask me about conflicts, free rooms, faculty workload or utilization."};
function renderJ(){const m=$('jm');if(!m)return;m.innerHTML=(chat.length?chat:[jhi]).map(x=>`<div class="m ${x.r}">${x.h}</div>`).join('');m.scrollTop=m.scrollHeight}
window.jopen=()=>{if(page==='ai')return;$('jp').classList.add('on');$('jfab').setAttribute('aria-expanded','true');renderJ();$('jq').focus()};
window.jclose=()=>{$('jp').classList.remove('on');$('jfab').setAttribute('aria-expanded','false')};
window.ask=q=>{q=String(q).trim();if(!q)return;chat.push({r:'me',h:esc(q)},{r:'bot',h:answer(q)});if(page==='ai')render();renderJ();const m=$('msgs');if(m)m.scrollTop=m.scrollHeight;const open=$('jp').classList.contains('on'),i=$(open?'jq':'aq');if(open)$('jq').value='';if(i)i.focus()};
P.ai=()=>head('Academic assistant','Jarvis','Ask about conflicts, free rooms, faculty workload and utilization. Jarvis answers from your stored timetable using built-in rules, not an external AI model.')+
 `<div class="card"><div class="msgs" id="msgs">${(chat.length?chat:[{r:'bot',h:'Hi, I\'m Jarvis. I answer from your live timetable data. Try a suggestion below.'}]).map(m=>`<div class="m ${m.r}">${m.h}</div>`).join('')}</div>
 <div class="chips">${['Any conflicts?','Free rooms Monday P3','Who is the busiest faculty?','Room utilization','Show outages'].map(q=>`<button class="btn sm" onclick="ask('${q}')">${q}</button>`).join('')}</div>
 <form class="cin" onsubmit="event.preventDefault();ask($('aq').value)"><label class="sr" for="aq">Ask Jarvis a question</label><input id="aq" placeholder="Ask Jarvis about your timetable…" autocomplete="off"><button class="btn pri">${ic('send',16)} Send</button></form></div>`;
window.backup=()=>dl('schedulx-backup.json',JSON.stringify(S),'application/json');
window.restore=i=>{const f=i.files[0];if(!f)return;f.text().then(t=>{try{const o=JSON.parse(t);if(!o.sessions||!o.batches||!o.faculty||!o.rooms)throw 0;S=o;save();toast('Backup restored');render()}catch(e){toast('Invalid backup file',1)}})};
P.ex=()=>{const c=[['cal','Calendar (.ics)','Weekly recurring events for every session, importable into any calendar app.','Download .ics','ics()'],['file','Timetable CSV','Every scheduled session with batch, subject, faculty, room, day and period.','Download CSV',"csvOut('sessions')"],['layers','Batches CSV','Batch list that can be re-imported from Institutional Data.','Download CSV',"csvOut('batches')"],['db','Full backup (JSON)','Complete workspace snapshot: data, timetable, outages and activity log.','Download JSON','backup()'],['printer','Print / Save as PDF','Opens the browser print dialog for the current page; choose Save as PDF.','Print','print()']];
 return head('Export Center','Export Center','Download your timetable and institutional data in standard formats.')+`<div class="row">${c.map(x=>`<div class="card"><div class="kpi" style="border:0;padding:0;margin-bottom:12px"><div class="ki">${ic(x[0],20)}</div><h3 style="margin:0">${x[1]}</h3></div><p style="color:var(--mu);margin-bottom:16px;min-height:42px">${x[2]}</p><button class="btn pri" onclick="${x[4]}">${ic('dl',16)} ${x[3]}</button></div>`).join('')}
 <div class="card"><div class="kpi" style="border:0;padding:0;margin-bottom:12px"><div class="ki">${ic('up',20)}</div><h3 style="margin:0">Restore backup</h3></div><p style="color:var(--mu);margin-bottom:12px">Load a JSON backup created here. This replaces the current workspace.</p><label class="sr" for="rf">Backup file</label><input id="rf" type="file" accept=".json" onchange="restore(this)"></div></div>`};
const sw=(id,t,s,on)=>`<div class="tog"><div><b>${t}</b><small>${s}</small></div><button class="btn ${on?'on':''}" id="${id}" role="switch" aria-checked="${on}">${on?'On':'Off'}</button></div>`;
P.st=()=>head('Preferences','Settings','Appearance and workspace options. Preferences are saved in this browser.')+
 `<div class="grid2"><div class="card"><h3>Appearance</h3><div class="tog"><div><b>Colour theme</b><small>Switch the accent palette</small></div><div class="tabs" style="margin:0"><button class="btn ${U.theme==='cyan'?'on':''}" onclick="setU('theme','cyan')">Cyan &amp; teal</button><button class="btn ${U.theme==='violet'?'on':''}" onclick="setU('theme','violet')">Violet &amp; pink</button></div></div>
 ${sw('s1','Collapse sidebar','Show icons only on desktop',U.min)}${sw('s2','Reduce motion','Turn off page and card animations',U.calm)}</div>
 <div class="card"><h3>Workspace</h3><div class="tog"><div><b>Reset sample dataset</b><small>Restore the demo data and regenerate the timetable</small></div><button class="btn warn" onclick="resetData()">Reset</button></div>
 <div class="tog"><div><b>Clear all local data</b><small>Removes the saved workspace and settings from this browser</small></div><button class="btn warn" id="wp">${wipe?'Click again to confirm':'Clear data'}</button></div>
 <div class="tog"><div><b>About</b><small>SCHEDULX · runs fully in your browser · data stays on this device</small></div><span class="badge mute">v1.0</span></div></div></div>`;
window.setU=(k,v)=>{U[k]=v;try{localStorage.setItem('schedulx-ui',JSON.stringify(U))}catch(e){}applyU();if(page==='st')render()};
function applyU(){document.documentElement.dataset.theme=U.theme;$('app').classList.toggle('min',!!U.min);document.body.classList.toggle('calm',!!U.calm)}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if(t.id==='s1')setU('min',!U.min);if(t.id==='s2')setU('calm',!U.calm);
 if(t.id==='wp'){if(!wipe){wipe=true;render();return}try{localStorage.removeItem(KEY);localStorage.removeItem('schedulx-ui')}catch(x){}wipe=false;U={theme:'cyan',min:false,calm:false};applyU();resetData();toast('Local data cleared')}
 if(!e.target.closest('.rel'))closeMenus()});

function enter(name){user=name||'Operator';$('login').classList.remove('on');$('intro').classList.add('out');$('app').classList.add('on');$('pname').textContent=user;$('pav').textContent=user.replace(/^(Dr|Prof)\.?\s+/i,'').split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase()||'OP';go(page);setTimeout(()=>$('intro').style.display='none',700)}
function showIntro(){closeMenus();$('app').classList.remove('on');const i=$('intro');i.style.display='';requestAnimationFrame(()=>i.classList.remove('out'))}
window.go=go;
document.addEventListener('DOMContentLoaded',()=>{init();try{Object.assign(U,JSON.parse(localStorage.getItem('schedulx-ui'))||{})}catch(e){}
 if(innerWidth<1100&&innerWidth>900&&!localStorage.getItem('schedulx-ui'))U.min=true;applyU();
 $('nav').innerHTML=NAV.map(n=>`<button class="nav ${n[0]==='cc'?'on':''}" data-p="${n[0]}" title="${n[1]}" onclick="go('${n[0]}')">${ic(n[2],19)}<span class="lbl">${n[1]}</span></button>`).join('');
 $('burger').innerHTML=ic('menu');$('tog').innerHTML=ic('panel');$('sic').innerHTML=ic('search',16);$('bic').innerHTML=ic('bell');$('jfab').innerHTML=ic('bot',26);$('jx').textContent='✕';$('jfab').onclick=()=>$('jp').classList.contains('on')?jclose():jopen();$('jx').onclick=jclose;$('jf').onsubmit=e=>{e.preventDefault();ask($('jq').value)};$('jchips').innerHTML=['Any conflicts?','Free rooms Monday P3','Busiest faculty?'].map(q=>`<button type="button" class="btn sm" onclick="ask('${q}')">${q}</button>`).join('');
 const v=$('iv');if(v&&matchMedia('(prefers-reduced-motion:reduce)').matches)v.remove();
 $('skip').onclick=()=>{$('intro').classList.add('out');setTimeout(()=>{$('intro').style.display='none';$('login').classList.add('on')},500)};
 $('enter').onclick=()=>$('login').classList.add('on');$('explore').onclick=()=>enter('Guest');$('lclose').onclick=()=>$('login').classList.remove('on');
 $('lform').onsubmit=e=>{e.preventDefault();enter($('ln').value.trim()||'Operator')};
 $('tog').onclick=()=>setU('min',!U.min);$('burger').onclick=()=>{$('aside').classList.add('open');$('scrim').classList.add('on')};$('scrim').onclick=()=>{$('aside').classList.remove('open');$('scrim').classList.remove('on')};
 $('edx').onclick=()=>$('ed').classList.remove('on');
 $('bell').onclick=e=>{e.stopPropagation();const o=!$('nm').classList.contains('on');closeMenus();$('bdot').style.display='none';if(o){$('nm').innerHTML='<div class="mh">Recent activity</div>'+(S.log.slice(0,5).map(l=>`<div class="li" style="padding:8px 10px"><span>${esc(l.m)}</span><time>${l.t}</time></div>`).join('')||'<div class="mh">No notifications</div>');$('nm').classList.add('on')}};
 $('pbtn').onclick=e=>{e.stopPropagation();const o=!$('pm').classList.contains('on');closeMenus();if(o){$('pm').innerHTML=`<div class="mh"><b style="color:var(--tx)">${esc(user)}</b><br>Academic Operations Admin</div><button class="mi" onclick="go('st')">${ic('cog',16)} Settings</button><button class="mi" onclick="showIntro()">${ic('out',16)} Replay intro / sign out</button>`;$('pm').classList.add('on')}};
 $('q').onkeydown=e=>{if(e.key!=='Enter')return;const q=e.target.value.trim().toLowerCase();if(!q)return;
  const n=NAV.find(n=>n[1].toLowerCase().includes(q));if(n)return go(n[0]);
  const f=S.faculty.find(f=>f.id.toLowerCase()===q||f.name.toLowerCase().includes(q));if(f){tt={mode:'faculty',sel:f.id};return go('tt')}
  const b=S.batches.find(b=>b.id.toLowerCase()===q);if(b){tt={mode:'batch',sel:b.id};return go('tt')}
  const r=S.rooms.find(r=>r.id.toLowerCase()===q);if(r){tt={mode:'room',sel:r.id};return go('tt')}toast('No match for "'+e.target.value+'"',1)};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){jclose();$('ed').classList.remove('on');$('login').classList.remove('on');closeMenus()}})});