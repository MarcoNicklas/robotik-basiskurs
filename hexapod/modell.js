/* Eigener glTF-Betrachter für die Penny-Baugruppen. Koordinaten im Modell in mm.
   Die Kinematik stellt die vier Phasen am aufgebockten Modell dar. */
(()=>{
"use strict";
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const canvas=$('#penny'), holder=$('#buehne'), label=$('#ausgabe'), d=Math.PI/180;
const stageNames=['Gesamtmodell','Grundplatte','Kopf, Halter und Kippservo','Mittleres Beinpaar','Hintere Servos','Hinterbeine','Vorderbeine','Schubstangen'];
let yaw=36*d,pitch=26*d,zoom=1,ex=0,level=0,choose='',run=false,raf=0,frame=0,last=0;
const fallback=()=>{canvas.hidden=true;$('#ersatz').hidden=false;holder.classList.add('ersatz');$('#werkzeuge').hidden=true;label.textContent='Ansicht ohne WebGL · 3D-Datei über „Modell“ öffnen.';};
const gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true});
const layer=$('#teile'),expl=$('#gesprengt'),play=$('#gang'),select=$('#gruppe');
const zoomBy=n=>{zoom=Math.min(3.1,Math.max(.55,zoom*n));redraw()};
const fresh=()=>{choose=select.value='';layer.value='7';level=0;ex=expl.value=0;stop();};
function stop(){run=false;frame=0;play.setAttribute('aria-pressed','false');$('#lauftext').textContent='Gang zeigen';}
function view(a,e){yaw=a*d;pitch=e*d;zoom=1;redraw()}
function labels(){
 $('#stufe').textContent=level?level+'/7 · '+stageNames[level]:'Alle Baugruppen';
 $('#anteil').textContent=ex+' %';
 if(!run)label.textContent=choose?select.selectedOptions[0].textContent:(level?stageNames[level]:ex>0?'Explosionsansicht':'Penny #3 · Gesamtes Modell');
}
layer.oninput=()=>{stop();level=+layer.value;choose=select.value='';redraw()};
expl.oninput=()=>{stop();ex=+expl.value;redraw()};
select.onchange=()=>{stop();level=0;layer.value=7;choose=select.value;redraw()};
$('#reset').onclick=()=>{fresh();view(36,26)};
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
$$('[data-stufe]').forEach(x=>x.onclick=()=>{fresh();level=layer.value=+x.dataset.stufe;ex=expl.value=Number(x.dataset.ex||0);if(x.dataset.teil)choose=select.value=x.dataset.teil;view(+(x.dataset.yaw||36),+(x.dataset.pitch||30));$('#modell').scrollIntoView({block:'start'});});
window.ansicht=(k,y,p,offset=0)=>{if(!gl)return;fresh();level=k;layer.value=k||7;ex=expl.value=offset;view(y,p)};
if(!gl){fallback();return}
let meshes=[],program,uniforms={};
function programStart(){
 const vs='attribute vec3 p,n,col; uniform mat3 cam,rot; uniform vec3 shift,scale;uniform float focus; varying vec3 c; void main(){vec3 v=rot*p+shift; vec3 no=rot*n;vec3 cn=cam*no; gl_Position=vec4((cam*(v-vec3(0.,60.,32.)))*scale,1.);float key=max(dot(no,normalize(vec3(-.44,-.58,.81))),0.); float rim=max(dot(no,normalize(vec3(.71,.46,.54))),0.);float light=.65+.16*no.z+.32*key+.19*rim+.16*max(cn.z,0.);float spec=pow(max(0.,dot(cn,normalize(vec3(-.45,.53,.76)))),28.);c=mix(vec3(.75,.80,.83)*(.75+.25*light),col*light+.21*spec+.045*pow(max(0.,1.-abs(cn.z)),4.),focus);}';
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
  let list=[];
  for(const pr of j.meshes[node.mesh].primitives){
   const f=read(pr.indices),p=read(pr.attributes.POSITION),color=j.materials[pr.material].pbrMetallicRoughness.baseColorFactor.slice(0,3).map(v=>Math.pow(v,1/2.2));
   const at=i=>[p[i*3]*1000,60-p[i*3+2]*1000,p[i*3+1]*1000];
   for(let i=0;i<f.length;i+=3){let a=at(f[i]),b=at(f[i+1]),c=at(f[i+2]),u=b.map((v,i)=>v-a[i]),w=c.map((v,i)=>v-a[i]);
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n);if(l<1e-8)continue;n=n.map(t=>t/l);
    for(const pos of [a,b,c])list.push(...pos,...n,...color)
   }
  }
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(list),gl.STATIC_DRAW);
  let e=node.extras;meshes.push({...e,buf,len:list.length/9});const filename={hL:'BackRightLeg',hR:'BackLeftLeg',vL:'FrontLeftLeg',vR:'FrontRightLeg',basis:'Chassis',kopf:'Head',bracket:'FrontServoMount',mitte:'CenterLegs',stangeL:'LegPushRodFinal',stangeR:'LegPushRodFinal'}[e.id];select.add(new Option(e.label+(filename?' · '+filename:''),e.id));
 }
}
const mul=(m,p)=>[0,1,2].map(i=>m[i]*p[0]+m[i+3]*p[1]+m[i+6]*p[2]);
const id=[1,0,0,0,1,0,0,0,1];
function pose(t){
 let f=Math.floor(t)%4,k=t%1;k=k*k*(3-2*k);
 let arr=[[1,1],[-1,1],[-1,-1],[1,-1],[1,1]];
 const lerp=i=>arr[f][i]+(arr[f+1][i]-arr[f][i])*k;
 return [9*d*lerp(0),-6*d*lerp(1),f];
}
function redraw(){if(!raf)raf=requestAnimationFrame(draw)}
function draw(time){
 raf=0;if(!meshes.length)return;labels();
 let ratio=Math.min(2,window.devicePixelRatio||1),w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
 gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 if(run){if(last)frame=(frame+Math.min(70,time-last)/1050)%4;last=time}
 let [bend,tilt,phase]=run?pose(frame):[0,0,0];
 if(run)label.textContent=['1/4 · Beine schwenken','2/4 · Gewicht verlagern','3/4 · Beine zurückschwenken','4/4 · Gewicht verlagern'][phase];
 const a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(pitch),s=Math.sin(pitch);
 const cam=[a,-b*s,b*c,b,a*s,-a*c,0,c,s],r=ex/100;
 const size=Math.min(w/(208+r*105),h/(158+r*91))*zoom;
 gl.uniformMatrix3fv(uniforms.cam,false,cam);gl.uniform3f(uniforms.scale,2*size/w,2*size/h,-1/300);
 let ct=Math.cos(bend),st=Math.sin(bend),cm=Math.cos(tilt),sm=Math.sin(tilt);
 const side=[ct,st,0,-st,ct,0,0,0,1],middle=[cm,0,-sm,0,1,0,sm,0,cm];
 for(const part of meshes){if(level && part.level>level)continue;
  const m=part.motion==='drehen'?side:part.motion==='kippen'?middle:id;
  let p=part.axis,off=mul(m,p).map((v,i)=>p[i]-v+part.delta[i]*r);
  if(part.motion==='schieben'){let arm=22.8*Math.sign(p[0]);off[0]+=(ct-1)*arm;off[1]+=st*arm}
  gl.uniformMatrix3fv(uniforms.rot,false,m);gl.uniform3fv(uniforms.shift,off);gl.uniform1f(uniforms.focus,choose && part.id!==choose ? .13 : 1);
  gl.bindBuffer(gl.ARRAY_BUFFER,part.buf);
  for(const [idx,n] of ['p','n','col'].entries()){let t=gl.getAttribLocation(program,n);gl.enableVertexAttribArray(t);gl.vertexAttribPointer(t,3,gl.FLOAT,false,36,idx*12)}
  gl.drawArrays(gl.TRIANGLES,0,part.len);
 }
 $('#schatten').style.cssText='opacity:'+Math.max(0,Math.sin(pitch)*.52*(1-r))+';width:'+size*150+'px;height:'+size*Math.abs(s)*118+'px;top:'+(h/2+size*c*31)+'px';
 $('#nadel').style.transform='rotate('+Math.atan2(-b,-a*s)+'rad)';
 if(run)redraw();
}
async function init(){
 try{
  programStart();const inline=$('#offline-daten');
  const bytes=inline?Uint8Array.from(atob(inline.textContent.trim()),c=>c.charCodeAt(0)).buffer:await fetch('Penny.glb').then(r=>r.arrayBuffer());
  decode(bytes);new ResizeObserver(redraw).observe(canvas);redraw();
 }catch(e){console.error(e);fallback()}
}
init();
})();
