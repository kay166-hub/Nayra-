const {useState,useEffect,useRef,useMemo}=React;
const h=React.createElement;
const money=n=>n.toLocaleString('fr-FR').replace(/[  ]/g,' ')+' MAD';
const FREE=400;

/* ---------- logo ---------- */
const AR={full:'1763/1439',mark:'798/937',word:'1755/380'};
const Logo=({k,className='',style={}})=>{const u=`url(assets/logo-${k}.png)`,st={aspectRatio:AR[k],backgroundColor:'currentColor',WebkitMaskImage:u,maskImage:u,WebkitMaskSize:'contain',maskSize:'contain',WebkitMaskRepeat:'no-repeat',maskRepeat:'no-repeat',WebkitMaskPosition:'center',maskPosition:'center',...style};if(st.height!=null&&st.width==null){st.display='inline-block';if(typeof st.height==='number')st.width=Math.round(st.height*eval(AR[k].replace('/','/')))}return h('span',{className:'block '+className,style:st,role:'img','aria-label':'Nayra'})};

/* ---------- packaging (issu du livret) ---------- */
const TH={Argile:{body:'#B84E2E',cap:'#F0EBD8',label:'#F0EBD8',ink:'#B84E2E',on:'#F0EBD8',edge:0},Crème:{body:'#F0EBD8',cap:'#064B22',label:'#FBF8EE',ink:'#064B22',on:'#064B22',edge:1},Oasis:{body:'#064B22',cap:'#C8AE94',label:'#F0EBD8',ink:'#064B22',on:'#F0EBD8',edge:0}};
let gid=0;
function pack(kind,th){
  const t=TH[th],g='sh'+(gid++),sh=(x,y,w,hh,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="${r}" fill="url(#${g})"/>`;
  const defs=`<defs><linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs>`;
  const st=t.edge?`stroke="${t.ink}" stroke-opacity=".3"`:'';
  const mk=(x,y,w,c=t.ink)=>`<use href="#lg-mark" x="${x}" y="${y}" width="${w}" height="${w/.852}" style="color:${c}"/>`;
  const fl=(x,y,w,c=t.on)=>`<use href="#lg-full" x="${x}" y="${y}" width="${w}" height="${w/1.225}" style="color:${c}"/>`;
  const tx=(x,y,txt,sz=8.5,sp=1.4,rot='',c=t.ink)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Marcellus,serif" font-size="${sz}" letter-spacing="${sp}" fill="${c}" ${rot}>${txt}</text>`;
  let b='';
  if(kind==='serum') b=`<rect x="82" y="18" width="36" height="46" rx="18" fill="${t.cap}" ${st}/><rect x="72" y="60" width="56" height="18" rx="4" fill="${t.cap}" ${st}/><rect x="52" y="76" width="96" height="168" rx="20" fill="${t.body}" ${st}/>${sh(52,76,96,168,20)}<rect x="63" y="128" width="74" height="98" rx="6" fill="${t.label}"/>${mk(84,138,32)}${tx(100,196,'SÉRUM AURA')}${tx(100,210,'30 ml',8,1)}`;
  if(kind==='jar') b=`<rect x="30" y="118" width="140" height="46" rx="10" fill="${t.cap}" ${st}/><rect x="36" y="160" width="128" height="86" rx="18" fill="${t.body}" ${st}/>${sh(36,160,128,86,18)}${mk(88,172,24,t.on)}${tx(100,222,'CRÈME LUMIÈRE',8.5,1.4,'',t.on)}${tx(100,234,'50 ml',8,1,'',t.on)}`;
  if(kind==='mist') b=`<rect x="90" y="14" width="30" height="14" rx="3" fill="${t.cap}" ${st}/><rect x="98" y="26" width="12" height="22" fill="${t.cap}" ${st}/><rect x="78" y="46" width="52" height="28" rx="6" fill="${t.cap}" ${st}/><rect x="58" y="72" width="92" height="172" rx="28" fill="${t.body}" ${st}/>${sh(58,72,92,172,28)}<rect x="68" y="122" width="72" height="96" rx="6" fill="${t.label}"/>${mk(88,132,32)}${tx(104,190,'BRUME ROSE')}${tx(104,204,'100 ml',8,1)}`;
  if(kind==='lip') b=`<rect x="74" y="16" width="52" height="88" rx="16" fill="${t.cap}" ${st}/><rect x="70" y="100" width="60" height="146" rx="14" fill="${t.body}" ${st}/>${sh(70,100,60,146,14)}${mk(88,114,24,t.on)}${tx(0,0,'VELOURS · 8 ml',7.5,1.2,'transform="translate(104 236) rotate(-90)" text-anchor="start"',t.on)}`;
  if(kind==='box') b=`<polygon points="40,56 66,44 168,44 140,56" fill="${t.body}" ${st}/><polygon points="40,56 66,44 168,44 140,56" fill="#fff" opacity=".22"/><polygon points="140,56 168,44 168,230 140,242" fill="${t.body}" ${st}/><polygon points="140,56 168,44 168,230 140,242" fill="#000" opacity=".22"/><rect x="40" y="56" width="100" height="186" fill="${t.body}" ${st}/>${sh(40,56,100,186,0)}${fl(66,96,48)}${tx(90,176,'COFFRET RITUEL',8,1.2,'',t.on)}${tx(90,190,'Brume · Sérum · Crème',7,.6,'',t.on)}`;
  return `<svg viewBox="0 0 200 260" role="img" aria-label="${kind}" style="width:100%;height:auto;display:block">${defs}${b}</svg>`;
}
const CUT={serum:'cut-serum',jar:'cut-jar',cleanser:'cut-cleanser'};
const CUTALT={serum:'Sérum Éclat Nayra avec son étui',jar:'Crème hydratante Nayra',cleanser:'Gel nettoyant doux Nayra'};
const Pack=({kind,th,className=''})=>{const html=useMemo(()=>CUT[kind]?'':pack(kind,th),[kind,th]);const c=CUT[kind],m=c&&IMG[c];
  return c?h('div',{className:'pack '+className},h('img',{src:`photos/${c}.webp`,alt:CUTALT[kind],width:m.w,height:m.h,loading:'lazy',decoding:'async',style:{width:'100%',height:'auto',display:'block'}})):h('div',{className:'pack '+className,dangerouslySetInnerHTML:{__html:html}})};


/*__3D__*/
/* ---------- photos (Unsplash et Pexels, fichiers locaux) ---------- */
const IMG={"u26": {"w": 800, "h": 1200, "c": "#ada391"}, "u17": {"w": 800, "h": 1000, "c": "#a79481"}, "u28": {"w": 800, "h": 1000, "c": "#9d7f68"}, "u27": {"w": 800, "h": 1200, "c": "#d8d1c9"}, "u14": {"w": 800, "h": 1200, "c": "#9d9587"}, "p2": {"w": 800, "h": 533, "c": "#dbc5c1"}, "p4": {"w": 800, "h": 1200, "c": "#ada9a9"}, "p7": {"w": 800, "h": 1200, "c": "#939179"}, "p1": {"w": 800, "h": 1199, "c": "#f2ab89"}, "p15": {"w": 800, "h": 534, "c": "#ab998d"}, "n-hero": {"w": 800, "h": 533, "c": "#b97c51"}, "n-serum": {"w": 800, "h": 533, "c": "#a1653b"}, "n-creamwoman": {"w": 800, "h": 731, "c": "#ab7855"}, "n-cream": {"w": 800, "h": 533, "c": "#aa764c"}, "n-texture": {"w": 800, "h": 533, "c": "#ab6e43"}, "n-range": {"w": 800, "h": 533, "c": "#bb7e57"}, "n-gift": {"w": 800, "h": 533, "c": "#b27047"}, "n-gel": {"w": 800, "h": 533, "c": "#b47b52"}, "cut-serum": {"w": 700, "h": 876, "c": "#00000000"}, "cut-jar": {"w": 760, "h": 483, "c": "#00000000"}, "cut-cleanser": {"w": 640, "h": 959, "c": "#00000000"}, "n-ritual": {"w": 528, "h": 592, "c": "#ae8b6d"}, "n-leaf": {"w": 594, "h": 632, "c": "#917b50"}, "n-wood": {"w": 594, "h": 661, "c": "#a6784d"}};
const SRC=(id,w)=>`photos/${id}-${w}.webp`;
function Photo({id,alt,ca,fx=.5,fy=.5,sizes='100vw',eager=false,hover=false,fallback=null,children}){
  const m=IMG[id],ia=m.w/m.h,[ok,setOk]=useState(false),[err,setErr]=useState(false);
  let st;
  if(ia<=ca){const sc=ca/ia;st={left:0,width:'100%',height:sc*100+'%',top:Math.min(0,Math.max(1-sc,.5-fy*sc))*100+'%'}}
  else{const sc=ia/ca;st={top:0,height:'100%',width:sc*100+'%',left:Math.min(0,Math.max(1-sc,.5-fx*sc))*100+'%'}}
  return h('div',{className:'absolute inset-0 overflow-hidden',style:{background:m.c}},
    err?fallback:h('div',{className:'absolute '+(hover?'transition-transform duration-700 ease-out group-hover:scale-105':''),style:st},
      h('img',{src:SRC(id,800),srcSet:`${SRC(id,800)} 800w, ${SRC(id,1600)} 1600w`,sizes,alt,width:m.w,height:m.h,loading:eager?'eager':'lazy',decoding:'async',onLoad:()=>setOk(true),onError:()=>setErr(true),className:`block w-full h-full object-cover transition-opacity duration-700 ${ok?'opacity-100':'opacity-0'}`}),children));
}
/* Marque Nayra posée sur un flacon photographié */
const Tag=({x,y,w,a='1/1',rot=0,k='mark',print=false})=>h('div',{'aria-hidden':true,className:'absolute grid place-items-center text-argile-deep',style:{left:x+'%',top:y+'%',width:w+'%',aspectRatio:a,transform:`translate(-50%,-50%) rotate(${rot}deg)`,...(print?{mixBlendMode:'multiply',opacity:.85}:{background:'linear-gradient(90deg,rgba(0,0,0,.16),rgba(255,255,255,.14) 38%,rgba(0,0,0,.1)),#F1ECDB',borderRadius:'3px',boxShadow:'0 1px 2px rgba(0,0,0,.35),inset 0 0 0 1px rgba(0,0,0,.06)'})}},k==='full'?h(Logo,{k:'full',style:{width:'80%'}}):h(Logo,{k:'mark',style:{height:'72%'}}));
const PHOTO={
  serum:{id:'n-serum',fx:.46,fy:.5,alt:'Sérum Éclat Nayra, flacon en verre ambré avec son étui, figues de Barbarie et noix d’argan'},
  jar:{id:'n-cream',fx:.5,fy:.5,alt:'Pot de Crème hydratante Nayra posé sur une pierre claire, noix d’argan et figue de Barbarie'},
  mist:{id:'n-ritual',fx:.5,fy:.5,alt:'Gel nettoyant, sérum et crème Nayra posés à plat sur du sable clair, fleur d’oranger et feuilles'},
  lip:{id:'p1',fy:.42,alt:'Gouttes d’huile versées au compte-gouttes dans le creux d’une main, fond pêche',chip:{kind:'lip',th:'Argile',cls:'right-3 bottom-3 w-[30%]'}},
  cleanser:{id:'n-gel',fx:.42,fy:.5,alt:'Tube de gel nettoyant doux Nayra et son étui, serviette, argan et figue de Barbarie'},
  box:{id:'n-range',fx:.5,fy:.5,alt:'La gamme Nayra : sérum, crème hydratante et gel nettoyant avec leurs étuis terracotta'},
  'box:m':{id:'n-gift',fx:.5,fy:.5,alt:'Coffret rituel Nayra avec la crème, le sérum et le gel nettoyant'}
};
const ProductPhoto=({pid,ca,sizes,hover,eager,v})=>{const q=PHOTO[pid+(v||'')]||PHOTO[pid],p=byId(pid);
  return h(React.Fragment,null,
    h(Photo,{id:q.id,alt:q.alt,ca,fx:q.fx,fy:q.fy,sizes,hover,eager,fallback:h('div',{className:'absolute inset-0 grid place-items-center',style:{background:p.bg}},h(Pack,{kind:pid,th:p.th,className:'w-[60%]'}))},q.tag&&h(Tag,q.tag)),
    q.chip&&(q.chip.kind==='box'?h(Viewer3D,{mode:'single',still:true,items:[{kind:'box',th:'Argile',pos:[0,0,0]}],label:'Coffret Rituel en 3D',fallback:h('div',{className:'absolute '+q.chip.cls},h(Pack,{kind:'box',th:'Argile'}))}):h('div',{className:'absolute '+q.chip.cls},h('div',{className:'rounded-xl bg-white/90 p-1.5 shadow-lg'},h(Pack,{kind:q.chip.kind,th:q.chip.th})))));
};

/* ---------- données d'exemple ---------- */
const P=[
 {id:'serum',cat:'visage',th:'Argile',name:'Sérum Aura',tag:'Éclat',short:'Vitamine C et figue de Barbarie pour un teint uniforme.',bg:'linear-gradient(160deg,#FFE7B8,#FFB89A)',
  blurb:'Un sérum léger à la vitamine C stabilisée et à l’huile de figue de Barbarie. Il unifie le teint et réveille les peaux ternes.',
  texture:'Gel-sérum translucide, absorbé en 30 secondes, sans film gras. Parfum doux d’orange sanguine.',
  how:'Le matin, 3 à 4 gouttes sur peau propre, avant la crème. Évitez le contour des yeux.',skin:'Peaux ternes, mixtes, normales',
  vars:[['30 ml',289],['50 ml',429]],
  ing:[['Vitamine C 10 %','Illumine le teint et atténue les marques.'],['Figue de Barbarie','Huile riche en vitamine E, nourrit et protège.'],['Acide hyaluronique','Retient l’eau pour un effet repulpé.'],['Bakuchiol','Alternative douce au rétinol, lisse le grain de peau.']]},
 {id:'jar',cat:'visage',th:'Crème',name:'Crème Lumière',tag:'Hydratation',short:'Argan et karité pour 24 h de confort.',bg:'linear-gradient(160deg,#FFE9E0,#F7BFCB)',
  blurb:'Une crème fondante à l’huile d’argan et au beurre de karité qui garde la peau souple toute la journée.',
  texture:'Crème onctueuse qui fond en huile au contact de la peau. Fini satiné, parfum fleur d’oranger.',
  how:'Matin et soir, une noisette sur le visage et le cou, en massant vers le haut.',skin:'Peaux sèches, normales, sensibles',
  vars:[['50 ml',319],['Recharge 50 ml',259]],
  ing:[['Huile d’argan','Riche en acides gras, assouplit les peaux sèches.'],['Beurre de karité','Protège la peau contre le dessèchement.'],['Céramides','Renforcent la barrière de la peau.'],['Fleur d’oranger','Apaise et parfume naturellement.']]},
 {id:'mist',cat:'visage',th:'Oasis',name:'Brume Rose',tag:'Fraîcheur',short:'Eau de rose pour rafraîchir à tout moment.',bg:'linear-gradient(160deg,#FFD9E4,#E3C6F7)',
  blurb:'Une brume à l’eau de rose qui rafraîchit, apaise et prépare la peau aux soins.',
  texture:'Brume très fine, jamais collante. S’utilise sur le visage nu ou sur le maquillage.',
  how:'Vaporisez à 20 cm du visage, yeux fermés, avant le sérum ou dans la journée.',skin:'Tous types de peau',
  vars:[['100 ml',199],['Voyage 30 ml',79]],
  ing:[['Eau de rose','Tonifie et calme les rougeurs passagères.'],['Aloe vera','Hydrate et rafraîchit immédiatement.'],['Glycérine végétale','Attire l’eau vers l’épiderme.'],['Camomille','Apaise les peaux sensibles.']]},
 {id:'cleanser',cat:'visage',th:'Crème',name:'Gel Nettoyant Doux',tag:'Nettoyage',short:'Argan et aloe vera pour un nettoyage doux.',bg:'linear-gradient(160deg,#FFE9D6,#F4C6A8)',
  blurb:'Un gel nettoyant doux à l’argan et à l’aloe vera, pour nettoyer le visage en douceur.',
  texture:'Gel léger qui se rince facilement. Tube de 150 ml.',
  how:'Sur peau humide, massez doucement puis rincez à l’eau tiède. Matin et soir.',skin:'Tous types de peau',
  vars:[['150 ml',179]],
  ing:[['Argan','Riche en acides gras, apprécié pour sa douceur.'],['Aloe vera','Hydrate et rafraîchit la peau.']]},
 {id:'lip',cat:'levres',th:'Argile',name:'Huile Velours',tag:'Lèvres',short:'Une couleur douce, des lèvres nourries.',bg:'linear-gradient(160deg,#F9D3D8,#E9A0B4)',
  blurb:'Une huile teintée qui colore, nourrit et rend les lèvres brillantes sans effet collant.',
  texture:'Huile glissante et légère, brillance miroir, tenue confortable de 4 heures. Parfum vanille.',
  how:'Sur lèvres nues ou par-dessus un rouge à lèvres. Renouvelez à volonté.',skin:'Toutes les lèvres',
  vars:[['Abricot',149],['Rose',149],['Baie',149]],
  ing:[['Huile de jojoba','Proche du sébum de la peau, nourrit sans alourdir.'],['Vitamine E','Protège les lèvres des agressions extérieures.'],['Pigments minéraux','Couleur douce et modulable.'],['Vanille','Parfum gourmand et léger.']]},
 {id:'box',cat:'coffret',th:'Argile',name:'Coffret Rituel',tag:'Coffret',short:'Brume, sérum et crème, à prix réduit.',bg:'linear-gradient(160deg,#F7D7B8,#E9A27D)',
  blurb:'Les trois gestes de la routine Nayra dans un coffret : la Brume Rose, le Sérum Aura et la Crème Lumière.',
  texture:'Coffret cartonné recyclable, avec le mode d’emploi de la routine en trois étapes.',
  how:'Matin ou soir : brume, puis sérum, puis crème. Moins de cinq minutes.',skin:'Tous types de peau',
  vars:[['3 soins',649]],
  ing:[['Brume Rose 100 ml','199 MAD à l’unité.'],['Sérum Aura 30 ml','289 MAD à l’unité.'],['Crème Lumière 50 ml','319 MAD à l’unité.']]}
];
const byId=id=>P.find(p=>p.id===id);
const PH='nayra.ma';

/* ---------- petits composants ---------- */
const mag=e=>{if(e.pointerType==='touch')return;const el=e.currentTarget,r=el.getBoundingClientRect();el.style.transform=`translate(${(((e.clientX-r.left)/r.width-.5)*10).toFixed(1)}px,${(((e.clientY-r.top)/r.height-.5)*10).toFixed(1)}px)`};
const unmag=e=>{e.currentTarget.style.transform=''};
const Btn=({v='main',className='',...p})=>h('button',{onPointerMove:mag,onPointerLeave:unmag,...p,className:`inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full font-bold text-base transition active:scale-[.97] ${{main:'bg-btn text-creme hover:brightness-110',light:'bg-creme text-btn hover:bg-white',ghost:'border-2 border-current hover:bg-fg hover:text-bg',ghostw:'border-2 border-white/80 text-white hover:bg-white hover:text-btn'}[v]} ${className}`});
const Chip=({on,children,...p})=>h('button',{...p,'aria-pressed':on,className:`min-h-[44px] px-4 rounded-full border-2 font-semibold text-[15px] transition ${on?'bg-fg text-bg border-fg':'border-line bg-surface hover:border-fg'}`},children);
const H2=({children,className=''})=>h('h2',{className:`text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.05] ${className}`},children);
function useDepth(){useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;let raf=0;const upd=()=>{raf=0;const vh=innerHeight;document.querySelectorAll('.d3').forEach(el=>{const r=el.getBoundingClientRect(),p=Math.min(1,Math.max(0,(vh-r.top)/(vh*.85)));el.style.transform=p>=1?'':`perspective(1300px) rotateX(${((1-p)*16).toFixed(1)}deg) translateY(${((1-p)*50).toFixed(0)}px) scale(${(.93+.07*p).toFixed(3)})`})};const on=()=>{if(!raf)raf=requestAnimationFrame(upd)};upd();addEventListener('scroll',on,{passive:true});addEventListener('resize',on);return()=>{removeEventListener('scroll',on);removeEventListener('resize',on)}},[])}
function useReveal(){useEffect(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.rv').forEach(e=>io.observe(e));return()=>io.disconnect()},[])}

/* ---------- en-tête ---------- */
function Header({count,onCart}){
  const links=[['#gamme','Soins'],['#diagnostic','Diagnostic'],['#rituel','Rituel'],['#ingredients','Ingrédients'],['#faq','Questions']];
  return h('header',{className:'sticky z-40 border-b border-line bg-bg/90 backdrop-blur',style:{top:'env(safe-area-inset-top,0px)'}},
    h('div',{className:'wrap flex items-center gap-4 h-[68px]'},
      h('a',{href:'#top',className:'flex items-center gap-2 text-argile-deep min-h-[44px]','aria-label':'Nayra, haut de page'},h(Logo,{k:'mark',style:{height:36}}),h(Logo,{k:'word',style:{height:14}})),
      h('nav',{className:'hidden lg:flex gap-7 ml-auto text-[15px] font-semibold text-muted','aria-label':'Navigation principale'},links.map(l=>h('a',{key:l[0],href:l[0],className:'hover:text-fg min-h-[44px] min-w-[44px] px-1 justify-center inline-flex items-center'},l[1]))),
      h('button',{onClick:onCart,className:'ml-auto lg:ml-4 min-h-[44px] inline-flex items-center gap-2 rounded-full bg-fg text-bg pl-5 pr-3 font-bold','aria-label':`Ouvrir le panier, ${count} article${count>1?'s':''}`},'Panier',h('span',{className:'num grid place-items-center min-w-[28px] h-7 rounded-full bg-argile text-white text-sm px-2'},count))),
    h('nav',{className:'lg:hidden border-t border-line navscroll overflow-x-auto','aria-label':'Navigation mobile'},h('div',{className:'wrap flex gap-1 whitespace-nowrap'},links.map(l=>h('a',{key:l[0],href:l[0],className:'min-h-[44px] px-3 inline-flex items-center text-[15px] font-semibold text-muted hover:text-fg'},l[1])))));
}

/* ---------- hero ---------- */
const HERO_C=[{id:'serum',ph:'n-serum',fx:.46,cls:'left-[28%] top-[0%] w-[58%]',d:26,delay:'0s',label:'Sérum Aura'},{id:'jar',ph:'n-cream',fx:.5,cls:'left-[-2%] top-[46%] w-[45%]',d:-22,delay:'-2s',label:'Crème Lumière'},{id:'cleanser',ph:'n-gel',fx:.42,cls:'right-[-1%] top-[52%] w-[42%]',d:32,delay:'-4s',label:'Gel Nettoyant Doux'}];
function Hero({onShop,onQuiz,onOpen}){
  const ref=useRef(null);
  const move=e=>{const el=ref.current;if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');
    el.querySelectorAll('[data-d]').forEach(f=>{const d=+f.dataset.d,cx=(e.clientX-r.left)/r.width-.5,cy=(e.clientY-r.top)/r.height-.5;f.style.transform=`translate(${cx*d}px,${cy*d}px)`})};
  return h('section',{id:'top',ref,onPointerMove:move,className:'relative overflow-hidden bg-argile text-creme isolate',style:{marginTop:'calc(-1 * env(safe-area-inset-top,0px))',paddingTop:'calc(env(safe-area-inset-top,0px) + 72px)'}},
    h('div',{className:'hero-glow absolute inset-0 -z-10','aria-hidden':true}),
    h('div',{className:'absolute -right-[18%] -top-[30%] w-[70%] aspect-square rounded-full border border-creme/25 -z-10','aria-hidden':true,style:{boxShadow:'0 0 0 60px rgba(240,235,216,.05),0 0 0 140px rgba(240,235,216,.04)',animation:'spin 60s linear infinite'}}),
    h('div',{className:'wrap grid lg:grid-cols-[1.05fr_.95fr] gap-10 items-center pb-20 lg:pb-28'},
      h('div',{className:'min-w-0'},
        h(Logo,{k:'full',className:'logo-in w-[92px] sm:w-[150px] mb-5 sm:mb-8'}),
        h('h1',{className:'font-display text-[clamp(2.7rem,7.4vw,5.8rem)] leading-[.96]'},'La peau en pleine lumière.'),
        h('p',{className:'mt-6 text-white text-[19px] max-w-[46ch]'},'Des soins aux huiles et aux fleurs que l’on connaît, pensés pour une routine de cinq minutes. Vous les recevez chez vous, et vous payez à la livraison.'),
        h('div',{className:'mt-8 flex flex-wrap gap-3'},h(Btn,{v:'light',onClick:onShop},'Découvrir la gamme'),h(Btn,{v:'ghostw',onClick:onQuiz},'Trouver mon soin en 20 secondes')),
        h('ul',{className:'mt-8 flex flex-wrap gap-x-6 gap-y-2 text-white text-[15px] font-semibold'},['Livraison partout au Maroc','Paiement à la livraison','Formules vegan'].map(t=>h('li',{key:t,className:'flex items-center gap-2'},h('span',{'aria-hidden':true,className:'text-[#FFD9A0]'},'✦'),t)))),
      h('div',{className:'relative h-[380px] sm:h-[480px] lg:h-[580px]'},
        h('span',{className:'absolute left-[18%] top-[8%] text-3xl text-white','aria-hidden':true,style:{animation:'twinkle 3.2s ease-in-out infinite'}},'✦'),
        h('span',{className:'absolute right-[12%] top-[20%] text-xl text-white','aria-hidden':true,style:{animation:'twinkle 3.2s 1.2s ease-in-out infinite'}},'✦'),
        HERO_C.map(c=>h('div',{key:c.id,'data-d':c.d,className:'absolute transition-transform duration-200 '+c.cls},
          h('button',{onClick:()=>onOpen(c.id),'aria-label':`Voir ${c.label}`,className:'bob group relative block w-full aspect-square rounded-full overflow-hidden ring-4 ring-creme/70 hover:ring-creme transition-shadow',style:{animationDelay:c.delay,boxShadow:'0 30px 60px -20px rgba(60,20,8,.55)'}},
            h(Photo,{id:c.ph,alt:'',ca:1,fx:c.fx,fy:.5,eager:true,hover:true,sizes:'(min-width:1024px) 320px, 56vw'})))),
        h('p',{className:'absolute left-0 right-0 bottom-0 text-center text-white text-[14px] font-semibold pointer-events-none'},'Touchez un produit pour le découvrir'))));
}

/* ---------- réassurance ---------- */
function Trust(){
  const t=[['Livraison partout au Maroc','En 24 à 72 h, offerte dès '+money(FREE)],['Paiement à la livraison','Vous payez quand vous recevez le colis'],['30 jours pour essayer','Un soin ne vous convient pas ? On vous rembourse'],['Formules vegan','Sans parabènes, sans sulfates']];
  return h('section',{'aria-label':'Nos engagements',className:'bg-creme text-nuit'},h('div',{className:'wrap grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5 py-8'},t.map(x=>h('div',{key:x[0]},h('div',{className:'font-display text-xl text-oasis-ink'},x[0]),h('p',{className:'text-[15px] text-nuit/80'},x[1])))));
}

/* ---------- gamme ---------- */
function Card({p,onOpen,onAdd}){
  const tilt=e=>{if(e.pointerType==='touch')return;const el=e.currentTarget,r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateX(${(-y*9).toFixed(2)}deg) rotateY(${(x*11).toFixed(2)}deg) translateY(-6px)`;el.style.setProperty('--gx',((x+.5)*100)+'%');el.style.setProperty('--gy',((y+.5)*100)+'%')};
  return h('article',{onPointerMove:tilt,onPointerLeave:e=>{e.currentTarget.style.transform=''},className:'group card-lift rv relative bg-surface rounded-2xl p-2.5 sm:p-3 flex flex-col',style:{transformStyle:'preserve-3d'}},
    h('div',{'aria-hidden':true,className:'pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10',style:{background:'radial-gradient(circle at var(--gx,50%) var(--gy,50%),rgba(255,255,255,.38),transparent 55%)'}}),
    h('button',{onClick:()=>onOpen(p.id,true),className:'absolute left-3.5 top-3.5 z-20 min-h-[44px] min-w-[44px] grid place-items-center px-3 rounded-full bg-white/90 text-nuit text-[14px] font-bold shadow-md hover:bg-white','aria-label':`Voir ${p.name} en 3D`},h('span',{className:'sm:hidden'},'3D'),h('span',{className:'hidden sm:inline'},'Voir en 3D')),
    h('button',{onClick:()=>onOpen(p.id),className:'relative rounded-xl aspect-square overflow-hidden block w-full','aria-label':`Voir ${p.name}`,style:{background:p.bg}},h(ProductPhoto,{pid:p.id,ca:1,sizes:'(min-width:1024px) 280px, 50vw',hover:true})),
    h('div',{className:'p-1.5 sm:p-3 pb-1 sm:pb-2 flex-1 flex flex-col gap-1'},
      h('span',{className:'text-[14px] font-semibold text-oasis-ink'},p.tag),
      h('h3',{className:'text-[22px] sm:text-[26px] leading-tight'},p.name),
      h('p',{className:'text-[15px] text-muted flex-1'},p.short),
      h('div',{className:'flex flex-col sm:flex-row lg:flex-col sm:items-end lg:items-stretch justify-between gap-2 mt-3'},
        h('div',null,h('span',{className:'text-[14px] text-muted block'},p.vars.length>1?'À partir de':p.vars[0][0]),h('span',{className:'num font-bold text-[20px] sm:text-[22px]'},money(p.vars[0][1]))),
        h(Btn,{onClick:()=>onAdd(p.id,0),className:'!px-4 w-full sm:w-auto lg:w-full','aria-label':`Ajouter ${p.name} au panier`},'Ajouter'))));
}
function Gamme({onOpen,onAdd}){
  const [f,setF]=useState('tous');
  const F=[['tous','Tous'],['visage','Visage'],['levres','Lèvres'],['coffret','Coffret']];
  const list=P.filter(p=>p.id!=='box'&&(f==='tous'||p.cat===f));
  const box=byId('box'),sum=199+289+319,save=sum-649;
  return h('section',{id:'gamme',className:'py-20 lg:py-28'},h('div',{className:'wrap'},
    h('div',{className:'flex flex-wrap items-end justify-between gap-6 mb-8 rv'},h(H2,null,'La gamme Nayra.'),h('div',{className:'flex flex-wrap gap-2',role:'group','aria-label':'Filtrer les soins'},F.map(x=>h(Chip,{key:x[0],on:f===x[0],onClick:()=>setF(x[0])},x[1])))),
    f!=='coffret'&&h('div',{className:'grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4'},list.map(p=>h(Card,{key:p.id,p,onOpen,onAdd}))),
    (f==='tous'||f==='coffret')&&h('div',{className:'d3 mt-5 bg-oasis text-creme rounded-[28px] grid md:grid-cols-[.8fr_1.2fr] items-center gap-6 p-6 sm:p-10 overflow-hidden'},
      h('button',{onClick:()=>onOpen('box',true),className:'group relative rounded-2xl overflow-hidden aspect-[5/4] block w-full','aria-label':'Voir le Coffret Rituel en 3D',style:{background:box.bg}},h(ProductPhoto,{pid:'box',ca:1.25,sizes:'(min-width:768px) 40vw, 90vw'})),
      h('div',null,h('h3',{className:'font-display text-[clamp(2rem,4vw,3rem)] leading-tight'},'Le Coffret Rituel.'),
        h('p',{className:'text-white/95 mt-3 max-w-[48ch]'},'Les trois gestes de la routine dans un seul coffret : brume, sérum, crème.'),
        h('p',{className:'num mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1'},h('span',{className:'text-[32px] font-bold text-white'},money(649)),h('s',{className:'text-[18px] text-white/80'},money(sum)),h('span',{className:'rounded-full bg-creme text-oasis font-bold text-[15px] px-3 py-1'},'Vous économisez '+money(save))),
        h('div',{className:'mt-6 flex flex-wrap gap-3'},h(Btn,{v:'light',onClick:()=>onAdd('box',0),className:'!text-oasis'},'Ajouter le coffret'),h(Btn,{v:'ghostw',onClick:()=>onOpen('box')},'Voir le détail'))))));
}

/* ---------- fenêtre produit ---------- */
function Modal({id,v3d,onClose,onAdd}){
  const [view,setView]=useState(v3d&&webgl()?'3d':'photo');
  const p=byId(id),[v,setV]=useState(0),[tab,setTab]=useState(0),[ing,setIng]=useState(0),ref=useRef(null);
  const dlg=useRef(null);
  useEffect(()=>{const prev=document.activeElement;const k=e=>{if(e.key==='Escape'){onClose();return}if(e.key!=='Tab'||!dlg.current)return;const f=[...dlg.current.querySelectorAll('button:not([disabled]),a[href],input,[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent!==null);if(!f.length)return;const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}};addEventListener('keydown',k);document.body.style.overflow='hidden';ref.current&&ref.current.focus();return()=>{removeEventListener('keydown',k);document.body.style.overflow='';prev&&prev.focus&&prev.focus()}},[]);
  const T=['Actifs','Texture','Utilisation'];
  return h('div',{className:'fixed inset-0 z-[80] grid place-items-center p-3 sm:p-6',role:'dialog','aria-modal':true,'aria-label':p.name},
    h('div',{className:'absolute inset-0 bg-nuit/60',onClick:onClose}),
    h('div',{ref:dlg,className:'pop relative bg-bg rounded-[28px] w-full max-w-[920px] max-h-[92vh] overflow-auto grid md:grid-cols-2'},
      h('button',{ref,onClick:onClose,className:'absolute right-3 top-3 z-10 w-11 h-11 rounded-full bg-soft text-2xl leading-none','aria-label':'Fermer'},'×'),
      h('div',{className:'relative w-full h-[72vw] max-h-[420px] md:max-h-none md:h-auto md:min-h-[460px] overflow-hidden',style:{background:p.bg}},
        view==='3d'?h(Viewer3D,{key:id,mode:'single',items:[{kind:id,th:p.th,pos:[0,0,0]}],label:p.name+' en 3D. Glissez pour faire tourner.'}):h(React.Fragment,null,h('div',{className:'md:hidden'},h(ProductPhoto,{pid:p.id,ca:1.75,sizes:'100vw',v:':m'})),h('div',{className:'hidden md:block'},h(ProductPhoto,{pid:p.id,ca:.75,sizes:'460px',v:':m'}))),
        webgl()&&h('div',{role:'group','aria-label':'Affichage',className:'absolute left-3 bottom-3 z-10 flex gap-1 rounded-full bg-white/90 p-1 shadow-md'},[['photo','Photo'],['3d','3D']].map(x=>h('button',{key:x[0],'aria-pressed':view===x[0],onClick:()=>setView(x[0]),className:`min-h-[44px] min-w-[64px] px-4 rounded-full font-bold text-[15px] text-nuit ${view===x[0]?'bg-argile-deep !text-creme':''}`},x[1]))),
        view==='3d'&&h('p',{className:'absolute right-3 bottom-4 z-10 text-[14px] font-semibold text-nuit/80 pointer-events-none'},'Glissez pour tourner')),
      h('div',{className:'p-6 sm:p-8 grid gap-4 content-start'},
        h('div',null,h('span',{className:'text-[14px] font-semibold text-oasis-ink'},p.tag+' · '+p.skin),h('h3',{className:'text-[34px] leading-tight mt-1'},p.name),h('p',{className:'text-muted mt-2'},p.blurb)),
        p.vars.length>1&&h('div',{role:'radiogroup','aria-label':'Choix',className:'flex flex-wrap gap-2'},p.vars.map((x,k)=>h('button',{key:k,role:'radio','aria-checked':k===v,onClick:()=>setV(k),className:`min-h-[44px] px-4 rounded-full border-2 font-semibold ${k===v?'bg-fg text-bg border-fg':'border-line bg-surface'}`},x[0]))),
        h('div',null,h('div',{role:'tablist',className:'flex border-b border-line'},T.map((t,k)=>h('button',{key:t,role:'tab','aria-selected':k===tab,onClick:()=>setTab(k),className:`min-h-[44px] px-4 font-semibold -mb-px border-b-2 ${k===tab?'border-argile text-fg':'border-transparent text-muted'}`},t))),
          h('div',{className:'pt-4 min-h-[130px] pop',key:tab},tab===0?h('div',null,h('div',{className:'flex flex-wrap gap-2'},p.ing.map((x,k)=>h('button',{key:k,onClick:()=>setIng(k),onMouseEnter:()=>setIng(k),'aria-pressed':k===ing,className:`min-h-[44px] px-4 rounded-full border-2 text-[15px] font-semibold ${k===ing?'bg-oasis text-creme border-oasis':'border-line bg-surface'}`},x[0]))),h('p',{className:'mt-3 text-[16px]',role:'status'},p.ing[ing][1])):h('p',null,tab===1?p.texture:p.how))),
        h('div',{className:'sticky bottom-0 -mx-6 sm:-mx-8 px-6 sm:px-8 py-3 bg-bg border-t border-line flex flex-wrap items-center gap-3'},h('span',{className:'num font-display text-[34px] mr-auto'},money(p.vars[v][1])),h(Btn,{onClick:()=>{onAdd(p.id,v);onClose()}},'Ajouter au panier')))));
}

/* ---------- diagnostic ---------- */
function Quiz({onAdd,onOpen}){
  const [a,setA]=useState({}),Q=[['skin','Votre peau aujourd’hui',['Sèche','Mixte','Terne','Sensible']],['goal','Votre priorité',['Hydrater','Illuminer','Apaiser','Colorer mes lèvres']],['when','Votre moment',['Matin','Soir','Matin et soir']]];
  const done=a.skin&&a.goal&&a.when;
  let main=null,routine=null;
  if(done){
    main={Hydrater:'jar',Illuminer:'serum',Apaiser:'mist','Colorer mes lèvres':'lip'}[a.goal];
    if(a.skin==='Sensible'&&a.goal==='Illuminer')main='mist';
    if(a.skin==='Terne'&&a.goal==='Hydrater')main='serum';
    routine=a.goal==='Colorer mes lèvres'?null:a.when==='Matin'?['mist','serum']:a.when==='Soir'?['mist','jar']:['mist','serum','jar'];
  }
  const p=main&&byId(main);
  return h('section',{id:'diagnostic',className:'bg-oasis text-creme py-20 lg:py-28 relative overflow-hidden'},h('div',{className:'wrap grid lg:grid-cols-2 gap-10 items-start'},
    h('div',{className:'rv'},h(H2,{className:'text-creme'},'Quel soin pour votre peau ?'),h('p',{className:'text-white/95 mt-3 max-w-[44ch]'},'Trois questions, une recommandation. Vous pouvez changer vos réponses à tout moment.'),
      Q.map(q=>h('fieldset',{key:q[0],className:'mt-6 border-0 p-0'},h('legend',{className:'font-bold mb-2'},q[1]),h('div',{className:'flex flex-wrap gap-2'},q[2].map(o=>h('button',{key:o,'aria-pressed':a[q[0]]===o,onClick:()=>setA({...a,[q[0]]:o}),className:`min-h-[44px] px-5 rounded-full border-2 font-semibold transition ${a[q[0]]===o?'bg-creme text-oasis border-creme':'border-creme/50 text-creme hover:border-creme'}`},o)))))),
    h('div',{className:'bg-bg text-fg rounded-[28px] p-6 sm:p-8 min-h-[320px] grid content-center gap-4',role:'status','aria-live':'polite'},
      !done?h('div',null,h('h3',{className:'text-[30px]'},'Votre soin apparaît ici.'),h('p',{className:'text-muted mt-2'},'Répondez aux trois questions pour voir la recommandation et la routine qui va avec.')):
      h('div',{className:'pop grid gap-4',key:main+a.when},
        h('div',{className:'flex gap-4 items-center'},h('div',{className:'w-24 shrink-0 rounded-xl p-2',style:{background:p.bg}},h(Pack,{kind:p.id,th:p.th})),h('div',null,h('span',{className:'text-[14px] text-muted'},`Pour une peau ${a.skin.toLowerCase()} qui veut ${a.goal.toLowerCase()}`),h('h3',{className:'text-[32px] leading-tight'},p.name),h('span',{className:'num font-bold text-[20px]'},money(p.vars[0][1])))),
        h('p',{className:'text-[16px]'},p.blurb),
        routine&&h('p',{className:'text-[15px] text-muted'},'Routine conseillée : '+routine.map(r=>byId(r).name).join(', puis ')+'.'),
        h('div',{className:'flex flex-wrap gap-3'},h(Btn,{onClick:()=>onAdd(p.id,0)},'Ajouter, '+money(p.vars[0][1])),h(Btn,{v:'ghost',onClick:()=>onOpen(p.id)},'Voir le détail')),
        a.goal!=='Colorer mes lèvres'&&h('p',{className:'text-[15px] rounded-xl bg-soft p-3'},'La routine complète en coffret : ',h('b',{className:'num'},money(649)),' au lieu de ',h('s',{className:'num'},money(807)),'. ',h('button',{className:'underline font-bold text-argile-deep',onClick:()=>onAdd('box',0)},'Ajouter le coffret'))))));
}

/* ---------- rituel ---------- */
function Ritual({onOpen}){
  const S=[['Étape 1 · 30 secondes','Rafraîchir','mist','La Brume Rose tonifie la peau et prépare l’absorption des actifs. Vaporisez à 20 cm, sans frotter.'],['Étape 2 · 1 minute','Illuminer','serum','Le Sérum Aura apporte la vitamine C. Quelques gouttes tapotées du bout des doigts, jusqu’à absorption.'],['Étape 3 · 1 minute','Nourrir','jar','La Crème Lumière scelle l’hydratation et protège la peau, le jour comme la nuit.']];
  const [s,setS]=useState(1);
  const RP=[{id:'p15',fy:.5,alt:'Femme enveloppée dans une serviette, masque sur le visage, une tasse chaude à la main'},{id:'u28',fy:.42,alt:'Huile versée au compte-gouttes sur le poignet'},{id:'n-creamwoman',fy:.38,alt:'Femme au turban de bain tenant le pot de Crème hydratante Nayra, une trace de crème sur la joue'}];
  return h('section',{id:'rituel',className:'bg-soft py-20 lg:py-28'},h('div',{className:'wrap'},
    h('div',{className:'flex flex-wrap items-end justify-between gap-4 mb-8 rv'},h(H2,null,'Un rituel en trois gestes.'),h('p',{className:'text-muted max-w-[40ch]'},'Moins de cinq minutes, matin ou soir. Touchez une étape.')),
    h('div',{className:'grid md:grid-cols-3 gap-3 rv'},S.map((x,k)=>h('button',{key:k,'aria-pressed':k===s,onClick:()=>setS(k),className:`text-left rounded-2xl p-6 border-2 transition min-h-[150px] ${k===s?'bg-surface border-fg -translate-y-1.5 shadow-xl':'bg-surface/70 border-transparent hover:border-line'}`},h('span',{className:'text-[14px] text-muted'},x[0]),h('span',{className:'block font-display text-[30px] leading-tight mt-1'},x[1]),h('span',{className:'text-[15px] text-oasis-ink font-semibold'},byId(x[2]).name)))),
    h('div',{className:'mt-5 h-2 rounded-full bg-line overflow-hidden','aria-hidden':true},h('div',{className:'h-full bg-gradient-to-r from-[#FFB347] to-argile transition-all duration-700',style:{width:(s+1)*33.34+'%'}})),
    h('div',{className:'mt-6 grid md:grid-cols-[1.1fr_.9fr] gap-6 items-center'},
      h('div',{className:'d3 relative aspect-[7/5] rounded-2xl overflow-hidden shadow-lg',style:{background:'#d9cdbd'}},h('div',{key:s,className:'pop absolute inset-0'},h(Photo,{id:RP[s].id,alt:RP[s].alt,ca:1.4,fx:RP[s].fx||.5,fy:RP[s].fy,sizes:'(min-width:768px) 55vw, 92vw'}))),
      h('div',{className:'grid gap-4 content-center justify-items-start'},h('p',{key:s,className:'pop text-[18px] max-w-[62ch]',role:'status'},S[s][3]),h(Btn,{v:'ghost',onClick:()=>onOpen(S[s][2])},'Voir '+byId(S[s][2]).name)))));
}

/* ---------- ingrédients + symbole ---------- */
function Ingredients(){
  const I=[['Rose','Kelâat M’Gouna','Brume Rose','Distillée pour son eau parfumée, la rose tonifie et calme les rougeurs passagères.'],['Argan','Souss','Crème Lumière','Une huile riche en acides gras qui assouplit les peaux sèches et laisse un fini satiné.'],['Figue de Barbarie','Sud marocain','Sérum Aura','Une huile précieuse, riche en vitamine E, qui nourrit sans alourdir et protège la peau.'],['Fleur d’oranger','Vergers du nord','Crème Lumière','Apaisante et parfumée, elle donne à la crème sa note douce et propre.']];
  const [i,setI]=useState(0);
  const IP=[{id:'p2',fx:.62,fy:.5,alt:'Pétales de rose et flacon en verre sombre dans un bol en bois'},{id:'n-texture',fx:.55,fy:.5,alt:'Pot de crème ouvert, texture onctueuse, noix d’argan et flacon d’huile'},{id:'n-leaf',fy:.5,alt:'Tube de gel nettoyant doux Nayra posé sur de grandes feuilles vertes et du bois brut'},{id:'n-wood',fy:.5,alt:'Flacon de sérum Nayra posé sur un plateau en bois, branche d’eucalyptus et gouttes dorées'}];
  return h('section',{id:'ingredients',className:'py-20 lg:py-28'},h('div',{className:'wrap grid lg:grid-cols-[.9fr_1.1fr] gap-10 items-center'},
    h('figure',{className:'d3 relative mx-auto w-full max-w-[440px] m-0'},
      h('div',{className:'relative aspect-[4/5] rounded-[28px] overflow-hidden shadow-xl',style:{background:'#d9cdbd'}},
        h('div',{key:i,className:'pop absolute inset-0'},h(Photo,{id:IP[i].id,alt:IP[i].alt,ca:.8,fx:IP[i].fx||.5,fy:IP[i].fy,sizes:'(min-width:1024px) 440px, 92vw'},IP[i].tag&&h(Tag,IP[i].tag))),
        h('div',{className:'absolute left-4 bottom-4 flex items-center gap-2 rounded-full bg-creme/95 text-btn pl-3 pr-4 py-2 shadow-lg','aria-hidden':true},h(Logo,{k:'mark',style:{height:26}}),h(Logo,{k:'word',style:{height:10}}))),
      h('figcaption',{className:'text-[14px] text-muted mt-2'},'Photo d’illustration : '+I[i][0].toLowerCase()+'.')),
    h('div',{className:'rv min-w-0'},h(H2,null,'Des ingrédients que l’on reconnaît.'),
      h('p',{className:'text-muted mt-3 max-w-[52ch]'},'Le nom Nayra veut dire « lumineuse ». Le symbole réunit le profil d’une femme, une étincelle et une feuille : les actifs naturels au service de la lumière de la peau.'),
      h('div',{className:'flex flex-wrap gap-2 mt-6',role:'group','aria-label':'Ingrédients'},I.map((x,k)=>h(Chip,{key:x[0],on:k===i,onClick:()=>setI(k),onMouseEnter:()=>setI(k)},x[0]))),
      h('div',{key:i,className:'pop mt-5 bg-surface rounded-2xl p-6',role:'status'},h('div',{className:'flex flex-wrap justify-between gap-2'},h('h3',{className:'text-[28px]'},I[i][0]),h('span',{className:'text-[15px] font-semibold text-oasis-ink self-center'},'Origine : '+I[i][1])),h('p',{className:'mt-2 text-[17px]'},I[i][3]),h('p',{className:'mt-3 text-[15px] text-muted'},'Dans : ',h('b',{className:'text-fg'},I[i][2]))))));
}

/* ---------- avis + faq ---------- */
function Social(){
  const R=[['Salma, Casablanca','Le sérum s’absorbe vite et mon teint est plus lumineux au bout de deux semaines.','Sérum Aura'],['Hajar, Rabat','La crème est confortable, sans effet gras. L’odeur de fleur d’oranger est très douce.','Crème Lumière'],['Yasmine, Marrakech','Je garde la brume dans mon sac, elle rafraîchit même sur le maquillage.','Brume Rose']];
  return h('section',{className:'bg-soft py-20 lg:py-24'},h('div',{className:'wrap'},h('div',{className:'flex flex-wrap items-end justify-between gap-3 mb-8 rv'},h(H2,null,'Elles en parlent.'),h('p',{className:'text-[14px] text-muted'},'Témoignages d’exemple, à remplacer par de vrais avis clientes.')),
    h('div',{className:'grid md:grid-cols-3 gap-4'},R.map(r=>h('figure',{key:r[0],className:'rv m-0 bg-surface rounded-2xl p-6 flex flex-col gap-4'},h('blockquote',{className:'m-0 text-[18px] leading-relaxed flex-1'},'«\u00a0'+r[1]+'\u00a0»'),h('figcaption',{className:'text-[15px]'},h('b',null,r[0]),h('span',{className:'block text-muted'},r[2])))))));
}
function Faq(){
  const Q=[['Comment se passe le paiement ?','Vous payez en espèces au livreur, à la réception de votre colis. Aucun paiement en ligne n’est demandé.'],['En combien de temps suis-je livrée ?','Entre 24 et 72 h selon la ville. La livraison est offerte à partir de '+money(FREE)+', sinon elle est calculée à la commande.'],['Mes soins conviennent-ils aux peaux sensibles ?','Les formules sont sans parabènes ni sulfates. Si votre peau est très réactive, testez le produit sur le poignet 24 h avant la première utilisation.'],['Et si le soin ne me convient pas ?','Vous avez 30 jours pour nous le dire. Nous organisons le remboursement.'],['Les produits sont-ils vegan ?','Oui, aucune formule ne contient d’ingrédient d’origine animale.']];
  return h('section',{id:'faq',className:'py-20 lg:py-28'},h('div',{className:'wrap grid lg:grid-cols-[.7fr_1.3fr] gap-10'},h('div',{className:'rv'},h(H2,null,'Vos questions.'),h('p',{className:'text-muted mt-3'},'Une autre question ? Écrivez-nous à bonjour@'+PH+' (adresse d’exemple).')),
    h('div',{className:'rv grid gap-3 content-start'},Q.map(q=>h('details',{key:q[0],className:'bg-surface rounded-2xl'},h('summary',{className:'flex items-center justify-between gap-4 cursor-pointer min-h-[60px] px-6 py-3 font-bold text-[18px]'},q[0].replace(' ?','\u00a0?'),h('span',{className:'plus text-3xl leading-none text-argile-deep transition-transform','aria-hidden':true},'+')),h('p',{className:'px-6 pb-5 text-[17px] text-muted'},q[1]))))));
}

/* ---------- appel final ---------- */
function Final({onAdd,toast}){
  const [m,setM]=useState(''),[err,setErr]=useState('');
  const sub=e=>{e.preventDefault();if(!/^\S+@\S+\.\S+$/.test(m)){setErr('Entrez une adresse e-mail valide, par exemple nom@mail.com.');return}setErr('');setM('');toast('Merci, vous êtes inscrite. Aperçu : rien n’est envoyé.')};
  return h('section',{className:'bg-argile text-creme relative overflow-hidden isolate py-20 lg:py-28 text-center'},h('div',{className:'hero-glow absolute inset-0 -z-10','aria-hidden':true,style:{'--mx':'50%','--my':'40%'}}),
    h('div',{className:'wrap rv'},h(Logo,{k:'mark',className:'mx-auto w-[88px] mb-6'}),h('h2',{className:'font-display text-[clamp(2.6rem,7vw,5.4rem)] leading-[.98] max-w-[14ch] mx-auto'},'Allumez votre éclat.'),
      h('p',{className:'text-white text-[19px] mt-5 max-w-[46ch] mx-auto'},'Commencez par le Sérum Aura, notre soin le plus choisi pour redonner de la lumière au teint.'),
      h('div',{className:'mt-8 flex flex-wrap justify-center gap-3'},h(Btn,{v:'light',onClick:()=>onAdd('serum',0)},'Ajouter le sérum, '+money(289)),h('a',{href:'#gamme',className:'inline-flex items-center justify-center min-h-[48px] px-6 rounded-full border-2 border-white/80 text-white font-bold hover:bg-white hover:text-argile-deep'},'Voir toute la gamme')),
      h('form',{onSubmit:sub,noValidate:true,className:'mt-12 max-w-[520px] mx-auto text-left'},h('label',{htmlFor:'nl',className:'block font-bold text-white mb-2'},'Recevez -10 % sur votre première commande'),
        h('div',{className:'flex flex-col sm:flex-row gap-2'},h('input',{id:'nl',type:'email',value:m,onChange:e=>setM(e.target.value),placeholder:'votre@email.com','aria-describedby':'nlerr','aria-invalid':!!err,className:'flex-1 min-h-[48px] rounded-full px-5 text-nuit bg-white placeholder:text-nuit/70'}),h(Btn,{type:'submit',v:'light'},'Je m’inscris')),
        h('p',{id:'nlerr',role:'alert',className:'text-[15px] text-white mt-2 min-h-[1.5em] font-semibold'},err))));
}
function Footer(){
  return h('footer',{className:'bg-nuit text-creme py-12'},h('div',{className:'wrap grid sm:grid-cols-[auto_1fr] gap-8 items-center'},h(Logo,{k:'full',className:'w-[120px]'}),h('div',{className:'text-[15px] text-creme/85 grid gap-1'},h('p',null,'Nayra, soins du visage et des lèvres. Casablanca, Maroc.'),h('p',null,'Contact : bonjour@'+PH+' · +212 6 00 00 00 00 (exemples)'),h('p',{className:'text-creme/70'},'Photos : Unsplash et Pexels (licences libres), à remplacer par vos propres photos produit. Rendu 3D : Three.js (open source). Marque Nayra ajoutée sur les flacons.'),h('p',{className:'text-creme/70'},'Prototype de landing page : les produits, prix et coordonnées sont des données d’exemple.'))));
}

/* ---------- panier ---------- */
function Drawer({open,items,onClose,setQty,onOrder}){
  const total=items.reduce((a,l)=>a+l.q*byId(l.id).vars[l.v][1],0),left=Math.max(0,FREE-total);
  const [f,setF]=useState({name:'',phone:'',city:''}),[e,setE]=useState({}),[done,setDone]=useState(null);
  useEffect(()=>{if(!open)return;const k=ev=>{if(ev.key==='Escape')onClose()};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[open]);
  const submit=ev=>{ev.preventDefault();const er={};if(f.name.trim().length<2)er.name='Entrez votre prénom et votre nom.';if(!/^(\+212|0)[5-7]\d{8}$/.test(f.phone.replace(/[\s.-]/g,'')))er.phone='Entrez un numéro marocain valide, par exemple 06 12 34 56 78.';if(f.city.trim().length<2)er.city='Entrez votre ville.';setE(er);if(Object.keys(er).length)return;setDone({name:f.name.trim(),total,n:items.reduce((a,l)=>a+l.q,0)});onOrder()};
  const fld=(k,label,type,ph)=>h('div',{key:k},h('label',{htmlFor:'f-'+k,className:'block text-[15px] font-bold mb-1'},label),h('input',{id:'f-'+k,type,value:f[k],placeholder:ph,onChange:ev=>setF({...f,[k]:ev.target.value}),'aria-invalid':!!e[k],'aria-describedby':'e-'+k,className:`w-full min-h-[48px] rounded-xl border-2 px-4 bg-surface text-fg placeholder:text-muted ${e[k]?'border-[#B3261E]':'border-line'}`}),h('p',{id:'e-'+k,className:'text-[14px] text-[#B3261E] font-semibold min-h-[1.2em]'},e[k]||''));
  return h(React.Fragment,null,
    h('div',{className:`fixed inset-0 z-[90] bg-nuit/55 transition-opacity ${open?'opacity-100':'opacity-0 pointer-events-none'}`,onClick:onClose}),
    h('aside',{'aria-label':'Panier','aria-hidden':!open,inert:open?undefined:'',className:`fixed top-0 right-0 bottom-0 z-[100] w-full max-w-[440px] bg-bg shadow-2xl flex flex-col overflow-y-auto transition-transform duration-500 ${open?'translate-x-0':'translate-x-[105%]'}`,style:{padding:'calc(1.2rem + env(safe-area-inset-top,0px)) max(1.2rem,env(safe-area-inset-right,0px)) calc(1.2rem + env(safe-area-inset-bottom,0px)) 1.2rem'}},
      h('div',{className:'flex items-center justify-between mb-3'},h('h2',{className:'font-display text-[32px]'},'Votre panier'),h('button',{onClick:onClose,className:'w-11 h-11 rounded-full bg-soft text-2xl leading-none','aria-label':'Fermer le panier'},'×')),
      done?h('div',{className:'pop grid gap-3 content-center flex-1 text-center'},h(Logo,{k:'mark',className:'w-16 mx-auto text-argile-deep'}),h('h3',{className:'text-[30px]'},'Merci '+done.name.split(' ')[0]+' !'),h('p',null,'Votre commande de ',h('b',{className:'num'},done.n+' article'+(done.n>1?'s':'')),' pour ',h('b',{className:'num'},money(done.total+(done.total>=FREE?0:35))),' est préparée. Nous vous appelons pour confirmer la livraison.'),h('p',{className:'text-[14px] text-muted'},'Aperçu : aucune commande réelle n’est envoyée.'),h(Btn,{onClick:()=>{setDone(null);onClose()}},'Continuer mes achats'))
      :h(React.Fragment,null,
        h('div',{className:'text-[15px] text-muted mb-3'},left?h('span',null,'Plus que ',h('b',{className:'num text-fg'},money(left)),' pour la livraison offerte'):h('b',{className:'text-oasis-ink'},'Livraison offerte'),h('div',{className:'h-2 rounded-full bg-line mt-2 overflow-hidden'},h('div',{className:'h-full bg-gradient-to-r from-[#FFB347] to-argile transition-all duration-500',style:{width:Math.min(100,total/FREE*100)+'%'}}))),
        h('div',{className:'grid gap-3 content-start'},items.length?items.map((l,k)=>{const p=byId(l.id);return h('div',{key:l.id+l.v,className:'grid grid-cols-[64px_1fr_auto] gap-3 items-center bg-surface rounded-xl p-2.5'},h('div',{className:'rounded-lg p-1.5',style:{background:p.bg}},h(Pack,{kind:p.id,th:p.th})),h('div',null,h('b',null,p.name),h('div',{className:'text-[14px] text-muted'},p.vars[l.v][0]),h('div',{className:'flex items-center gap-2 mt-1'},h('button',{onClick:()=>setQty(l.id,l.v,l.q-1),className:'w-9 h-9 rounded-full border border-line text-lg','aria-label':`Retirer un ${p.name}`},'−'),h('span',{className:'num font-bold w-5 text-center'},l.q),h('button',{onClick:()=>setQty(l.id,l.v,l.q+1),className:'w-9 h-9 rounded-full border border-line text-lg','aria-label':`Ajouter un ${p.name}`},'+'))),h('b',{className:'num'},money(l.q*p.vars[l.v][1])))}):h('p',{className:'text-muted text-center my-10'},'Votre panier est vide. Choisissez un soin pour commencer.')),
        items.length>0&&h('form',{onSubmit:submit,noValidate:true,className:'border-t border-line pt-3 mt-3'},h('div',{className:'flex justify-between font-bold text-[20px] mb-2'},h('span',null,'Total'),h('span',{className:'num'},money(total))),h('p',{className:'text-[14px] text-muted mb-2'},'Paiement à la livraison. '+(total>=FREE?'Livraison offerte.':'Livraison : '+money(35)+'.')),fld('name','Prénom et nom','text','Salma Benali'),fld('phone','Téléphone','tel','06 12 34 56 78'),fld('city','Ville','text','Casablanca'),h(Btn,{type:'submit',className:'w-full'},'Commander, payer à la livraison')))));
}

/* ---------- application ---------- */
function App(){
  const [cart,setCart]=useState([]),[open,setOpen]=useState(false),[modal,setModal]=useState(null),[m3d,setM3d]=useState(false),[msg,setMsg]=useState('');
  const openModal=(id,d=false)=>{setM3d(!!d);setModal(id)};
  const tm=useRef();
  const toast=m=>{setMsg(m);clearTimeout(tm.current);tm.current=setTimeout(()=>setMsg(''),2400)};
  const add=(id,v)=>{setCart(c=>{const x=c.find(l=>l.id===id&&l.v===v);return x?c.map(l=>l===x?{...l,q:l.q+1}:l):[...c,{id,v,q:1}]});toast(byId(id).name+' ajouté au panier')};
  const setQty=(id,v,q)=>setCart(c=>c.map(l=>l.id===id&&l.v===v?{...l,q}:l).filter(l=>l.q>0));
  const go=id=>{const el=document.getElementById(id);el&&el.scrollIntoView({behavior:'smooth'})};
  useReveal();
  useDepth();
  const count=cart.reduce((a,l)=>a+l.q,0);
  return h(React.Fragment,null,
    h('a',{href:'#contenu',className:'skip'},'Aller au contenu'),
    h(Header,{count,onCart:()=>setOpen(true)}),
    h('main',{id:'contenu'},h(Hero,{onShop:()=>go('gamme'),onQuiz:()=>go('diagnostic'),onOpen:openModal}),h(Trust),h(Gamme,{onOpen:openModal,onAdd:add}),h(Quiz,{onAdd:add,onOpen:openModal}),h(Ritual,{onOpen:openModal}),h(Ingredients),h(Social),h(Faq),h(Final,{onAdd:add,toast})),
    h(Footer),
    modal&&h(Modal,{id:modal,v3d:m3d,key:modal+m3d,onClose:()=>setModal(null),onAdd:add}),
    h(Drawer,{open,items:cart,onClose:()=>setOpen(false),setQty,onOrder:()=>setCart([])}),
    h('div',{role:'status','aria-live':'polite',className:`fixed left-1/2 z-[120] -translate-x-1/2 bg-nuit text-creme rounded-full px-6 py-3 font-bold text-[15px] transition-all duration-300 max-w-[calc(100%-32px)] ${msg?'opacity-100 translate-y-0':'opacity-0 translate-y-8 pointer-events-none'}`,style:{bottom:'calc(20px + env(safe-area-inset-bottom,0px))'}},msg));
}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));
