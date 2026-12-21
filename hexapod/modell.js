/* Eigener glTF-Betrachter für die Otto-Baugruppen. Koordinaten im Modell in mm.
   Die Kinematik stellt die sechs Phasen am aufgebockten Modell dar. */
(()=>{
"use strict";
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const canvas=$('#otto'), holder=$('#buehne'), label=$('#ausgabe'), d=Math.PI/180;
const stageNames=['Gesamtmodell','Rumpf','Hüftservos','Rumpfstifte','Hüften','Fußservos und Stifte','Beine','Kopf und Sensor'];
let solo=null,memory=null,neutral=false;let yaw=32*d,pitch=20*d,zoom=1,ex=0,level=0,choose='',run=false,raf=0,frame=0,last=0;
const fallback=()=>{window.ansicht=null;window.modellBereit=false;$$('[data-stufe]').forEach(x=>x.hidden=true);canvas.hidden=true;$('#ersatz').hidden=false;holder.classList.add('ersatz');$('#werkzeuge').hidden=true;label.textContent='Ansicht ohne WebGL · 3D-Datei über „Modell“ öffnen.';};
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
$('#reset').onclick=()=>{if(solo)return view(solo.y,solo.p);fresh();view(32,20)};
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
canvas.onpointerup=canvas.onpointercancel=e=>{points.delete(e.pointerId)};
canvas.onwheel=e=>{if(!e.ctrlKey && document.activeElement!==canvas)return;e.preventDefault();zoomBy(Math.exp(-e.deltaY*.0018))};
canvas.onkeydown=e=>{
 let a=e.key;if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','+','-','Home','0'].includes(a))return;
 e.preventDefault();if(a==='+'||a==='-')zoomBy(a==='+'?1.12:1/1.12);
 else if(a==='Home'||a==='0')$('#reset').click();
 else {yaw+=(a==='ArrowLeft'?1:a==='ArrowRight'?-1:0)*.13;pitch=Math.max(-1.57,Math.min(1.57,pitch+(a==='ArrowDown'?-1:a==='ArrowUp'?1:0)*.13));redraw()}
};
$$('[data-stufe]').forEach(x=>x.onclick=()=>{fresh();level=layer.value=+x.dataset.stufe;ex=expl.value=Number(x.dataset.ex||0);if(x.dataset.teil)choose=select.value=x.dataset.teil;
 if(x.dataset.mitte==='1'){neutral=true;$('#neutral').setAttribute('aria-pressed','true');}
 view(+(x.dataset.yaw||36),+(x.dataset.pitch||30));$('#modell').scrollIntoView({block:'start'});});
window.ansicht=(k,y,p,offset=0)=>{if(!gl)return;fresh();level=k;layer.value=k||7;ex=expl.value=offset;view(y,p)};
if(!gl){fallback();return}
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
function decode(b){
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
  let e=node.extras;meshes.push({...e,buf,coords,rawLength,len:list.length/9});select.add(new Option(e.label,e.id));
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
 solo=null;$('#modell').prepend(holder);({yaw,pitch,zoom}=memory);memory=null;last=0;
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
 const size=Math.min(w/(276+r*157),h/(211+Math.max(0,Math.abs(s)-.38)*(55+95*Math.abs(b))+r*(109+Math.abs(s)*91)))*zoom;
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
  const bytes=inline?Uint8Array.from(atob(inline.textContent.trim()),c=>c.charCodeAt(0)).buffer:await fetch('Otto_Quad.glb').then(r=>r.arrayBuffer());
  decode(bytes);window.modellBereit=true;new ResizeObserver(redraw).observe(canvas);redraw();
 }catch(e){console.error(e);fallback()}
}
init();
})();
