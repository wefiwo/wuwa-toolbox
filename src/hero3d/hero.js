import {WebGLRenderer,Scene,PerspectiveCamera,BufferGeometry,BufferAttribute,ShaderMaterial,Mesh,LineSegments,LineLoop,Points,MeshBasicMaterial,Group,CylinderGeometry,EdgesGeometry,LineBasicMaterial,Color,Vector2,Vector3,Raycaster,Plane,AdditiveBlending,DynamicDrawUsage,SpriteMaterial,Sprite,CanvasTexture,Fog,NoToneMapping,SRGBColorSpace} from 'three'
import wasmB64 from './field.wasm'
const BG=0x0b0b0d,NX=168,NZ=96,D=.118,W=(NX-1)*D,H=(NZ-1)*D
// 海面計算：C++ 編成的 WebAssembly；瀏覽器不支援時改用同一套算式的 JS 版
async function field(){
 try{const {instance:{exports:e}}=await WebAssembly.instantiate(wasmB64);const n=e.nx()*e.nz();return {h:new Float32Array(e.memory.buffer,e.heights(),n),g:new Float32Array(e.memory.buffer,e.glows(),n),step:e.step,poke:e.poke,kind:'wasm'}}
 catch{
  const n=NX*NZ;let c=new Float32Array(n),p=new Float32Array(n),q=new Float32Array(n);const h=new Float32Array(n),g=new Float32Array(n)
  return {h,g,kind:'js',poke(x,z,r,a){for(let j=Math.max(1,z-2*r|0);j<=Math.min(NZ-2,z+2*r);j++)for(let i=Math.max(1,x-2*r|0);i<=Math.min(NX-2,x+2*r);i++){const d=((i-x)/r)**2+((j-z)/r)**2;if(d<4){const k=1-d*.25;const v=a*k*k*(1-d*.5);c[j*NX+i]+=v;p[j*NX+i]+=v}}},
   step(t,s){for(let j=1;j<NZ-1;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i;q[k]=(c[k]+(c[k]-p[k])*.988+.24*(c[k-1]+c[k+1]+c[k-NX]+c[k+NX]-4*c[k]))*.996}[p,c,q]=[c,q,p];for(let j=0;j<NZ;j++){const z=j*D,a=Math.sin(z*.9+t*.42)*.34,b=z*1.7-t*.55;for(let i=0;i<NX;i++){const x=i*D,k=j*NX+i;h[k]=(a*Math.sin(x*.52-t*.23+a*2)+.19*Math.sin(x*1.25+b)+.08*Math.sin(x*3.1-z*2.2+t*.9))*s+Math.max(-.9,Math.min(.9,c[k]));g[k]=Math.min(1,Math.abs(c[k]))}}}}
 }
}
const glowTex=()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new CanvasTexture(c)}
const seaVert=`attribute float aY;attribute float aG;varying float vH;varying float vG;varying vec3 vP;varying float vD;
void main(){vec3 p=vec3(position.x,aY,position.z);vH=aY;vG=aG;vP=p;vec4 m=modelViewMatrix*vec4(p,1.);vD=-m.z;gl_Position=projectionMatrix*m;}`
const seaFrag=`precision mediump float;varying float vH;varying float vG;varying vec3 vP;varying float vD;uniform vec3 uT[3];uniform vec3 uC[3];uniform float uP[3];uniform vec2 uHalf;uniform float uF;
void main(){float e=smoothstep(uHalf.x,uHalf.x*.62,abs(vP.x))*smoothstep(uHalf.y,uHalf.y*.7,abs(vP.z));
 float crest=smoothstep(.02,.62,vH);vec3 c=mix(vec3(.62,.59,.53),vec3(1.,.87,.62),crest*.85);
 for(int i=0;i<3;i++){float d=distance(vP.xz,uT[i].xz);float l=exp(-d*d*.42)*uP[i];c=mix(c,uC[i]*1.25,clamp(l*.95,0.,.92));}
 c+=vec3(.42,.35,.24)*vG*.8;c=min(c,vec3(1.,.95,.86));
 float f=smoothstep(23.*uF,8.5*uF,vD);gl_FragColor=vec4(c,(.62+.38*crest+vG*.8)*e*f);}`
export async function mount(box,opt){
 const f=await field(),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
 let gl;try{gl=new WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'})}catch{return null}
 gl.toneMapping=NoToneMapping;gl.outputColorSpace=SRGBColorSpace;gl.setClearColor(BG,1)
 const cv=gl.domElement;cv.setAttribute('aria-hidden','true');box.prepend(cv)
 const sc=new Scene,cam=new PerspectiveCamera(32,1,.1,60);sc.fog=new Fog(BG,9,27);const FOG={value:1}
 // 海面
 const xz=new Float32Array(NX*NZ*3);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=(j*NX+i)*3;xz[k]=i*D-W/2;xz[k+2]=j*D-H/2}
 const P=new BufferAttribute(xz,3),Y=new BufferAttribute(new Float32Array(f.h.length),1),G=new BufferAttribute(new Float32Array(f.g.length),1);Y.setUsage(DynamicDrawUsage);G.setUsage(DynamicDrawUsage)
 const tri=[],seg=[];for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*NX+i;if(i<NX-1){seg.push(k,k+1);if(j<NZ-1)tri.push(k,k+NX,k+1,k+1,k+NX,k+NX+1)}}
 const geo=ix=>{const g=new BufferGeometry;g.setAttribute('position',P);g.setAttribute('aY',Y);g.setAttribute('aG',G);g.setIndex(ix);return g}
 const T=opt.towers.map((t,i)=>({...t,i,pos:new Vector3,col:new Color(t.color),pulse:0}))
 const uni={uT:{value:T.map(t=>t.pos)},uC:{value:T.map(t=>t.col)},uP:{value:[1,1,1]},uHalf:{value:new Vector2(W/2,H/2)},uF:{value:1}}
 const skin=new Mesh(geo(tri),new ShaderMaterial({vertexShader:seaVert,fragmentShader:`void main(){gl_FragColor=vec4(${[11,11,13].map(v=>(v/255).toFixed(4)).join()},1.);}`,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}))
 const lines=new LineSegments(geo(seg),new ShaderMaterial({vertexShader:seaVert,fragmentShader:seaFrag,uniforms:uni,transparent:true,depthWrite:false}))
 skin.frustumCulled=lines.frustumCulled=false;lines.renderOrder=2;sc.add(skin,lines)
 // 塔：一整支斜切頂的石碑切成四層，層間留一道發光細縫
 const tex=glowTex(),stone=()=>new ShaderMaterial({uniforms:{c:{value:new Color(1,1,1)},k:{value:0},b:{value:0},f0:FOG},vertexShader:`varying vec3 n;varying vec3 p;varying float d;void main(){n=normalize(normalMatrix*normal);p=position;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`precision mediump float;varying vec3 n;varying vec3 p;varying float d;uniform vec3 c;uniform float k;uniform float b;uniform float f0;void main(){vec3 q=normalize(n);float l=max(dot(q,normalize(vec3(-.72,.35,.6))),0.);float r=pow(1.-abs(q.z),2.4);vec3 s=mix(vec3(.062,.060,.066),vec3(.60,.575,.53)*(.55+.45*smoothstep(-2.,2.,p.x*2.+p.y)),l*l);s+=vec3(.30,.27,.22)*r*.35;float g=smoothstep(b+.34,b,p.y)+smoothstep(b+.55,b+.80,p.y)*.6;s+=c*g*(.26+.45*k);float f=smoothstep(27.*f0,9.*f0,d);gl_FragColor=vec4(mix(vec3(.043,.043,.051),s,f),1.);}`})
 for(const t of T){
  const g=t.g=new Group,mid=t.i===1,HH=mid?3.95:3.0,R0=mid?.47:.41,R1=.66,n=4,gap=.055,fh=(HH-gap*(n-1))/n;t.floors=[];const rad=y=>R0*(1-(1-R1)*y/HH)
  for(let k=0;k<n;k++){
   const y0=k*(fh+gap),ge=new CylinderGeometry(rad(y0+fh),rad(y0),fh,4,1);ge.rotateY(Math.PI/4);ge.scale(1,1,.56);const q=ge.attributes.position
   if(k===n-1)for(let i=0;i<q.count;i++)if(q.getY(i)>0)q.setY(i,q.getY(i)+q.getX(i)*(t.i===1?-1.3:1.3)+.28)
   ge.computeVertexNormals();const fl=ge.toNonIndexed();fl.computeVertexNormals()
   const m=stone();m.uniforms.c.value=t.col;m.uniforms.b.value=-fh/2;const b=new Mesh(fl,m),ed=new LineSegments(new EdgesGeometry(ge,20),new LineBasicMaterial({color:0xe2d5b8,transparent:true,opacity:.3}));b.add(ed);b.userData.t=t;b.userData.y=y0+fh/2-.35;b.position.y=b.userData.y
   g.add(b);const o={b,ed};t.floors.push(o)
   if(k){const rr=rad(y0),slit=new CylinderGeometry(rr*.93,rr*.93,gap*.8,4,1);slit.rotateY(Math.PI/4);slit.scale(1,1,.56);o.slit=new Mesh(slit,new MeshBasicMaterial({color:t.col,transparent:true,opacity:.9,fog:false}));o.slit.position.y=y0-gap/2-.35;o.lamp=new Sprite(new SpriteMaterial({map:tex,color:t.col,transparent:true,opacity:.5,blending:AdditiveBlending,depthWrite:false}));o.lamp.position.y=o.slit.position.y;o.lamp.scale.set(rr*4.6,.55,1);g.add(o.slit,o.lamp)}
  }
  // 繞塔的細環
  const ring=new LineLoop(new BufferGeometry().setFromPoints(Array.from({length:96},(_,i)=>new Vector3(Math.cos(i/96*6.2832)*(R0+.3),0,Math.sin(i/96*6.2832)*(R0+.3)))),new LineBasicMaterial({color:t.col,transparent:true,opacity:.55}));ring.position.y=HH*.62-.35;t.ring=ring;g.add(ring)
  g.visible=!opt.bare;g.rotation.y=[.5,.36,.24][t.i];t.top=HH+.25;sc.add(g)
 }
 // 地平線的霧光
 const haze=new Sprite(new SpriteMaterial({map:tex,color:0x6b5a3c,transparent:true,opacity:.8,blending:AdditiveBlending,depthWrite:false,fog:false}));haze.position.set(0,.9,-7);haze.scale.set(26,7.5,1);haze.renderOrder=-1;haze.visible=!opt.bare;sc.add(haze)
 // 浮塵
 const mN=170,mp=new Float32Array(mN*3),ms=[];for(let i=0;i<mN;i++){mp[i*3]=(Math.random()-.5)*W;mp[i*3+1]=Math.random()*4.6;mp[i*3+2]=(Math.random()-.6)*H;ms.push(.05+Math.random()*.13)}
 const mg=new BufferGeometry;mg.setAttribute('position',new BufferAttribute(mp,3));const motes=new Points(mg,new ShaderMaterial({transparent:true,depthWrite:false,blending:AdditiveBlending,uniforms:{r:{value:1}},vertexShader:`uniform float r;varying float a;void main(){vec4 m=modelViewMatrix*vec4(position,1.);a=smoothstep(18.,6.,-m.z)*smoothstep(4.6,3.,position.y);gl_PointSize=r*15./-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`precision mediump float;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.95,.84,.63,smoothstep(.5,.1,d)*.5*a);}`}));sc.add(motes)
 // 版面
 let w=0,h=0,dpr=Math.min(devicePixelRatio||1,1.75),wide=false;const look=new Vector3
 function size(){
  w=box.clientWidth;h=box.clientHeight;if(!w||!h)return;wide=w>820;uni.uF.value=FOG.value=wide?1.15:1.5;sc.fog.far=wide?31:40;sc.fog.near=wide?10:14;const nar=!wide;gl.setPixelRatio(dpr);gl.setSize(w,h,false);cam.aspect=w/h;cam.fov=nar?38:30
  const gap=nar?Math.min(2.1,w/h*3.5):2.55;T.forEach((t,i)=>{t.pos.set((i-1)*gap,0,i===1?-1.25:.1);t.g.position.copy(t.pos)})
  if(wide)cam.setViewOffset(w,h,-w*.17,-h*.035,w,h);else cam.setViewOffset(w,h,0,-h*.225,w,h)
  motes.material.uniforms.r.value=dpr;cam.updateProjectionMatrix()
 }
 const ro=new ResizeObserver(()=>{size();if(calm||!on)paint(0)});ro.observe(box)
 // 標籤跟著塔走
 const v=new Vector3;function labels(){for(const t of T){if(!t.el)continue;v.set(t.pos.x,t.top+.12,t.pos.z).project(cam);t.el.style.transform=`translate(-50%,-100%) translate(${((v.x+1)/2*w).toFixed(1)}px,${((1-v.y)/2*h).toFixed(1)}px)`;t.el.style.opacity=1}}
 // 互動
 const ray=new Raycaster,pl=new Plane(new Vector3(0,1,0),0),hit=new Vector3,ptr=new Vector2;let px=0,py=0,lastX=0,lastZ=0,hover=null
 const cell=p=>[(p.x+W/2)/D,(p.z+H/2)/D]
 const at=e=>{const r=cv.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(ptr,cam);return ray}
 const over=()=>{if(opt.bare)return null;const o=ray.intersectObjects(T.flatMap(t=>t.floors.map(q=>q.b)),false)[0];return o?o.object.userData.t:null}
 function move(e){px=(e.clientX/innerWidth-.5)*2;py=(e.clientY/innerHeight-.5)*2;if(!on)return;at(e);const o=e.pointerType==='touch'?null:over();if(o!==hover){hover=o;cv.style.cursor=o?'pointer':'';T.forEach(t=>t.el?.classList.toggle('on',t===o))}
  if(ray.ray.intersectPlane(pl,hit)){const [x,z]=cell(hit),d=Math.hypot(x-lastX,z-lastZ);if(d>1.2&&x>3&&x<NX-3&&z>3&&z<NZ-3){f.poke(x,z,2.6,Math.min(.3,.05+d*.02));lastX=x;lastZ=z}}}
 function tap(e){at(e);const o=over();if(o){opt.onPick?.(o.i);return}if(ray.ray.intersectPlane(pl,hit)){const [x,z]=cell(hit);f.poke(x,z,4.2,1)}}
 cv.addEventListener('pointermove',move,{passive:true});cv.addEventListener('click',tap)
 // 主迴圈：離開畫面或切到背景就停
 let on=false,raf=0,t0=0,time=8,acc=0,beat=0,slow=0,frames=0
 for(let i=0;i<40;i++)f.step(time,1)
 function paint(dt){
  Y.array.set(f.h);G.array.set(f.g);Y.needsUpdate=G.needsUpdate=true
  for(const t of T){t.pulse=Math.max(0,t.pulse-dt*.55);const k=Math.max(t.pulse,hover===t?1:0);uni.uP.value[t.i]=.85+.15*k
   t.floors.forEach((q,i)=>{const o=(hover===t?.07:0)*i;q.b.position.y+=(q.b.userData.y+o-q.b.position.y)*Math.min(1,dt*7+(dt?0:1));q.b.material.uniforms.k.value=k;q.ed.material.opacity=.5+.4*k;if(q.slit){q.slit.position.y=q.b.position.y-(q.b.userData.y-(q.slit.y0??=q.slit.position.y))-o*.5/Math.max(i,1);q.lamp.position.y=q.slit.position.y;q.slit.material.opacity=.85+.15*k;q.lamp.material.opacity=.55+.4*k}})
   t.ring.rotation.set(.34+Math.sin(time*.5+t.i)*.1,time*.3,Math.cos(time*.4+t.i*2)*.1);t.ring.material.opacity=.42+.5*k}
  const a=Math.sin(time*.06)*.16+px*.10,R=wide?12.9:15.2;cam.position.set(Math.sin(a)*R,(wide?3.3:4.4)-py*.18,Math.cos(a)*R);look.set(0,wide?1.35:1.25,0);cam.lookAt(look);cam.updateMatrixWorld()
  gl.render(sc,cam);labels()
 }
 function loop(now){raf=requestAnimationFrame(loop);const dt=Math.min(.05,(now-t0)/1000);t0=now;acc+=dt;if(acc<(wide?.013:.021))return;const st=acc;acc=0;time+=st;f.step(time,1)
  beat+=st;if(beat>2.7){beat=0;const t=T[Math.random()*3|0];t.pulse=1;const [x,z]=cell(t.pos);f.poke(x,z,5.2,.7)}
  for(let i=0;i<mN;i++){mp[i*3+1]+=ms[i]*st;if(mp[i*3+1]>4.6)mp[i*3+1]=0}mg.attributes.position.needsUpdate=true
  paint(st);frames++;slow+=st;if(frames===50){if(slow/50>.034&&dpr>1){dpr=Math.max(1,dpr-.4);size()}frames=0;slow=0}}
 const play=y=>{if(y===on)return;on=y;cancelAnimationFrame(raf);if(on){t0=performance.now();raf=requestAnimationFrame(loop)}}
 let seen=true;const sync=()=>play(!calm&&seen&&!document.hidden&&box.offsetParent!==null)
 const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;sync()});io.observe(box);document.addEventListener('visibilitychange',sync);addEventListener('hashchange',()=>setTimeout(sync,30))
 size();paint(0);sync()
 return {kind:f.kind,bind(i,el){T[i].el=el;labels()},color(i,c){T[i].col.set(c)},state:()=>({on,dpr,w,h,tri:gl.info.render.triangles,calls:gl.info.render.calls})}
}
window.WuHero={mount}
