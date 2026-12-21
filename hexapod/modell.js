/* Eigener glTF-Betrachter für die Otto-Baugruppen. Koordinaten im Modell in mm.
   Die Kinematik stellt die sechs Phasen am aufgebockten Modell dar. */
(()=>{
"use strict";
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const canvas=$('#otto'), holder=$('#buehne'), label=$('#ausgabe'), d=Math.PI/180;
const stageNames=['Gesamtmodell','Rumpf','Hüftservos','Rumpfstifte','Hüften','Fußservos und Stifte','Beine','Kopf und Sensor'];
let solo=null,memory=null,neutral=false;let yaw=32*d,pitch=20*d,zoom=1,ex=0,level=0,choose='',run=false,raf=0,frame=0,last=0;
const fallback=()=>{window.kabelAnsicht=null;document.body.classList.remove('hat-kabel');$('#modell').classList.remove('kabel');$('#plan').open=true;$('#s-plan').open=true;window.ansicht=null;window.modellBereit=false;$$('[data-stufe]').forEach(x=>x.hidden=true);canvas.hidden=true;$('#ersatz').hidden=false;holder.classList.add('ersatz');$('#werkzeuge').hidden=true;label.textContent='Ansicht ohne WebGL · 3D-Datei über „Modell“ öffnen.';};
const gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true});
const layer=$('#teile'),expl=$('#gesprengt'),play=$('#gang'),select=$('#gruppe');
const zoomBy=n=>{zoom=Math.min(3.1,Math.max(.55,zoom*n));redraw()};
const fresh=()=>{choose=select.value='';layer.value='7';level=0;ex=expl.value=0;stop();};
function stop(){neutral=false;$('#neutral').setAttribute('aria-pressed','false');run=false;frame=0;play.setAttribute('aria-pressed','false');$('#lauftext').textContent='Gang zeigen';}
function view(a,e){yaw=a*d;pitch=e*d;zoom=1;redraw()}
function labels(){
 $('#stufe').textContent=level?level+'/7 · '+stageNames[level]:'Alle Baugruppen';
 $('#anteil').textContent=ex+' %';
 if(!run)label.textContent=choose&&select.selectedOptions[0]?select.selectedOptions[0].textContent:neutral?'Neutralstellung · Hüften seitlich':(level?stageNames[level]:ex>0?'Explosionsansicht':'Otto Quad · Gesamtes Modell');
}
layer.oninput=()=>{stop();level=+layer.value;choose=select.value='';redraw()};
expl.oninput=()=>{stop();ex=+expl.value;redraw()};
select.onchange=()=>{stop();level=0;layer.value=7;choose=select.value;redraw()};
$('#reset').onclick=()=>{if(solo)return view(solo.y,solo.p);if(kMode)return sOn?sGo('main'):goWire('full');fresh();view(18,37)};
$('#neutral').onclick=()=>{const on=!neutral;stop();ex=expl.value=0;neutral=on;$('#neutral').setAttribute('aria-pressed',String(on));redraw()};
$('#oben').onclick=()=>view(180,89.95);
$('#vorn').onclick=()=>view(0,7);
$('#unten').onclick=()=>view(32,-55);
$('#nah').onclick=()=>zoomBy(1.19);$('#fern').onclick=()=>zoomBy(1/1.19);
play.onclick=()=>{
 if(run){stop();redraw();return;}
 fresh();run=true;last=0;play.setAttribute('aria-pressed','true');$('#lauftext').textContent='Gang stoppen';redraw();
};
document.addEventListener('visibilitychange',()=>last=0);
const points=new Map();let pinch=0,drag=0;
const distance=()=>{let [a,b]=[...points.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY]);drag=0;if(points.size===2)pinch=distance()};
canvas.onpointermove=e=>{const p=points.get(e.pointerId);if(!p)return;
 let dx=e.clientX-p[0],dy=e.clientY-p[1];drag+=Math.abs(dx)+Math.abs(dy);
 points.set(e.pointerId,[e.clientX,e.clientY]);
 if(points.size===2){let z=distance();if(pinch>1)zoomBy(z/pinch);pinch=z;drag=100}
 else if(points.size===1){yaw-=dx*.009;pitch=Math.max(-1.57,Math.min(1.57,pitch+dy*.009));redraw()}
};
canvas.onpointerup=e=>{points.delete(e.pointerId);wirePick(e)};canvas.onpointercancel=e=>{points.delete(e.pointerId)};
canvas.onwheel=e=>{if(!e.ctrlKey && document.activeElement!==canvas)return;e.preventDefault();zoomBy(Math.exp(-e.deltaY*.0018))};
canvas.onkeydown=e=>{
 let a=e.key;if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','+','-','Home','0'].includes(a))return;
 e.preventDefault();if(a==='+'||a==='-')zoomBy(a==='+'?1.12:1/1.12);
 else if(a==='Home'||a==='0')$('#reset').click();
 else {yaw+=(a==='ArrowLeft'?1:a==='ArrowRight'?-1:0)*.13;pitch=Math.max(-1.57,Math.min(1.57,pitch+(a==='ArrowDown'?-1:a==='ArrowUp'?1:0)*.13));redraw()}
};
$$('[data-stufe]').forEach(x=>x.onclick=()=>{activateWires(false);fresh();level=layer.value=+x.dataset.stufe;ex=expl.value=Number(x.dataset.ex||0);if(x.dataset.teil)choose=select.value=x.dataset.teil;
 if(x.dataset.mitte==='1'){neutral=true;$('#neutral').setAttribute('aria-pressed','true');}
 view(+(x.dataset.yaw||36),+(x.dataset.pitch||30));$('#modell').scrollIntoView({block:'start'});});
window.ansicht=(k,y,p,offset=0)=>{if(!gl)return;activateWires(false);fresh();level=k;layer.value=k||7;ex=expl.value=offset;view(y,p)};
if(!gl){fallback();return}
document.body.classList.add('hat-kabel');
let meshes=[],program,uniforms={};
function programStart(){
 const vs='attribute vec3 p,n,col; uniform mat3 cam,rot; uniform vec3 shift,scale;uniform float focus; varying vec3 c; void main(){vec3 v=rot*p+shift; vec3 no=rot*n;vec3 cn=cam*no; gl_Position=vec4((cam*(v-vec3(0.,1.,49.)))*scale,1.);float key=max(dot(no,normalize(vec3(-.44,-.58,.81))),0.); float rim=max(dot(no,normalize(vec3(.71,.46,.54))),0.);float light=.59+.17*no.z+.29*key+.18*rim+.16*max(cn.z,0.);float spec=pow(max(0.,dot(cn,normalize(vec3(-.45,.53,.76)))),28.);c=mix(vec3(.75,.80,.83)*(.75+.25*light),col*light+.21*spec+.045*pow(max(0.,1.-abs(cn.z)),4.),focus);}';
 const fs='precision mediump float;varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}';
 program=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(program,s)}
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error('Shader');gl.useProgram(program);
 gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
 for(const key of ['cam','rot','shift','scale','focus'])uniforms[key]=gl.getUniformLocation(program,key);
}
function decode(b,isK=false){
 const v=new DataView(b);const jlen=v.getUint32(12,true),j=JSON.parse(new TextDecoder().decode(new Uint8Array(b,20,jlen))),start=jlen+28;
 function read(a){let acc=j.accessors[a],blk=j.bufferViews[acc.bufferView],typ=acc.componentType===5126?Float32Array:Uint16Array;
 return new typ(b,start+(blk.byteOffset||0),blk.byteLength/typ.BYTES_PER_ELEMENT)}
 for(const node of j.nodes){
  let list=[],rawLength=0,coords=[];
  for(const pr of j.meshes[node.mesh].primitives){
   const f=read(pr.indices),p=read(pr.attributes.POSITION),color=j.materials[pr.material].pbrMetallicRoughness.baseColorFactor.slice(0,3).map(v=>Math.pow(v,1/2.2));
   const at=i=>[p[i*3]*1000,-p[i*3+2]*1000,p[i*3+1]*1000];
   for(let i=0;i<f.length;i+=3){let a=at(f[i]),b=at(f[i+1]),c=at(f[i+2]),u=b.map((v,i)=>v-a[i]),w=c.map((v,i)=>v-a[i]);
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n);if(l<1e-8)continue;n=n.map(t=>t/l);
    for(const pos of [a,b,c])list.push(...pos,...n,...color)
   }
   if(!rawLength){
    rawLength=list.length/9;
    for(let i=0;i<p.length/3;i++)coords.push(at(i));
   }else if(!['H','B'].includes(node.extras.id.slice(-1))){
    rawLength=list.length/9;
    for(let i=0;i<p.length/3;i++)coords.push(at(i));
   }
  }
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(list),gl.STATIC_DRAW);
  let e=node.extras;
  if(isK){lineMeshes.push({...e,buf,len:list.length/9});continue}
  meshes.push({...e,buf,coords,rawLength,len:list.length/9});select.add(new Option(e.label,e.id));
 }
}
const mul=(m,p)=>[0,1,2].map(i=>m[i]*p[0]+m[i+3]*p[1]+m[i+6]*p[2]);
const id=[1,0,0,0,1,0,0,0,1];
// Sechs lineare Teilbewegungen entsprechend dem Unterrichtssketch, verlangsamt.
// Der Fuß schwenkt um die horizontale Achse im schon gedrehten Hüftteil.
const times=[[0,0,0],[0,1,0],[1,1,0],[1,0,0],[1,0,1],[0,0,1],[0,0,0]];
function pose(t){
 let i=Math.floor(t)%6,k=t%1;
 return [...times[i].map((x,j)=>x*(1-k)+times[i+1][j]*k),i];
}
function combine(a,b){return [...mul(a,b.slice(0,3)),...mul(a,b.slice(3,6)),...mul(a,b.slice(6))]}
function turn(axis,phi){
 const [x,y,z]=axis,c=Math.cos(phi),s=Math.sin(phi),k=1-c;
 return [c+x*x*k,y*x*k+z*s,z*x*k-y*s,x*y*k-z*s,c+y*y*k,z*y*k+x*s,x*z*k+y*s,y*z*k-x*s,c+z*z*k]
}
// Die Einzelansicht verwendet die Geometrie derselben GLB-Datei.
// Bei Hüfte und Bein nur den Druckkörper zeigen, ohne aufgesteckten Hebel.
window.einzeln=(mount,name,y,p)=>{
 const part=meshes.find(m=>m.id===name);
 if(!part)return false;
 if(!memory)memory={yaw,pitch,zoom};
 solo={part,y,p};mount.appendChild(holder);view(y,p);
 canvas.setAttribute('aria-label','Bauteil in 3D. Ziehen zum Drehen, Plus und Minus zum Zoomen.');
 return true;
};
window.zusammen=()=>{
 if(!solo)return;
 solo=null;$('#wire-note').after(holder);({yaw,pitch,zoom}=memory);memory=null;last=0;
 canvas.setAttribute('aria-label','Otto in 3D. Ziehen zum Drehen, Plus und Minus zum Zoomen.');redraw();
};
window.amRoboter=(key,step,y,p,x)=>{
 window.ansicht(step,y,p,x);
 choose=select.value=key;
 if(['nullstellung','gelenk','beine','justieren'].includes(location.hash.slice(1))) {
  neutral=true;$('#neutral').setAttribute('aria-pressed','true');
 }
 redraw();$('#modell').scrollIntoView({block:'start'});
};
// Zweite Szene mit offenen Gelenken. Das Arduino-Layout ist in der GLB hinterlegt.
const lineMeshes=[],arm=$('#modell'),krow=$('#k-row');
let kMode=false,kPin=2,kLead='three',kFocus='full',kAll=false,kPath=null,kPicks=[];
const mot=['vrS','vrF','hrS','hrF','hlS','hlF','vlS','vlF'];
const site=['vorne rechts','hinten rechts','hinten links','vorne links'];
const portName=n=>(n%2?'Fuß ':'Hüfte ')+site[(n-2)>>1];
const byWire=key=>lineMeshes.find(m=>m.id===key);
// Sensor und Summer nutzen die POWER-Buchsen neben 5V. Die Servomasse bleibt bei D13.
const conns={
 oneSig:['Orange','D9','#be5609','Signal','DIGITAL oben · D9 ist die zweite Buchse von rechts im linken Block.'],
 onePlus:['Rot','5V','#cb2635','Spannung','POWER unten · 5V liegt links von GND. Hier nur den einzelnen, unbelasteten Kit-Servo testen.'],
 oneGnd:['Braun','GND1','#70422d','Masse','POWER unten · erste GND-Buchse rechts neben 5V.'],
 vcc:['VCC','5V','#dc3447','Versorgung','POWER unten · direkt rechts von 3.3V. Nur der Sensor bekommt hier 5 V.'],
 trig:['TRIG','D12','#008b85','Messung starten','DIGITAL oben · D12 liegt zwischen 13 und 11. Der Uno startet die Messung.'],
 echo:['ECHO','D11','#2762d6','Echo empfangen','DIGITAL oben · D11 liegt zwischen 12 und 10. Das Signal kommt vom Sensor zurück.'],
 sgnd:['GND','GND1','#253647','Masse des Sensors','POWER unten · erste GND-Buchse rechts neben 5V.'],
 buzzp:['Plus','D13','#8651ce','Ton ausgeben','D13 → a10 · 330 Ω zwischen c10 und c16 · Plus in e16. Wähle „Steckbrett“ für die Nahansicht.'],
 buzzm:['Minus','GND2','#253647','Masse des Summers','Minus in e18 · a18 an den zweiten GND, direkt links von VIN.']
};
const labelsOf=k=>conns[k][1].startsWith('GND')?'GND':conns[k][1];
const isOne=k=>k.startsWith('one'),isBuzz=k=>k.startsWith('buzz'), families=[['vcc','trig','echo','sgnd'],['buzzp','buzzm'],['oneSig','onePlus','oneGnd']];
const family=k=>families[isOne(k)?2:Number(isBuzz(k))],rowUpper=['SCL','SDA','AREF','GND','D13','D12','D11','D10','D9','D8','','D7','D6','D5','D4','D3','D2','D1','D0'];
const rowLower=['NC','IOREF','RESET','3V3','5V','GND1','GND2','VIN','','A0','A1','A2','A3','A4','A5'];
let sKey='trig',sOn=false,sMulti=true,sView='main',sMotion=null,sHits=[];
const sPage=key=>isOne(key)?'#strom':isBuzz(key)?'#summer':'#augen';
function syncNavigation(){
 $$('#s-menu a').forEach(x=>{if(x.hash===(sOn?sPage(sKey):'#signale'))x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')})
}
function refreshExtras(){
 const [name,end,col,task,hint]=conns[sKey],buzz=isBuzz(sKey),all=sView==='all',digits=end.startsWith('D');
 const pin=labelsOf(sKey);
 const single=isOne(sKey);
 $('#wire-note').textContent=single?'Nur 1 loser SG90 ohne Hebel · USB vor dem Stecken abziehen':all?'Nur zur Orientierung · vor dem USB-Test alle Servos abstecken':'USB abziehen · alle Servos abstecken';
 const familyName=single?'Einzeltest':buzz?'Summer':'HC-SR04';
 const direction=sView==='part'&&buzz?(sKey==='buzzp'?'+ e16 → c16 · 330 Ω · c10 → a10 → D13':'− e18 → a18 → GND'):name+(sKey==='buzzp'?' → 330 Ω → ':' → ')+pin;
 syncNavigation();
 $('#s-route').textContent=direction;
 $('#s-from').textContent=buzz?(sKey==='buzzp'?(sView==='part'?'+ e16':'+'):(sView==='part'?'− e18':'−')):name;
 $('#s-to').textContent=pin;
 $('#s-marks').classList.toggle('buzz',buzz);
 $('#s-marks').classList.toggle('power',!digits);$('#s-marks').style.setProperty('--lead',col);
 const box=$(single?'#one-explain':'#s-explain');
 box.textContent=hint;
 arm.classList.toggle('einzeln',single);
 $('[data-sview="part"]').textContent=single?'Stecker':buzz?'Steckbrett':'Bauteil';
 $('[data-sview="all"]').hidden=single;
 box.style.setProperty('--wire-color',col);
 $('#s-next').textContent=buzz?'Andere Ader →':'Nächste Ader →';
 $('#s-bundle').textContent=sMulti?'Nur '+name:single?'Alle 3 Adern':(buzz?'Beide Adern':'Alle 4 Adern');
 $('#s-bundle').setAttribute('aria-pressed',String(sMulti));
 $('#s-zoom').textContent=sView==='socket'?'Gesamtansicht ↗':'Buchse vergrößern ↗';
 $('#s-rowname').textContent=digits?'USB links · DIGITAL oben':'USB links · POWER unten';
 $('#s-play').textContent=sMotion?'Stopp':'Weg zeigen';
 $$('[data-sview]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.sview===sView)));
 $$('[data-conn]').forEach(b=>{b.style.setProperty('--color',conns[b.dataset.conn][2]);b.setAttribute('aria-pressed',String(b.dataset.conn===sKey))});
 let list=$('#s-leads');
 if(list.dataset.type!==familyName){
  list.replaceChildren();list.dataset.type=familyName;
  for(const key of family(sKey)){
   let b=document.createElement('button');b.dataset.sLine=key;
   b.textContent=conns[key][0];b.onclick=()=>sChoose(key);b.style.setProperty('--swatch',conns[key][2]);list.append(b)
  }
 }
 for(const b of list.children)b.setAttribute('aria-pressed',String(b.dataset.sLine===sKey));
 const slotList=digits?rowUpper:rowLower,strip=$('#s-strip');
 if(strip.dataset.type!==[single,digits].join('-')){
  strip.dataset.type=[single,digits].join('-');strip.replaceChildren();
  for(const slot of slotList){
   if(!slot){strip.append(document.createElement('span'));continue}
   const key=Object.keys(conns).find(k=>isOne(k)===single&&conns[k][1]===slot);
   const item=document.createElement(key?'button':'span');item.dataset.contact=slot;
   item.textContent=slot.startsWith('D')?slot.slice(1):slot.startsWith('GND')?'GND':slot==='AREF'?'REF':slot==='RESET'?'RST':slot==='3V3'?'3.3V':slot;
   if(key){item.onclick=()=>sChoose(key,'socket');item.setAttribute('aria-label',(isOne(key)?'SG90 ':isBuzz(key)?'Summer ':'Sensor ')+conns[key][0]+' an '+labelsOf(key))}
   strip.append(item);
  }
 }
 for(const b of strip.children)b.classList.toggle('picked',b.dataset.contact===end);
 canvas.setAttribute('aria-label','Verkabelung in 3D. '+familyName+', '+direction+'. '+hint);
}
function sGo(where){
 sMotion=null;sHits=[];sView=where;
 if(sView==='all')sMulti=true;
 const angle={all:[0,67],main:[0,68],part:[0,isBuzz(sKey)?82:73],socket:[0,conns[sKey][1].startsWith('D')?60:89.95]}[where];
 view(...angle);refreshExtras()
}
function sChoose(key,where){
 if(!conns[key])return;
 const prev=isBuzz(sKey);
 sKey=key;
 if(location.hash!==sPage(key))history.replaceState(null,'',sPage(key));
 if(!sOn||!kMode){activateWires('modules');sKey=key}
 sMulti=false;
 sGo(where||(prev===isBuzz(key)&&sView!=='all'?sView:'main'))
}
function prepExtras(){
 $('#s-return').onclick=()=>{activateWires('modules');arm.scrollIntoView({block:'start'})};

 $$('[data-conn]').forEach(x=>x.onclick=()=>{sChoose(x.dataset.conn,'main');if(innerWidth<=900)arm.scrollIntoView({block:'start'})});
 $$('[data-sview]').forEach(x=>x.onclick=()=>sGo(x.dataset.sview));
 $('#s-bundle').onclick=()=>{sMulti=!sMulti;sGo(sView==='all'?'main':sView)};
 $('#s-zoom').onclick=()=>sGo(sView==='socket'?'main':'socket');
 $('#s-next').onclick=()=>{const f=family(sKey);sChoose(f[(f.indexOf(sKey)+1)%f.length])};
 $('#s-play').onclick=()=>{
  if(sMotion){sMotion=null;refreshExtras();redraw();return}
  if(!byWire(sKey))return;
  sMulti=false;sGo('main');
  const wire=byWire(sKey),pts=[...wire.route,wire.end],len=[0];
  for(let i=1;i<pts.length;i++)len.push(len[i-1]+Math.hypot(...pts[i].map((x,j)=>x-pts[i-1][j])));
  sMotion={pts,len,t0:performance.now()};refreshExtras();redraw()
 };
 $$('#s-menu a').forEach(a=>a.addEventListener('click',e=>{
   if(location.hash===a.hash){e.preventDefault();activateWires(a.hash==='#signale'?true:'modules')}
 }));
}
function extrasDraw(cam,w,h,time){
 const single=isOne(sKey), buzz=isBuzz(sKey), pin=conns[sKey][1],digits=pin.startsWith('D');
 const all=sView==='all', socket=sView==='socket', part=sView==='part', front=sView==='main';
 if(!byWire(sKey)){label.textContent='Verkabelung wird geladen …';$$('#s-marks>*').forEach(x=>x.hidden=true);return}
 const wire=byWire(sKey);
 const target=[...wire.end];
 label.textContent=all?'Otto · nur Signalzuordnung':(single?'SG90':buzz?'Summer':'HC-SR04')+' · '+conns[sKey][0]+' → '+labelsOf(sKey);
 const views={
  all:[[247,-11,32],784,400],
  main:single?[[286,13,22],355,239]:buzz?[[366,-20,32],509,365]:[[304,24,20],382,257],
  part:single?[[327,13,23],95,67]:buzz?[[348,-107,16],133,88]:[[414,44,19],146,129],
  socket:digits?[[229,58,18],111,75]:[[221.5,-31,17],78,52]
 };
 const [origin,dx,dy]=views[sView],scale=Math.min(w/dx,h/dy)*zoom;
 const shift=origin.map((v,i)=>[0,1,49][i]-v);
 function project(p){
  const u=mul(cam,p.map((v,i)=>v-origin[i]));return [w*.5+scale*u[0],h*.5-scale*u[1]]
 }
 function tag(q,p,visible,margin=15){
  const obj=$(q);
  if(!visible){obj.hidden=true;return}
  const [x,y]=project(p);
  obj.hidden=x<margin||x>w-margin||y<margin||y>h-margin;
  if(!obj.hidden){obj.style.left=x+'px';obj.style.top=y+'px'}
 }
 gl.uniformMatrix3fv(uniforms.cam,false,cam);
 gl.uniform3f(uniforms.scale,2*scale/w,2*scale/h,-1/665);
 const visible=all?Object.keys(conns).filter(k=>!isOne(k)):sMulti?family(sKey):[sKey];
 for(const item of lineMeshes){
  if(!!item.single!==single)continue;
  let strength=1;
  if(item.addon){
   if(item.kind==='lead'){
    if(!visible.includes(item.id))continue;
    if(item.id!==sKey)strength=all ? .78 : .86
   }else if(item.id==='resistor'){
    if(!visible.includes('buzzp'))continue;
   }else if(!single&&!all&&!(buzz?['buzzer','bread'].includes(item.id):item.id==='hc'))continue;
  }else if(item.kind!=='uno'){
   if(!all)continue;
   strength=item.wire ? .64 : .68
  }
  paint(item,id,shift,strength,item.len)
 }
 sHits=[];
 function hit(point,action,r){const [x,y]=project(point);sHits.push({x,y,action,r})}
 for(const key of visible){
  const item=byWire(key);
  if(!socket)hit(item.anchor,()=>sChoose(key),Math.max(9,scale*4));
  if(!part)hit(item.end,()=>sChoose(key,'socket'),Math.max(9,scale*2.35));
  if(!socket&&!all)for(const p of item.route)hit(p,()=>sChoose(key),Math.max(6,scale*1.9));
 }
 if(!socket&&!part)hit([217,13,16],()=>sGo('socket'),Math.max(15,scale*54));
 if(single&&!socket)hit([327,13,22],()=>sGo('part'),Math.max(14,scale*16));
 if(!socket&&!single)for(const [id,key] of [['hc','trig'],['buzzer','buzzp']]){
  if(all||buzz===isBuzz(key))hit(byWire(id).center,()=>sChoose(key,'part'),Math.max(18,scale*21))
 }
 const anchor=wire.anchor;
 tag('#s-from',anchor,!socket&&!all,18);
 tag('#s-to',target,!part,16);
 tag('#s-ohm',[355.8,-113.6,15.3],visible.includes('buzzp')&&!socket&&!all,25);
 if(!sMotion){$('#s-dot').hidden=true;return}
 const {pts,len,t0}=sMotion,dt=(time-t0)/3150;
 let traveled=len[len.length-1]*Math.max(0,Math.min(dt,1));
 let i=1;while(i<len.length-1&&len[i]<traveled)i++;
 const f=(traveled-len[i-1])/(len[i]-len[i-1]||1);
 tag('#s-dot',pts[i].map((v,j)=>v*f+pts[i-1][j]*(1-f)),true,2);
 if(dt>=1.15){sMotion=null;refreshExtras()}redraw()
}
prepExtras();

function labelsK(){
 $('#wire-note').textContent='Nur zuordnen · stromlos lassen · Rot und Braun bleiben frei';
 const pin='D'+kPin,name=portName(kPin);
 label.textContent=kAll?'Alle acht Servos':name+' · '+pin;
 $('#ziel-pin').textContent=pin;
 $('#ziel-text').textContent=name;
 $('#ziel-hilfe').textContent=kPin<8?(kPin+1)+'. Buchse von rechts · rechter Block':(kPin-7)+'. Buchse von rechts · linker Block';
 $('#k-route').textContent=kAll?({three:'8 Signale · Rot und Braun frei',signal:'8 Signale → D2 bis D9',plus:'Rot · 8 offene Kontakte',minus:'Braun · 8 offene Kontakte'})[kLead]:
  ({three:name+' → '+pin,signal:'Orange → Uno '+pin,plus:'Rot · am Stecker frei lassen',minus:'Braun · am Stecker frei lassen'})[kLead];
 $('#k-trace').textContent=kPath?'Stopp':'Weg zeigen';
 $('#k-trace').hidden=kAll;
 $('#k-many').setAttribute('aria-pressed',String(kAll));
 $('#k-many').textContent=kAll?'Ein Servo':'Alle 8 Servos';
 $$('[data-pin]').forEach(x=>x.setAttribute('aria-pressed',String(!kAll&&+x.dataset.pin===kPin)));
 $$('[data-lead]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.lead===kLead)));
 $$('[data-kview]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.kview===kFocus)));
 $$('#k-row .slot').forEach(x=>{
  x.classList.toggle('ziel',!!x.dataset.num && (kAll||+x.dataset.num===kPin)&&!['minus','plus'].includes(kLead));
  
 });
 const free=['plus','minus'].includes(kLead);
 $('.k-pintitle span').textContent=free?'Nur das Signal geht zum Uno':'USB links · DIGITAL oben';
 $('#k-board').textContent=free?'Zum Stecker ↗':kFocus==='board'?'Gesamtansicht ↗':'Buchse vergrößern ↗';
 $('#k-hole').textContent=free?'offen':pin;
 $('#k-hole').style.setProperty('--tag',free?'#384755':'#ab4600');
 canvas.setAttribute('aria-label','3D-Verkabelung · '+(kAll?'alle Servos':name+', Signalkabel an '+pin)+'. Ziehen zum Drehen, Plus und Minus zum Zoomen.');
}
function goWire(where){
 kFocus=where;kPath=null;kPicks=[];
 const angles={full:[0,65],plug:[-16,65],motor:[0,66],board:[0,60]}[where];
 view(...angles);labelsK()
}
function choosePin(n,force=false){
 kPin=n;kAll=false;
 if(force||kLead==='minus'||kLead==='plus')kLead='three';
 if(!kMode){activateWires(true);return}
 goWire(force?'board':(kFocus))
}
function prepK(){
 const names=['SCL','SDA','REF','GND',13,12,11,10,9,8,'',7,6,5,4,3,2,1,0];
 for(const p of names){
  if(p===''){krow.appendChild(document.createElement('span'));continue}
  const link=typeof p==='number'&&p>=2&&p<=9,ground=p==='GND';
  let x=document.createElement(link?'button':'span');x.className='slot';
  x.textContent=String(p);x.title=link?'D'+p+' · '+portName(p):ground?'Gemeinsame Masse':p==='REF'?'AREF':String(p);
  if(link){x.dataset.num=p;x.onclick=()=>choosePin(p,true);x.setAttribute('aria-label',x.title)}

  krow.appendChild(x);
 }
 $$('[data-pin]').forEach(x=>{x.setAttribute('aria-label',portName(+x.dataset.pin)+' · D'+x.dataset.pin);
  x.onclick=()=>{choosePin(+x.dataset.pin);if(innerWidth<=900)arm.scrollIntoView({block:'start'})}});
 $$('[data-kview]').forEach(x=>x.onclick=()=>{
  const dest=x.dataset.kview;
  if(['plug','motor'].includes(dest))kAll=false;
  if(dest==='board')kLead='signal';
  goWire(dest)
 });
 $$('[data-lead]').forEach(x=>x.onclick=()=>{
  kLead=x.dataset.lead;
  const swap=kFocus==='board'&&['minus','plus'].includes(kLead);
  if(swap||kFocus==='full')goWire('full');
  else{kPath=null;labelsK();redraw()}
 });
 $('#k-board').onclick=()=>{if(['plus','minus'].includes(kLead)){kAll=false;return goWire('plug')}goWire(kFocus==='board'?'full':'board')};
 $('#k-many').onclick=()=>{kAll=!kAll;if(kAll&&kLead==='three')kLead='signal';goWire('full')};
 $('#k-first').onclick=()=>choosePin(kPin===2?9:kPin-1);
 $('#k-next').onclick=()=>choosePin(kPin===9?2:kPin+1);
 $('#k-open').onclick=()=>{activateWires(true);arm.scrollIntoView({block:'start'})};
 $('#k-trace').onclick=()=>{
  if(kPath){kPath=null;labelsK();redraw();return}
  if(!byWire('board'))return;
  goWire('full');
  const role=kLead==='three'?'signal':kLead;
  const str=byWire(role+kPin),pts=[...str.route,str.end];

  let lengths=[0];for(let i=1;i<pts.length;i++)lengths.push(lengths[i-1]+Math.hypot(...pts[i].map((v,j)=>v-pts[i-1][j])));
  kPath={pts,lengths,t0:performance.now()};labelsK();redraw();
 };
}
function activateWires(value){
 kMode=Boolean(value&&gl);
 sOn=kMode&&value==='modules';sMotion=null;sHits=[];
 arm.classList.toggle('kabel',kMode);arm.classList.toggle('zusatz',sOn);arm.classList.remove('einzeln');
 syncNavigation();
 $('#kabelfeld').hidden=!kMode;
 kPath=null;kPicks=[];
 if(!kMode){
  canvas.setAttribute('aria-label','Otto in 3D. Ziehen zum Drehen, Plus und Minus zum Zoomen.');redraw();return
 }
 stop();kAll=false;kLead='three';
 if(sOn){sKey=['#strom','#nullstellung'].includes(location.hash)?'oneSig':location.hash==='#summer'?'buzzp':'trig';sMulti=true;sGo('main')}
 else goWire('full');
 const single=sOn&&isOne(sKey);
 const key=single?'test':'k';
 if(!loads[key]){
  loads[key]=(async()=>{
   try{
    const embedded=$('#'+key+'-daten'),path=single?'Einzeltest.glb':'Otto_Quad_Kabel.glb';
    const blob=embedded?Uint8Array.from(atob(embedded.textContent.trim()),c=>c.charCodeAt(0)).buffer:
     await fetch(path+'?v=kit-5').then(r=>{if(!r.ok)throw Error('Kabelmodell fehlt');return r.arrayBuffer()});
    const offset=lineMeshes.length;
    decode(blob,true);
    if(single)for(const m of lineMeshes.slice(offset))m.single=true;
    redraw();
   }catch(e){console.error(e);activateWires(false);document.body.classList.remove('hat-kabel');$('#plan').open=true;$('#s-plan').open=true}
  })();
 }
}
const loads={};
window.kabelAnsicht=value=>{activateWires(value)};
function wirePick(e){
 if(!kMode||solo||drag>6)return;
 const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
 if(sOn){
   const h=sHits.map(p=>[Math.hypot(x-p.x,y-p.y),p]).filter(([dist,p])=>dist<=p.r).sort((a,b)=>a[0]-b[0])[0];
   if(h)h[1].action();return
 }
 const hits=kPicks.map(p=>[Math.hypot(x-p.x,y-p.y),p]).filter(([dist,p])=>dist<=p.radius).sort((a,b)=>a[0]-b[0]);
 if(!hits.length)return;const pick=hits[0][1];
 if(pick.pin)choosePin(pick.pin,pick.hole);
 else if(pick.dest)goWire(pick.dest);
}
function drawWires(cam,w,h,time){
 label.textContent=kAll?'Alle acht Servos':portName(kPin)+' · D'+kPin;
 if(!byWire('board')){label.textContent='Verkabelung wird geladen …';return}
 const selected=byWire('signal'+kPin),sockets=byWire('board').sockets;
 const q=selected.anchor,pin='D'+kPin;
 const config={
  full:[[93,20,45],447,308],
  motor:[[q[0],q[1],q[2]+6],122,103],
  plug:[[113,54-11.4*(kPin-2),62-2.7*(kPin-2)],63,41],
  board:[[230.7,59,19],111,74],

 };
 const [origin,dx,dy]=config[kFocus];
 const scale=Math.min(w/dx,h/dy)*zoom;
 const shift=origin.map((v,i)=>[0,1,49][i]-v);
 function project(p){
  const u=mul(cam,p.map((v,i)=>v-origin[i]));return [w*.5+scale*u[0],h*.5-scale*u[1]]
 }
 function tag(q,p,show=true,margin=10){
  const obj=$(q);
  if(!show){obj.hidden=true;return}
  const [x,y]=project(p);
  obj.hidden=x<margin||x>w-margin||y<margin||y>h-margin;
  if(!obj.hidden){obj.style.left=x+'px';obj.style.top=y+'px'}
 }
 gl.uniformMatrix3fv(uniforms.cam,false,cam);
 gl.uniform3f(uniforms.scale,2*scale/w,2*scale/h,-1/520);
 const want=kLead==='three'?['signal','plus','minus']:[kLead];
 for(const part of lineMeshes){
  if(part.addon||part.single)continue;
  let strength=1;
  if(!part.wire){
   if(kFocus==='board'||kFocus==='plug')continue;
   if(!kAll&&part.id!==mot[kPin-2])strength=(part.id.endsWith('S')||part.id.endsWith('F')) ? .49 : .29;
  }else if(part.pin){
   if(!kAll&&part.pin!==kPin)continue;
   if(part.kind!=='plug'&&!want.includes(part.kind))continue;
  }
  if(kFocus==='plug'&&part.kind!=='plug'&&!part.pin)continue;
  paint(part,id,shift,strength,part.len)
 }
 kPicks=[];
 const pick=(xyz,r,fields)=>{const [x,y]=project(xyz);kPicks.push({x,y,radius:r,...fields})};
 const full=kFocus==='full',top=pitch>.7&&Math.cos(yaw)>.86;
 if(full||kFocus==='motor'){
  for(let n=2;n<=9;n++){
   const point=byWire('signal'+n).anchor;
   pick(point,Math.max(14,scale*12),{pin:n});
   const dir=n===2||n===3||n===8||n===9?1:-1;
   pick(n%2?[point[0],point[1]-dir*11,point[2]-3]:[point[0]*.876,point[1]+dir*6,point[2]+14],Math.max(12,scale*10),{pin:n})
  }
 }
 if(full){pick([217,13,11],Math.max(25,scale*57),{dest:'board'})}
 if(kFocus==='board'){
  for(let n=2;n<=9;n++)pick(sockets['D'+n],Math.max(9,scale*2.7),{pin:n,hole:true})
 }
 tag('#k-motor',q,!kAll&&(full||kFocus==='motor'),16);
 const free=['plus','minus'].includes(kLead);
 tag('#k-hole',free?byWire(kLead+kPin).end:selected.end,(full||kFocus==='board')&&!kAll,16);
 tag('#k-front',[0,83,56],full&&top,16);
 for(const [i,role] of ['signal','plus','minus'].entries()){
  const pos=[96,54-11.4*(kPin-2)+(1-i)*2.65,62-2.7*(kPin-2)+.55];
  tag('#p-'+role,pos,kFocus==='plug'&&top&&want.includes(role)&&zoom>.88,20)
 }

 if(kPath){
  const {pts,lengths,t0}=kPath,dt=(time-t0)/3500;
  let d=lengths[lengths.length-1]*Math.max(0,Math.min(dt,1));
  let i=1;while(i<lengths.length-1&&lengths[i]<d)i++;
  const f=(d-lengths[i-1])/(lengths[i]-lengths[i-1]||1);
  tag('#k-punkt',pts[i].map((v,j)=>v*f+pts[i-1][j]*(1-f)),true,2);
  if(dt>=1.15){kPath=null;labelsK()}redraw();
 }else $('#k-punkt').hidden=true
}
prepK();

function drawPiece(cam,w,h){
 const part=solo.part;
 const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
 for(const pt of part.coords){
  for(let i=0;i<3;i++){
   const k=cam[i]*pt[0]+cam[i+3]*pt[1]+cam[i+6]*pt[2];
   if(k<lo[i])lo[i]=k;if(k>hi[i])hi[i]=k;
  }
 }
 const mid=lo.map((x,i)=>(x+hi[i])/2),scale=.81*Math.min(w/(hi[0]-lo[0]),h/(hi[1]-lo[1]))*zoom;
 const shift=[0,1,49].map((x,i)=>x-cam[3*i]*mid[0]-cam[3*i+1]*mid[1]-cam[3*i+2]*mid[2]);
 gl.uniformMatrix3fv(uniforms.cam,false,cam);gl.uniform3f(uniforms.scale,2*scale/w,2*scale/h,-1/300);
 paint(part,id,shift,1,part.rawLength);
}
function paint(part,m,off,opacity,length){
 gl.uniformMatrix3fv(uniforms.rot,false,m);gl.uniform3fv(uniforms.shift,off);gl.uniform1f(uniforms.focus,opacity);
 gl.bindBuffer(gl.ARRAY_BUFFER,part.buf);
 for(const [idx,n] of ['p','n','col'].entries()){let t=gl.getAttribLocation(program,n);gl.enableVertexAttribArray(t);gl.vertexAttribPointer(t,3,gl.FLOAT,false,36,idx*12)}
 gl.drawArrays(gl.TRIANGLES,0,length);
}
function redraw(){if(!gl)return;if(!raf)raf=requestAnimationFrame(draw)}
function draw(time){
 raf=0;if(!meshes.length)return;labels();
 let ratio=Math.min(2,window.devicePixelRatio||1),w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
 gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 if(run&&!solo){if(last)frame=(frame+Math.min(70,time-last)/720)%6;last=time}
 const [sw,la,lb,phase]=run?pose(frame):[0,0,0,0];
 if(run&&!solo)label.textContent=['1/6 · VR und HL anheben','2/6 · Vorschwingen','3/6 · VR und HL absetzen','4/6 · VL und HR anheben','5/6 · Zurückschwingen','6/6 · VL und HR absetzen'][phase];
 const a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(pitch),s=Math.sin(pitch);
 const cam=[a,-b*s,b*c,b,a*s,-a*c,0,c,s],r=ex/100;
 if(solo){drawPiece(cam,w,h);return}
 if(kMode&&sOn){extrasDraw(cam,w,h,time);return}
 if(kMode){drawWires(cam,w,h,time);return}
 const size=Math.min(w/(276+r*157),h/(222+Math.max(0,Math.abs(s)-.38)*(55+95*Math.abs(b))+r*(109+Math.abs(s)*91)))*zoom;
 gl.uniformMatrix3fv(uniforms.cam,false,cam);gl.uniform3f(uniforms.scale,2*size/w,2*size/h,-1/300);
 for(const part of meshes){if(level && part.level>level)continue;
  let m=id,off=part.delta.map(v=>v*r);
  if(part.motion){
   const A=part.slot==='vr'||part.slot==='hl',phi=neutral?17.5*d*part.side*part.front:-part.side*(A?1:-1)*8.5*d*sw;
   const hip=turn([0,0,1],phi),p=part.axis;
   m=hip;
   off=mul(m,p).map((v,i)=>off[i]+p[i]-v);
   if(part.motion==='foot'&&run){
    const ankle=part.ankle,foot=turn(part.ax,-(A?la:lb)*10*d);
    m=combine(hip,foot);
    const old=mul(hip,ankle),now=mul(m,ankle);
    off=off.map((v,i)=>v+old[i]-now[i]);
   }
  }
  paint(part,m,off,choose && part.id!==choose ? .13 : 1,part.len);
 }
 $('#ecken').hidden=!(pitch>1.41 && Math.cos(yaw)<-.985 && zoom<=1.17);
 $('#schatten').style.cssText='opacity:'+Math.max(0,Math.sin(pitch)*.52*(1-r))+';width:'+size*240+'px;height:'+size*Math.abs(s)*172+'px;top:'+(h/2+size*c*48)+'px';
 $('#nadel').style.transform='rotate('+Math.atan2(-b,-a*s)+'rad)';
 if(run)redraw();
}
async function init(){
 try{
  programStart();const inline=$('#offline-daten');
  const bytes=inline?Uint8Array.from(atob(inline.textContent.trim()),c=>c.charCodeAt(0)).buffer:await fetch('Otto_Quad.glb?v=kit-5').then(r=>r.arrayBuffer());
  decode(bytes);window.modellBereit=true;new ResizeObserver(redraw).observe(canvas);redraw();
 }catch(e){console.error(e);fallback()}
}
init();
})();
