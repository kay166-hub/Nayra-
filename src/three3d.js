/* ---------- 3D (Three.js r128, open source) ---------- */
const col3=hex=>new THREE.Color(hex).convertSRGBToLinear();
let _gl;const webgl=()=>{if(_gl!==undefined)return _gl;try{const c=document.createElement('canvas');_gl=!!(typeof THREE!=='undefined'&&(c.getContext('webgl2')||c.getContext('webgl')))}catch(e){_gl=false}return _gl};
const _P={};const path2d=id=>_P[id]||(_P[id]=new Path2D(document.getElementById(id).getAttribute('d')));
const drawMark=(x,cx,cy,hh,c)=>{const s=hh/937;x.save();x.translate(cx-798*s/2,cy-hh/2);x.scale(s,s);x.translate(-497,-4);x.fillStyle=c;x.fill(path2d('p-mark'));x.restore()};
const drawWord=(x,cx,cy,wd,c)=>{const s=wd/1755;x.save();x.translate(cx-wd/2,cy-380*s/2);x.scale(s,s);x.translate(-4,-62);x.fillStyle=c;x.fill(path2d('p-word'));x.restore()};
const drawFull=(x,cx,cy,wd,c)=>{const s=wd/1763;x.save();x.translate(cx-wd/2,cy-1439*s/2);x.scale(s,s);x.translate(0,-4);x.fillStyle=c;x.fill(path2d('p-mark'));x.translate(0,1001);x.fill(path2d('p-word'));x.restore()};
function tex(w,hh,draw){const c=document.createElement('canvas');c.width=w;c.height=hh;draw(c.getContext('2d'),w,hh);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
const txt=(x,t,c,font,cx,cy,sp=0)=>{x.fillStyle=c;x.font=font;x.textAlign='center';x.textBaseline='middle';if('letterSpacing' in x)x.letterSpacing=sp+'px';x.fillText(t,cx,cy)};
const glass=c=>new THREE.MeshPhysicalMaterial({color:col3(c),roughness:.26,metalness:.05,clearcoat:1,clearcoatRoughness:.1});
const solid=(c,r=.5,m=0)=>new THREE.MeshStandardMaterial({color:col3(c),roughness:r,metalness:m});
function lathe(r,hh,rc,mat){const p=[new THREE.Vector2(0,0),new THREE.Vector2(r-rc,0)],n=8;for(let i=1;i<=n;i++){const a=-Math.PI/2+Math.PI/2*i/n;p.push(new THREE.Vector2(r-rc+rc*Math.cos(a),rc+rc*Math.sin(a)))}
  for(let i=0;i<=n;i++){const a=Math.PI/2*i/n;p.push(new THREE.Vector2(r-rc+rc*Math.cos(a),hh-rc+rc*Math.sin(a)))}p.push(new THREE.Vector2(0,hh));return new THREE.Mesh(new THREE.LatheGeometry(p,64),mat)}
function band(r,hh,L,y,t,name,size){const W=512,H=Math.round(512*hh/(r*L));const m=tex(W,H,(x,w,h)=>{x.fillStyle=t.label;x.fillRect(0,0,w,h);x.strokeStyle=t.ink+'55';x.lineWidth=3;x.strokeRect(8,8,w-16,h-16);drawMark(x,w/2,h*.3,h*.38,t.ink);txt(x,name,t.ink,`${Math.round(h*.075)}px Marcellus,"Times New Roman",serif`,w/2,h*.64,3);txt(x,size,t.ink,`${Math.round(h*.06)}px Manrope,sans-serif`,w/2,h*.75,1)});
  const me=new THREE.Mesh(new THREE.CylinderGeometry(r+.005,r+.005,hh,72,1,true,-L/2,L),new THREE.MeshStandardMaterial({map:m,roughness:.55}));me.position.y=y;return me}
const cyl=(r1,r2,hh,mat,y)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,hh,48),mat);m.position.y=y;return m};
const B={
  serum(t){const g=new THREE.Group(),b=lathe(.6,1.5,.14,glass(t.body));b.position.y=-1;g.add(b,cyl(.36,.4,.2,solid(t.cap,.45,.1),.6));
    const bl=new THREE.Mesh(new THREE.SphereGeometry(.3,32,24),solid(t.cap,.5));bl.scale.set(1,1.5,1);bl.position.y=.98;g.add(bl,band(.6,.9,1.7,-.35,t,'SÉRUM AURA','30 ml'));return g},
  jar(t){const g=new THREE.Group(),b=lathe(.95,.8,.18,glass(t.body)),lid=lathe(.99,.42,.1,solid(t.cap,.4,.1));lid.position.y=.78;g.add(b,lid);
    const top=new THREE.Mesh(new THREE.CircleGeometry(.8,64),new THREE.MeshStandardMaterial({map:tex(512,512,(x,w,h)=>{x.fillStyle=t.cap;x.fillRect(0,0,w,h);drawMark(x,w/2,h*.4,h*.42,t.on);drawWord(x,w/2,h*.76,w*.5,t.on)}),roughness:.5}));top.rotation.x=-Math.PI/2;top.position.y=1.202;g.add(top,band(.95,.5,1.9,.4,t,'CRÈME LUMIÈRE','50 ml'));return g},
  mist(t){const g=new THREE.Group(),b=lathe(.62,1.7,.3,glass(t.body));b.position.y=-1;const m=solid(t.cap,.4,.1);
    const head=new THREE.Mesh(new THREE.BoxGeometry(.6,.15,.26),m);head.position.set(.14,1.55,0);g.add(b,cyl(.22,.22,.25,m,.82),cyl(.3,.3,.35,m,1.1),cyl(.07,.07,.3,m,1.4),head,band(.62,1,1.6,-.3,t,'BRUME ROSE','100 ml'));return g},
  lip(t){const g=new THREE.Group(),b=lathe(.32,1.3,.1,solid(t.body,.35,.05));b.position.y=-1;const c=lathe(.36,1.05,.14,solid(t.cap,.4,.1));c.position.y=.3;g.add(b,c,band(.32,.6,1.7,-.45,t,'VELOURS','8 ml'));return g},
  box(t){const g=new THREE.Group(),s=new THREE.MeshStandardMaterial({color:col3(t.body),roughness:.55}),f=new THREE.MeshStandardMaterial({map:tex(512,800,(x,w,h)=>{x.fillStyle=t.body;x.fillRect(0,0,w,h);drawFull(x,w/2,h*.4,w*.62,t.on);txt(x,'COFFRET RITUEL',t.on,'34px Marcellus,"Times New Roman",serif',w/2,h*.74,4);txt(x,'Brume · Sérum · Crème',t.on,'26px Manrope,sans-serif',w/2,h*.8,1)}),roughness:.5});
    g.add(new THREE.Mesh(new THREE.BoxGeometry(1.3,2,.82),[s,s,s,s,f,s]));return g}
};
function norm(g,H=2){const b=new THREE.Box3().setFromObject(g),sz=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3()),w=new THREE.Group();g.position.sub(c);w.add(g);w.scale.setScalar(H/Math.max(sz.x,sz.y,sz.z));return w}
function starTex(){return tex(64,64,(x,w,h)=>{x.fillStyle='#fff';x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,r=i%2?5:30;x.lineTo(w/2+r*Math.cos(a),h/2+r*Math.sin(a))}x.closePath();x.fill()})}

/* produits photo (PNG/WebP détourés) : plans qui font face à la caméra, texture chargée à la demande */
function bill(id,onLoad){const m=IMG[id],t=new THREE.TextureLoader().load('photos/'+id+'.webp',onLoad);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;
  const me=new THREE.Mesh(new THREE.PlaneGeometry(m.w/m.h,1),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));const g=new THREE.Group();g.add(me);return g}
function create3D(el,{items,mode,onPick,still,sparkles}){
  const hero=mode==='hero',reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));renderer.outputEncoding=THREE.sRGBEncoding;
  const cv=renderer.domElement;cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;'+(still?'pointer-events:none':'cursor:grab');el.appendChild(cv);
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(hero?34:30,1,.1,60);cam.position.set(0,hero?.2:.9,hero?10:8.6);
  scene.add(new THREE.AmbientLight(0xffffff,.32),new THREE.HemisphereLight(0xfff0e0,0x8a4a30,.3));
  const key=new THREE.DirectionalLight(0xfff1de,.62);key.position.set(3,5,6);const rim=new THREE.DirectionalLight(0xffb88c,.4);rim.position.set(-5,2,-3);const fill=new THREE.PointLight(0xffe6c8,.12,30);fill.position.set(-4,-1,6);scene.add(key,rim,fill);
  const root=new THREE.Group();scene.add(root);
  let redraw=()=>{};
  const hs=items.map((it,i)=>{const img=it.img||CUT[it.kind],m=img?norm(bill(img,()=>redraw()),2):norm(B[it.kind](TH[it.th]),2),hd=new THREE.Group(),sc0=it.scale||(img&&!hero?1.45:1);hd.add(m);hd.position.set(...it.pos);hd.scale.setScalar(sc0);hd.userData={id:it.id,base:it.pos[1],ph:i*1.9,s:sc0,m,bb:!!img};root.add(hd);return hd});
  let spk;if(sparkles){const n=40,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=(Math.random()-.5)*7;pos[i*3+1]=(Math.random()-.5)*6;pos[i*3+2]=(Math.random()-.5)*3-1}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));spk=new THREE.Points(g,new THREE.PointsMaterial({map:starTex(),size:.2,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:0xffe2b0}));scene.add(spk)}
  if(!hero){const sh=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.2),new THREE.MeshBasicMaterial({map:tex(128,128,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}),transparent:true,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=-1.15;scene.add(sh)}
  const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();let hover=null,drag=null,vel=0,mx=0,my=0,raf=0,vis=true,t0=performance.now();
  const size=()=>{const w=el.clientWidth||300,h=el.clientHeight||300;renderer.setSize(w,h,false);cam.aspect=w/h;if(!hero&&w/h<.8)cam.position.z=8.6*(.8/(w/h))**.6;cam.updateProjectionMatrix()};
  const hit=e=>{const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(ndc,cam);const o=ray.intersectObjects(hs,true)[0];if(!o)return null;let n=o.object;while(n&&!hs.includes(n))n=n.parent;return n};
  const draw=()=>renderer.render(scene,cam);redraw=draw;
  const frame=now=>{raf=requestAnimationFrame(frame);const t=(now-t0)/1000;
    hs.forEach(hd=>{const u=hd.userData;hd.position.y=u.base+(hero?Math.sin(t*1.1+u.ph)*.12:0);const s=u.s*(hd===hover?1.08:1);hd.scale.x+=(s-hd.scale.x)*.12;hd.scale.setScalar(hd.scale.x);if(u.bb){hd.rotation.y=-root.rotation.y;u.m.rotation.y=hero?Math.sin(t*.6+u.ph)*.32:Math.sin(root.rotation.y)*.55}else if(hero)u.m.rotation.y=Math.sin(t*.6+u.ph)*.55});
    if(!drag){if(hero)root.rotation.y+=(0-root.rotation.y)*.04+vel;else root.rotation.y+=.008+vel;vel*=.94;root.rotation.x*=.94}
    cam.position.x+=(mx*(hero?.9:.3)-cam.position.x)*.05;cam.position.y+=((hero?.2:.9)-my*.5-cam.position.y)*.05;cam.lookAt(0,0,0);if(spk)spk.rotation.y=t*.05;draw()};
  const start=()=>{if(!raf&&vis&&!reduce&&!document.hidden)raf=requestAnimationFrame(frame)},stop=()=>{cancelAnimationFrame(raf);raf=0};
  const down=e=>{drag={x:e.clientX,y:e.clientY,moved:0};cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'};
  const move=e=>{if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;drag.moved+=Math.abs(dx)+Math.abs(dy);root.rotation.y+=dx*.012;vel=dx*.0015;root.rotation.x=Math.max(-.5,Math.min(.5,root.rotation.x+dy*.005));if(reduce)draw()}else{const n=hit(e);hover=n;cv.style.cursor=n&&onPick?'pointer':'grab'}};
  const up=e=>{const was=drag;drag=null;cv.style.cursor='grab';if(was&&was.moved<6&&onPick){const n=hit(e);n&&onPick(n.userData.id)}};
  const gm=e=>{const r=el.getBoundingClientRect();mx=Math.max(-.5,Math.min(.5,(e.clientX-r.left)/r.width-.5));my=Math.max(-.5,Math.min(.5,(e.clientY-r.top)/r.height-.5))};
  if(!still){cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>{hover=null})}
  addEventListener('pointermove',gm,{passive:true});
  const ro=new ResizeObserver(()=>{size();draw()});ro.observe(el);
  const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting;vis?start():stop()},{threshold:0});io.observe(el);
  const vc=()=>document.hidden?stop():start();document.addEventListener('visibilitychange',vc);
  size();draw();start();
  return()=>{stop();ro.disconnect();io.disconnect();removeEventListener('pointermove',gm);document.removeEventListener('visibilitychange',vc);
    scene.traverse(o=>{o.geometry&&o.geometry.dispose();const m=o.material;(Array.isArray(m)?m:m?[m]:[]).forEach(x=>{x.map&&x.map.dispose();x.dispose()})});renderer.dispose();renderer.forceContextLoss&&renderer.forceContextLoss();cv.remove()};
}
function Viewer3D({items,mode='single',onPick,className='',fallback,label,still,sparkles}){
  const ref=useRef(null),pick=useRef(onPick),[ready,setReady]=useState(false);pick.current=onPick;
  const key=JSON.stringify(items.map(i=>[i.kind,i.th,i.pos]))+mode;
  useEffect(()=>{if(!webgl())return;let dead=false,dispose;
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>{if(dead||!ref.current)return;try{dispose=create3D(ref.current,{items,mode,still,sparkles,onPick:onPick?id=>pick.current&&pick.current(id):null});setReady(true)}catch(e){console.warn('3D indisponible',e)}});
    return()=>{dead=true;dispose&&dispose();setReady(false)}},[key]);
  return h('div',{ref,className:'absolute inset-0 '+className,role:'img','aria-label':label},!ready&&fallback);
}
