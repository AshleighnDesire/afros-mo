
const WELCOME_BG='images/welcome.jpg';
const LOOP=true;
const LOGO='images/logo.png';
const VIDEO='images/outro.mp4';
let videoFailed=false;const useVid=()=>!!VIDEO&&!videoFailed;

const SERVICES_SEED = [
  { name: "Bohemian Body Curl Singles",            images: ["BBCS1.jpg","BBCS2.jpg","BBCS3.jpg"] },
  { name: "Bohemian Curls Hybrid",            images: ["BCH1.jpg","BCH2.jpg","BCH3.jpg"] },
  { name: "Boho Passion Twists",             images: ["BPT1.jpg","BPT2.jpg","BPT3.jpg"] },
  { name: "Bohemian Twists",           images: ["BTWIST1.jpg","BTWIST2.jpg","BTWIST3.jpg"] },
  { name: "Coco Twists",   images: ["coco1.jpg","coco2.jpg","coco3.jpg"] },
  { name: "Indie Curl Braids",     images: ["ICB1.jpg","ICB2.jpg","ICB3.jpg"] },
  { name: "Knotless Jamaican Curl",         images: ["KJC1.jpg","KJC2.jpg"] },
  { name: "Knotless Braids with curls",     images: ["KNT1.jpg","KNT2.jpg","KNT3.jpg","KNT4.jpg"] },
  { name: "Pencil Braids",         images: ["KP1.jpg","KP2.jpg","KP3.jpg"] },
  { name: "Marley Braids",  images: ["MB1.jpg","MB2.jpg","MB3.jpg"] },
  { name: "Kora Twists",     images: ["KT1.jpg","KT2.jpg","KT3.jpg"] },
  { name: "Fluffy Twists Long",     images: ["FTL1.jpg","FTL2.jpg","FTL3.jpg"] },
  { name: "Mini Knotless PonyTail Braids",     images: ["MKPTB1.jpg","MKPTB2.jpg","MKPTB3.jpg","MKPTB4.jpg"] },
  { name: "Nubi Ultra Braids",     images: ["NUBI_U1.jpg","NUBI_U2.jpg","NUBI_U3.jpg"] },
  { name: "Ombre Passion Twists",     images: ["OPT1.jpg","OPT2.jpg","OPT3.jpg"] },
  { name: "Premium Dreads 14 Inches",     images: ["PDBS1.jpg","PDBS2.jpg","PDBS3.jpg"] },
  { name: "Premium Dreads Big 18 Inches",     images: ["PDBL1.jpg","PDBL2.jpg","PDBL3.jpg"] },
  { name: "Invisible Twists",     images: ["precious1.jpg","precious2.jpg","precious3.jpg"] },
  { name: "Reverse / 3D Twists",     images: ["RT1.jpg","RT2.jpg","RT3.jpg","RT4.jpg"] },
  { name: "Samoa Braids",     images: ["SB1.jpg","SB2.jpg","SB3.jpg"] },
  { name: "Dinka Twists With Extensions",     images: ["DTE1.jpg","DTE2.jpg"] },
  { name: "Twists with Extensions",     images: ["TWISTE1.jpg","TWISTE2.jpg","TWISTE3.jpg","TWISTE4.jpg","TWISTE5.jpg","TWISTE6.jpg","TWISTE7.jpg","TWISTE8.jpg","TWISTE9.jpg"] },
  { name: "Zazzi Braids",     images: ["ZB1.jpg","ZB2.jpg","ZB3.jpg","ZB4.jpg","ZB5.jpg","ZB6.jpg"] },
  { name: "Afro Puffy Textured Curls",     images: ["Puffy1.jpg","Puffy2.jpg","Puffy3.jpg"] },
  { name: "Bohemian Body Curl",     images: ["BBCC1.jpg","BBCC2.jpg","BBCC3.jpg","BBCC4.jpg"] },
  { name: "Bohemian Deep Curl",     images: ["BDC1.jpg","BDC2.jpg","BDC3.jpg","BDC4.jpg","BDC5.jpg"] },
  { name: "Pixie Twists Premade",     images: ["PTP1.jpg","PTP2.jpg","PTP3.jpg","PTP4.jpg"] },
  { name: "Carribean Deep Wave",     images: ["CDW1.jpg","CDW2.jpg","CDW3.jpg"] },
  { name: "Island Curl",     images: ["IC1.jpg","IC2.jpg","IC3.jpg"] },
  { name: "Jamaican Curls Long",     images: ["JCL1.jpg","JCL2.jpg","JCL3.jpg"] },
  { name: "Jamaican Curls Short",     images: ["JCS1.jpg","JCS2.jpg","JCS3.jpg"] },
  { name: "Kinky Crochet Long",     images: ["KCL1.jpg","KCL2.jpg","KCL3.jpg"] },
  { name: "Kinky Crochet Short",     images: ["KCS1.jpg","KCS2.jpg","KCS3.jpg","KCS4.jpg","KCS5.jpg","KCS6.jpg"] },
  { name: "Kinky Curl",     images: ["KC1.jpg","KC2.jpg","KC3.jpg"] },
  { name: "Kinky Curl Short",     images: ["KCC1.jpg","KCC2.jpg","KCC3.jpg"] },
  { name: "Marley Short",     images: ["MS1.jpg","MS2.jpg","MS3.jpg"] },
  { name: "Marley Long",     images: ["MLL1.jpg","MLL2.jpg"] },
  { name: "Mini Body Curl",     images: ["MBC1.jpg","MBC2.jpg","MBC3.jpg","MBC4.jpg"] },
  { name: "Mini Afro Bulk Premade",     images: ["MBP1.jpg","MBP2.jpg","MBP3.jpg","MBP4.jpg","MBP5.jpg","MBP6.jpg","MBP7.jpg"] },
  { name: "Mini Spring Twists",     images: ["MST1.jpg","MST2.jpg","MST3.jpg"] },
  { name: "Morrocan Twists Long",     images: ["MTSL1.jpg","MTSL2.jpg","MTSL3.jpg","MTSL4.jpg","MTSL5.jpg","MTSL6.jpg"] },
  { name: "Morrocan Twists Short",     images: ["MTSS1.jpg","MTSS2.jpg","MTSS3.jpg","MTSS4.jpg","MTSS5.jpg","MTSS6.jpg"] },
  { name: "Patwa Twists",     images: ["PT1.jpg","PT2.jpg","PT3.jpg","PT4.jpg","PT5.jpg","PT6.jpg","PT7.jpg","PT8.jpg","PT9.jpg","PT10.jpg","PT11.jpg"] },
  { name: "Sponge Coils",     images: ["SPONGE1.jpg","SPONGE2.jpg","SPONGE3.jpg"] },
  { name: "Spring Twists Afro Mohwak",     images: ["SPM1.jpg","SPM2.jpg"] },
  { name: "Waterwave",     images: ["WW1.jpg","WW2.jpg","WW3.jpg"] },
  { name: "Yanky Twists",     images: ["YT1.jpg","YT2.jpg","YT3.jpg","YT4.jpg","YT5.jpg","YT6.jpg","YT7.jpg","YT8.jpg"] },
  { name: "Cornrows With Ponytail",     images: ["CWP1.jpg","CWP2.jpg","CWP3.jpg"] },
  { name: "Indie Butterfly Locs Kids",     images: ["IBLK1.jpg","IBLK2.jpg","IBLK3.jpg","IBLK4.jpg"] },
  { name: "Knotless Braids Kids",     images: ["KBK1.jpg","KBK2.jpg","KBK3.jpg","KBK4.jpg"] },
  { name: "Ombre Braids Kids",     images: ["OBK1.jpg","OBK2.jpg","OBK3.jpg","OBK4.jpg","OBK5.jpg"] },
  { name: "Spanish Braids Kids",     images: ["SPC1.jpg","SPC2.jpg","SPC3.jpg"] },
  { name: "Zanzi Braids Kids",     images: ["ZBK1.jpg","ZBK2.jpg","ZBK3.jpg","ZBK4.jpg"] },
  { name: "Boho Locs Long",     images: ["bohoL1.jpg","bohoL2.jpg","bohoL3.jpg","bohoL4.jpg"] },
  { name: "Boho Locs Short",     images: ["bohoS1.jpg","bohoS2.jpg"] },
  { name: "Butterfly Locs",     images: ["BL1.jpg","BL2.jpg","BL3.jpg"] },
  { name: "Distressed Locs",     images: ["DL1.jpg","DL2.jpg","DL3.jpg","DL4.jpg"] },
  { name: "Indie Butterfly Locs Adults",     images: ["IBL1.jpg","IBL2.jpg","IBL3.jpg","IBL4.jpg"] },
  { name: "Indie Goddess Locs",     images: ["IGL1.jpg","IGL2.jpg","IGL3.jpg"] },
  { name: "Urban Braids",     images: ["UB1.jpg","UB2.jpg","UB3.jpg"] },
  { name: "Goddess Locs",     images: ["GP1.jpg","GP2.jpg","GP3.jpg"] },
  { name: "Micro Locs",     images: ["ML1.jpg","ML2.jpg","ML3.jpg"] },
  { name: "Fluffy Locs",     images: ["FL1.jpg","FL2.jpg","FL3.jpg"] },
  { name: "Flex Rodset Unfluffed",     images: ["FRU1.jpg","FRU2.jpg"] },
  { name: "Flex Rodset Flat Curl",     images: ["FRF1.jpg","FRF2.jpg","FRF3.jpg","FRF4.jpg","FRF5.jpg","FRF6.jpg","FRF7.jpg"] },
  { name: "Flex Rodset  S-Curl",     images: ["FRS1.jpg","FRS2.jpg","FRS3.jpg","FRS4.jpg","FRS5.jpg","FRS6.jpg","FRS7.jpg","FRS8.jpg","FRS9.jpg"] },
  { name: "Perm Rodset",     images: ["PS1.jpg","PS2.jpg","PS3.jpg"] },
  { name: "Spiral Rodset",     images: ["SS1.jpg","SS2.jpg"] },
  { name: "Natural Spring Twists",     images: ["NST1.jpg","NST2.jpg","NST3.jpg"] },
  { name: "Micro Twists",     images: ["MT1.jpg","MT2.jpg","MT3.jpg"] },
  { name: "Styling",     images: ["S1.jpg","S3.jpg","S4.jpg","S5.jpg","S6.jpg","S7.jpg","S8.jpg","S9.jpg","S10.jpg","S11.jpg","S12.jpg","S13.jpg","S14.jpg"] },
  { name: "Bridal Styling",     images: ["B1.jpg","B2.jpg","B3.jpg","B4.jpg","B5.jpg","B6.jpg"] },
  { name: "Shingling",     images: ["SHIN1.jpg","SHIN2.jpg","SHIN3.jpg"] },
  
];

const NAILS_SEED = [
  { name: "Gel Inspo 1",   images: ["nail1.jpg","nail2.jpg","nail3.jpg"] },
  { name: "Gel Inspo 2",    images: ["nail4.jpg","nail5.jpg","nail6.jpg"] },
  { name: "Gel Inspo 3",       images: ["nail7.jpg","nail8.jpg","nail9.jpg"] },
];

const WIGS_SEED = [
  { name: "Afro Bulk Wig",     images: ["AFROWIG1.jpg","AFROWIG2.jpg","AFROWIG3.jpg","AFROWIG4.jpg","AFROWIG5.jpg"] },
  { name: "Carribean Curl Wig",     images: ["CCW1.jpg","CCW2.jpg","CCW3.jpg"] },
  { name: "Sleeking with Ponytails",     images: ["STP1.jpg","STP2.jpg","STP3.jpg"] },
];


const SECTIONS = [
  { name:"Hair Gallery",  sub:"Braiding · Natural Styles · Locs · Crochets · Kids Styles", folder:"images/",       accent:"#E0102F", bg:"images/section-hair.jpg",  services:SERVICES_SEED },
  { name:"Nails Gallery", sub:"Manicures · Pedicures · Nail art",         folder:"images/nails/", accent:"#FF5FA2", bg:"images/section-nails.jpg", services:NAILS_SEED },
  { name:"Wigs & Ponytails", sub:"Wigs · Ponytails · Clip-ins", folder:"images/wigs/", accent:"#ff9a5f", bg:"images/section-wigs.jpg", services:WIGS_SEED }
].filter(sec=>sec.services.length);
const SERVICES=[];
SECTIONS.forEach((sec,i)=>sec.services.forEach(svc=>SERVICES.push({...svc,sec:i,secName:sec.name,folder:sec.folder,accent:sec.accent})));

/* ---------------- Timing & look (edit freely) ---------------- */
const T_OVERVIEW = 2800;   // ms the mosaic of all a service's photos stays on screen
const T_PHOTO    = 10000;  // ms each full-screen photo stays on screen
const BREAK_MS   = 650;    // ms the photo shrinks back into the mosaic between two photos
const TITLE_POS  = 'left'; // 'left' (lower-left, keeps faces clear) or 'center' (like the video)

const stage=document.getElementById('stage'),view=document.getElementById('view'),
svcLabel=document.getElementById('svcLabel'),phaseLabel=document.getElementById('phaseLabel'),playBtn=document.getElementById('play'),mark=document.querySelector('.mark');
stage.classList.add('dark');

const TIMELINE=[{type:'intro'}],serviceStart=[],entry=[],MULTI=SECTIONS.length>1;
SERVICES.forEach((svc,s)=>{
  const first=s===0||SERVICES[s-1].sec!==svc.sec;
  entry[s]=TIMELINE.length;                                   /* where "next/previous service" lands (the section card, if there is one) */
  if(MULTI&&first)TIMELINE.push({type:'section',sec:svc.sec,s});
  serviceStart[s]=TIMELINE.length;
  TIMELINE.push({type:'service',s,f:null});svc.images.forEach((_,f)=>TIMELINE.push({type:'service',s,f}));
});
const CLOSING=TIMELINE.length;TIMELINE.push({type:'closing'});
let step=0,kind=null,curSvc=-1,shownF=null,playing=true,timer=null;
const HUES=[28,350,210,40,300];
const ENTRIES=['l','r','t','b','x'];   /* how the tiles fly in, cycled per service */

/* ---------- Mosaic layouts: rows/columns of tiles that fill the whole screen ---------- */
function rowsLayout(counts){const R=[],h=100/counts.length;
  counts.forEach((c,r)=>{for(let i=0;i<c;i++)R.push({l:i*100/c,t:r*h,w:100/c,h:h});});return R;}
function colsLayout(counts){const R=[],w=100/counts.length;
  counts.forEach((c,k)=>{for(let i=0;i<c;i++)R.push({l:k*w,t:i*100/c,w:w,h:100/c});});return R;}
function balanced(n){const rows=Math.max(2,Math.round(Math.sqrt(n/1.78))),base=Math.floor(n/rows),extra=n%rows,a=[];
  for(let r=0;r<rows;r++)a.push(base+(r<extra?1:0));return a;}
function mosaicRects(n,v){
  if(n===1)return[{l:0,t:0,w:100,h:100}];
  const T={
    2:[()=>rowsLayout([2]),()=>rowsLayout([1,1])],
    3:[()=>colsLayout([1,2]),()=>rowsLayout([3]),()=>rowsLayout([1,2])],
    4:[()=>rowsLayout([2,2]),()=>colsLayout([1,3]),()=>rowsLayout([1,3])],
    5:[()=>rowsLayout([2,3]),()=>rowsLayout([3,2]),()=>colsLayout([2,3])]
  }[n];
  if(T)return T[v%T.length]();
  const c=balanced(n);if(v%2)c.reverse();return rowsLayout(c);
}

/* ---------- Building one service ---------- */
function buildService(svc,s){
  const wrap=document.createElement('div');wrap.className='service pre d-'+ENTRIES[s%ENTRIES.length];
  wrap.style.setProperty('--hot',svc.accent);
  svc.images.forEach((file,k)=>{
    const p=document.createElement('div');p.className='photo';p.style.transitionDelay=(k*140)+'ms';
    const h=HUES[k%HUES.length];
    p.innerHTML='<div class="ph"><i style="background:linear-gradient(150deg,hsl('+h+' 30% 30%),hsl('+h+' 35% 16%))"></i>'+
      '<div class="bgb" style="background-image:url(\''+svc.folder+file+'\')"></div>'+
      '<img src="'+svc.folder+file+'" alt="" onerror="this.style.display=\'none\'"></div>';
    p.querySelector('img').onload=()=>fit(p,p.classList.contains('full'));
    wrap.appendChild(p);
  });
  wrap.insertAdjacentHTML('beforeend','<div class="leak"></div><div class="title '+TITLE_POS+'"><div class="t-sub"></div><div class="t-main"></div><div class="t-bar"></div></div>');
  view.innerHTML='';view.appendChild(wrap);
  shownF=null;
}

/* Portrait photos: shown whole (centred over a blurred copy of themselves) instead of cropped to 16:9. */
function fit(el,full){
  const img=el.querySelector('img'),bg=el.querySelector('.bgb');if(!img||!bg)return;
  const W=stage.clientWidth,H=stage.clientHeight,a=img.naturalWidth?img.naturalWidth/img.naturalHeight:0;
  if(full&&a&&a<(W/H)*0.8){
    const w=H*a;img.style.left=(W-w)/2+'px';img.style.top='0px';img.style.width=w+'px';img.style.height=H+'px';bg.style.opacity=1;
  }else{
    img.style.left='0%';img.style.top='0%';img.style.width='100%';img.style.height='100%';bg.style.opacity=0;
  }
}
function fitAll(){view.querySelectorAll('.photo').forEach(el=>fit(el,el.classList.contains('full')));}
window.addEventListener('resize',fitAll);

function layout(svc,s,f,init){
  const n=svc.images.length,R=mosaicRects(n,s);
  [...view.querySelectorAll('.photo')].forEach((el,k)=>{
    const full=f===k,r=full?{l:0,t:0,w:100,h:100}:R[k];
    if(!init)el.style.transitionDelay='0ms';
    el.style.left=r.l+'%';el.style.top=r.t+'%';el.style.width=r.w+'%';el.style.height=r.h+'%';
    el.style.zIndex=full?5:1;
    el.classList.toggle('full',full);el.classList.toggle('focus',full);
    fit(el,full);
    if(!init){el.classList.remove('mv');void el.offsetWidth;el.classList.add('mv');}   /* motion blur while it slides */
  });
  if(!init)flash();
}
function flash(){const l=view.querySelector('.leak');if(!l)return;l.classList.remove('go');void l.offsetWidth;l.classList.add('go');}
function showTitle(svc,f){
  const t=view.querySelector('.title');if(!t)return;
  const n=svc.images.length;
  t.querySelector('.t-sub').textContent=(MULTI?svc.secName+' · ':'')+(f===null?(n+(n===1?' photo':' photos')):('Photo '+(f+1)+' of '+n));
  t.querySelector('.t-main').textContent=svc.name.replace(/\s+/g,' ');
  t.classList.remove('go');void t.offsetWidth;t.classList.add('go');
}
function hideTitle(){const t=view.querySelector('.title');if(t)t.classList.remove('go');}

/* Moving between photos of one service: shrink back into the mosaic, then the next photo grows full-screen. */
function goPhoto(item){
  const svc=SERVICES[item.s],mine=step;
  if(item.f===shownF)return;
  if(item.f!==null&&shownF!==null){
    hideTitle();layout(svc,item.s,null);shownF=null;
    setTimeout(()=>{if(mine!==step)return;shownF=item.f;layout(svc,item.s,item.f);showTitle(svc,item.f);},BREAK_MS);
  }else{
    shownF=item.f;layout(svc,item.s,item.f);
    item.f===null?showTitle(svc,null):showTitle(svc,item.f);
  }
}

function setLogo(){
  if(!mark)return;
  if(!LOGO){mark.textContent='Afros & Mo.';return;}
  const img=new Image();
  img.onload=()=>{mark.textContent='';img.alt='Afros & Mo.';img.className='logo';mark.appendChild(img);};
  img.onerror=()=>{mark.textContent='Afros & Mo.';};
  img.src=LOGO;
}
function syncClosingVideo(){
  const video=view.querySelector('video');
  if(!video)return;
  if(playing){video.play().catch(()=>{});}else{video.pause();}
}
function panel(item){
  if(item.type==='section'){                       /* section title card, e.g. "Nails" */
    const sec=SECTIONS[item.sec],n=SERVICES.filter(x=>x.sec===item.sec).length,mine=step;
    view.innerHTML='<div class="panel dark sect" style="--hot:'+sec.accent+'"><div class="s-sub">'+n+(n===1?' service':' services')+'</div><h1>'+sec.name+'</h1><div class="s-bar"></div><p>'+sec.sub+'</p></div>';
    if(sec.bg){const im=new Image();
      im.onload=()=>{const p=view.querySelector('.panel');if(mine!==step||!p)return;p.classList.add('hasbg');
        p.style.backgroundImage='linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.65)),url("'+sec.bg+'")';};
      im.src=sec.bg;}
    return;
  }
  const c=item.type==='closing';
  if(c&&useVid()){
    view.innerHTML='<div class="panel video-panel"><video class="closing-video" autoplay muted playsinline loop src="'+VIDEO+'" aria-label="Afros & Mo. closing video"></video></div>';
    const video=view.querySelector('video');
    if(video){
      video.onended=()=>{if(LOOP){go(0);}};
      video.onerror=()=>{videoFailed=true;panel(item);};
      syncClosingVideo();
    }
    return;
  }
  view.innerHTML='<div class="panel dark">'+(c?'<h1>Afros &amp; Mo.</h1><p>Natural hair care &amp; academy — Kampala</p>'
   :'<h1>Welcome to Afros &amp; Mo.</h1><p>Uganda\'s leading natural hair salon.</p>')+'</div>';
  if(!c&&WELCOME_BG){
    const im=new Image(),mine=step;
    im.onload=()=>{const p=view.querySelector('.panel');if(mine!==step||!p)return;
      p.classList.add('hasbg');
      p.style.backgroundImage='linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.6)),url("'+WELCOME_BG+'")';};
    im.src=WELCOME_BG;
  }
}
function hud(item){
  if(item.type==='service'){svcLabel.textContent='Service '+(item.s+1)+' / '+SERVICES.length;
    phaseLabel.textContent=item.f===null?'All photos':'Photo '+(item.f+1)+' of '+SERVICES[item.s].images.length;}
  else{svcLabel.textContent=item.type==='intro'?'Introduction':item.type==='section'?'Section · '+SECTIONS[item.sec].name:'Closing';phaseLabel.textContent='';}
}
function render(){
  const item=TIMELINE[step];hud(item);
  if(item.type==='service'&&kind==='service'&&curSvc===item.s){goPhoto(item);return;}
  view.style.opacity=0;
  const mine=step;
  setTimeout(()=>{
    if(mine!==step)return;
    if(item.type==='service'){
      const svc=SERVICES[item.s];
      buildService(svc,item.s);layout(svc,item.s,null,true);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        const w=view.querySelector('.service');if(!w)return;
        w.classList.remove('pre');flash();
        if(item.f===null)showTitle(svc,null);
        else setTimeout(()=>{if(mine===step)goPhoto(item);},950);   /* jumped straight to a photo: let the mosaic land first */
      }));
    }else panel(item);
    view.style.opacity=1;
  },300);
  kind=item.type;curSvc=item.type==='service'?item.s:-1;
}
function go(n){step=Math.max(0,Math.min(TIMELINE.length-1,n));render();reset();}
function advanceBy(delta){
  const target=step+delta;
  if(target<0)return go(0);
  if(target>=TIMELINE.length){
    if(LOOP)return go(0);
    return go(TIMELINE.length-1);
  }
  return go(target);
}
const next=()=>advanceBy(1),prev=()=>advanceBy(-1);
function nextSvc(){
  const c=TIMELINE[step];
  if(c.type==='section')return go(serviceStart[c.s]);       /* card -> its first service */
  const s=c.type==='service'?c.s+1:0;
  if(s>=SERVICES.length){
    if(LOOP)return go(0);
    return go(CLOSING);
  }
  go(entry[s]);
}
function prevSvc(){
  const c=TIMELINE[step],s=c.type==='service'||c.type==='section'?c.s-1:SERVICES.length-1;
  if(s<0){
    if(LOOP)return go(CLOSING);
    return go(0);
  }
  go(entry[s]);
}
function reset(){clearTimeout(timer);if(!playing)return;const c=TIMELINE[step];
  timer=setTimeout(next,c.type==='service'&&c.f===null?T_OVERVIEW:c.type==='service'?T_PHOTO:c.type==='section'?3200:4500);}
document.getElementById('zNext').onclick=next;document.getElementById('zPrev').onclick=prev;
document.getElementById('nextStep').onclick=next;document.getElementById('prevStep').onclick=prev;
document.getElementById('nextSvc').onclick=nextSvc;document.getElementById('prevSvc').onclick=prevSvc;
playBtn.onclick=()=>{playing=!playing;playBtn.textContent=playing?'❚❚':'▶';syncClosingVideo();reset();};
document.getElementById('jumpForm').onsubmit=e=>{e.preventDefault();const n=parseInt(document.getElementById('jumpInput').value,10);if(n>=1&&n<=SERVICES.length)go(serviceStart[n-1]);};
document.addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT')return;
  if(e.key==='ArrowRight')next();
  if(e.key==='ArrowLeft')prev();
  if(e.key===' '){e.preventDefault();playBtn.click();}
  if(e.key==='f')document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();
});
setLogo();render();reset();
