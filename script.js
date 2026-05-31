/* ══════════════ SPOTIFY SVG ══════════════ */
const SP=`<svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.36-.66.48-1.02.24-2.82-1.74-6.36-2.1-10.56-1.14-.42.12-.78-.18-.9-.54-.12-.42.18-.78.54-.9 4.56-1.02 8.52-.6 11.64 1.32.42.18.48.66.3 1.02zm1.44-3.3c-.3.42-.84.6-1.26.3-3.24-1.98-8.16-2.58-11.94-1.38-.48.12-1.02-.12-1.14-.6-.12-.48.12-1.02.6-1.14C9.6 9.9 15 10.56 18.72 12.84c.36.18.54.78.24 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.3c-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.42-1.02.6-1.56.3z"/></svg>`;

/* ══════════════ MOOD DATA ══════════════ */
const MOODS={
  happy:{label:'Happy',emoji:'😄',color:'#f7c948',gc:'rgba(247,201,72,.06)',mesh:'rgba(247,201,72,.04)',
    en:[
      {name:'Happy Vibes',owner:'Spotify',img:'https://i.scdn.co/image/ab67706f00000003261b4231fdb64c7adbdd7d1c',url:'https://open.spotify.com/playlist/37i9dQZF1DWTwbZHrJRIgD',sp:true'},
      {name:'Happy Mood Playlist',owner:'Oishi',img:'https://image-cdn-ak.spotifycdn.com/image/ab67706c0000bebb7ec7cff78e7d0d85a5077583',url:'https://open.spotify.com/playlist/4sbkNYzn89VsKYCiSlRZfM',sp:false'},
    ],
    hi:[
      {name:'Bollywood Feel Good Songs',owner:'Savani',img:'https://image-cdn-ak.spotifycdn.com/image/ab67706c0000bebbe13e129acd5e9ef31fb3f5c2',url:'https://open.spotify.com/playlist/1nAFuLv3VOaQ85D7BlVJj5',sp:false'},
      {name:'Happy Feel Good Vibes Bollywood',owner:'Ayati',img:'https://image-cdn-ak.spotifycdn.com/image/ab67706c0000bebbcef80400b1d2535f63829751',url:'https://open.spotify.com/playlist/36IzPSaa309M1wiy9GbPrL',sp:false'},
    ]},
  sad:{label:'Sad',emoji:'😢',color:'#5aabde',gc:'rgba(90,171,222,.06)',mesh:'rgba(90,171,222,.04)',
    en:[
      {name:'Sad Songs',owner:'Spotify',img:'https://i.scdn.co/image/ab67706f000000030bee3d27b89ea56024700a94',url:'https://open.spotify.com/playlist/37i9dQZF1DWSqBruwoIXkA',sp:true'},
    ],
    hi:[
      {name:'Sad Hindi Songs 💔',owner:'Indian Playlists',img:'https://image-cdn-ak.spotifycdn.com/image/ab67706c0000bebbf2c5413e0ce355f28e6a6540',url:'https://open.spotify.com/playlist/189Sow1xr7R94oSKs4kISc',sp:false'},
      {name:'Arijit Singh All Sad Songs',owner:'Echo Vibes',img:'https://image-cdn-ak.spotifycdn.com/image/ab67706c000097ac3d2beced563deda0abc1d2a2',url:'https://open.spotify.com/playlist/1MI8VpWOjBg7Jcv5CKensh',sp:false'},
      {name:'Saddest Bollywood Songs',owner:'Sahil Rawat',img:'https://mosaic.scdn.co/640/ab67616d0000b273051fe40d22813af67a3391d7ab67616d0000b2733918ad81151f35c169c07ef9ab67616d0000b2735f3ede47954a93aa03efe5f9ab67616d0000b27375a0429b40af0e83780b58e3',url:'https://open.spotify.com/playlist/1gd8rPLzo3bjk1yyQce0h7',sp:false'},
    ]},
  energetic:{label:'Energetic',emoji:'⚡',color:'#ff5252',gc:'rgba(255,82,82,.06)',mesh:'rgba(255,82,82,.04)',
    en:[
      {name:'Workout',owner:'Spotify',img:'https://i.scdn.co/image/ab67706f000000034fd6e3a2db6b5e3e1b6d4c8d',url:'https://open.spotify.com/playlist/37i9dQZF1DWUVpAXiEPK8P',sp:true'},
    ],
    hi:[
      {name:'Bollywood Workout',owner:'Spotify',img:'https://i.scdn.co/image/ab67706f000000033b5822be9c5c41c7efb39454',url:'https://open.spotify.com/playlist/37i9dQZF1DX3wwp27Epwn5',sp:true'},
      {name:'Energetic Bollywood Songs',owner:'Harini',img:'https://mosaic.scdn.co/640/ab67616d0000b27308b50e32ff13af7fc8db6969ab67616d0000b27321c2eda68f386c438ba2f1aaab67616d0000b273730900d6ea226600cae9626fab67616d0000b273e1595ea023a1c0dddfa26824',url:'https://open.spotify.com/playlist/3mSm688yR6UeaAJNf93Ydr',sp:false'},
      {name:'Bollywood Zumba',owner:'Spotify',img:'https://i.scdn.co/image/ab67706f00000003e7758ed9e564c750b74f5eb4',url:'https://open.spotify.com/playlist/37i9dQZF1DWUKXFmhEN5MF',sp:true'},
    ]},
  calm:{label:'Calm',emoji:'🌿',color:'#4ecdc4',gc:'rgba(78,205,196,.06)',mesh:'rgba(78,205,196,.04)',
    en:[
      {name:'Peaceful Piano',owner:'Spotify',img:'https://i.scdn.co/image/ab67706f000000030bc50d0df48e46c14b43f96e',url:'https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO',sp:true'},
      {name:'Calm Instrumental',owner:'SW',img:'https://image-cdn-ak.spotifycdn.com/image/ab67706c0000bebb6de5ad1ad3a741c1a401b070',url:'https://open.spotify.com/playlist/5gaVqhrTrbBigae3ZAZfbq',sp:false'},
    ],
    hi:[
      {name:'Best Relaxing Indian Instrumentals',owner:'Urooba',img:'https://mosaic.scdn.co/640/ab67616d0000b27355b2ce998ff2d64ba90d2736ab67616d0000b2738786e5bda4570bb6120ae92aab67616d0000b273c8f013d70de2fb82d046c689ab67616d0000b273dde1d79970e3e9b05c60f1a8',url:'https://open.spotify.com/playlist/0wRVWZsZgTyQRf2qt63f78',sp:false'},
      {name:'Relaxing Indian Flute Music',owner:"Buddha's Lounge",img:'https://image-cdn-ak.spotifycdn.com/image/ab67706c000097ac0358ecc2805b56995c558f1d',url:'https://open.spotify.com/playlist/66oeOdZOJ6XYP92kkibWYm',sp:false'},
    ]},
  romantic:{label:'Romantic',emoji:'🌹',color:'#ff6b9d',gc:'rgba(255,107,157,.06)',mesh:'rgba(255,107,157,.04)',
    en:[
      {name:'Romantic Ballads',owner:'Spotify',img:'https://i.scdn.co/image/ab67706f0000000323df1de76acfd2e14e6e1e78',url:'https://open.spotify.com/playlist/37i9dQZF1DWYkaDif7Ztbp',sp:true'},
    ],
    hi:[
      {name:'Best Hindi Romantic Songs 2025',owner:'Indian Playlists',img:'https://image-cdn-ak.spotifycdn.com/image/ab67706c0000bebb831db72d5b4557f3a1f4428f',url:'https://open.spotify.com/playlist/0zc6Hq9OIAengtGG6a3lfs',sp:false'},
      {name:'New Romantic Songs 2025',owner:'Vihar',img:'https://image-cdn-ak.spotifycdn.com/image/ab67706c0000bebb8dd18afceb3a9d07fc8a1b4d',url:'https://open.spotify.com/playlist/5l39g8wnCtpoWFNjZdFvp4',sp:false'},
      {name:'Bollywood Love Songs',owner:'Arya Shah',img:'https://image-cdn-ak.spotifycdn.com/image/ab67706c0000bebb1556ee89addc54148fae5220',url:'https://open.spotify.com/playlist/0WfodvTpIJPaWPd9GowKYz',sp:false'},
    ]},
  focus:{label:'Focus',emoji:'🧠',color:'#7c5cfc',gc:'rgba(124,92,252,.06)',mesh:'rgba(124,92,252,.04)',
    en:[
      {name:'Deep Focus',owner:'Spotify',img:'https://i.scdn.co/image/ab67706f000000034d26d431869cabfc53c67d8e',url:'https://open.spotify.com/playlist/37i9dQZF1DWZeKCadgRdKQ',sp:true'},
    ],
    hi:[
      {name:'Study Music Hindi (Lofi)',owner:'Feel Magical Vibes',img:'https://image-cdn-ak.spotifycdn.com/image/ab67706c0000bebb6d62a067cbfe3d637c78dd95',url:'https://open.spotify.com/playlist/38mWQAGEylOPPcWfDpB6FO',sp:false'},
      {name:'Kun Faya Kun & Spiritual',owner:'Agam Aggarwal',img:'https://mosaic.scdn.co/640/ab67616d0000b2732a8b9fee3e93b69c3610cd62ab67616d0000b2732c70fe1e91c2eb1b9e6a22f1ab67616d0000b273790d4c884ca491d8562156a2ab67616d0000b273dcdc3a7a9b7150cb4e5e61a5',url:'https://open.spotify.com/playlist/32KaCn0DNUDodLPqJVnOTv',sp:false'},
    ]},
};

/* emotion → mood map */
const EMO_MOOD={happy:'happy',sad:'sad',angry:'energetic',surprised:'happy',fearful:'calm',disgusted:'calm',neutral:'focus'};
const EMO_ICON={happy:'😄',sad:'😢',angry:'😤',surprised:'😲',fearful:'😨',disgusted:'🤢',neutral:'😐'};
const EMO_COL={happy:'#f7c948',sad:'#5aabde',angry:'#ff5252',surprised:'#ff8c00',fearful:'#7c5cfc',disgusted:'#4ecdc4',neutral:'#7c5cfc'};

/* local songs for search */
const SONGS=[
  {t:'Tum Hi Ho',a:'Arijit Singh',ic:'🕊️',sp:'https://open.spotify.com/search/Tum%20Hi%20Ho%20Aashiqui%202',c:'#4ecdc4'},
  {t:'Kesariya',a:'Arijit Singh',ic:'🧡',sp:'https://open.spotify.com/search/Kesariya%20Brahmastra',c:'#ff6b9d'},
  {t:'Channa Mereya',a:'Arijit Singh',ic:'💔',sp:'https://open.spotify.com/search/Channa%20Mereya%20Arijit%20Singh',c:'#5aabde'},
  {t:'Kun Faya Kun',a:'A.R. Rahman',ic:'🕌',sp:'https://open.spotify.com/search/Kun%20Faya%20Kun%20Rockstar',c:'#7c5cfc'},
  {t:'Badtameez Dil',a:'Pritam, Benny Dayal',ic:'🥁',sp:'https://open.spotify.com/search/Badtameez%20Dil',c:'#f7c948'},
  {t:'Kabira',a:'Rekha Bhardwaj',ic:'🎵',sp:'https://open.spotify.com/search/Kabira%20Yeh%20Jawaani%20Hai%20Deewani',c:'#4ecdc4'},
  {t:'Kal Ho Naa Ho',a:'Sonu Nigam',ic:'🌅',sp:'https://open.spotify.com/search/Kal%20Ho%20Naa%20Ho',c:'#5aabde'},
  {t:'Dhoom Machale',a:'Sunidhi Chauhan',ic:'💥',sp:'https://open.spotify.com/search/Dhoom%20Machale%20Dhoom',c:'#ff5252'},
  {t:'Tera Ban Jaunga',a:'Tulsi Kumar',ic:'🌹',sp:'https://open.spotify.com/search/Tera%20Ban%20Jaunga%20Kabir%20Singh',c:'#ff6b9d'},
  {t:'Blinding Lights',a:'The Weeknd',ic:'🏃',sp:'https://open.spotify.com/search/Blinding%20Lights%20The%20Weeknd',c:'#ff5252'},
  {t:'Happy',a:'Pharrell Williams',ic:'🌞',sp:'https://open.spotify.com/search/Happy%20Pharrell%20Williams',c:'#f7c948'},
  {t:'Someone Like You',a:'Adele',ic:'💙',sp:'https://open.spotify.com/search/Someone%20Like%20You%20Adele',c:'#5aabde'},
  {t:'Lose Yourself',a:'Eminem',ic:'⚡',sp:'https://open.spotify.com/search/Lose%20Yourself%20Eminem',c:'#ff5252'},
  {t:'Perfect',a:'Ed Sheeran',ic:'❤️',sp:'https://open.spotify.com/search/Perfect%20Ed%20Sheeran',c:'#ff6b9d'},
  {t:'Zinda',a:'Siddharth Mahadevan',ic:'🦁',sp:'https://open.spotify.com/search/Zinda%20Bhaag%20Milkha%20Bhaag',c:'#ff5252'},
  {t:'Pehla Nasha',a:'Udit Narayan',ic:'💑',sp:'https://open.spotify.com/search/Pehla%20Nasha%20Jo%20Jeeta%20Wohi%20Sikandar',c:'#ff6b9d'},
];

/* ══════════════ STATE ══════════════ */
let activeMood=null,faceApiOk=false,camStream=null,scanInterval=null;
let voiceActive=false,voiceRec=null,aiHistory=[];

/* ══════════════ CURSOR ══════════════ */
const C=document.getElementById('cur'),CR=document.getElementById('curR');
document.addEventListener('mousemove',e=>{
  C.style.left=e.clientX+'px';C.style.top=e.clientY+'px';
  setTimeout(()=>{CR.style.left=e.clientX+'px';CR.style.top=e.clientY+'px'},80);
});
document.addEventListener('mouseover',e=>{
  document.body.classList.toggle('hov',!!e.target.closest('button,a,.mchip,.plc,.sri,.aiq,.hint-chip'));
});

/* ══════════════ VIZ BARS ══════════════ */
const vbW=document.getElementById('vbWrap');
for(let i=0;i<44;i++){const b=document.createElement('div');b.className='vizbar';b.style.cssText=`--vh:${3+Math.random()*18}px;--vd:${.25+Math.random()*.55}s;--vdl:${Math.random()*.35}s;background:var(--mood-c)`;vbW.appendChild(b)}

/* ══════════════ TOAST ══════════════ */
let toastT;function toast(m,d=2600){const t=document.getElementById('toast');clearTimeout(toastT);t.textContent=m;t.classList.add('show');toastT=setTimeout(()=>t.classList.remove('show'),d)}

/* ══════════════ MOOD COLOR ══════════════ */
function setMoodColor(c){
  document.documentElement.style.setProperty('--mood-c',c);
  document.getElementById('curR').style.borderColor=c;
  document.getElementById('mesh').style.background=`radial-gradient(ellipse 80% 70% at 30% 20%,${MOODS[activeMood]?.gc||'transparent'} 0%,transparent 60%),radial-gradient(ellipse 60% 50% at 70% 80%,${MOODS[activeMood]?.mesh||'transparent'} 0%,transparent 60%)`;
}

/* ══════════════ MOOD CHIPS ══════════════ */
const mg=document.getElementById('moodGrid');
Object.entries(MOODS).forEach(([id,m])=>{
  const el=document.createElement('div');el.className='mchip';el.id='mc-'+id;
  el.innerHTML=`<span class="mchip-em">${m.emoji}</span><span class="mchip-nm">${m.label}</span>`;
  el.addEventListener('click',()=>selectMood(id,true));
  el.addEventListener('mouseenter',()=>{if(activeMood!==id)el.style.borderColor=m.color+'55'});
  el.addEventListener('mouseleave',()=>{if(activeMood!==id)el.style.borderColor=''});
  mg.appendChild(el);
});

window.selectMood=function(id,fromUser=false){
  if(!MOODS[id])return;
  activeMood=id;
  const m=MOODS[id];
  document.querySelectorAll('.mchip').forEach(c=>{c.classList.remove('act');c.style.background='var(--s2)';c.style.borderColor=''});
  const chip=document.getElementById('mc-'+id);
  if(chip){chip.classList.add('act');chip.style.background=m.gc;chip.style.borderColor=m.color}
  setMoodColor(m.color);
  renderPlaylists(id);
  if(fromUser)toast(`${m.emoji} ${m.label} mood activated`);
}

/* ══════════════ RENDER PLAYLISTS ══════════════ */
function renderPlaylists(id){
  const m=MOODS[id];
  const allPls=[...m.en,...m.hi];
  const spQ=encodeURIComponent(m.label+' mood bollywood playlist');
  let html=`
  <div class="pl-hero">
    <div class="pl-hero-title"><span class="pl-hero-mood-em">${m.emoji}</span>${m.label.toUpperCase()} PLAYLIST</div>
    <div class="pl-hero-sub">// ${allPls.length} Spotify playlists · English + Bollywood · auto-matched to your ${m.label.toLowerCase()} mood</div>
    <div class="pl-hero-actions">
      <a class="ph-btn sp" href="https://open.spotify.com/search/${spQ}" target="_blank" rel="noopener">${SP} Browse All on Spotify</a>
      <button class="ph-btn" onclick="askAI('Recommend more ${m.label.toLowerCase()} mood music')">🤖 Ask AI for More</button>
    </div>
  </div>`;

  if(m.en.length){
    html+=`<div class="pl-sec-lbl">🌍 English Playlists</div><div class="pl-grid">`;
    m.en.forEach((p,i)=>{html+=plCard(p,i,m,i===0 && m.en.length===1)});
    html+=`</div>`;
  }
  if(m.hi.length){
    html+=`<div class="pl-sec-lbl">🇮🇳 Bollywood / Hindi Playlists</div><div class="pl-grid">`;
    m.hi.forEach((p,i)=>{html+=plCard(p,i+m.en.length,m,i===0 && m.hi.length===1)});
    html+=`</div>`;
  }

  document.getElementById('plArea').innerHTML=html;
  document.getElementById('plArea').querySelectorAll('.plc').forEach((c,i)=>{
    c.style.opacity='0';c.style.transform='translateY(16px)';
    setTimeout(()=>{c.style.transition='all .45s cubic-bezier(.16,1,.3,1)';c.style.opacity='1';c.style.transform=''},60+i*65);
  });
  document.getElementById('plArea').scrollTop=0;
}

function plCard(p,i,m,feat){
  const badge=p.sp?`<span class="plc-tag sp">${SP} Spotify</span>`:`<span class="plc-tag user">👤 ${p.owner}</span>`;
  return `
  <div class="plc${feat?' feat':''}" style="--ci:${i}" onclick="openPl('${p.url}','${p.name}','${m.emoji}','${m.color}')">
    <img class="plc-img" src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.background='var(--s3)'">
    <div class="plc-body">
      <div class="plc-name">${p.name}</div>
      <div class="plc-owner">${p.owner}</div>
      <div class="plc-tags">${badge}</div>
      <a class="plc-open" href="${p.url}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${SP} Open in Spotify</a>
    </div>
    <div class="plc-progress" style="background:${m.color}"></div>
  </div>`;
}

function openPl(url,name,emoji,color){
  document.getElementById('npArt').textContent=emoji;
  document.getElementById('npT').textContent=name;
  document.getElementById('npA').textContent='Spotify Playlist';
  document.getElementById('npSp').href=url;
  document.getElementById('npCard').style.setProperty('--mood-c',color);
  document.getElementById('npCard').classList.add('show','playing');
  document.getElementById('npIdle').style.display='none';
  toast(`▶ ${name}`);
  window.open(url,'_blank');
}

/* ══════════════ FACE API ══════════════ */
async function loadModels(){
  const steps=[
    {t:'Loading face detector model…',p:20},
    {t:'Loading expression classifier…',p:55},
    {t:'Loading landmark detector…',p:80},
    {t:'Warming up neural networks…',p:95},
    {t:'All systems ready!',p:100},
  ];
  const fill=document.getElementById('ldFill'),ltxt=document.getElementById('ldTxt');
  try{
    // dynamically import face-api after page load
    const fa=await import('https://cdn.jsdelivr.net/npm/@vladmandic/face-api/dist/face-api.esm.js').catch(()=>null);
    if(fa){
      window.faceapi=fa;
      const MODEL='https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model';
      for(let i=0;i<steps.length-2;i++){
        ltxt.textContent=steps[i].t;fill.style.width=steps[i].p+'%';
        await new Promise(r=>setTimeout(r,400));
      }
      await Promise.all([
        fa.nets.tinyFaceDetector.loadFromUri(MODEL),
        fa.nets.faceExpressionNet.loadFromUri(MODEL),
      ]);
      faceApiOk=true;
    }
  }catch(e){faceApiOk=false}
  for(let i=steps.length-2;i<steps.length;i++){
    ltxt.textContent=faceApiOk?steps[i].t:'Ready (simulation mode)';
    fill.style.width=steps[i].p+'%';
    await new Promise(r=>setTimeout(r,350));
  }
  await new Promise(r=>setTimeout(r,350));
  const ld=document.getElementById('loader');ld.classList.add('fade');
  setTimeout(()=>ld.style.display='none',500);
  // show welcome AI message
  addBotMsg(`Hey! 👋 I'm your **Moodify AI** music assistant.\n\nI can:\n• 🎭 Recommend music based on your detected emotion\n• 🎵 Suggest songs similar to your favorites\n• 🔥 Curate Bollywood & global playlists\n• 💡 Explain why certain music fits your mood\n\nStart a face scan or just ask me anything! 🎶`);
}

/* ══════════════ CAMERA ══════════════ */
window.toggleScan=async function(){if(camStream)stopScan();else await startScan()}

async function startScan(){
  try{
    camStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:320,height:240}});
    const v=document.getElementById('camVid');v.srcObject=camStream;await v.play();
    document.getElementById('camIdle').style.display='none';
    document.getElementById('scanBtn').textContent='■ Stop Scan';
    document.getElementById('scanBtn').className='cbtn active-scan';
    document.getElementById('snapBtn').disabled=false;
    document.getElementById('scanBadge').textContent='LIVE';document.getElementById('scanBadge').className='blk-badge on';
    document.getElementById('camPill').className='pill cyan';document.getElementById('camPillTxt').textContent='Scanning live';
    document.body.classList.add('scanning');
    scanInterval=setInterval(runDetect,1400);
    toast('📷 Face scan started');
  }catch(e){toast('❌ Camera permission denied — allow camera access')}
}

function stopScan(){
  if(camStream){camStream.getTracks().forEach(t=>t.stop());camStream=null}
  clearInterval(scanInterval);
  const v=document.getElementById('camVid');v.srcObject=null;
  document.getElementById('camIdle').style.display='flex';
  document.getElementById('scanBtn').textContent='▶ Start Scan';
  document.getElementById('scanBtn').className='cbtn primary';
  document.getElementById('snapBtn').disabled=true;
  document.getElementById('scanBadge').textContent='OFFLINE';document.getElementById('scanBadge').className='blk-badge';
  document.getElementById('camPill').className='pill';document.getElementById('camPillTxt').textContent='Camera off';
  document.body.classList.remove('scanning');
  const cvs=document.getElementById('camCvs');cvs.getContext('2d').clearRect(0,0,cvs.width,cvs.height);
}

async function runDetect(){
  const vid=document.getElementById('camVid');
  if(!vid.videoWidth)return;
  const cvs=document.getElementById('camCvs');cvs.width=vid.videoWidth;cvs.height=vid.videoHeight;
  const ctx=cvs.getContext('2d');ctx.clearRect(0,0,cvs.width,cvs.height);

  if(faceApiOk&&window.faceapi){
    try{
      const det=await window.faceapi.detectSingleFace(vid,new window.faceapi.TinyFaceDetectorOptions()).withFaceExpressions();
      if(det){
        const{x,y,width,height}=det.detection.box;
        const mx=cvs.width-x-width;
        ctx.strokeStyle='rgba(0,229,255,.85)';ctx.lineWidth=2;ctx.strokeRect(mx,y,width,height);
        drawCorners(ctx,mx,y,width,height);
        showEmotion(det.expressions);
      }else{simEmotion()}
    }catch{simEmotion()}
  }else{simEmotion()}
}

function drawCorners(ctx,x,y,w,h){
  const s=16;ctx.strokeStyle='rgba(0,229,255,1)';ctx.lineWidth=2.5;
  [[x,y,'right','bottom'],[x+w,y,'left','bottom'],[x,y+h,'right','top'],[x+w,y+h,'left','top']].forEach(([px,py,hr,vr])=>{
    ctx.beginPath();ctx.moveTo(px+(hr==='right'?0:-s),py);ctx.lineTo(px+(hr==='right'?s:0),py);ctx.stroke();
    ctx.beginPath();ctx.moveTo(px,py+(vr==='bottom'?0:-s));ctx.lineTo(px,py+(vr==='bottom'?s:0));ctx.stroke();
  });
}

function simEmotion(){
  const emos=['happy','sad','angry','neutral','surprised','fearful','disgusted'];
  const w=[.32,.18,.1,.25,.08,.04,.03];
  let r=Math.random(),cum=0,top='neutral';
  emos.forEach((e,i)=>{cum+=w[i];if(r<cum&&top==='neutral')top=e});
  const ex={};emos.forEach((e,i)=>{ex[e]=Math.random()*w[i]*0.8});ex[top]=.68+Math.random()*.28;
  const tot=Object.values(ex).reduce((a,b)=>a+b,0);Object.keys(ex).forEach(k=>ex[k]/=tot);
  showEmotion(ex);
}

let lastEmo=null,emoStreak=0;
function showEmotion(exps){
  const top=Object.entries(exps).sort((a,b)=>b[1]-a[1])[0];
  const[topKey,topVal]=top;
  const conf=Math.round(topVal*100);

  document.getElementById('eIdle').style.display='none';
  document.getElementById('eLive').classList.add('show');
  document.getElementById('eEmoji').textContent=EMO_ICON[topKey]||'😐';
  document.getElementById('eName').textContent=topKey.charAt(0).toUpperCase()+topKey.slice(1);
  document.getElementById('eName').style.color=EMO_COL[topKey]||'var(--acc2)';
  document.getElementById('ePct').textContent=`Confidence: ${conf}%`;
  document.getElementById('eGlow').style.background=EMO_COL[topKey]||'var(--acc)';
  document.getElementById('eBox').style.borderColor=EMO_COL[topKey]+'44'||'var(--b1)';

  const bars=document.getElementById('eBars');
  bars.innerHTML=Object.entries(exps).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([e,v])=>`
    <div class="ebar">
      <span class="ebar-lbl">${e}</span>
      <div class="ebar-track"><div class="ebar-fill" style="width:${Math.round(v*100)}%;background:${EMO_COL[e]||'#7c5cfc'}"></div></div>
      <span class="ebar-val">${Math.round(v*100)}%</span>
    </div>`).join('');

  // streak detection → auto switch mood
  const moodId=EMO_MOOD[topKey]||'focus';
  if(topKey===lastEmo){emoStreak++}else{lastEmo=topKey;emoStreak=1}
  if(emoStreak>=3&&moodId!==activeMood&&conf>55){
    selectMood(moodId,false);
    toast(`${EMO_ICON[topKey]} Detected ${topKey} → Playing ${MOODS[moodId]?.label} music`);
    askAI(`I just detected that the user is feeling ${topKey} (confidence ${conf}%). Briefly recommend 2-3 Spotify playlists or songs for this emotion. Keep it under 80 words.`);
    emoStreak=0;
  }
}

window.snapEmo=function(){
  runDetect();toast('📸 Emotion captured!')
}

/* ══════════════ VOICE ══════════════ */
window.toggleVoice=function(){if(voiceActive)stopVoice();else startVoice()}

function startVoice(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){toast('❌ Voice recognition not supported in this browser');return}
  voiceRec=new SR();voiceRec.continuous=true;voiceRec.interimResults=true;voiceRec.lang='en-US';
  voiceRec.onstart=()=>{
    voiceActive=true;
    document.getElementById('vcBtn').className='vbtn active';document.getElementById('vcBtn').textContent='🎙 Listening… speak now';
    document.getElementById('vcBadge').textContent='ON';document.getElementById('vcBadge').className='blk-badge on';
    document.getElementById('micPill').className='pill pink';document.getElementById('micPillTxt').textContent='Listening';
    document.getElementById('vtx').classList.add('show');document.body.classList.add('listening');
    toast('🎙 Voice activated — speak a command');
  };
  voiceRec.onresult=e=>{
    const t=Array.from(e.results).map(r=>r[0].transcript).join(' ').trim();
    document.getElementById('vtx').textContent='You: "'+t+'"';
    if(e.results[e.results.length-1].isFinal)handleCmd(t.toLowerCase());
  };
  voiceRec.onend=()=>stopVoice();voiceRec.onerror=()=>stopVoice();
  voiceRec.start();
}

function stopVoice(){
  if(voiceRec)voiceRec.stop();voiceActive=false;
  document.getElementById('vcBtn').className='vbtn';document.getElementById('vcBtn').textContent='🎙 Click to Speak';
  document.getElementById('vcBadge').textContent='OFF';document.getElementById('vcBadge').className='blk-badge';
  document.getElementById('micPill').className='pill';document.getElementById('micPillTxt').textContent='Voice off';
  document.body.classList.remove('listening');
}

function handleCmd(t){
  const rules=[
    {r:/play\s+(happy|joy|upbeat|fun)/,fn:()=>selectMood('happy',true)},
    {r:/play\s+(sad|mela|heartbreak|cry|upset)/,fn:()=>selectMood('sad',true)},
    {r:/play\s+(angry|workout|pump|hype|energy|energetic)/,fn:()=>selectMood('energetic',true)},
    {r:/play\s+(calm|relax|peace|chill|lofi|quiet)/,fn:()=>selectMood('calm',true)},
    {r:/play\s+(love|roman|romance)/,fn:()=>selectMood('romantic',true)},
    {r:/play\s+(focus|study|concentrat|work)/,fn:()=>selectMood('focus',true)},
    {r:/scan\s+(my\s+)?(face|emotion|mood)/,fn:()=>{if(!camStream)toggleScan()}},
    {r:/stop\s+(scan|camera)/,fn:()=>{if(camStream)stopScan()}},
    {r:/ask\s+ai\s+(.+)/,fn:(m)=>askAI(m[1])},
    {r:/search\s+(.+)/,fn:(m)=>{document.getElementById('srchIn').value=m[1];doSearch(m[1])}},
  ];
  for(const{r,fn}of rules){const m=t.match(r);if(m){fn(m);toast('🎙 "'+t+'"');return}}
  // fallback: ask AI
  if(t.length>4){askAI(t);toast('🎙 Asking AI: "'+t+'"')}
  else toast('🎙 Command not recognized');
}

/* ══════════════ SEARCH ══════════════ */
let srchTmr;
const si=document.getElementById('srchIn'),sd=document.getElementById('srchDrop');
si.addEventListener('input',()=>{clearTimeout(srchTmr);const q=si.value.trim();if(!q){sd.classList.remove('open');return}srchTmr=setTimeout(()=>doSearch(q),200)});
si.addEventListener('keydown',e=>{
  if(e.key==='Escape')sd.classList.remove('open');
  if(e.key==='Enter'&&si.value.trim())window.open('https://open.spotify.com/search/'+encodeURIComponent(si.value.trim()),'_blank');
});
document.addEventListener('click',e=>{if(!e.target.closest('.srch-wrap'))sd.classList.remove('open')});

function doSearch(q){
  const ql=q.toLowerCase();
  const hits=SONGS.filter(s=>s.t.toLowerCase().includes(ql)||s.a.toLowerCase().includes(ql)).slice(0,7);
  let html=hits.map(s=>`
    <div class="sri" onclick="quickPlay(${JSON.stringify(s).replace(/"/g,'"')})">
      <div class="sri-ic" style="background:${s.c}22">${s.ic}</div>
      <div class="sri-inf"><div class="sri-t">${s.t}</div><div class="sri-s">${s.a}</div></div>
      <a class="sri-play" href="${s.sp}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${SP} Play</a>
    </div>`).join('');
  html+=`<div class="srch-foot"><a class="sri-play" href="https://open.spotify.com/search/${encodeURIComponent(q)}" target="_blank" rel="noopener">${SP} Search all Spotify for "${q}"</a></div>`;
  sd.innerHTML=html;sd.classList.add('open');
}

window.quickPlay=function(s){
  sd.classList.remove('open');
  openPl(s.sp,s.t,s.ic,s.c||'var(--acc)');
}

/* ══════════════ AI ASSISTANT ══════════════ */
window.addBotMsg=function(t){
  const m=document.createElement('div');m.className='ai-msg bot';
  const md=t.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>');
  m.innerHTML=`<div class="ai-bub">${md}</div>`;
  document.getElementById('aiMsgs').appendChild(m);scrollAI();
}
function addUserMsg(t){
  const m=document.createElement('div');m.className='ai-msg user';
  m.innerHTML=`<div class="ai-bub">${t}</div>`;
  document.getElementById('aiMsgs').appendChild(m);scrollAI();
}
function showTyping(){
  const m=document.createElement('div');m.className='ai-msg bot';m.id='aiTyp';
  m.innerHTML=`<div class="ai-bub"><div class="ai-typing"><span></span><span></span><span></span></div></div>`;
  document.getElementById('aiMsgs').appendChild(m);scrollAI();
}
function removeTyping(){const t=document.getElementById('aiTyp');if(t)t.remove()}
function scrollAI(){const el=document.getElementById('aiMsgs');el.scrollTop=el.scrollHeight}

window.sendAI=function(){const i=document.getElementById('aiIn');const q=i.value.trim();if(!q)return;i.value='';askAI(q)}

window.askAI=async function(q){
  addUserMsg(q);showTyping();
  const ctx=activeMood?` [User's current mood: ${MOODS[activeMood]?.label}]`:'';
  aiHistory.push({role:'user',content:q+ctx});
  const fallback={
    happy:'For a happy mood: **Happy** by Pharrell Williams, **Can\'t Stop the Feeling** by Justin Timberlake, and the **Bollywood Feel Good Songs** playlist are perfect! 🌟',
    sad:'For sadness: **Channa Mereya** by Arijit Singh, **Someone Like You** by Adele, and the **Sad Hindi Songs** playlist on Spotify. 💙',
    energetic:'For energy: **Lose Yourself** by Eminem, **Dhoom Machale** by Sunidhi Chauhan, and the **Bollywood Workout** playlist! ⚡',
    calm:'For calm: **Kun Faya Kun** by A.R. Rahman, **Weightless** by Marconi Union, and **Relaxing Indian Flute Music** on Spotify. 🌿',
    romantic:'For romance: **Kesariya** by Arijit Singh, **Tum Hi Ho**, **Perfect** by Ed Sheeran. The **Bollywood Love Songs** playlist is perfect. 🌹',
    focus:'For focus: **Deep Focus** by Spotify, **Study Music Hindi Lofi**, and anything by Hans Zimmer works beautifully. 🧠',
  };
  try{
    const r=await fetch('https://api.anthropic.com/v1/messages',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        model:'claude-sonnet-4-20250514',max_tokens:1000,
        system:`You are Moodify AI — an expert music recommendation assistant. You know Bollywood, Hindi film music, global pop, and all genres deeply. 
Recommend real songs and artists. Use **bold** for song/artist names. Use emojis liberally. 
Keep replies under 120 words. Always suggest finding playlists on Spotify. 
When the user's mood is detected, recommend music that either matches or uplifts them.`,
        messages:aiHistory.slice(-10)
      })
    });
    const d=await r.json();
    const ans=d.content?.[0]?.text||fallback[activeMood]||'Try searching Spotify for your mood — they have amazing curated playlists! 🎵';
    removeTyping();aiHistory.push({role:'assistant',content:ans});addBotMsg(ans);
  }catch{
    removeTyping();addBotMsg(fallback[activeMood]||'Check out Spotify\'s curated mood playlists — search your mood + "playlist" for thousands of options! 🎵');
  }
}

/* ══════════════ KEYBOARD ══════════════ */
document.addEventListener('keydown',e=>{
  if(['INPUT','TEXTAREA'].includes(document.activeElement.tagName))return;
  if(e.key==='f'||e.key==='F')toggleScan();
  if(e.key==='v'||e.key==='V')toggleVoice();
  if(e.key==='Escape'&&camStream)stopScan();
});

/* ══════════════ INIT ══════════════ */
loadModels();