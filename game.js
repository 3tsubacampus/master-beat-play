'use strict';
/* M@STER BEAT: characters and animation definitions are kept per character. */
const CHARACTERS=[{id:'ayumu',name:'舞浜 歩',imageColor:'#e65aa8',voice:'あ、アンタがアタシのプロデューサー？アタシ、舞浜歩！アンタの名前は？',reply:n=>`${n}Pって言うんだ、これからよろしく！`,returnReply:n=>`おっ、${n}P！ これから一緒に頑張ろうな！`,profile:'765プロダクション / 19歳 / ダンスが得意',sprite:'assets/ayumu.png?v=43',frame:[192,208],columns:8,rows:11,animations:{idle:{row:0,count:6,fps:5},neutral:{row:0,start:6,count:1,fps:1},right:{row:1,count:8,fps:12},left:{row:2,count:8,fps:12},wave:{row:3,count:4,fps:6},jump:{row:4,count:5,fps:8},fail:{row:5,count:8,fps:8},wait:{row:6,count:6,fps:5},work:{row:7,count:6,fps:7},check:{row:8,count:6,fps:6},lookA:{row:9,count:8,fps:7},lookB:{row:10,count:8,fps:7}}},{id:'chihaya',name:'如月千早',imageColor:'#3975d7',voice:'初めまして。如月千早です。歌に真剣に向き合っていきたいと思っています。プロデューサーのお名前を教えていただけますか？',reply:n=>`${n}プロデューサー、これからよろしくお願いします。`,returnReply:n=>`${n}プロデューサーですね。これからも、よろしくお願いします。`,profile:'765プロダクション / 16歳 / 歌が得意',sprite:'assets/chihaya.png?v=45',frame:[576,624],columns:8,rows:11,animations:{idle:{row:0,count:7,fps:5},neutral:{row:0,start:0,count:1,fps:1},right:{row:1,count:8,fps:12},left:{row:2,count:8,fps:12},wave:{row:3,count:4,fps:6},jump:{row:4,count:5,fps:8},fail:{row:5,count:8,fps:8},wait:{row:6,count:6,fps:5},joy:{row:6,count:6,fps:7},work:{row:7,count:6,fps:7},check:{row:8,count:6,fps:6},lookA:{row:9,count:8,fps:7},lookB:{row:10,count:8,fps:7}}},{id:'arisa',name:'松田 亜利沙',imageColor:'#b54461',selectLine:'ありさと一緒に、アイドルの魅力をいっぱい見つけましょう！',voice:'はじめましてっ！ 松田亜利沙です！ プロデューサーさんのお名前、ありさに教えてください！',reply:n=>`${n}Pさんですねっ！ ありさ、精一杯頑張ります！`,returnReply:n=>`${n}Pさんっ！ ありさと一緒に、最高のステージを作りましょう！`,profile:'765プロダクション / 16歳 / アイドル研究が趣味',sprite:'assets/arisa.png?v=47',frame:[576,624],columns:8,rows:11,animations:{idle:{row:0,count:7,fps:5},neutral:{row:0,start:0,count:1,fps:1},right:{row:1,count:6,fps:9},left:{row:2,count:6,fps:9},wave:{row:3,count:4,fps:6},jump:{row:4,count:5,fps:8},fail:{row:5,count:8,fps:8},wait:{row:6,count:6,fps:5},joy:{row:6,count:6,fps:7},work:{row:7,count:6,fps:7},check:{row:8,count:6,fps:6},lookA:{row:9,count:8,fps:7},lookB:{row:10,count:8,fps:7}}},{id:'akane',name:'野々原 茜',imageColor:'#eb613f',selectLine:'プロちゃん、茜ちゃんと一緒なら絶対楽しくなるよ！',voice:'やっほー！ 野々原茜ちゃんだよ！ ところでプロちゃんのお名前、なんていうの？',reply:n=>`${n}プロちゃんね！ これから茜ちゃんとたくさん遊ぼうね！`,returnReply:n=>`${n}プロちゃん、茜ちゃんの出番だね！ 今日も楽しくいっちゃおー！`,profile:'765プロダクション / 16歳 / プリンが好き',sprite:'assets/akane.png?v=47',frame:[576,624],columns:8,rows:11,animations:{idle:{row:0,count:7,fps:5},neutral:{row:0,start:0,count:1,fps:1},right:{row:1,count:8,fps:12},left:{row:2,count:8,fps:12},wave:{row:3,count:4,fps:6},jump:{row:4,count:5,fps:8},fail:{row:5,count:8,fps:8},wait:{row:6,count:6,fps:5},joy:{row:6,count:6,fps:7},work:{row:7,count:6,fps:7},check:{row:8,count:6,fps:6},lookA:{row:9,count:8,fps:7},lookB:{row:10,count:8,fps:7}}}];
const KEY_TO_LANE={e:0,f:1,j:2,i:3};
const LANE_NAMES=['E','F','J','I'];
const STORE='masterbeat_v1';
const SETTINGS_KEY='masterbeat_settings_v1';
const volumeDefaults={fieldBgm:45,fieldSe:100,playBgm:100,playSe:100};
const volumes={...volumeDefaults};
let timingOffsetMs=0,noteSpeed=1;try{const settings=JSON.parse(localStorage.getItem(SETTINGS_KEY))||{};timingOffsetMs=Math.max(-200,Math.min(200,Number(settings.timingOffsetMs)||0));noteSpeed=Math.max(.5,Math.min(2,Number(settings.noteSpeed)||1));for(const k of Object.keys(volumes)){if(Number.isFinite(settings[k]))volumes[k]=Math.max(0,Math.min(100,settings[k]))}}catch{}
function savePlaySettings(){try{localStorage.setItem(SETTINGS_KEY,JSON.stringify({timingOffsetMs,noteSpeed,...volumes}))}catch{notify('設定を保存できませんでした')}}
function noteTravelSeconds(song){return 6*60/(Math.max(30,Number(song?.bpm)||120)*noteSpeed)}
let save;try{save=JSON.parse(localStorage.getItem(STORE))||{name:'',character:'ayumu',records:[]}}catch{save={name:'',character:'ayumu',records:[]}}
const $=s=>document.querySelector(s), screen=$('#screen');
let selected=0,game=null,raf=0,ctxAudio=null,toastTimer=0;
const character=()=>CHARACTERS[selected];
function persist(){try{localStorage.setItem(STORE,JSON.stringify(save))}catch{notify('保存に失敗しました')}}
function notify(s){const el=$('#toast');el.textContent=s;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2300)}
function userLabel(){$('#user-label').textContent=save.name?`${save.name}P`:''}
let homeKeyHandler=null;
let townBgm=null;
// Use a Web Audio gain for local media (including iOS), with native volume as fallback.
const mediaGains=new WeakMap(),mediaFades=new WeakMap();
function prepareMedia(el,source){
 try{const u=new URL(source,location.href);if(u.protocol!=='blob:'&&u.origin!==location.origin)return;const ac=audio();const gain=ac.createGain();gain.gain.value=1;ac.createMediaElementSource(el).connect(gain);gain.connect(ac.destination);mediaGains.set(el,gain)}catch{}
}
function mediaVolume(el,v){if(!el)return;v=Math.max(0,Math.min(1,v));const gain=mediaGains.get(el);if(gain)gain.gain.value=v;else el.volume=v}
function currentVolume(el){return el?(mediaGains.get(el)?.gain.value??el.volume):1}
function cancelFade(el){if(el){cancelAnimationFrame(mediaFades.get(el)||0);mediaFades.delete(el)}}
function fadeIn(el,target,duration=350,curve=1){cancelFade(el);const start=performance.now();mediaVolume(el,0);function step(t){if(el.paused){mediaFades.delete(el);return}const f=Math.max(0,Math.min(1,(t-start)/duration));mediaVolume(el,target()*Math.pow(f,curve));if(f<1)mediaFades.set(el,requestAnimationFrame(step));else mediaFades.delete(el)}mediaFades.set(el,requestAnimationFrame(step))}
function playFaded(el,target,duration=350,curve=1){cancelFade(el);mediaVolume(el,0);return el.play().then(()=>{if(!el.paused)fadeIn(el,target,duration,curve)})}
function updateFieldVolume(){for(const el of [townBgm,previewAudio])if(el){cancelFade(el);mediaVolume(el,volumes.fieldBgm/100)}}
// Dispose of the old audio element so a pending seek or play cannot leak
// a fragment of its previous playback position on the next town entry.
function stopTownBgm(){
 const old=townBgm;townBgm=null;if(!old)return;
 cancelFade(old);mediaVolume(old,0);old.pause();
 const gain=mediaGains.get(old);if(gain){try{gain.disconnect()}catch{}mediaGains.delete(old)}
 old.removeAttribute('src');try{old.load()}catch{}
}
function playTownBgm(){
 stopTownBgm();
 // Every visit starts on a new element, whose initial position is exactly zero.
 const el=townBgm=new Audio("assets/town.m4a");el.loop=true;el.preload='auto';
 el.addEventListener("error",()=>{});
 prepareMedia(el,el.src);
 mediaVolume(el,0);
 try{audio()}catch{}
 playFaded(el,()=>volumes.fieldBgm/100).catch(()=>{});
}
let portraitRaf=0;
function view(html,{keepTown=false}={}){cancelAnimationFrame(portraitRaf);if(homeKeyHandler){document.removeEventListener('keydown',homeKeyHandler);homeKeyHandler=null}if(!keepTown)stopTownBgm();stopGame();if(cityState){cancelAnimationFrame(cityState.raf);cityState=null}screen.innerHTML=html;userLabel()}
function animatePortrait(interactive=false){
 const el=screen.querySelector('.portrait');if(!el)return;const c=character(),anims=c.animations;let motion='idle',started=performance.now();
 el.classList.remove('portrait-animated');el.classList.add('portrait-live');
 if(interactive){el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',c.name+'のモーション');const trigger=()=>{const candidates=['wave','jump','work','check',anims.joy?'joy':'wait'].filter(n=>anims[n]&&n!==motion);motion=candidates[Math.floor(Math.random()*candidates.length)]||'idle';started=performance.now();fieldSound()};el.onclick=trigger;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();trigger()}}}
 function frame(t){if(!el.isConnected)return;let a=anims[motion],elapsed=(t-started)/1000;if(motion!=='idle'&&elapsed>=a.count/a.fps){motion='idle';started=t;a=anims.idle;elapsed=0}const i=(a.start||0)+Math.floor(Math.max(0,elapsed)*a.fps)%a.count;el.style.backgroundPosition=`${i*100/(c.columns-1)}% ${a.row*100/(c.rows-1)}%`;portraitRaf=requestAnimationFrame(frame)}portraitRaf=requestAnimationFrame(frame)
}
function portrait(extra=''){const c=character();return `<div class="portrait ${extra}" style="background-image:url('${c.sprite}');--idol-glow:${c.imageColor||'#d58cff'};--sheet-cols:${c.columns};--sheet-rows:${c.rows};--idle-steps:${c.animations.idle.count};--idle-pos:${c.animations.idle.count*100/(c.columns-1)}%;--idle-duration:${c.animations.idle.count/c.animations.idle.fps}s" aria-label="${c.name}"></div>`}
function title(){view(`<section class="panel title-panel"><p class="sub">✦ THE SPARKLING RHYTHM WORLD ✦</p><h1 class="hero">M@STER BEAT</h1><div class="actions"><button id="start">スタート！</button></div></section>`);$('#start').onclick=()=>{if(save.name&&CHARACTERS.some(c=>c.id===save.character)){selected=Math.max(0,CHARACTERS.findIndex(c=>c.id===save.character));city()}else choose()}}
function choose(){const c=character();view(`<section class="panel"><h2>プレイキャラを選ぼう</h2><div class="character"><button class="alt" id="prev">❮</button>${portrait('portrait-animated')}<button class="alt" id="next">❯</button></div><h2>${c.name}</h2><p class="profile">${c.profile}</p><div class="bubble">「${c.selectLine||(c.id==='chihaya'?'歌なら、私に任せてください。':'よーし、アタシに任せて！')}」</div><div class="actions"><button id="confirm">このアイドルに決定！</button><button class="alt" id="back">戻る</button></div></section>`);$('#prev').onclick=()=>{selected=(selected+CHARACTERS.length-1)%CHARACTERS.length;choose()};$('#next').onclick=()=>{selected=(selected+1)%CHARACTERS.length;choose()};$('#confirm').onclick=()=>{if(save.name){save.character=c.id;persist();greeting(true)}else story()};$('#back').onclick=()=>{if(save.name){selected=Math.max(0,CHARACTERS.findIndex(x=>x.id===save.character));office()}else title()};animatePortrait(true)}
function story(){const c=character();save.character=c.id;persist();view(`<section class="panel"><h2>✦ はじまりの出会い ✦</h2>${portrait()}<div class="bubble">「${c.voice}」</div><div class="actions"><button id="next">名前を入力する</button></div></section>`);$('#next').onclick=()=>nameScreen(false)}
const BLOCKED=['ばか','しね','ころす','死ね','殺す','fuck','nigger','sex','admin','administrator','運営','公式'];
function validName(name){if(!name||name.length>14)return false;if(/[<>\x00-\x1f\x7f]/.test(name))return false;return !BLOCKED.some(w=>name.toLocaleLowerCase().includes(w))}
function nameScreen(edit){view(`<section class="panel"><h2>${edit?'プロデューサー名の変更':'あなたの名前は？'}</h2><p class="muted">1〜14文字 / 公開ランキングを想定した名前チェック（暫定）</p><form id="name-form"><input class="name-input" id="name" maxlength="14" autocomplete="off" placeholder="プロデューサー名" aria-label="プロデューサー名"><div class="actions"><button type="submit">決定</button><button class="alt" type="button" id="cancel">戻る</button></div></form></section>`);$('#name').value=save.name;$('#cancel').onclick=edit?home:story;$('#name-form').onsubmit=e=>{e.preventDefault();const name=$('#name').value.trim();if(!validName(name)){notify('その名前は使えません。別の名前を入力してね');return}save.name=name;persist();if(edit){home()}else greeting()}}
function greeting(reselected=false){view(`<section class="panel"><h2>✦ よろしくね！ ✦</h2>${portrait()}<div class="bubble" id="reply"></div><div class="actions"><button id="go">街へ行こう！</button></div></section>`);$('#reply').textContent=`「${(reselected?character().returnReply||character().reply:character().reply)(save.name)}」`;$('#go').onclick=()=>city();animatePortrait()}
let cityState=null;
function city(position=null){
 if(position instanceof Event)position=null;
 view(`<section class="city-screen" aria-label="M@STER TOWN"><div class="city" id="city-map"><div class="town-ground" aria-hidden="true"><div class="town-road"></div><div class="town-path town-path-top"></div><div class="town-path town-path-home"></div><div class="town-plaza"></div><div class="town-flowerbed f1"></div><div class="town-flowerbed f2"></div><div class="town-tree t1"></div><div class="town-tree t2"></div><div class="town-tree t3"></div><div class="town-tree t4"></div></div>
<div class="town-building town-office" data-dest="office" aria-label="事務所"><div class="town-building-shadow"></div><div class="town-side"></div><div class="town-front"><div class="office-sign">765 PRO</div><div class="office-windows"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="town-door"></div></div><div class="office-roof"></div><div class="town-label">事務所</div></div>
<div class="town-building town-live" data-dest="live" aria-label="ライブ会場"><div class="town-building-shadow"></div><div class="town-side"></div><div class="town-front"><div class="live-marquee">LIVE HALL</div><div class="live-poster poster-left"></div><div class="live-poster poster-right"></div><div class="town-door"></div></div><div class="live-roof"></div><div class="town-label">ライブ会場</div></div>
<div class="town-building town-home" data-dest="home" aria-label="自宅"><div class="town-building-shadow"></div><div class="town-side"></div><div class="town-front"><div class="home-window"></div><div class="town-door"></div></div><div class="home-roof"></div><div class="town-label">自宅</div></div><div class="town-player-shadow" aria-hidden="true"></div><div class="city-player" id="city-player" role="button" tabindex="0" aria-label="アイドルをジャンプさせる"></div><div class="city-banner">M@STER TOWN <small>街を歩いて目的地へ</small></div><button class="alt town-settings-btn" id="town-settings">⚙ 設定</button><div class="city-bottom"><div class="city-hint" id="city-hint">WASD 移動 / L 入る</div><button id="enter-building" disabled>近づいて入る（L）</button></div><div class="city-controls" aria-label="スマホ用移動キー"><button data-move="up" aria-label="上へ">▲</button><div><button data-move="left" aria-label="左へ">◀</button><button data-move="down" aria-label="下へ">▼</button><button data-move="right" aria-label="右へ">▶</button></div></div></div></section>`,{keepTown:true});playTownBgm();
 cityState={x:position?.x??50,y:position?.y??63,keys:new Set(),touchMoves:new Map(),near:null,frame:0,last:performance.now(),facing:'right',cursor:null,jumpAt:null};
 $('#town-settings').onclick=()=>fieldSettings({x:cityState.x,y:cityState.y});
 const destinations=[{x:25,y:40,name:'事務所',go:office},{x:75,y:40,name:'ライブ会場',go:musicSelect},{x:75,y:76,name:'自宅',go:home}];
 const player=$('#city-player'),enter=$('#enter-building'),hint=$('#city-hint');
 const map=$('#city-map'),shadow=map.querySelector('.town-player-shadow');
 const buildings=[...map.querySelectorAll('.town-building')];
 const jump=()=>{if(cityState&&cityState.jumpAt===null){cityState.jumpAt=performance.now();fieldSound()}};
 player.addEventListener('click',e=>{e.stopPropagation();jump()});
 player.addEventListener('contextmenu',e=>e.preventDefault());
 player.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();jump()}});
 player.style.backgroundImage=`url("${character().sprite}")`;
 player.style.backgroundSize=`${character().columns*100}% ${character().rows*100}%`;
 function blocked(x,y){
  const r=map.getBoundingClientRect(),px=r.left+x*r.width/100,py=r.top+y*r.height/100;
  return buildings.some(b=>{const q=b.getBoundingClientRect();return px>q.left+5&&px<q.right-5&&py>q.top+q.height*.34&&py<q.bottom-13});
 }
 // 画像の9・10行目にある顔向き違いのコマを、カーソル方向に合わせて使用。
 map.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||!cityState)return;
  cityState.cursor={x:e.clientX,y:e.clientY};
 });
 map.addEventListener('pointerleave',()=>{if(cityState)cityState.cursor=null});
 function update(timestamp){
  const st=cityState;if(!st)return;
  const dt=Math.min((timestamp-st.last)/1000,.05);st.last=timestamp;
  const held=dir=>[...st.keys].some(key=>CITY_KEYS[key]===dir)||[...st.touchMoves.values()].includes(dir);
  const dx=Number(held('right'))-Number(held('left'));
  const dy=Number(held('down'))-Number(held('up'));
  const moving=!!(dx||dy);
  if(moving){
   const len=Math.hypot(dx,dy);
   const w=map.clientWidth,h=map.clientHeight,speed=Math.min(w,h)*.40;
   const nx=Math.max(7,Math.min(93,st.x+dx/len*speed*dt/w*100));
   const ny=Math.max(15,Math.min(88,st.y+dy/len*speed*dt/h*100));
   if(!blocked(nx,st.y))st.x=nx;
   if(!blocked(st.x,ny))st.y=ny;
   st.frame+=dt;
   if(dx<0)st.facing='left';else if(dx>0)st.facing='right';
  }else st.frame=0;
  const near=destinations.find(d=>Math.hypot((st.x-d.x)*map.clientWidth/100,(st.y-d.y)*map.clientHeight/100)<Math.max(48,Math.min(95,Math.min(map.clientWidth,map.clientHeight)*.14)));
  buildings.forEach((b,i)=>b.classList.toggle('town-near',near===destinations[i]));
  st.near=near||null;
  enter.disabled=!near;
  enter.textContent=near?`${near.name}に入る（L）`:'近づいて入る（L）';
  hint.textContent=near?`${near.name}に到着！ Lキーで入る`:'WASD 移動 / L 入る';
  player.style.left=shadow.style.left=st.x+'%';player.style.top=shadow.style.top=st.y+'%';
  const c=character();
  let a,frame;
  const jumpAnim=c.animations.jump;
  const jumpDuration=jumpAnim.count/jumpAnim.fps;
  let jumpTime=st.jumpAt===null?null:Math.max(0,(timestamp-st.jumpAt)/1000);
  if(jumpTime!==null&&jumpTime>=jumpDuration){st.jumpAt=null;jumpTime=null}
  const lift=jumpTime===null?0:Math.sin(Math.PI*jumpTime/jumpDuration);
  player.style.setProperty('--jump-lift',`${-lift*player.offsetHeight*.42}px`);
  shadow.style.opacity=String(.52-lift*.22);
  shadow.style.setProperty('--shadow-scale',String(1-lift*.30));
  if(jumpTime!==null){
   a=jumpAnim;frame=Math.min(a.count-1,Math.floor(jumpTime*a.fps));
  }else if(moving){
   a=c.animations[st.facing];
   frame=Math.floor(st.frame*a.fps)%a.count;
  }else{
   const r=player.getBoundingClientRect();
   const mx=st.cursor?st.cursor.x-(r.left+r.width/2):0;
   const my=st.cursor?st.cursor.y-(r.top+r.height/2):0;
   const dist=Math.hypot(mx,my);
   if(st.cursor&&dist<220&&dist>12&&c.animations.lookA&&c.animations.lookB){
    // 元画像の「lookA」「lookB」は顔の向きが少しずつ異なる8コマ。
    // 走行コマではなく、この静止コマを選んで顔を向ける。
    const angle=Math.atan2(my,mx);
    if(mx>=0){
     a=c.animations.lookA;
     frame=Math.max(0,Math.min(a.count-1,Math.round((angle+Math.PI/2)/Math.PI*(a.count-1))));
    }else{
     a=c.animations.lookB;
     frame=Math.max(0,Math.min(a.count-1,Math.round(((angle<0?angle+Math.PI*2:angle)-Math.PI/2)/Math.PI*(a.count-1))));
    }
   }else{
    a=c.animations.idle;
    frame=Math.floor(timestamp/1000*a.fps)%a.count;
   }
  }
  player.style.backgroundPosition=`${(frame+(a.start||0))*100/(c.columns-1)}% ${a.row*100/(c.rows-1)}%`;
  st.raf=requestAnimationFrame(update);
 }
 enter.onclick=()=>{if(cityState?.near)cityState.near.go()};
 const pad=map.querySelector('.city-controls'),st=cityState;
 const clearPointer=e=>{st.touchMoves.delete(e.pointerId)};
 pad.addEventListener('pointerdown',e=>{
  const btn=e.target.closest('[data-move]');if(!btn||e.button!==0)return;
  e.preventDefault();e.stopPropagation();st.cursor=null;
  st.touchMoves.set(e.pointerId,btn.dataset.move);
  try{pad.setPointerCapture(e.pointerId)}catch{}
 });
 pad.addEventListener('pointermove',e=>{
  if(!st.touchMoves.has(e.pointerId))return;
  const btn=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-move]');
  st.touchMoves.set(e.pointerId,btn&&pad.contains(btn)?btn.dataset.move:null);
 });
 for(const event of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(event,clearPointer);
 pad.addEventListener('contextmenu',e=>e.preventDefault());
 cityState.raf=requestAnimationFrame(update);
}
function office(){view(`<section class="office-screen"><h2 class="office-heading">事務所</h2><div class="panel">${portrait()}<p>現在のアイドル：${character().name}</p><div class="actions"><button id="switch">キャラを変更</button><button class="alt" id="city">街へ戻る</button><button class="alt" id="title">タイトルに戻る</button></div></div></section>`);animatePortrait();$('#switch').onclick=choose;$('#city').onclick=city;$('#title').onclick=title}
function home(){
 view(`<section class="home-room studio-room" aria-label="プロデューサーの自室">
  <div class="studio-wall" aria-hidden="true"></div><div class="studio-floor" aria-hidden="true"></div>
  <div class="room-title">MY ROOM <small id="room-owner"></small></div>
  <div class="studio-scene">
   <div class="studio-window" aria-hidden="true"><i></i></div>
   <div class="studio-poster" aria-hidden="true"><i></i><b>M@STER BEAT</b></div>
   <div class="studio-rug" aria-hidden="true"></div>
   <div class="studio-bed" aria-hidden="true"><i class="bed-head"></i><i class="bed-base"></i><i class="bed-mattress"></i><i class="bed-pillow"></i><i class="bed-quilt"></i></div>
   <div class="studio-desk" aria-hidden="true"><i class="desk-top"></i><i class="desk-left"></i><i class="desk-right"></i><i class="desk-drawer"></i></div>
   <div class="studio-chair" aria-hidden="true"><i></i><b></b><em></em></div>
   <button class="room-item room-computer" id="home-ranking" aria-label="パソコン：楽曲別ランキング"><i class="pc-monitor"><i></i></i><i class="pc-stand"></i><i class="pc-keyboard"></i><span>楽曲別ランキング</span></button>
   <button class="room-item room-notebook" id="rename" aria-label="手帳：名前を変更"><i class="notebook-cover"><i></i></i><span>名前を変更</span></button>
   <button class="room-item room-door" id="city" aria-label="部屋のドア：街へ戻る"><i class="door-frame"></i><i class="door-panel"></i><i class="door-knob"></i><span>街へ戻る</span></button>
   <button class="room-item room-reset" id="memory-reset" aria-label="シュレッダー：記憶を消去する"><i class="shredder-body"></i><i class="shredder-slot"></i><i class="shredder-paper"></i><span>記憶を消去する</span></button>
  </div><div class="room-hint">J / K 選択　L 決定</div></section>`);
 $('#room-owner').textContent=save.name+'P の自宅';
 const ids=['home-ranking','rename','memory-reset','city'];
 const actions=[homeRanking,()=>nameScreen(true),memoryResetScreen,city];
 let focus=-1;
 function select(i){
   focus=(i+ids.length)%ids.length;
   ids.forEach((id,k)=>{
     const button=$('#'+id);
     button.classList.toggle('room-focused',k===focus);
     button.setAttribute('aria-selected',String(k===focus));
     if(k!==focus)button.blur();
   });
 }
 ids.forEach((id,i)=>{
   const button=$('#'+id);
   button.onclick=()=>{select(i);actions[i]()};
 });
 // No ranking is opened or highlighted automatically upon entering the room.
 const key=e=>{
   if(!document.querySelector('.home-room'))return
   if(e.repeat)return;
   const k=e.key.toLowerCase();
   if(['j','k','l','arrowleft','arrowright'].includes(k)){
     e.preventDefault();e.stopImmediatePropagation();
     if(k==='j'||k==='arrowleft')select(focus<0?0:focus-1);
     else if(k==='k'||k==='arrowright')select(focus<0?0:focus+1);
     else if(focus>=0)actions[focus]();
     else select(0);
   }
 };
 homeKeyHandler=key;
 document.addEventListener('keydown',key);
}
function memoryResetScreen(){
 view(`<section class="panel memory-reset-panel"><h2>記憶を消去する</h2><p>プレイヤー名、担当アイドル、スコア・ランキング記録、設定、自作曲（音源・ジャケット・譜面）をすべて削除します。</p><p class="reset-warning">この操作は取り消せません。</p><div class="actions"><button class="alt" id="reset-cancel">戻る</button><button class="reset-danger" id="reset-confirm">初期化する</button></div><p id="reset-status" role="status"></p></section>`);
 $('#reset-cancel').onclick=home;
 $('#reset-confirm').onclick=async()=>{
  const confirmButton=$('#reset-confirm'),cancelButton=$('#reset-cancel'),status=$('#reset-status');
  confirmButton.disabled=cancelButton.disabled=true;status.textContent='データを削除しています…';
  try{
   stopPreview();stopEditorAudio();stopGame();
   const db=await openSongs();
   await new Promise((resolve,reject)=>{
    const tx=db.transaction('songs','readwrite');
    tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error('aborted'));
    tx.objectStore('songs').clear();
   });
   // Current rankings live in the same local save; no public server is connected.
   localStorage.removeItem(STORE);localStorage.removeItem(SETTINGS_KEY);
   save={name:'',character:'ayumu',records:[]};selected=0;activeSong=null;songSelectState=null;officialDrafts=Object.create(null);
   timingOffsetMs=0;noteSpeed=1;Object.assign(volumes,volumeDefaults);
   title();
  }catch{
   status.textContent='初期化を完了できませんでした。もう一度お試しください。';
   confirmButton.disabled=cancelButton.disabled=false;
  }
 };
}
function resultRank(percent){return percent>=100-1e-8?'S':percent>=95?'AA':percent>=90?'A':percent>=80?'B':percent>=70?'C':'D'}
function scorePercent(result){return Number.isFinite(Number(result.scorePercent))?Math.max(0,Math.min(100,Number(result.scorePercent))):Math.max(0,Math.min(100,(Number(result.successRate)||0)*100))}
function bestRecord(songId,difficulty){return save.records.filter(r=>r.song===songId&&r.difficulty===difficulty).sort((a,b)=>scorePercent(b)-scorePercent(a)||b.score-a.score)[0]}
async function homeRanking(){const room=screen.querySelector('.home-room');await loadOfficialEdits();if(room&&!room.isConnected)return;const official=officialCatalog();view(`<section class="panel"><h2>楽曲別ランキング</h2><p class="muted">公式提供楽曲のみ対象。現在はこの端末の自己ベストを表示しています。オンライン公開ランキングは未実装です。</p><div id="ranking-list"></div><div class="actions"><button id="back-home">自宅へ戻る</button></div></section>`);const root=$('#ranking-list');for(const song of official){const box=document.createElement('div');box.className='ranking-song';const h=document.createElement('h3');h.textContent=song.title;box.append(h);for(const difficulty of ['HARD','MASTER']){const best=save.records.filter(r=>r.song===song.id&&r.difficulty===difficulty).sort((a,b)=>b.score-a.score)[0];const line=document.createElement('p');line.textContent=`${difficulty}　${best?best.score.toLocaleString()+' SCORE / '+(best.cleared?'CLEAR':'FAILED'):'記録なし'}`;box.append(line)}root.append(box)}$('#back-home').onclick=home}
// User songs and large audio/artwork files are stored separately in IndexedDB.
const DB_NAME='masterbeat_songs_v1';
let dbPromise=null, previewAudio=null, previewURL=null, activeSong=null, songAudio=null, songURL=null, editorAudio=null, editorURL=null, editorState=null;
// Public-site tutorial music: serve this WAV alongside the website.
// No local file picker or per-browser IndexedDB upload is needed.
const TUTORIAL_AUDIO_URL='assets/tutorial.wav';
const TUTORIAL_CHART=[{"t":2.970091,"l":[0],"type":"tap"},{"t":4.424636,"l":[1],"type":"tap"},{"t":5.879182,"l":[2],"type":"tap"},{"t":7.333727,"l":[3],"type":"tap"},{"t":8.788273,"l":[3],"type":"tap"},{"t":10.242818,"l":[2],"type":"tap"},{"t":11.697364,"l":[2],"type":"tap"},{"t":13.151909,"l":[1],"type":"tap"},{"t":14.606455,"l":[0],"type":"tap"},{"t":16.061,"l":[3],"type":"tap"},{"t":17.515545,"l":[3],"type":"hold","duration":1.454545},{"t":18.970091,"l":[2],"type":"tap"},{"t":20.424636,"l":[1],"type":"tap"},{"t":21.879182,"l":[0],"type":"tap"},{"t":23.333727,"l":[0,2],"type":"double"},{"t":24.788273,"l":[3],"type":"tap"},{"t":26.242818,"l":[2],"type":"tap"},{"t":27.697364,"l":[1],"type":"tap"},{"t":29.151909,"l":[1],"type":"tap"},{"t":30.606455,"l":[0],"type":"tap"},{"t":32.061,"l":[3],"type":"tap"},{"t":33.515545,"l":[2],"type":"tap"},{"t":34.970091,"l":[2],"type":"hold","duration":1.454545},{"t":36.424636,"l":[1],"type":"tap"},{"t":37.879182,"l":[0],"type":"tap"},{"t":39.333727,"l":[3],"type":"tap"},{"t":40.788273,"l":[1,3],"type":"double"},{"t":42.242818,"l":[2],"type":"tap"},{"t":43.697364,"l":[1],"type":"tap"},{"t":45.151909,"l":[0],"type":"tap"},{"t":46.606455,"l":[0],"type":"tap"},{"t":48.061,"l":[3],"type":"tap"},{"t":49.515545,"l":[2],"type":"tap"},{"t":50.970091,"l":[1],"type":"tap"},{"t":52.424636,"l":[1],"type":"hold","duration":1.454545},{"t":53.879182,"l":[0],"type":"tap"},{"t":55.333727,"l":[3],"type":"tap"},{"t":56.788273,"l":[2],"type":"tap"},{"t":58.242818,"l":[0,2],"type":"double"},{"t":59.697364,"l":[1],"type":"tap"},{"t":61.151909,"l":[0],"type":"tap"},{"t":62.606455,"l":[3],"type":"tap"},{"t":64.061,"l":[3],"type":"tap"},{"t":65.515545,"l":[2],"type":"tap"},{"t":66.970091,"l":[1],"type":"tap"},{"t":68.424636,"l":[0],"type":"tap"},{"t":69.879182,"l":[0],"type":"hold","duration":1.454545},{"t":71.333727,"l":[3],"type":"tap"},{"t":72.788273,"l":[2],"type":"tap"},{"t":74.242818,"l":[1],"type":"tap"},{"t":75.697364,"l":[1,3],"type":"double"},{"t":77.151909,"l":[0],"type":"tap"},{"t":78.606455,"l":[3],"type":"tap"},{"t":80.061,"l":[2],"type":"tap"},{"t":81.515545,"l":[2],"type":"tap"},{"t":82.970091,"l":[1],"type":"tap"},{"t":84.424636,"l":[0],"type":"tap"},{"t":85.879182,"l":[3],"type":"tap"},{"t":87.333727,"l":[3],"type":"hold","duration":1.454545},{"t":88.788273,"l":[2],"type":"tap"},{"t":90.242818,"l":[1],"type":"tap"},{"t":91.697364,"l":[0],"type":"tap"},{"t":93.151909,"l":[0],"type":"tap"}];
const tutorialSong={id:'tutorial',title:'First Sparkle',artist:'M@STER BEAT',bpm:165,preview:28,timeSignatures:[{beat:0,beats:4}],notes:TUTORIAL_CHART,kind:'tutorial',audioUrl:TUTORIAL_AUDIO_URL,duration:96.136};

// Brand New Theater!: first 102 seconds, onset-derived chart timings from the bundled audio.
// Note: automatic transient analysis is not a manual vocal/melody transcription.
const BNT_BPM=177, BNT_DURATION=102;
const CLEAR_RATE=0.70;
const BNT_CHARTS={"HARD":[{"t":1.533,"l":[0],"type":"tap"},{"t":1.858,"l":[1],"type":"tap"},{"t":2.206,"l":[2],"type":"tap"},{"t":2.902,"l":[3],"type":"tap"},{"t":3.228,"l":[0],"type":"tap"},{"t":3.576,"l":[3],"type":"tap"},{"t":3.924,"l":[2],"type":"tap"},{"t":4.412,"l":[1],"type":"tap"},{"t":4.76,"l":[2,0],"type":"double"},{"t":5.085,"l":[0],"type":"tap"},{"t":5.433,"l":[3],"type":"tap"},{"t":6.107,"l":[0],"type":"tap"},{"t":6.455,"l":[1],"type":"tap"},{"t":6.803,"l":[0],"type":"tap"},{"t":7.129,"l":[3],"type":"tap"},{"t":7.454,"l":[0],"type":"tap"},{"t":7.964,"l":[2],"type":"tap"},{"t":8.475,"l":[1],"type":"tap"},{"t":8.986,"l":[0],"type":"tap"},{"t":9.334,"l":[1],"type":"tap"},{"t":9.822,"l":[0],"type":"tap"},{"t":10.495,"l":[1],"type":"tap"},{"t":10.867,"l":[0],"type":"tap"},{"t":11.865,"l":[3],"type":"tap"},{"t":12.399,"l":[0],"type":"tap"},{"t":12.887,"l":[1],"type":"tap"},{"t":13.212,"l":[3],"type":"tap"},{"t":13.723,"l":[0],"type":"tap"},{"t":14.048,"l":[3],"type":"tap"},{"t":14.582,"l":[2],"type":"tap"},{"t":15.093,"l":[1],"type":"tap"},{"t":15.395,"l":[2],"type":"tap"},{"t":15.929,"l":[3],"type":"tap"},{"t":16.277,"l":[1],"type":"tap"},{"t":16.625,"l":[0],"type":"tap"},{"t":16.927,"l":[3],"type":"tap"},{"t":17.276,"l":[0],"type":"tap"},{"t":17.81,"l":[1],"type":"tap"},{"t":18.646,"l":[0],"type":"tap"},{"t":19.156,"l":[1],"type":"tap"},{"t":19.482,"l":[2],"type":"tap"},{"t":20.503,"l":[3],"type":"tap"},{"t":21.014,"l":[1,3],"type":"double"},{"t":21.362,"l":[0],"type":"tap"},{"t":21.687,"l":[1],"type":"tap"},{"t":22.036,"l":[2],"type":"tap"},{"t":22.361,"l":[3],"type":"tap"},{"t":22.709,"l":[0],"type":"tap"},{"t":23.034,"l":[2],"type":"tap"},{"t":23.382,"l":[3],"type":"tap"},{"t":23.708,"l":[0],"type":"tap"},{"t":24.056,"l":[1],"type":"tap"},{"t":24.404,"l":[2],"type":"tap"},{"t":24.729,"l":[3],"type":"tap"},{"t":25.078,"l":[0],"type":"tap"},{"t":25.426,"l":[1],"type":"tap"},{"t":25.774,"l":[3],"type":"tap"},{"t":26.099,"l":[0],"type":"tap"},{"t":26.448,"l":[1],"type":"tap"},{"t":26.796,"l":[2],"type":"tap"},{"t":27.121,"l":[3],"type":"tap"},{"t":27.469,"l":[0],"type":"tap"},{"t":27.794,"l":[1],"type":"tap"},{"t":28.143,"l":[2],"type":"tap"},{"t":28.468,"l":[0],"type":"tap"},{"t":28.816,"l":[1],"type":"tap"},{"t":29.141,"l":[2],"type":"tap"},{"t":30.163,"l":[3],"type":"tap"},{"t":30.511,"l":[2],"type":"tap"},{"t":31.022,"l":[1],"type":"tap"},{"t":31.533,"l":[2],"type":"tap"},{"t":31.858,"l":[1],"type":"tap"},{"t":32.183,"l":[3],"type":"tap"},{"t":32.531,"l":[0],"type":"tap"},{"t":32.879,"l":[1],"type":"tap"},{"t":33.228,"l":[0],"type":"tap"},{"t":33.553,"l":[3,1],"type":"double"},{"t":34.087,"l":[2],"type":"tap"},{"t":34.575,"l":[1],"type":"tap"},{"t":35.248,"l":[0],"type":"tap"},{"t":35.596,"l":[1],"type":"tap"},{"t":35.921,"l":[3],"type":"tap"},{"t":36.455,"l":[0],"type":"tap"},{"t":36.943,"l":[3],"type":"tap"},{"t":37.291,"l":[2],"type":"tap"},{"t":37.616,"l":[1],"type":"tap"},{"t":37.965,"l":[2],"type":"tap"},{"t":38.313,"l":[3],"type":"tap"},{"t":38.986,"l":[1],"type":"tap"},{"t":39.335,"l":[0],"type":"tap"},{"t":39.66,"l":[3],"type":"tap"},{"t":39.985,"l":[2],"type":"tap"},{"t":40.333,"l":[1],"type":"tap"},{"t":41.006,"l":[2],"type":"tap"},{"t":41.703,"l":[1],"type":"tap"},{"t":42.376,"l":[0],"type":"tap"},{"t":42.701,"l":[1],"type":"tap"},{"t":43.375,"l":[3],"type":"tap"},{"t":43.723,"l":[2],"type":"tap"},{"t":44.071,"l":[1],"type":"tap"},{"t":44.745,"l":[2],"type":"tap"},{"t":45.093,"l":[3],"type":"tap"},{"t":45.441,"l":[2],"type":"tap"},{"t":45.767,"l":[1],"type":"tap"},{"t":46.092,"l":[3],"type":"tap"},{"t":46.788,"l":[0],"type":"tap"},{"t":47.438,"l":[3],"type":"tap"},{"t":47.81,"l":[0],"type":"tap"},{"t":48.135,"l":[1],"type":"tap"},{"t":48.483,"l":[2],"type":"tap"},{"t":49.157,"l":[1,3],"type":"double"},{"t":49.83,"l":[2],"type":"tap"},{"t":50.178,"l":[3],"type":"tap"},{"t":50.503,"l":[0],"type":"tap"},{"t":50.852,"l":[1],"type":"tap"},{"t":51.177,"l":[3],"type":"tap"},{"t":51.711,"l":[2],"type":"tap"},{"t":52.036,"l":[3],"type":"tap"},{"t":52.547,"l":[2],"type":"tap"},{"t":52.895,"l":[1],"type":"tap"},{"t":53.22,"l":[3],"type":"tap"},{"t":53.568,"l":[0],"type":"tap"},{"t":54.056,"l":[3],"type":"tap"},{"t":54.567,"l":[0],"type":"tap"},{"t":54.915,"l":[3],"type":"tap"},{"t":55.589,"l":[0],"type":"tap"},{"t":55.937,"l":[3],"type":"tap"},{"t":56.262,"l":[0],"type":"tap"},{"t":56.959,"l":[1],"type":"tap"},{"t":57.632,"l":[3],"type":"tap"},{"t":57.98,"l":[0],"type":"tap"},{"t":58.305,"l":[1],"type":"tap"},{"t":58.654,"l":[0],"type":"tap"},{"t":59.002,"l":[3],"type":"tap"},{"t":59.304,"l":[0],"type":"tap"},{"t":59.675,"l":[3],"type":"tap"},{"t":60.674,"l":[1],"type":"tap"},{"t":61.022,"l":[2],"type":"tap"},{"t":61.347,"l":[1],"type":"tap"},{"t":61.695,"l":[0],"type":"tap"},{"t":62.02,"l":[3],"type":"tap"},{"t":62.369,"l":[2],"type":"tap"},{"t":62.717,"l":[1],"type":"tap"},{"t":63.042,"l":[0],"type":"tap"},{"t":63.39,"l":[1,3],"type":"double"},{"t":63.739,"l":[3],"type":"tap"},{"t":64.064,"l":[2],"type":"tap"},{"t":64.412,"l":[1],"type":"tap"},{"t":64.737,"l":[0],"type":"tap"},{"t":65.411,"l":[3],"type":"tap"},{"t":65.759,"l":[2],"type":"tap"},{"t":66.107,"l":[1],"type":"tap"},{"t":66.618,"l":[2],"type":"tap"},{"t":67.129,"l":[0],"type":"tap"},{"t":67.431,"l":[1],"type":"tap"},{"t":67.802,"l":[0],"type":"tap"},{"t":68.104,"l":[1],"type":"tap"},{"t":68.476,"l":[2],"type":"tap"},{"t":68.986,"l":[1],"type":"tap"},{"t":69.497,"l":[0],"type":"tap"},{"t":70.147,"l":[2],"type":"tap"},{"t":70.519,"l":[1],"type":"tap"},{"t":70.844,"l":[0],"type":"tap"},{"t":71.192,"l":[3],"type":"tap"},{"t":71.541,"l":[0],"type":"tap"},{"t":71.866,"l":[3],"type":"tap"},{"t":72.214,"l":[0],"type":"tap"},{"t":72.539,"l":[3],"type":"tap"},{"t":72.887,"l":[1],"type":"tap"},{"t":73.236,"l":[2],"type":"tap"},{"t":73.561,"l":[3],"type":"tap"},{"t":73.886,"l":[0],"type":"tap"},{"t":74.234,"l":[3],"type":"tap"},{"t":74.582,"l":[2],"type":"tap"},{"t":74.908,"l":[1],"type":"tap"},{"t":75.256,"l":[0],"type":"tap"},{"t":75.581,"l":[1],"type":"tap"},{"t":76.254,"l":[2],"type":"tap"},{"t":76.603,"l":[0,2],"type":"double"},{"t":76.951,"l":[3],"type":"tap"},{"t":77.485,"l":[2],"type":"tap"},{"t":77.81,"l":[3],"type":"tap"},{"t":78.298,"l":[2],"type":"tap"},{"t":78.646,"l":[1],"type":"tap"},{"t":78.971,"l":[2],"type":"tap"},{"t":79.319,"l":[0],"type":"tap"},{"t":79.83,"l":[1],"type":"tap"},{"t":80.179,"l":[0],"type":"tap"},{"t":80.666,"l":[3],"type":"tap"},{"t":81.2,"l":[2],"type":"tap"},{"t":81.688,"l":[3],"type":"tap"},{"t":82.361,"l":[2],"type":"tap"},{"t":82.709,"l":[3],"type":"tap"},{"t":83.058,"l":[1],"type":"tap"},{"t":83.383,"l":[0],"type":"tap"},{"t":83.731,"l":[1],"type":"tap"},{"t":84.079,"l":[2],"type":"tap"},{"t":84.753,"l":[1],"type":"tap"},{"t":85.078,"l":[0],"type":"tap"},{"t":85.612,"l":[3],"type":"tap"},{"t":85.937,"l":[1],"type":"tap"},{"t":86.448,"l":[2],"type":"tap"},{"t":87.121,"l":[3],"type":"tap"},{"t":87.795,"l":[2],"type":"tap"},{"t":88.143,"l":[1],"type":"tap"},{"t":88.468,"l":[0],"type":"tap"},{"t":88.816,"l":[3],"type":"tap"},{"t":89.165,"l":[2],"type":"tap"},{"t":89.49,"l":[0],"type":"tap"},{"t":90.163,"l":[3],"type":"tap"},{"t":90.511,"l":[0],"type":"tap"},{"t":91.185,"l":[1],"type":"tap"},{"t":92.206,"l":[2],"type":"tap"},{"t":92.532,"l":[1],"type":"tap"},{"t":93.228,"l":[0],"type":"tap"},{"t":93.901,"l":[3],"type":"tap"},{"t":94.25,"l":[0],"type":"tap"},{"t":94.575,"l":[2],"type":"tap"},{"t":94.923,"l":[1],"type":"tap"},{"t":95.434,"l":[2],"type":"tap"},{"t":96.084,"l":[3],"type":"tap"},{"t":96.432,"l":[0],"type":"tap"},{"t":96.85,"l":[3],"type":"tap"},{"t":97.292,"l":[2],"type":"tap"},{"t":97.965,"l":[0],"type":"tap"},{"t":98.29,"l":[1],"type":"tap"},{"t":98.615,"l":[2],"type":"tap"},{"t":99.172,"l":[3],"type":"tap"},{"t":99.985,"l":[0],"type":"tap"},{"t":100.333,"l":[3],"type":"tap"},{"t":100.682,"l":[2],"type":"tap"},{"t":101.03,"l":[3],"type":"tap"}],"MASTER":[{"t":1.533,"l":[0],"type":"tap"},{"t":1.695,"l":[1],"type":"tap"},{"t":1.858,"l":[2],"type":"tap"},{"t":2.043,"l":[3],"type":"tap"},{"t":2.206,"l":[0],"type":"tap"},{"t":2.554,"l":[3],"type":"tap"},{"t":2.902,"l":[2],"type":"tap"},{"t":3.065,"l":[3],"type":"tap"},{"t":3.228,"l":[1],"type":"tap"},{"t":3.576,"l":[0],"type":"tap"},{"t":3.738,"l":[1],"type":"tap"},{"t":3.924,"l":[0],"type":"tap"},{"t":4.087,"l":[1],"type":"tap"},{"t":4.412,"l":[0],"type":"tap"},{"t":4.574,"l":[3],"type":"tap"},{"t":4.76,"l":[0],"type":"tap"},{"t":5.085,"l":[1],"type":"tap"},{"t":5.433,"l":[3],"type":"tap"},{"t":5.619,"l":[2],"type":"tap"},{"t":5.782,"l":[3],"type":"tap"},{"t":5.968,"l":[2],"type":"tap"},{"t":6.107,"l":[3],"type":"tap"},{"t":6.455,"l":[0],"type":"tap"},{"t":6.803,"l":[3],"type":"tap"},{"t":7.129,"l":[0],"type":"tap"},{"t":7.454,"l":[1,3],"type":"double"},{"t":7.802,"l":[3],"type":"tap"},{"t":7.964,"l":[2],"type":"tap"},{"t":8.336,"l":[3],"type":"tap"},{"t":8.475,"l":[2],"type":"tap"},{"t":8.661,"l":[1],"type":"tap"},{"t":8.986,"l":[2],"type":"tap"},{"t":9.149,"l":[3],"type":"tap"},{"t":9.334,"l":[1],"type":"tap"},{"t":9.497,"l":[2],"type":"tap"},{"t":9.822,"l":[1],"type":"tap"},{"t":10.147,"l":[2],"type":"tap"},{"t":10.495,"l":[3],"type":"tap"},{"t":10.867,"l":[2],"type":"tap"},{"t":11.029,"l":[3],"type":"tap"},{"t":11.192,"l":[1],"type":"tap"},{"t":11.54,"l":[2],"type":"tap"},{"t":11.726,"l":[3],"type":"tap"},{"t":11.865,"l":[2],"type":"tap"},{"t":12.074,"l":[1],"type":"tap"},{"t":12.399,"l":[2],"type":"tap"},{"t":12.539,"l":[1],"type":"tap"},{"t":12.887,"l":[0],"type":"tap"},{"t":13.212,"l":[1],"type":"tap"},{"t":13.421,"l":[3],"type":"tap"},{"t":13.584,"l":[0],"type":"tap"},{"t":13.723,"l":[3],"type":"tap"},{"t":13.886,"l":[0],"type":"tap"},{"t":14.048,"l":[3],"type":"tap"},{"t":14.42,"l":[0],"type":"tap"},{"t":14.582,"l":[3],"type":"tap"},{"t":14.745,"l":[0],"type":"tap"},{"t":15.093,"l":[1],"type":"tap"},{"t":15.256,"l":[3],"type":"tap"},{"t":15.395,"l":[2],"type":"tap"},{"t":15.929,"l":[1],"type":"tap"},{"t":16.277,"l":[0],"type":"tap"},{"t":16.44,"l":[3],"type":"tap"},{"t":16.625,"l":[0],"type":"tap"},{"t":16.788,"l":[1],"type":"tap"},{"t":16.927,"l":[2],"type":"tap"},{"t":17.276,"l":[3],"type":"tap"},{"t":17.647,"l":[0],"type":"tap"},{"t":17.81,"l":[1],"type":"tap"},{"t":17.972,"l":[2],"type":"tap"},{"t":18.135,"l":[3],"type":"tap"},{"t":18.297,"l":[0],"type":"tap"},{"t":18.646,"l":[3],"type":"tap"},{"t":18.808,"l":[2],"type":"tap"},{"t":18.994,"l":[3],"type":"tap"},{"t":19.156,"l":[2],"type":"tap"},{"t":19.319,"l":[3,1],"type":"double"},{"t":19.482,"l":[2],"type":"tap"},{"t":20.178,"l":[3],"type":"tap"},{"t":20.317,"l":[2],"type":"tap"},{"t":20.503,"l":[3],"type":"tap"},{"t":20.666,"l":[1],"type":"tap"},{"t":20.828,"l":[0],"type":"tap"},{"t":21.014,"l":[3],"type":"tap"},{"t":21.362,"l":[2],"type":"tap"},{"t":21.548,"l":[3],"type":"tap"},{"t":21.687,"l":[0],"type":"tap"},{"t":22.036,"l":[1],"type":"tap"},{"t":22.361,"l":[3],"type":"tap"},{"t":22.709,"l":[0],"type":"tap"},{"t":23.034,"l":[1],"type":"tap"},{"t":23.382,"l":[2],"type":"tap"},{"t":23.708,"l":[3],"type":"tap"},{"t":24.056,"l":[0,2],"type":"double"},{"t":24.242,"l":[1],"type":"tap"},{"t":24.404,"l":[2],"type":"tap"},{"t":24.729,"l":[0],"type":"tap"},{"t":25.078,"l":[1],"type":"tap"},{"t":25.426,"l":[2],"type":"tap"},{"t":25.774,"l":[3],"type":"tap"},{"t":26.099,"l":[0],"type":"tap"},{"t":26.448,"l":[1],"type":"tap"},{"t":26.796,"l":[2],"type":"tap"},{"t":26.935,"l":[1],"type":"tap"},{"t":27.121,"l":[2],"type":"tap"},{"t":27.469,"l":[3],"type":"tap"},{"t":27.794,"l":[0],"type":"tap"},{"t":28.143,"l":[1],"type":"tap"},{"t":28.328,"l":[2],"type":"tap"},{"t":28.468,"l":[3],"type":"tap"},{"t":28.816,"l":[0,2],"type":"double"},{"t":29.141,"l":[1],"type":"tap"},{"t":29.489,"l":[2],"type":"tap"},{"t":29.838,"l":[3],"type":"tap"},{"t":30.0,"l":[2],"type":"tap"},{"t":30.163,"l":[1],"type":"tap"},{"t":30.325,"l":[0],"type":"tap"},{"t":30.511,"l":[1],"type":"tap"},{"t":31.022,"l":[0],"type":"tap"},{"t":31.533,"l":[1],"type":"tap"},{"t":31.858,"l":[2],"type":"tap"},{"t":32.183,"l":[3],"type":"tap"},{"t":32.531,"l":[0],"type":"tap"},{"t":32.717,"l":[2],"type":"tap"},{"t":32.879,"l":[1],"type":"tap"},{"t":33.228,"l":[0],"type":"tap"},{"t":33.553,"l":[3],"type":"tap"},{"t":33.739,"l":[2],"type":"tap"},{"t":34.087,"l":[0],"type":"tap"},{"t":34.249,"l":[3],"type":"tap"},{"t":34.575,"l":[0],"type":"tap"},{"t":34.9,"l":[1],"type":"tap"},{"t":35.109,"l":[0],"type":"tap"},{"t":35.248,"l":[1],"type":"tap"},{"t":35.596,"l":[0],"type":"tap"},{"t":35.921,"l":[3],"type":"tap"},{"t":36.27,"l":[0],"type":"tap"},{"t":36.455,"l":[2],"type":"tap"},{"t":36.804,"l":[3],"type":"tap"},{"t":36.943,"l":[2],"type":"tap"},{"t":37.291,"l":[1],"type":"tap"},{"t":37.616,"l":[0],"type":"tap"},{"t":37.802,"l":[3],"type":"tap"},{"t":37.965,"l":[2],"type":"tap"},{"t":38.15,"l":[3],"type":"tap"},{"t":38.313,"l":[1],"type":"tap"},{"t":38.661,"l":[0],"type":"tap"},{"t":38.824,"l":[1],"type":"tap"},{"t":38.986,"l":[0],"type":"tap"},{"t":39.335,"l":[3],"type":"tap"},{"t":39.66,"l":[2],"type":"tap"},{"t":39.985,"l":[1],"type":"tap"},{"t":40.171,"l":[3],"type":"tap"},{"t":40.333,"l":[2],"type":"tap"},{"t":40.867,"l":[1],"type":"tap"},{"t":41.006,"l":[0],"type":"tap"},{"t":41.378,"l":[3],"type":"tap"},{"t":41.703,"l":[0],"type":"tap"},{"t":41.866,"l":[1],"type":"tap"},{"t":42.376,"l":[0],"type":"tap"},{"t":42.539,"l":[2],"type":"tap"},{"t":42.701,"l":[1,3],"type":"double"},{"t":43.236,"l":[2],"type":"tap"},{"t":43.375,"l":[1],"type":"tap"},{"t":43.723,"l":[0],"type":"tap"},{"t":43.909,"l":[1],"type":"tap"},{"t":44.071,"l":[0],"type":"tap"},{"t":44.234,"l":[1],"type":"tap"},{"t":44.582,"l":[2],"type":"tap"},{"t":44.745,"l":[0],"type":"tap"},{"t":44.931,"l":[3],"type":"tap"},{"t":45.093,"l":[2],"type":"tap"},{"t":45.256,"l":[3],"type":"tap"},{"t":45.441,"l":[2],"type":"tap"},{"t":45.767,"l":[1],"type":"tap"},{"t":45.952,"l":[0],"type":"tap"},{"t":46.092,"l":[1],"type":"tap"},{"t":46.254,"l":[2],"type":"tap"},{"t":46.626,"l":[0],"type":"tap"},{"t":46.788,"l":[3],"type":"tap"},{"t":47.276,"l":[0],"type":"tap"},{"t":47.438,"l":[3],"type":"tap"},{"t":47.81,"l":[0],"type":"tap"},{"t":48.135,"l":[1],"type":"tap"},{"t":48.483,"l":[3],"type":"tap"},{"t":49.017,"l":[2],"type":"tap"},{"t":49.157,"l":[3],"type":"tap"},{"t":49.319,"l":[0],"type":"tap"},{"t":49.505,"l":[3],"type":"tap"},{"t":49.83,"l":[2],"type":"tap"},{"t":50.016,"l":[1],"type":"tap"},{"t":50.178,"l":[2],"type":"tap"},{"t":50.341,"l":[0],"type":"tap"},{"t":50.503,"l":[1],"type":"tap"},{"t":50.689,"l":[2],"type":"tap"},{"t":50.852,"l":[3],"type":"tap"},{"t":51.014,"l":[0],"type":"tap"},{"t":51.177,"l":[3],"type":"tap"},{"t":51.363,"l":[2],"type":"tap"},{"t":51.525,"l":[3],"type":"tap"},{"t":51.711,"l":[1],"type":"tap"},{"t":51.873,"l":[2],"type":"tap"},{"t":52.036,"l":[3],"type":"tap"},{"t":52.198,"l":[0],"type":"tap"},{"t":52.547,"l":[3],"type":"tap"},{"t":52.895,"l":[2],"type":"tap"},{"t":53.081,"l":[3],"type":"tap"},{"t":53.22,"l":[0],"type":"tap"},{"t":53.429,"l":[2],"type":"tap"},{"t":53.568,"l":[3],"type":"tap"},{"t":53.801,"l":[2],"type":"tap"},{"t":54.056,"l":[3],"type":"tap"},{"t":54.288,"l":[2],"type":"tap"},{"t":54.567,"l":[1],"type":"tap"},{"t":54.915,"l":[0],"type":"tap"},{"t":55.078,"l":[3],"type":"tap"},{"t":55.31,"l":[1],"type":"tap"},{"t":55.589,"l":[0],"type":"tap"},{"t":55.774,"l":[1],"type":"tap"},{"t":55.937,"l":[0],"type":"tap"},{"t":56.123,"l":[3],"type":"tap"},{"t":56.262,"l":[2],"type":"tap"},{"t":56.796,"l":[1],"type":"tap"},{"t":56.959,"l":[2],"type":"tap"},{"t":57.121,"l":[0],"type":"tap"},{"t":57.284,"l":[3],"type":"tap"},{"t":57.469,"l":[2],"type":"tap"},{"t":57.632,"l":[1],"type":"tap"},{"t":57.98,"l":[2],"type":"tap"},{"t":58.305,"l":[3],"type":"tap"},{"t":58.654,"l":[2],"type":"tap"},{"t":58.793,"l":[3],"type":"tap"},{"t":59.002,"l":[0],"type":"tap"},{"t":59.304,"l":[1],"type":"tap"},{"t":59.675,"l":[3],"type":"tap"},{"t":60.0,"l":[2],"type":"tap"},{"t":60.325,"l":[1],"type":"tap"},{"t":60.674,"l":[2],"type":"tap"},{"t":61.022,"l":[3],"type":"tap"},{"t":61.347,"l":[2],"type":"tap"},{"t":61.556,"l":[3],"type":"tap"},{"t":61.695,"l":[0],"type":"tap"},{"t":62.02,"l":[2],"type":"tap"},{"t":62.369,"l":[1],"type":"tap"},{"t":62.717,"l":[0],"type":"tap"},{"t":63.042,"l":[3],"type":"tap"},{"t":63.39,"l":[2,0],"type":"double"},{"t":63.739,"l":[1],"type":"tap"},{"t":64.064,"l":[2],"type":"tap"},{"t":64.412,"l":[0],"type":"tap"},{"t":64.737,"l":[3],"type":"tap"},{"t":65.411,"l":[2],"type":"tap"},{"t":65.759,"l":[1],"type":"tap"},{"t":65.968,"l":[0],"type":"tap"},{"t":66.107,"l":[1],"type":"tap"},{"t":66.27,"l":[2],"type":"tap"},{"t":66.618,"l":[3],"type":"tap"},{"t":66.781,"l":[0],"type":"tap"},{"t":66.943,"l":[2],"type":"tap"},{"t":67.129,"l":[3],"type":"tap"},{"t":67.291,"l":[0],"type":"tap"},{"t":67.431,"l":[1],"type":"tap"},{"t":67.802,"l":[0],"type":"tap"},{"t":68.104,"l":[1],"type":"tap"},{"t":68.476,"l":[3],"type":"tap"},{"t":68.801,"l":[0],"type":"tap"},{"t":68.986,"l":[3],"type":"tap"},{"t":69.497,"l":[2],"type":"tap"},{"t":69.66,"l":[1],"type":"tap"},{"t":70.147,"l":[0],"type":"tap"},{"t":70.519,"l":[3],"type":"tap"},{"t":70.844,"l":[2],"type":"tap"},{"t":71.192,"l":[3],"type":"tap"},{"t":71.541,"l":[0],"type":"tap"},{"t":71.866,"l":[2],"type":"tap"},{"t":72.214,"l":[3],"type":"tap"},{"t":72.539,"l":[2],"type":"tap"},{"t":72.887,"l":[3],"type":"tap"},{"t":73.236,"l":[0],"type":"tap"},{"t":73.561,"l":[1],"type":"tap"},{"t":73.886,"l":[3,1],"type":"double"},{"t":74.234,"l":[2],"type":"tap"},{"t":74.582,"l":[1],"type":"tap"},{"t":74.908,"l":[0],"type":"tap"},{"t":75.093,"l":[1],"type":"tap"},{"t":75.256,"l":[0],"type":"tap"},{"t":75.581,"l":[3],"type":"tap"},{"t":75.767,"l":[0],"type":"tap"},{"t":75.929,"l":[1],"type":"tap"},{"t":76.254,"l":[3],"type":"tap"},{"t":76.44,"l":[2],"type":"tap"},{"t":76.603,"l":[3],"type":"tap"},{"t":76.951,"l":[2],"type":"tap"},{"t":77.113,"l":[1],"type":"tap"},{"t":77.322,"l":[2],"type":"tap"},{"t":77.485,"l":[3],"type":"tap"},{"t":77.624,"l":[0],"type":"tap"},{"t":77.81,"l":[2],"type":"tap"},{"t":77.973,"l":[3],"type":"tap"},{"t":78.298,"l":[2],"type":"tap"},{"t":78.646,"l":[1],"type":"tap"},{"t":78.971,"l":[0],"type":"tap"},{"t":79.319,"l":[3],"type":"tap"},{"t":79.668,"l":[0],"type":"tap"},{"t":79.83,"l":[2],"type":"tap"},{"t":80.179,"l":[1],"type":"tap"},{"t":80.666,"l":[0],"type":"tap"},{"t":81.014,"l":[3],"type":"tap"},{"t":81.2,"l":[0],"type":"tap"},{"t":81.363,"l":[1],"type":"tap"},{"t":81.525,"l":[2],"type":"tap"},{"t":81.688,"l":[3],"type":"tap"},{"t":81.874,"l":[0],"type":"tap"},{"t":82.361,"l":[1],"type":"tap"},{"t":82.547,"l":[2],"type":"tap"},{"t":82.709,"l":[0],"type":"tap"},{"t":82.895,"l":[3],"type":"tap"},{"t":83.058,"l":[0],"type":"tap"},{"t":83.244,"l":[1],"type":"tap"},{"t":83.383,"l":[0],"type":"tap"},{"t":83.731,"l":[2],"type":"tap"},{"t":83.917,"l":[1],"type":"tap"},{"t":84.079,"l":[0],"type":"tap"},{"t":84.405,"l":[3],"type":"tap"},{"t":84.753,"l":[0],"type":"tap"},{"t":85.078,"l":[3],"type":"tap"},{"t":85.612,"l":[2],"type":"tap"},{"t":85.775,"l":[3],"type":"tap"},{"t":85.937,"l":[1],"type":"tap"},{"t":86.1,"l":[2],"type":"tap"},{"t":86.448,"l":[3],"type":"tap"},{"t":86.61,"l":[0,2],"type":"double"},{"t":86.773,"l":[1],"type":"tap"},{"t":86.959,"l":[2],"type":"tap"},{"t":87.121,"l":[3],"type":"tap"},{"t":87.284,"l":[0],"type":"tap"},{"t":87.47,"l":[2],"type":"tap"},{"t":87.795,"l":[1],"type":"tap"},{"t":87.957,"l":[2],"type":"tap"},{"t":88.143,"l":[1],"type":"tap"},{"t":88.468,"l":[0],"type":"tap"},{"t":88.631,"l":[1],"type":"tap"},{"t":88.816,"l":[0],"type":"tap"},{"t":89.165,"l":[3],"type":"tap"},{"t":89.327,"l":[1],"type":"tap"},{"t":89.49,"l":[2],"type":"tap"},{"t":89.815,"l":[1],"type":"tap"},{"t":90.001,"l":[0],"type":"tap"},{"t":90.163,"l":[3,1],"type":"double"},{"t":90.511,"l":[0],"type":"tap"},{"t":90.86,"l":[3],"type":"tap"},{"t":91.185,"l":[2],"type":"tap"},{"t":91.417,"l":[0],"type":"tap"},{"t":91.858,"l":[3],"type":"tap"},{"t":92.206,"l":[2],"type":"tap"},{"t":92.392,"l":[3],"type":"tap"},{"t":92.532,"l":[2],"type":"tap"},{"t":92.787,"l":[1],"type":"tap"},{"t":93.228,"l":[2],"type":"tap"},{"t":93.391,"l":[3],"type":"tap"},{"t":93.739,"l":[1],"type":"tap"},{"t":93.901,"l":[0],"type":"tap"},{"t":94.25,"l":[3],"type":"tap"},{"t":94.412,"l":[0],"type":"tap"},{"t":94.575,"l":[3],"type":"tap"},{"t":94.784,"l":[2],"type":"tap"},{"t":94.923,"l":[3],"type":"tap"},{"t":95.086,"l":[0],"type":"tap"},{"t":95.248,"l":[2],"type":"tap"},{"t":95.434,"l":[3],"type":"tap"},{"t":96.084,"l":[0],"type":"tap"},{"t":96.432,"l":[1],"type":"tap"},{"t":96.618,"l":[0],"type":"tap"},{"t":96.85,"l":[1],"type":"tap"},{"t":97.292,"l":[0],"type":"tap"},{"t":97.454,"l":[1],"type":"tap"},{"t":97.64,"l":[3],"type":"tap"},{"t":97.826,"l":[0],"type":"tap"},{"t":97.965,"l":[1],"type":"tap"},{"t":98.29,"l":[2],"type":"tap"},{"t":98.615,"l":[3],"type":"tap"},{"t":99.172,"l":[0],"type":"tap"},{"t":99.312,"l":[1],"type":"tap"},{"t":99.498,"l":[2],"type":"tap"},{"t":99.66,"l":[0],"type":"tap"},{"t":99.846,"l":[1],"type":"tap"},{"t":99.985,"l":[2],"type":"tap"},{"t":100.171,"l":[3],"type":"tap"},{"t":100.333,"l":[2],"type":"tap"},{"t":100.519,"l":[1],"type":"tap"},{"t":100.682,"l":[2],"type":"tap"},{"t":100.844,"l":[1],"type":"tap"},{"t":101.03,"l":[2],"type":"tap"},{"t":101.216,"l":[3],"type":"tap"}]};
function createBntChart(difficulty="HARD"){return BNT_CHARTS[difficulty].map(n=>({...n,l:[...n.l]}))}
const bntSong={id:'bundled-bnt',title:'Brand New Theater!',artist:'765 MILLION ALLSTARS',bpm:177,preview:58,notes:createBntChart(),kind:'bundled',audioUrl:'assets/Brand New Theater!.m4a',coverUrl:'assets/brand-new-theater-cover.jpg',duration:BNT_DURATION,charts:{HARD:createBntChart('HARD'),MASTER:createBntChart('MASTER')},difficulty:'HARD'};

// Official publishing uses the repository, never the player's IndexedDB.
const LOCAL_OFFICIAL_EDITOR=['localhost','127.0.0.1','[::1]'].includes(location.hostname);
const OFFICIAL_FILE='assets/official-charts.json',OFFICIAL_FORMAT='masterbeat-official-overrides-v1';
const OFFICIAL_BASE=[tutorialSong,bntSong,...(typeof EXTRA_OFFICIAL_SONGS==='undefined'?[]:EXTRA_OFFICIAL_SONGS)];
let officialEdits=Object.create(null),officialDrafts=Object.create(null);
function officialBase(id){return OFFICIAL_BASE.find(song=>song.id===id)}
function cleanOfficialData(data){
 if(!data||data.format!==OFFICIAL_FORMAT||!data.songs||typeof data.songs!=='object')throw Error('公式譜面ファイルではありません');
 const out=Object.create(null);
 for(const base of OFFICIAL_BASE)for(const difficulty of ['HARD','MASTER']){
  const chart=data.songs[base.id]?.[difficulty];if(!chart)continue;
  if(!Array.isArray(chart.notes)||chart.notes.length>30000||!Number.isFinite(chart.bpm)||chart.bpm<30||chart.bpm>300)throw Error('譜面形式に問題があります');
  const start=Number(chart.chartStart)||0,end=chart.chartEnd===null?null:Number(chart.chartEnd);
  if(start<0||!Number.isFinite(start)||(end!==null&&(!Number.isFinite(end)||end<=start)))throw Error('譜面の再生範囲が不正です');
  const notes=chart.notes.map(n=>{
   if(!Number.isFinite(n.t)||n.t<0||!Array.isArray(n.l)||!n.l.length||n.l.length>4||new Set(n.l).size!==n.l.length||!n.l.every(l=>Number.isInteger(l)&&l>=0&&l<4))throw Error('ノーツが不正です');
   const duration=n.type==='hold'?Number(n.duration)||0:0;
   if(duration<0||!Number.isFinite(duration)||(end!==null&&n.t+duration>end-start+.0001))throw Error('譜面範囲外のノーツがあります');
   if(n.type==='hold'&&duration<=0)throw Error('長押し時間が不正です');
   return {t:n.t,l:[...n.l],type:duration>0?'hold':n.l.length>1?'double':'tap',...(duration>0?{duration}:{})};
  }).sort((a,b)=>a.t-b.t);
  (out[base.id]??=Object.create(null))[difficulty]={bpm:chart.bpm,chartStart:start,chartEnd:end,timeSignatures:signatureEvents(chart),tempoChanges:tempoEvents(chart).slice(1),notes};
 }
 return out;
}
async function loadOfficialEdits(){
 try{const r=await fetch(OFFICIAL_FILE,{cache:'no-store'});if(!r.ok)throw Error('公式譜面ファイルがありません');officialEdits=cleanOfficialData(await r.json())}catch{officialEdits=Object.create(null)}
}
function currentOfficialEdits(){
 const merged=Object.create(null);
 for(const base of OFFICIAL_BASE){
  const x={...officialEdits[base.id],...(LOCAL_OFFICIAL_EDITOR?officialDrafts[base.id]:null)};
  if(Object.keys(x).length)merged[base.id]=x;
 }
 return merged;
}
function officialCatalog(){
 const edits=currentOfficialEdits();
 return OFFICIAL_BASE.map(base=>{
  const charts={...(base.charts||{[base.difficulty||'HARD']:base.notes})};
  for(const [d,v] of Object.entries(edits[base.id]||{}))charts[d]=v.notes;
  return {...base,charts};
 });
}
function officialDifficulty(id,difficulty){
 const base=officialBase(id);if(!base)return null;
 const override=currentOfficialEdits()[id]?.[difficulty];
 const notes=override?.notes??base.charts?.[difficulty]??((base.difficulty||'HARD')===difficulty?base.notes:[])??[];
 return {...base,...override,difficulty,notes:notes.map(n=>({...n,l:[...n.l]})),chartStart:override?.chartStart??base.chartStart??0,chartEnd:override?override.chartEnd:(base.chartEnd??((base.chartStart||0)+base.duration))};
}
function canEditSong(song){return !!song&&(song.kind==='user'&&!officialBase(song.id)||LOCAL_OFFICIAL_EDITOR&&!!officialBase(song.id))}
function openOfficialDifficulty(song){
 if(!LOCAL_OFFICIAL_EDITOR||!officialBase(song.id))return;
 view(`<section class="panel"><h2>公式譜面を編集</h2><p id="official-title"></p><div class="actions"><button id="official-hard">HARD</button><button id="official-master">MASTER</button><button class="alt" id="official-back">戻る</button></div></section>`);
 $('#official-title').textContent=song.title;
 $('#official-hard').onclick=()=>openEditor(officialDifficulty(song.id,'HARD'));
 $('#official-master').onclick=()=>openEditor(officialDifficulty(song.id,'MASTER'));
 $('#official-back').onclick=()=>musicSelect({songId:song.id});
}
function downloadOfficialFile(text){
 const url=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='official-charts.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);
}
async function saveOfficialChart(song){
 if(!LOCAL_OFFICIAL_EDITOR||!officialBase(song.id)||!['HARD','MASTER'].includes(song.difficulty))throw Error('公式曲の編集は開発用のローカル環境に限られます');
 const patch={bpm:song.bpm,chartStart:song.chartStart,chartEnd:song.chartEnd,timeSignatures:song.timeSignatures,tempoChanges:song.tempoChanges||[],notes:song.notes};
 const own=cleanOfficialData({format:OFFICIAL_FORMAT,songs:{[song.id]:{[song.difficulty]:patch}}})[song.id][song.difficulty];
 let fileData=currentOfficialEdits(),handle=null;
 if(typeof window.showOpenFilePicker==='function'){
  [handle]=await window.showOpenFilePicker({multiple:false,types:[{description:'公式譜面ファイル',accept:{'application/json':['.json']}}]});
  if(handle.name!=='official-charts.json')throw Error('assets/official-charts.json を選んでください');
  fileData=cleanOfficialData(JSON.parse(await (await handle.getFile()).text()));
 }
 (fileData[song.id]??=Object.create(null))[song.difficulty]=own;
 const output=JSON.stringify({format:OFFICIAL_FORMAT,songs:fileData},null,2);
 if(handle){const writer=await handle.createWritable();try{await writer.write(output);await writer.close()}catch(e){try{await writer.abort()}catch{}throw e}}
 else downloadOfficialFile(output);
 (officialDrafts[song.id]??=Object.create(null))[song.difficulty]=own;
 officialEdits=fileData;
 return !!handle;
}

function openSongs(){if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{const r=indexedDB.open(DB_NAME,1);r.onupgradeneeded=()=>r.result.createObjectStore('songs',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});return dbPromise}
async function songStore(mode,fn){const db=await openSongs();return new Promise((resolve,reject)=>{const tx=db.transaction('songs',mode),st=tx.objectStore('songs');let request=fn(st);request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error)})}
const getSongs=()=>songStore('readonly',st=>st.getAll());
const getSong=id=>songStore('readonly',st=>st.get(id));
const putSong=song=>songStore('readwrite',st=>st.put(song));
const deleteSong=id=>songStore('readwrite',st=>st.delete(id));
function stopPreview(){if(previewAudio){cancelFade(previewAudio);previewAudio.pause();previewAudio.src='';previewAudio=null}if(previewURL){URL.revokeObjectURL(previewURL);previewURL=null}}
function stopSongAudio(){if(songAudio){cancelFade(songAudio);songAudio.pause();songAudio.src='';songAudio=null}if(songURL){URL.revokeObjectURL(songURL);songURL=null}}
function stopEditorAudio(){if(editorAudio){editorAudio.pause();editorAudio.src='';editorAudio=null}if(editorURL){URL.revokeObjectURL(editorURL);editorURL=null}editorState=null}
function coverUrl(song){if(song.coverBlob)return URL.createObjectURL(song.coverBlob);return null}
function songTile(song){const el=document.createElement('button');el.type='button';el.className='song-tile';el.dataset.songId=song.id;el.classList.add(song.kind==='user'?'song-user':'song-official');const cover=document.createElement('div');cover.className='song-cover';if(song.coverBlob||song.coverUrl){const u=song.coverBlob?coverUrl(song):song.coverUrl;cover.style.backgroundImage=`url("${u}")`;if(song.coverBlob)el._coverURL=u}else{cover.textContent=song.coverTheme?song.title:song.kind==='tutorial'?'MB':'♫';cover.classList.add('song-cover-default');if(song.coverTheme){cover.classList.add('official-text-cover');cover.style.backgroundImage='linear-gradient(135deg,'+song.coverTheme+')'}}const title=document.createElement('strong');title.textContent=song.title;const meta=document.createElement('small');meta.textContent=`${song.artist||(song.kind==='user'?'ユーザー制作':'公式曲')} · BPM ${song.bpm}`;const flag=document.createElement('span');flag.className='song-origin';flag.textContent=song.kind==='user'?'PLAYER ORIGINAL':'OFFICIAL';el.append(cover,flag,title,meta);return el}
let songSelectState=null;
async function playPreview(song){
 stopPreview();
 if(!song.audioBlob&&!song.audioUrl)return;
 try{
  previewURL=song.audioBlob?URL.createObjectURL(song.audioBlob):null;
  const source=previewURL||song.audioUrl;
  const audioEl=previewAudio=new Audio(source);
  const start=Math.max(0,Number(song.preview)||0);
  prepareMedia(audioEl,source);
  audioEl.preload='auto';
  function segmentStart(){return Number.isFinite(audioEl.duration)?Math.min(start,Math.max(0,audioEl.duration-.1)):start}
  function rewind(){if(previewAudio!==audioEl)return;audioEl.currentTime=segmentStart();if(audioEl.paused)audioEl.play().catch(()=>{});}
  audioEl.addEventListener('loadedmetadata',()=>{if(previewAudio===audioEl)audioEl.currentTime=segmentStart()},{once:true});
  // デモは指定開始位置から音源末尾まで再生し、終了時だけ開始位置へ戻る。
  audioEl.addEventListener('ended',rewind);
  await playFaded(audioEl,()=>volumes.fieldBgm/100,900,2.4);
 }catch{notify('試聴には画面を一度タップする必要がある場合があります')}
}
async function musicSelect(restore=null){
 const returning=!!restore?.songId;if(!returning)stopPreview();stopEditorAudio();activeSong=null;
 view(`<section class="song-screen"><div class="song-top"><div class="song-heading-row"><h2>MUSIC SELECT</h2><div class="song-top-actions"><button id="song-settings" class="alt">⚙ 設定</button><button id="back-city" class="alt">街へ戻る</button></div></div><div class="song-help"><p>PC：J/Kで楽曲移動・Lで選択</p><p>スマホ：左右スライドで楽曲移動・タップで選択</p></div></div><div class="song-rail" id="song-rail" tabindex="0" aria-label="楽曲一覧"></div><div class="difficulty-pick song-difficulties" id="song-difficulties" hidden><button id="diff-hard" type="button">HARD</button><button id="diff-master" type="button">MASTER</button></div><div class="song-info"><div class="song-selection"><div id="song-detail">ランク — / スコア —</div><p id="difficulty-hint" hidden></p></div><div class="actions"><button id="song-editor" class="alt">＋ 譜面をつくる</button><button id="song-edit" class="alt" hidden>譜面を編集</button></div></div></section>`);
 await loadOfficialEdits();let songs=officialCatalog();
 try{songs.push(...(await getSongs()).filter(x=>x.id!=='__tutorial_audio__'&&x.kind==='user'&&!officialBase(x.id)))}catch{notify('保存した楽曲を読み込めませんでした')}
 if(!$('#song-rail'))return;
 const rail=$('#song-rail');
 songSelectState={songs,index:0,difficultyOpen:false};
 function available(song){return Object.keys(song.charts||{[song.difficulty||'HARD']:song.notes||CHART})}
 function highlight(index,keepDemo=false,scroll=true){
  const st=songSelectState;if(!st)return;
  const changed=st.index!==index||activeSong!==songs[index];
  st.index=index;activeSong=songs[index];st.difficultyOpen=false;
  $('#song-difficulties').hidden=true;$('#difficulty-hint').hidden=true;
  [...rail.children].forEach((b,i)=>b.classList.toggle('selected',i===index));
  const tile=rail.children[index];if(scroll)tile.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
  const song=activeSong;
  const bestText=available(song).map(d=>{const best=bestRecord(song.id,d);return `${d}：ランク ${best?best.rank||resultRank(scorePercent(best)):'—'} / スコア ${best?best.score.toLocaleString():'—'}`}).join('\n');
  $('#song-detail').textContent=bestText;
  $('#song-edit').hidden=!canEditSong(song);
  if(changed&&!keepDemo)playPreview(song);
 }
 function openDifficulty(){
  if(!songSelectState||!activeSong)return;
  songSelectState.difficultyOpen=true;
  $('#song-difficulties').hidden=false;$('#difficulty-hint').hidden=false;
  for(const d of ['HARD','MASTER']){$('#diff-'+d.toLowerCase()).disabled=!available(activeSong).includes(d)}
  const first=available(activeSong).includes('HARD')?'HARD':available(activeSong)[0];
  $('#diff-'+first.toLowerCase()).focus({preventScroll:true});
 }
 function launch(d){
  if(!activeSong||!available(activeSong).includes(d))return;
  const song=officialBase(activeSong.id)?officialDifficulty(activeSong.id,d):{...activeSong,difficulty:d,notes:activeSong.charts?.[d]||activeSong.notes||CHART};
  songSelectState=null;stopPreview();startGame(song);
 }
 songs.forEach((song,i)=>{
  const tile=songTile(song);rail.append(tile);
  tile.addEventListener('focus',()=>{if(songSelectState&&!songSelectState.difficultyOpen&&songSelectState.index!==i)highlight(i)});
  tile.addEventListener('click',()=>{if(songSelectState?.index!==i)highlight(i);else openDifficulty()});
 });
 $('#diff-hard').onclick=()=>launch('HARD');$('#diff-master').onclick=()=>launch('MASTER');
 $('#song-settings').onclick=()=>{const restore={songId:activeSong.id,difficultyOpen:songSelectState.difficultyOpen};songSelectState=null;settingsScreen(restore)};
 $('#back-city').onclick=()=>{songSelectState=null;stopPreview();city()};
 $('#song-editor').onclick=()=>{songSelectState=null;stopPreview();openEditor()};
 $('#song-edit').onclick=()=>{if(!canEditSong(activeSong))return;const song=activeSong;songSelectState=null;stopPreview();if(officialBase(song.id))openOfficialDifficulty(song);else openEditor(song)};
 rail.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();highlight(Math.max(0,Math.min(songs.length-1,songSelectState.index+(e.key==='ArrowRight'?1:-1))))}else if(e.key==='Enter'){e.preventDefault();openDifficulty()}});
 let slide=false,scrollTimer=0,touchX=null;
 rail.addEventListener('touchstart',e=>{touchX=e.touches[0]?.clientX;slide=false},{passive:true});
 rail.addEventListener('touchmove',e=>{if(touchX!==null&&Math.abs(e.touches[0].clientX-touchX)>12)slide=true},{passive:true});
 rail.addEventListener('scroll',()=>{if(!slide)return;clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{if(!rail.isConnected||!songSelectState)return;const center=rail.getBoundingClientRect().left+rail.clientWidth/2;const i=[...rail.children].reduce((best,el,j,all)=>Math.abs(el.getBoundingClientRect().left+el.offsetWidth/2-center)<Math.abs(all[best].getBoundingClientRect().left+all[best].offsetWidth/2-center)?j:best,0);slide=false;if(i!==songSelectState.index)highlight(i,false,false)},120)},{passive:true});
 rail.addEventListener('touchend',()=>{touchX=null},{passive:true});
 rail.addEventListener('touchcancel',()=>{touchX=null;slide=false},{passive:true});
 const idx=returning?songs.findIndex(x=>x.id===restore.songId):-1;
 highlight(Math.max(0,idx),idx>=0&&!!previewAudio);
 if(idx>=0&&restore.difficultyOpen)openDifficulty();
}
function volumeRow(key,label){return `<div class="setting-row"><label for="${key}-slider">${label}</label><input id="${key}-slider" type="range" min="0" max="100" step="1" value="${volumes[key]}"><output id="${key}-value">${volumes[key]}%</output></div>`}
function bindVolume(key){const slider=$('#'+key+'-slider'),output=$('#'+key+'-value');const update=n=>{volumes[key]=Math.max(0,Math.min(100,Number(n)));slider.value=String(volumes[key]);output.textContent=volumes[key]+'%';if(key==='fieldBgm')updateFieldVolume();savePlaySettings()};slider.oninput=()=>update(slider.value);if(key.endsWith('Se'))slider.onchange=()=>{if(key==='fieldSe')fieldSound();else playHitSample()};return update}
function settingsScreen(restore){
 songSelectState=null;
 view(`<section class="panel settings-panel"><h2>プレイ設定</h2><div class="setting-rows"><div class="setting-row"><label for="timing-slider">判定タイミング</label><input id="timing-slider" type="range" min="-200" max="200" step="5" value="${timingOffsetMs}"><output id="timing-value" for="timing-slider">${timingOffsetMs>0?'+':''}${timingOffsetMs} ms</output></div><div class="setting-row"><label for="speed-slider">ノーツ速度</label><input id="speed-slider" type="range" min="0.5" max="2" step="0.1" value="${noteSpeed}"><output id="speed-value" for="speed-slider">×${noteSpeed.toFixed(1)}</output></div>${volumeRow('playBgm','プレイBGM')}${volumeRow('playSe','プレイSE')}</div><div class="actions"><button id="timing-reset" class="alt">初期値に戻す</button><button id="settings-back">楽曲選択へ</button></div></section>`);
 const slider=$('#timing-slider'),value=$('#timing-value');
 function update(n){timingOffsetMs=Math.max(-200,Math.min(200,Math.round(n/5)*5));slider.value=String(timingOffsetMs);value.textContent=(timingOffsetMs>0?'+':'')+timingOffsetMs+' ms';savePlaySettings()}
 slider.oninput=()=>update(Number(slider.value));
 const speedSlider=$('#speed-slider'),speedValue=$('#speed-value');
 function updateSpeed(n){noteSpeed=Math.max(.5,Math.min(2,Math.round(n*10)/10));speedSlider.value=String(noteSpeed);speedValue.textContent='×'+noteSpeed.toFixed(1);savePlaySettings()}
 speedSlider.oninput=()=>updateSpeed(Number(speedSlider.value));
 const updateBgm=bindVolume('playBgm'),updateSe=bindVolume('playSe');
 $('#timing-reset').onclick=()=>{update(0);updateSpeed(1);updateBgm(volumeDefaults.playBgm);updateSe(volumeDefaults.playSe)};
 $('#settings-back').onclick=()=>musicSelect(restore);
}
function fieldSettings(position){
 view(`<section class="panel settings-panel"><h2>フィールド設定</h2><div class="setting-rows">${volumeRow('fieldBgm','フィールドBGM')}${volumeRow('fieldSe','フィールドSE')}</div><div class="actions"><button id="field-reset" class="alt">初期値に戻す</button><button id="field-back">街へ戻る</button></div></section>`,{keepTown:true});
 const updateBgm=bindVolume('fieldBgm'),updateSe=bindVolume('fieldSe');
 $('#field-reset').onclick=()=>{updateBgm(volumeDefaults.fieldBgm);updateSe(volumeDefaults.fieldSe)};
 $('#field-back').onclick=()=>city(position);
}
// Song selection takes priority over the general J/K/L menu navigation.
document.addEventListener('keydown',e=>{
 if(!songSelectState||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.target.closest('input,textarea,select,[contenteditable="true"]'))return;
 const key=e.key.toLowerCase();if(!['j','k','l'].includes(key))return;
 e.preventDefault();e.stopImmediatePropagation();
 const st=songSelectState;
 if(!st.difficultyOpen){
  if(key==='j'||key==='k'){
   const tiles=[...document.querySelectorAll('#song-rail .song-tile')];
   const index=Math.max(0,Math.min(tiles.length-1,st.index+(key==='j'?-1:1)));
   tiles[index]?.focus({preventScroll:true});
  }else document.querySelectorAll('#song-rail .song-tile')[st.index]?.click();
 }else{
  const buttons=[...document.querySelectorAll('#song-difficulties button:not(:disabled)')];
  if(!buttons.length)return;
  let i=buttons.indexOf(document.activeElement);
  if(key==='l')(i<0?buttons[0]:buttons[i]).click();
  else buttons[(i<0?0:(i+(key==='j'?-1:1)+buttons.length)%buttons.length)].focus({preventScroll:true});
 }
},true);
// Lane geometry is based on a 600 x 600 virtual playfield.
const ORIGIN={x:300,y:300}, DIR=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([x,y])=>({x:x/Math.SQRT2,y:y/Math.SQRT2}));
const CHART=[{t:3,l:[0]},{t:4,l:[1]},{t:5,l:[2]},{t:6,l:[3]},{t:7,l:[0]},{t:8,l:[2]},{t:9,l:[1,3],type:'double'},{t:11,l:[0]},{t:12,l:[1]},{t:13,l:[2]},{t:14,l:[3]},{t:15,l:[0,2],type:'double'},{t:17,l:[1],type:'hold',duration:1.5},{t:20,l:[3],type:'hold',duration:1.5},{t:23,l:[0,3],type:'double'},{t:25,l:[1]},{t:26,l:[2]},{t:27,l:[0]},{t:28,l:[3]},{t:29,l:[1,2],type:'double'},{t:31,l:[0]},{t:32,l:[3]}];
function makeNotes(){const chart=activeSong?.notes||CHART;return chart.flatMap((ev,id)=>ev.l.map(l=>({id,l,t:ev.t,type:ev.type||'tap',duration:ev.duration||0,hit:false,miss:false,held:false,done:false})))}
function stopGame(){if(game?.startTimer)clearTimeout(game.startTimer);if(game?.transitionTimer)clearTimeout(game.transitionTimer);if(game?.introEl)game.introEl.remove();if(game?.countdownTimer)clearInterval(game.countdownTimer);if(game?.resultTimer)clearTimeout(game.resultTimer);stopSongAudio();if(game){game.running=false;game=null}cancelAnimationFrame(raf);raf=0}
function audio(){if(!ctxAudio)ctxAudio=new(window.AudioContext||window.webkitAudioContext)();if(ctxAudio.state==='suspended')ctxAudio.resume();return ctxAudio}
function tone(freq,when,dur=.1,volume=.06,type='sine'){if(!ctxAudio||ctxAudio.state!=='running'||volume<=0)return;const osc=ctxAudio.createOscillator(),gain=ctxAudio.createGain();osc.type=type;osc.frequency.setValueAtTime(freq,when);gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),when+.008);gain.gain.exponentialRampToValueAtTime(.0001,when+dur);osc.connect(gain);gain.connect(ctxAudio.destination);osc.start(when);osc.stop(when+dur+.015)}
function fieldSound(){try{const ac=audio();if(!volumes.fieldSe)return;tone(560,ac.currentTime,.055,.035*volumes.fieldSe/100,'sine')}catch{}}
function playHitSample(){if(!volumes.playSe)return;try{const ac=audio();tone(850,ac.currentTime,.11,.07*volumes.playSe/100,'triangle')}catch{}}
document.addEventListener('click',e=>{const b=e.target.closest('button:not(:disabled)');if(b&&screen.contains(b)&&!game&&!b.closest('.city-controls')&&!b.closest('.editor-screen'))fieldSound()},true);
// Time-signature events use beat positions relative to the chart start.
function tempoEvents(song){
 const map=new Map([[0,Math.max(30,Math.min(300,Number(song?.bpm)||120))]]);
 for(const e of (Array.isArray(song?.tempoChanges)?song.tempoChanges:[])){const beat=Number(e.beat),bpm=Number(e.bpm);if(Number.isFinite(beat)&&beat>0&&Number.isFinite(bpm)&&bpm>=30&&bpm<=300)map.set(beat,bpm)}
 return [...map.entries()].sort((a,b)=>a[0]-b[0]).map(([beat,bpm])=>({beat,bpm}));
}
function tempoMap(song){
 let time=0,prevBeat=0,prevBpm=tempoEvents(song)[0].bpm;
 return tempoEvents(song).map(e=>{time+=(e.beat-prevBeat)*60/prevBpm;prevBeat=e.beat;prevBpm=e.bpm;return {...e,time}});
}
function timeAtBeat(map,beat){let e=map[0];for(const x of map){if(x.beat>beat)break;e=x}return e.time+(beat-e.beat)*60/e.bpm}
function beatAtTime(map,time){let e=map[0];for(const x of map){if(x.time>time)break;e=x}return e.beat+(time-e.time)*e.bpm/60}
function signatureEvents(song){const raw=Array.isArray(song.timeSignatures)?song.timeSignatures:[];const events=raw.filter(e=>Number.isFinite(Number(e.beat))&&Number(e.beat)>=0&&Number.isInteger(Number(e.beats))&&Number(e.beats)>=2&&Number(e.beats)<=12).map(e=>({beat:Number(e.beat),beats:Number(e.beats)})).sort((a,b)=>a.beat-b.beat);if(!events.length||events[0].beat!==0)events.unshift({beat:0,beats:4});return events.filter((e,i)=>i===0||e.beat!==events[i-1].beat)}
function measureBeats(song,maxBeat){const events=signatureEvents(song),out=[];let pos=0,idx=0,guard=0;while(pos<=maxBeat&&guard++<20000){out.push(pos);const next=events[idx+1];const size=events[idx].beats;if(next&&pos+size>next.beat+1e-6){pos=next.beat;idx++}else{pos+=size;if(next&&pos>=next.beat-1e-6)idx++}}return out}
function isLiveScreen(){return !!screen.querySelector('.game-shell')}
function clearLiveSelection(){if(!isLiveScreen())return;const sel=window.getSelection?.();if(sel&&!sel.isCollapsed)sel.removeAllRanges()}
for(const event of ['selectstart','contextmenu','dragstart'])document.addEventListener(event,e=>{if(isLiveScreen())e.preventDefault()},true);
document.addEventListener('selectionchange',clearLiveSelection);
document.addEventListener('pointerdown',clearLiveSelection,true);
document.addEventListener('touchstart',clearLiveSelection,{capture:true,passive:true});
function startGame(song=activeSong||tutorialSong){window.getSelection?.()?.removeAllRanges();activeSong=song;stopPreview();audio();view(`<section class="game-shell"><div class="hud"><span class="hud-stat"><small>SCORE</small><strong id="hud-score">0</strong></span><button class="alt" id="pause-btn" aria-label="ポーズ">⏸️</button></div><div class="board"><div id="pause-overlay" class="pause-overlay" hidden><div class="pause-heading" id="pause-heading">PAUSE</div><p id="pause-subtitle" hidden></p><button class="alt" id="quit">ライブを終了</button></div><canvas id="game-canvas" width="600" height="600" aria-label="4レーンのリズムゲーム"></canvas></div><div class="touch-controls">${LANE_NAMES.map((n,i)=>`<button data-lane="${i}">${n}</button>`).join('')}</div></section>`);const canvas=$('#game-canvas'),ctx=canvas.getContext('2d');canvas.addEventListener('pointerdown',e=>{if(!game)return;e.preventDefault();const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*600/r.width-300,y=(e.clientY-r.top)*600/r.height-300;const angle=Math.atan2(y,x);const lane=(x<0?(y<0?0:1):(y<0?3:2));const distance=Math.hypot(x,y);if(distance<62||distance>260)return;canvas.setPointerCapture(e.pointerId);if(!game.pointerLanes)game.pointerLanes=new Map();game.pointerLanes.set(e.pointerId,lane);press(lane)});const endPointer=e=>{const lane=game?.pointerLanes?.get(e.pointerId);if(lane!==undefined){release(lane);game.pointerLanes.delete(e.pointerId)}};canvas.addEventListener('pointerup',endPointer);canvas.addEventListener('pointercancel',endPointer);canvas.addEventListener('lostpointercapture',endPointer);const img=new Image();img.src=character().sprite;game={running:false,preparing:true,ctx,img,notes:makeNotes(),song,pressed:new Set(),held:new Map(),score:0,combo:0,maxCombo:0,perfect:0,good:0,miss:0,feedback:'READY?',feedbackAt:0,laneFeedback:Array(4).fill(null),failAt:-100,specialAt:-100,specialName:null,lastBeat:-1,start:ctxAudio.currentTime+.3,scheduledUntil:0,ending:false,clearRate:CLEAR_RATE};$('#quit').onclick=()=>{musicSelect()};$('#pause-btn').onclick=()=>togglePause();document.querySelectorAll('[data-lane]').forEach(b=>{const l=Number(b.dataset.lane);b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(l)});b.addEventListener('pointerup',e=>{e.preventDefault();release(l)});b.addEventListener('pointercancel',()=>release(l));b.addEventListener('lostpointercapture',()=>release(l))});const g=game;g.tempoMap=tempoMap(song);for(const n of g.notes){n.beat=beatAtTime(g.tempoMap,n.t);n.endBeat=beatAtTime(g.tempoMap,n.t+n.duration)}g.maxScore=g.notes.reduce((sum,n)=>sum+1000+(n.type==='hold'?500:0),0);
 g.visualStart=performance.now();
 $('#pause-btn').disabled=true;
 // The audio element is activated silently inside the difficulty-selection gesture.
 // On mobile this avoids requiring another tap when the two-second wait is over.
 let priming=Promise.resolve();
 if(song.audioBlob||song.audioUrl){
  songURL=song.audioBlob?URL.createObjectURL(song.audioBlob):null;
  const el=songAudio=new Audio();el.preload='auto';el.src=songURL||song.audioUrl;prepareMedia(el,el.src);
  mediaVolume(el,0);
  el.addEventListener('loadedmetadata',()=>{if(game!==g)return;el.currentTime=Math.max(0,Number(song.chartStart)||0);if(song.chartEnd==null&&!song.duration&&Number.isFinite(el.duration))song.duration=Math.max(1,el.duration-(Number(song.chartStart)||0))},{once:true});
  // Muted and chart clock frozen until the live actually begins.
  priming=el.play().then(()=>{if(game===g&&g.preparing){el.pause();el.currentTime=Math.max(0,Number(song.chartStart)||0)}}).catch(()=>{});
 }
 const intro=document.createElement('div');intro.className='live-transition';intro.setAttribute('aria-hidden','true');intro.innerHTML='<i></i><i></i><i></i><i></i><div class="transition-grid"></div><div class="transition-scan"></div>';document.body.append(intro);g.introEl=intro;
 function idleFrame(timestamp){if(game!==g||!g.preparing)return;g.introTime=(timestamp-g.visualStart)/1000;draw(g,0);raf=requestAnimationFrame(idleFrame)}
 raf=requestAnimationFrame(idleFrame);
 function startClock(){if(game!==g)return;g.start=ctxAudio.currentTime;g.preparing=false;g.running=true;$('#pause-btn').disabled=false;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
 async function begin(){
  if(game!==g)return;
  if(songAudio){
   const el=songAudio;
   try{
    // If preloading was slow, wait for it, then reset to the exact chart origin.
    await priming;if(game!==g)return;
    el.currentTime=Math.max(0,Number(song.chartStart)||0);
    await playFaded(el,()=>volumes.playBgm/100);if(game!==g)return;
   }catch{if(game!==g)return;notify('音源を再生できませんでした。音源ファイルを確認してください');musicSelect();return}
  }
  startClock();
 }
 // Count the silent wait only after the cyber reveal finishes.
 g.transitionTimer=setTimeout(()=>{if(game!==g)return;intro.remove();g.introEl=null;g.startTimer=setTimeout(begin,2000)},540);
}
function togglePause(){
 const g=game;if(!g||g.preparing||g.countingDown||g.ending)return;
 const overlay=$('#pause-overlay'),heading=$('#pause-heading'),subtitle=$('#pause-subtitle'),pauseButton=$('#pause-btn');
 if(!g.paused){g.paused=true;g.running=false;cancelAnimationFrame(raf);if(songAudio)songAudio.pause();ctxAudio?.suspend();overlay.hidden=false;overlay.classList.remove('end-result-overlay');heading.textContent='PAUSE';subtitle.textContent='';$('#quit').hidden=false;pauseButton.textContent='▶️';pauseButton.setAttribute('aria-label','再開');return}
 g.countingDown=true;pauseButton.disabled=true;$('#quit').hidden=true;subtitle.textContent='';let count=3;heading.textContent=String(count);
 g.countdownTimer=setInterval(()=>{if(game!==g){clearInterval(g.countdownTimer);return}count--;if(count>0){heading.textContent=String(count)}else{clearInterval(g.countdownTimer);g.countdownTimer=null;g.countingDown=false;g.paused=false;g.running=true;overlay.hidden=true;pauseButton.textContent='⏸️';pauseButton.setAttribute('aria-label','ポーズ');pauseButton.disabled=false;ctxAudio?.resume().then(()=>{if(game!==g)return;if(songAudio)playFaded(songAudio,()=>volumes.playBgm/100).catch(()=>notify('音源を再開できませんでした'));raf=requestAnimationFrame(loop)})}} ,1000)
}
function now(){const offset=timingOffsetMs/1000;return songAudio?Math.max(0,songAudio.currentTime-(Number(game.song.chartStart)||0)+offset):(game&&ctxAudio?ctxAudio.currentTime-game.start+offset:0)}
function press(l){const g=game;if(!g||!g.running||g.paused||g.ending||g.pressed.has(l))return;g.pressed.add(l);const t=now();const note=g.notes.filter(n=>n.l===l&&!n.hit&&!n.miss&&Math.abs(n.t-t)<.23).sort((a,b)=>Math.abs(a.t-t)-Math.abs(b.t-t))[0];if(!note)return;note.hit=true;const delta=Math.abs(note.t-t);const points=delta<.085?1000:500;g.score+=points;g.combo++;if([10,30,60,100].includes(g.combo)){g.specialAt=t;g.specialName=g.combo>=30?'jump':'wave'}g.maxCombo=Math.max(g.maxCombo,g.combo);g[points===1000?'perfect':'good']++;g.feedback=points===1000?'PERFECT ✦':'GOOD!';g.feedbackAt=t;g.laneFeedback[l]={text:g.feedback,time:t};if(note.type==='hold'){note.held=true;g.held.set(l,note)}else note.done=true;playHitSample()}
function release(l){const g=game;if(!g||g.paused)return;g.pressed.delete(l);const n=g.held.get(l);if(n){if(now()<n.t+n.duration-.17){n.miss=true;g.combo=0;g.miss++;g.feedback='HOLD MISS';g.feedbackAt=now();g.laneFeedback[l]={text:g.feedback,time:now()};g.failAt=now();g.specialAt=-100}else{g.score+=500;g.feedback='HOLD OK ✦';g.feedbackAt=now();g.laneFeedback[l]={text:g.feedback,time:now()}}n.done=true;g.held.delete(l)}}
function missNote(g,n,t){if(!n.hit&&!n.miss&&t>n.t+.23){n.miss=true;g.miss++;g.combo=0;g.feedback='MISS';g.feedbackAt=t;g.laneFeedback[n.l]={text:'MISS',time:t};g.failAt=t;g.specialAt=-100}}
function loop(){const g=game;if(!g||!g.running)return;const t=now();if(t>=(Number.isFinite(Number(g.song.chartEnd))&&Number(g.song.chartEnd)>Number(g.song.chartStart||0)?Number(g.song.chartEnd)-Number(g.song.chartStart||0):(g.song.duration||Math.max(5,...g.notes.map(n=>n.t+n.duration+2))))){beginEnding();return}for(const n of g.notes)missNote(g,n,t);for(const [l,n] of g.held){if(t>=n.t+n.duration){n.done=true;g.score+=500;g.held.delete(l);g.feedback='HOLD OK ✦';g.feedbackAt=t;g.laneFeedback[l]={text:g.feedback,time:t}}}
const beat=Math.floor(beatAtTime(g.tempoMap,t));if(beat>g.lastBeat&&t>=0)g.lastBeat=beat;
draw(g,t);$('#hud-score').textContent=g.score.toLocaleString();raf=requestAnimationFrame(loop)}
// Rank FX are based on the earned score divided by the entire chart's maximum score.
function liveRank(g){return resultRank(g.maxScore?Math.min(100,g.score/g.maxScore*100):0)}
function drawStage(g,t){
 const c=g.ctx,rank=liveRank(g),level=['D','C','B','A','AA','S'].indexOf(rank),gold=rank==='S';
 const bg=c.createRadialGradient(300,265,10,300,300,425);
 bg.addColorStop(0,gold?'#c89028':level>=4?'#78306c':level>=3?'#532e86':'#412362');
 bg.addColorStop(.55,gold?'#73501a':level>=2?'#21295b':'#282044');
 bg.addColorStop(1,gold?'#302112':'#0a1025');
 c.fillStyle=bg;c.fillRect(0,0,600,600);
 c.save();
 // Beams and moving stars stay behind the lanes and the idol.
 if(level>=2){
  for(let i=0;i<(level>=3?6:4);i++){
   const angle=i*Math.PI/3+t*.10;
   c.save();c.translate(300,300);c.rotate(angle);c.fillStyle=gold?'#ffe39418':i%2?'#59aeff14':'#ed75fd17';
   c.beginPath();c.moveTo(0,0);c.lineTo(-85,-470);c.lineTo(85,-470);c.closePath();c.fill();c.restore();
  }
 }
 const count=[30,48,65,86,96,100][Math.max(0,level)];
 for(let i=0;i<count;i++){
  const x=(i*139+37)%600,y=(i*229+61)%600,r=i%5===0?2.4:1.1;
  c.globalAlpha=.12+.20*(.5+.5*Math.sin(t*2+i));
  c.fillStyle=gold?'#fff0ab':i%3===0?'#bdf4ff':'#fff';
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
  if(level>=3&&i%9===0){c.fillRect(x-r*2.3,y-.65,r*4.6,1.3);c.fillRect(x-.65,y-r*2.3,1.3,r*4.6)}
 }
 if(level>=4){
  const colors=gold?['#ffe793','#fff0ca','#ffce59','#ffffff']:['#ff83cc','#70e8ff','#e6c1ff','#fff0a5','#a7f7cb'];
  for(let i=0;i<(gold?66:45);i++){
   const x=((i*137.51+t*(10+i%6*3))%640)-20;
   const y=((i*78.37+t*(33+i%8*6))%680)-40;
   if(Math.hypot(x-300,y-300)<110)continue;
   const w=4+i%5,h=7+i%7;
   c.save();c.translate(x+10*Math.sin(t*1.6+i),y);c.rotate(t*(.6+i%4*.27)+i);
   c.globalAlpha=.38+.34*Math.abs(Math.sin(t*1.5+i));c.fillStyle=colors[i%colors.length];c.fillRect(-w/2,-h/2,w*Math.max(.25,Math.abs(Math.cos(t*2+i))),h);c.restore();
  }
 }
 if(gold){
  for(let i=0;i<14;i++){
   const x=((i*193+t*(12+i%4*3))%660)-30,y=((i*79+t*(21+i%5*5))%720)-60;
   if(Math.hypot(x-300,y-300)<135)continue;
   c.save();c.translate(x,y);c.rotate(Math.sin(t+i)*.55);
   c.globalAlpha=.60;c.lineWidth=5;c.strokeStyle='#a8b8cf';c.beginPath();c.moveTo(0,-28);
   c.bezierCurveTo(20,-12,-18,4,5,28);c.stroke();
   c.globalAlpha=.92;c.lineWidth=2;c.strokeStyle='#ffffff';c.stroke();c.restore();
  }
 }
 c.restore();
}
function draw(g,t){const c=g.ctx;c.clearRect(0,0,600,600);const cx=300,cy=300;drawStage(g,g.preparing?(g.introTime||0):t);const currentBeat=beatAtTime(g.tempoMap,Math.max(0,t));
DIR.forEach((d,l)=>{const far=330,near=105;c.lineCap='round';c.strokeStyle='#8c83ff30';c.lineWidth=54;c.beginPath();c.moveTo(cx+d.x*near,cy+d.y*near);c.lineTo(cx+d.x*far,cy+d.y*far);c.stroke();c.strokeStyle='#b2eaff90';c.lineWidth=2;c.stroke();const x=cx+d.x*near,y=cy+d.y*near;c.shadowColor='#aefaff';c.shadowBlur=20;c.strokeStyle='#e2faff';c.lineWidth=5;c.beginPath();c.arc(x,y,31,0,Math.PI*2);c.stroke();c.shadowBlur=0;c.fillStyle='#fff';c.font='bold 22px system-ui';c.textAlign='center';c.fillText('EFJI'[l],x,y+8)});
// Faint measure boundaries travel toward the judgment rings on every lane.
if(!g.preparing){
const travel=6/noteSpeed;
for(const barBeat of measureBeats(g.song,currentBeat+travel+1)){
 const gap=barBeat-currentBeat;if(gap<0||gap>travel)continue;
 const distance=105+gap/travel*245;
 c.save();c.strokeStyle='rgba(218,232,255,0.22)';c.lineWidth=2;
 for(const d of DIR){const px=cx+d.x*distance,py=cy+d.y*distance;
 c.beginPath();c.moveTo(px-d.y*25,py+d.x*25);c.lineTo(px+d.y*25,py-d.x*25);c.stroke()}
 c.restore();
}
for(const n of g.notes){if(n.done||n.miss)continue;const dt=n.t-t,gap=n.beat-currentBeat;if(gap>travel||(dt<-.23&&!(n.type==='hold'&&n.held&&t<n.t+n.duration)))continue;const d=DIR[n.l],dist=n.type==='hold'&&n.hit?105:105+Math.max(0,gap)/travel*245,x=cx+d.x*dist,y=cy+d.y*dist;let col=n.type==='hold'?'#ffdb53':n.type==='double'?'#4fdfff':'#ff70d9';if(n.type==='hold'){const remaining=Math.max(0,n.endBeat-(n.hit?currentBeat:n.beat));const endDist=dist+Math.min(remaining/travel*245,245);c.strokeStyle='#ffdd6288';c.lineWidth=20;c.beginPath();c.moveTo(x,y);c.lineTo(cx+d.x*endDist,cy+d.y*endDist);c.stroke()}if(n.type==='double'){const other=g.notes.find(k=>k.id===n.id&&k.l!==n.l&&!k.done&&!k.miss);if(other){const od=DIR[other.l],ox=cx+od.x*dist,oy=cy+od.y*dist;c.strokeStyle='#66e9ff88';c.lineWidth=6;c.beginPath();c.moveTo(x,y);c.lineTo(ox,oy);c.stroke()}}c.save();c.shadowColor=col;c.shadowBlur=26;c.fillStyle='#18112e';c.beginPath();c.arc(x,y+5,27,0,Math.PI*2);c.fill();c.shadowBlur=13;const gem=c.createRadialGradient(x-9,y-11,1,x+6,y+9,30);gem.addColorStop(0,'#ffffff');gem.addColorStop(.18,col);gem.addColorStop(.62,col);gem.addColorStop(1,'#4c164e');c.fillStyle=gem;c.beginPath();c.arc(x,y,25,0,Math.PI*2);c.fill();c.shadowBlur=0;/* Thin rim only: no thick outline around notes. */ c.strokeStyle='rgba(255,255,255,.38)';c.lineWidth=.8;c.beginPath();c.arc(x,y,23,0,Math.PI*2);c.stroke();c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(x-9,y-11,8,4,-.6,0,Math.PI*2);c.fill();for(let q=0;q<4;q++){const a=t*2+q*Math.PI/2;const sx=x+Math.cos(a)*20,sy=y+Math.sin(a)*20;c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.5;c.beginPath();c.moveTo(sx-5,sy);c.lineTo(sx+5,sy);c.moveTo(sx,sy-5);c.lineTo(sx,sy+5);c.stroke()}c.restore()}
}
// Character performance: music-synchronized bounce and combo-triggered celebrations.
const ch=character(),anims=ch.animations;
const phase=(currentBeat%1),pulse=Math.sin(phase*Math.PI);
const failElapsed=t-g.failAt,specialElapsed=t-g.specialAt;
let anim=anims.idle,animTime=g.preparing?(g.introTime||0):Math.max(0,t),special=false;
if(failElapsed>=0&&failElapsed<.85){anim=anims.fail;animTime=failElapsed;special=true}
else if(specialElapsed>=0&&specialElapsed<.75){anim=anims[g.specialName]||anims.wave;animTime=specialElapsed;special=true}
else if(g.combo>=30){anim=anims.wait;animTime=Math.max(0,t)}
const frame=(anim.start||0)+(special?Math.min(anim.count-1,Math.floor(animTime*anim.fps)):Math.floor(animTime*anim.fps)%anim.count);
const img=g.img;
if(img.complete&&img.naturalWidth){
 const fw=img.naturalWidth/ch.columns,fh=img.naturalHeight/ch.rows;
 const bounce=special?0:pulse*(g.combo>=30?11:7);
 const sway=special?0:Math.sin(currentBeat*Math.PI)*Math.min(0.085,0.035+g.combo*.0008);
 c.save();c.translate(cx,334-bounce);c.rotate(sway);
 c.drawImage(img,frame*fw,anim.row*fh,fw,fh,-65,-141,130,141);c.restore();
 if(g.combo>=10&&t>=0&&!special){c.save();c.globalAlpha=.4+.2*pulse;c.fillStyle='#ffb8ee';for(let k=0;k<3;k++){const a=t*1.8+k*Math.PI*2/3;c.beginPath();c.arc(cx+Math.cos(a)*75,263+Math.sin(a)*65,2.5,0,Math.PI*2);c.fill()}c.restore()}
}else{c.fillStyle='#ff8bdc';c.font='bold 20px system-ui';c.textAlign='center';c.fillText(ch.name,cx,cy)}if(g.combo>0){c.save();c.textAlign='center';c.shadowColor='#ff52c5';c.shadowBlur=14;c.fillStyle='#fff';c.font='900 42px Impact, sans-serif';c.fillText(String(g.combo),cx,150);c.font='900 16px Impact, sans-serif';c.fillText('COMBO',cx,172);c.restore()}for(let l=0;l<4;l++){const f=g.laneFeedback[l];if(!f)continue;const age=t-f.time;if(age<0||age>.48){g.laneFeedback[l]=null;continue;}const d=DIR[l],px=cx+d.x*145,py=cy+d.y*145-35;c.save();c.globalAlpha=Math.max(0,1-age/.48);c.textAlign='center';c.font='900 20px Impact, sans-serif';c.fillStyle=f.text.includes('MISS')?'#ff658a':'#fff';c.shadowColor='#ff54c9';c.shadowBlur=12;c.fillText(f.text,px,py);c.restore()}}
function beginEnding(){const g=game;if(!g||g.ending)return;g.ending=true;g.running=false;cancelAnimationFrame(raf);for(const n of g.notes){if(!n.hit&&!n.miss){n.miss=true;g.miss++}else if(n.type==='hold'&&n.held&&!n.done&&!n.miss){n.miss=true;g.miss++;n.done=true}}const total=g.notes.length;const hit=g.notes.filter(n=>n.hit&&!n.miss).length;g.clearRate=total?hit/total:0;g.cleared=g.clearRate>=CLEAR_RATE;const overlay=$('#pause-overlay');overlay.hidden=false;overlay.classList.add('end-result-overlay');$('#pause-heading').textContent=g.cleared?'GAME CLEAR':'FAILED';$('#pause-subtitle').textContent='';$('#quit').hidden=true;$('#pause-btn').disabled=true;cancelFade(songAudio);const startVolume=currentVolume(songAudio);const fadeStart=performance.now(),endT=now();function celebrate(time){if(game!==g)return;draw(g,endT+(time-fadeStart)/1000);raf=requestAnimationFrame(celebrate)}raf=requestAnimationFrame(celebrate);function fade(time){if(game!==g)return;const progress=Math.min(1,(time-fadeStart)/1200);if(songAudio)mediaVolume(songAudio,startVolume*(1-progress));if(progress<1)requestAnimationFrame(fade);else{if(songAudio)songAudio.pause();g.resultTimer=setTimeout(()=>{if(game===g)finish()},900)}}requestAnimationFrame(fade)}
function finish(){
 const g=game;if(!g)return;g.running=false;
 const maxScore=g.notes.reduce((sum,n)=>sum+1000+(n.type==='hold'?500:0),0);
 const percent=maxScore?Math.min(100,Math.max(0,g.score/maxScore*100)):0;
 const rank=resultRank(percent);
 const result={score:g.score,maxCombo:g.maxCombo,perfect:g.perfect,good:g.good,miss:g.miss,date:new Date().toLocaleDateString('ja-JP'),song:g.song.id,difficulty:g.song.difficulty||'HARD',cleared:!!g.cleared,successRate:g.clearRate||0,scorePercent:percent,rank};
 save.records.push(result);save.records=save.records.slice(-100);persist();
 view(`<section class="panel"><h2>✦ LIVE RESULT ✦</h2><div class="result-clear" id="result-clear"></div><p id="result-song"></p><div class="score-big">${result.score.toLocaleString()}</div><p class="result-rank">RANK <strong>${rank}</strong>　${percent.toFixed(1)}%</p><p>MAX COMBO ${result.maxCombo}</p><div class="bubble">PERFECT ${result.perfect}　GOOD ${result.good}　MISS ${result.miss}</div><div class="actions"><button id="result-next">次へ</button></div></section>`);
 $('#result-clear').textContent=result.cleared?'GAME CLEAR':'FAILED';$('#result-clear').classList.toggle('failed',!result.cleared);
 $('#result-song').textContent=g.song.title+' / '+result.difficulty;
 $('#result-next').onclick=musicSelect;
}
document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='p'&&game&&!e.repeat){e.preventDefault();togglePause();return}const l=KEY_TO_LANE[e.key.toLowerCase()];if(l!==undefined&&game){e.preventDefault();if(!e.repeat)press(l)}});document.addEventListener('keyup',e=>{const l=KEY_TO_LANE[e.key.toLowerCase()];if(l!==undefined&&game){e.preventDefault();release(l)}});window.addEventListener('blur',()=>{if(game){for(const l of [...game.pressed])release(l)}});document.addEventListener('visibilitychange',()=>{if(document.hidden&&game&&!game.paused&&!game.countingDown)togglePause()});
if(!Array.isArray(save.records))save.records=[];if(!CHARACTERS.some(c=>c.id===save.character))save.character='ayumu';selected=Math.max(0,CHARACTERS.findIndex(c=>c.id===save.character));title();

function clearCityInput(){cityState?.keys.clear();cityState?.touchMoves.clear()}
for(const event of ['pointerup','pointercancel'])window.addEventListener(event,e=>cityState?.touchMoves.delete(e.pointerId),true);
window.addEventListener('blur',clearCityInput);window.addEventListener('pagehide',clearCityInput);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearCityInput()});
const CITY_KEYS={arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right'};
document.addEventListener('keydown',e=>{if(!cityState)return;const key=e.key.toLowerCase(),dir=CITY_KEYS[key];if(dir){e.preventDefault();cityState.keys.add(key)}else if((key==='l'||key==='enter'||key===' ')&&cityState.near){e.preventDefault();if(!e.repeat){const go=cityState.near.go;e.stopImmediatePropagation();go()}}});
document.addEventListener('keyup',e=>{const dir=CITY_KEYS[e.key.toLowerCase()];if(dir)cityState?.keys.delete(e.key.toLowerCase())});
// On choice screens J/K move the focused choice, L confirms it. Never intercept text entry or rhythm play.
document.addEventListener('keydown',e=>{if(game||cityState||editorState||screen.querySelector('.home-room')||!['j','k','l'].includes(e.key.toLowerCase())||e.altKey||e.ctrlKey||e.metaKey)return;if(e.target.closest('input,textarea,select,[contenteditable="true"]'))return;const buttons=[...screen.querySelectorAll('button:not(:disabled)')].filter(b=>b.offsetParent!==null);if(!buttons.length)return;const key=e.key.toLowerCase();e.preventDefault();let index=buttons.indexOf(document.activeElement);if(key==='l'){(index<0?buttons[0]:buttons[index]).click();return}if(e.repeat)return;index=index<0?(key==='j'?buttons.length-1:0):(index+(key==='j'?-1:1)+buttons.length)%buttons.length;buttons[index].focus()});

// Public chart editor: audio and jacket via local files, drag/drop, or CORS-enabled URL.
async function openEditor(existing=null){
 const isOfficial=!!existing&&!!officialBase(existing.id);if(isOfficial&&!LOCAL_OFFICIAL_EDITOR){notify('公式譜面は編集できません');return}if(existing&&!isOfficial&&existing.kind!=='user')return;
 stopPreview();stopEditorAudio();view(`<section class="editor-screen"><div class="editor-heading"><div><span class="sub">CHART CREATOR</span><h2>譜面をつくる</h2></div><button id="editor-back" class="alt">楽曲選択へ</button></div><div class="editor-fields"><label>楽曲名<input id="ed-title" placeholder="楽曲タイトル" maxlength="70"></label><label>アーティスト<input id="ed-artist" placeholder="アーティスト名" maxlength="70"></label><label>難易度<select id="ed-difficulty"><option value="HARD">HARD</option><option value="MASTER">MASTER</option></select></label><label>BPM<input id="ed-bpm" type="number" min="30" max="300" value="120"></label><label>デモ開始位置（秒）<input id="ed-preview" type="number" min="0" step=".1" value="0"></label><label>譜面開始位置（秒）<input id="ed-chart-start" type="number" min="0" step=".01" value="0"></label><label>譜面終了位置（秒）<input id="ed-chart-end" type="number" min="0" step=".01" placeholder="音源の最後まで"></label></div><div class="ed-signatures"><strong>BPM変更</strong><p class="muted">譜面開始からの拍数で変更位置を指定します。既存ノーツの秒数は変わりません。</p><div class="actions"><label>変更位置（拍）<input id="ed-tempo-beat" type="number" min="0.25" step="0.25" value="4"></label><label>変更後BPM<input id="ed-tempo-bpm" type="number" min="30" max="300" step=".01" value="120"></label><button id="ed-tempo-add" type="button">BPM変更を追加</button></div><div id="ed-tempo-list" class="ed-sig-list"></div></div><div class="ed-signatures"><strong>拍子・小節線</strong><p class="muted">途中で3拍子などに変更できます。変更位置は譜面開始からの拍数です。</p><div class="actions"><label>変更位置（拍）<input id="ed-sig-beat" type="number" min="0" step="1" value="0"></label><label>1小節の拍数<select id="ed-sig-count"><option value="2">2拍</option><option value="3">3拍</option><option value="4" selected>4拍</option><option value="5">5拍</option><option value="6">6拍</option><option value="7">7拍</option></select></label><button id="ed-sig-add" type="button">拍子変更を追加</button></div><div id="ed-sig-list" class="ed-sig-list"></div></div><div class="editor-import"><div class="drop-zone" id="audio-drop"><strong>♪ 楽曲を取り込む</strong><p>ファイルを選択 / ドラッグ＆ドロップ / URL</p><input id="ed-audio" type="file" accept="audio/*"><input id="ed-audio-url" type="url" placeholder="https://.../song.mp3"><button id="ed-load-audio" class="alt">URLから読み込む</button></div><div class="drop-zone" id="cover-drop"><strong>▣ ジャケット画像</strong><p>ファイルを選択 / ドラッグ＆ドロップ / URL</p><input id="ed-cover" type="file" accept="image/*"><input id="ed-cover-url" type="url" placeholder="https://.../cover.png"><button id="ed-load-cover" class="alt">URLから読み込む</button><img id="ed-cover-preview" alt="ジャケットのプレビュー" hidden></div></div><div class="editor-transport"><audio id="ed-player" controls preload="metadata"></audio><div class="editor-mode"><strong>入力方法</strong><div class="editor-mode-options"><button id="ed-mode-manual" type="button" class="ed-mode-active">手動配置</button><button id="ed-mode-live" type="button">リアルタイム入力</button></div><p id="ed-mode-help">タイムラインのマスをクリックしてノーツを配置します。</p></div><div id="ed-live-panel" class="ed-live-panel" hidden><div class="ed-live-header"><span id="ed-live-lamp" class="ed-live-lamp">● STANDBY</span><strong id="ed-live-count">入力ノーツ 0</strong><span id="ed-live-time">00:00.00</span></div><p>開始を押すと音楽が流れます。EFJIキー、または下の4つのパッドを曲に合わせて押してね。入力したノーツはその場で記録されます。</p><div class="actions"><button id="ed-record">▶ 入力開始</button><button id="ed-stop" class="alt" disabled>■ 入力終了</button></div></div><div class="actions"><button id="ed-test" class="alt">最初から試聴</button></div><p id="ed-status" role="status">音源を読み込んで編集方法を選択してください。</p></div><div class="editor-tools"><label>配置するノーツ<select id="ed-type"><option value="tap">ピンク：単押し</option><option value="hold">黄色：長押し</option></select></label><label>長押し秒数<input id="ed-duration" type="number" min=".1" step=".1" value="1"></label><label>スナップ<select id="ed-snap"><option value="16">64分</option><option value="8">32分</option><option value="4">16分</option><option value="2">8分</option><option value="1">4分</option><option value="0">なし</option></select></label><button id="ed-delete" class="alt">選択ノーツを削除</button></div><p class="muted">同じタイミングに複数レーンを配置すると同時押しになります。タイムラインを左右にスクロールして編集できます。</p><div class="editor-timeline-wrap"><div class="editor-timeline" id="ed-grid"></div></div><div class="editor-footer"><button id="ed-save">上書き保存</button><button id="ed-delete-song" type="button" class="alt ed-danger" hidden>この自作曲を削除</button><button id="ed-export" class="alt">譜面JSONを書き出す</button><label class="import-label">譜面JSONを読み込む<input type="file" id="ed-json" accept="application/json,.json"></label></div></section>`);
 const state=editorState={song:existing?{...existing,id:existing.id,kind:existing.kind,notes:existing.notes.map(n=>({...n,l:[...n.l]}))}:{id:'user-'+Date.now(),title:'',artist:'',bpm:120,preview:0,notes:[],kind:'user',difficulty:'HARD'},recording:false,mode:'manual',selected:-1,recordStarts:new Map()};
 state.song.timeSignatures=signatureEvents(state.song);state.song.tempoChanges=tempoEvents(state.song).slice(1);
 const player=$('#ed-player');editorAudio=player;
 $('#ed-difficulty').value=state.song.difficulty||'HARD';$('#ed-title').value=state.song.title;$('#ed-artist').value=state.song.artist||'';$('#ed-bpm').value=state.song.bpm;$('#ed-preview').value=state.song.preview||0;$('#ed-chart-start').value=state.song.chartStart||0;$('#ed-chart-end').value=state.song.chartEnd??'';
 if(state.song.audioBlob){editorURL=URL.createObjectURL(state.song.audioBlob);player.src=editorURL}else if(state.song.audioUrl)player.src=state.song.audioUrl;
 if(state.song.coverBlob){const u=URL.createObjectURL(state.song.coverBlob);$('#ed-cover-preview').src=u;$('#ed-cover-preview').hidden=false;$('#ed-cover-preview').onload=()=>URL.revokeObjectURL(u)}
 function status(msg){$('#ed-status').textContent=msg}
 if(isOfficial){screen.querySelector('.editor-heading h2').textContent='公式譜面編集';for(const id of ['ed-title','ed-artist','ed-difficulty','ed-preview'])$('#'+id).disabled=true;screen.querySelector('.editor-import').hidden=true;status('上書き保存時に assets/official-charts.json を選択してください。')} 
 function loadFile(file,kind){if(isOfficial||!file)return;const good=kind==='audio'?file.type.startsWith('audio/'):file.type.startsWith('image/');if(!good){status('対応する音声または画像ファイルを選んでください');return}if(kind==='audio'){state.song.audioBlob=file;delete state.song.audioUrl;if(editorURL)URL.revokeObjectURL(editorURL);editorURL=URL.createObjectURL(file);player.src=editorURL}else{state.song.coverBlob=file;const u=URL.createObjectURL(file);$('#ed-cover-preview').src=u;$('#ed-cover-preview').hidden=false;$('#ed-cover-preview').onload=()=>URL.revokeObjectURL(u)}status(file.name+' を取り込みました')}
 for(const kind of ['audio','cover']){$(`#ed-${kind}`).onchange=e=>loadFile(e.target.files[0],kind);const zone=$(`#${kind}-drop`);zone.addEventListener('dragover',e=>{e.preventDefault();zone.classList.add('drag-over')});zone.addEventListener('dragleave',()=>zone.classList.remove('drag-over'));zone.addEventListener('drop',e=>{e.preventDefault();zone.classList.remove('drag-over');loadFile(e.dataTransfer.files[0],kind)});$(`#ed-load-${kind}`).onclick=async()=>{const url=$(`#ed-${kind}-url`).value.trim();if(!/^https:\/\//i.test(url)){status('HTTPSのURLを入力してください');return}try{status('URLを読み込み中…');const res=await fetch(url);if(!res.ok)throw Error(res.status);const blob=await res.blob();loadFile(new File([blob],kind==='audio'?'imported.mp3':'imported.png',{type:blob.type}),kind)}catch{status('URLを取得できません。CORS制限や配信元の設定を確認してください')}}}
 $('#editor-back').onclick=()=>{stopEditorAudio();musicSelect(isOfficial?{songId:existing.id}:null)};
 function renderSignatures(){const el=$('#ed-sig-list');if(!el)return;el.innerHTML='';for(const ev of signatureEvents(state.song)){const chip=document.createElement('span');chip.className='ed-sig-chip';chip.textContent=`${ev.beat}拍目から ${ev.beats}拍子 `;if(ev.beat!==0){const remove=document.createElement('button');remove.type='button';remove.textContent='×';remove.title='この拍子変更を削除';remove.onclick=()=>{state.song.timeSignatures=state.song.timeSignatures.filter(e=>e.beat!==ev.beat);renderSignatures();renderGrid()};chip.append(remove)}el.append(chip)}}
 $('#ed-sig-add').onclick=()=>{const beat=Number($('#ed-sig-beat').value),beats=Number($('#ed-sig-count').value);if(!Number.isInteger(beat)||beat<0){status('変更位置は0以上の整数拍で指定してください');return}state.song.timeSignatures=signatureEvents({...state.song,timeSignatures:[...state.song.timeSignatures.filter(e=>e.beat!==beat),{beat,beats}]});renderSignatures();renderGrid();status(`${beat}拍目から${beats}拍子に変更しました`)};
 function bpm(){return Math.max(30,Math.min(300,Number($('#ed-bpm').value)||120))}
 function editorMap(){return tempoMap({...state.song,bpm:bpm()})}
 function renderTempos(){const el=$('#ed-tempo-list');if(!el)return;el.innerHTML='';for(const ev of editorMap()){const chip=document.createElement('span');chip.className='ed-sig-chip';chip.textContent=`${ev.beat}拍目 (${ev.time.toFixed(2)}秒) → BPM ${ev.bpm} `;if(ev.beat>0){const remove=document.createElement('button');remove.type='button';remove.textContent='×';remove.setAttribute('aria-label','このBPM変更を削除');remove.onclick=()=>{state.song.tempoChanges=state.song.tempoChanges.filter(x=>x.beat!==ev.beat);renderTempos();renderGrid()};chip.append(remove)}el.append(chip)}}
 $('#ed-tempo-add').onclick=()=>{const beat=Number($('#ed-tempo-beat').value),newBpm=Number($('#ed-tempo-bpm').value);if(!Number.isFinite(beat)||beat<=0||!Number.isFinite(newBpm)||newBpm<30||newBpm>300){status('変更位置は0より大きい拍数、BPMは30〜300で指定してください');return}state.song.tempoChanges=tempoEvents({...state.song,tempoChanges:[...state.song.tempoChanges.filter(x=>x.beat!==beat),{beat,bpm:newBpm}]}).slice(1);renderTempos();renderGrid();status('BPM変更を設定しました')};
 function quantize(t){const snap=Number($('#ed-snap').value);const map=editorMap();return snap?timeAtBeat(map,Math.round(beatAtTime(map,t)*snap)/snap):Math.round(t*1000)/1000}
 function addNote(l,t,duration=0,fromLive=false){t=Math.max(0,quantize(t));const type=duration>0?'hold':'tap';const map=editorMap(),snap=Number($('#ed-snap').value)||0;const existing=state.song.notes.findIndex(n=>n.l.includes(l)&&(fromLive?Math.abs(n.t-t)<.005:snap?Math.round(beatAtTime(map,n.t)*snap)===Math.round(beatAtTime(map,t)*snap):Math.abs(n.t-t)<.005));if(existing>=0){const n=state.song.notes[existing];if(n.l.length>1){n.l=n.l.filter(x=>x!==l);n.type=n.l.length>1?'double':'tap'}else state.song.notes.splice(existing,1);if(fromLive)state.song.notes.push({t,l:[l],type,duration})}else state.song.notes.push({t,l:[l],type,duration});renderGrid();updateLiveUI();if(fromLive)focusTimeline(t)}
 function focusTimeline(t){const wrap=$('#ed-grid').parentElement;const grid=$('#ed-grid');const snap=Math.max(1,Number($('#ed-snap').value)||4);const cellWidth=snap>=16?18:snap>=8?24:36;const x=52+Math.round(beatAtTime(editorMap(),t)*snap)*cellWidth;wrap.scrollLeft=Math.max(0,x-wrap.clientWidth*.42)}
 function renderGrid(){const grid=$('#ed-grid');if(!grid)return;grid.innerHTML='';const snap=Math.max(1,Number($('#ed-snap').value)||4),map=editorMap(),end=Number($('#ed-chart-end').value)||player.duration||120,start=Number($('#ed-chart-start').value)||0,beats=Math.max(32,Math.ceil(beatAtTime(map,Math.max(0,end-start))/4)*4),steps=Math.min(16000,beats*snap),noteCells=new Map();for(const n of state.song.notes){const at=Math.round(beatAtTime(map,n.t)*snap);for(const lane of n.l)noteCells.set(lane+':'+at,n)};grid.style.gridTemplateColumns=`52px repeat(${steps},${snap>=16?18:snap>=8?24:36}px)`;const measureSteps=new Set(measureBeats(state.song,beats+1).map(v=>Math.round(v*snap)));['','E','F','J','I'].forEach((label,row)=>{const header=document.createElement('div');header.className='ed-row-label';header.textContent=label;header.style.gridRow=row+1;header.style.gridColumn=1;grid.append(header);for(let i=0;i<steps;i++){const cell=document.createElement('button');cell.type='button';cell.className='ed-cell';cell.style.gridRow=row+1;cell.style.gridColumn=i+2;const t=timeAtBeat(map,i/snap);const barStart=measureSteps.has(i);if(barStart)cell.classList.add('ed-measure-start');if(row===0){cell.disabled=true;cell.textContent=barStart?'┃':i%snap===0?'·':''}else{const note=noteCells.get((row-1)+':'+i);if(note){cell.classList.add(note.type==='hold'?'ed-hold':'ed-note');cell.textContent=note.type==='hold'?'━':'●'}cell.title=`${t.toFixed(2)}秒 / ${'EFJI'[row-1]}`;cell.onclick=()=>{if(state.mode==='manual')addNote(row-1,t,$('#ed-type').value==='hold'?Math.max(.1,Number($('#ed-duration').value)||1):0)}}grid.append(cell)}})}
 $('#ed-bpm').onchange=()=>{renderTempos();renderGrid()};$('#ed-snap').onchange=renderGrid;
 function updateLiveUI(){const lamp=$('#ed-live-lamp');if(!lamp)return;lamp.textContent=state.recording?'● INPUT ACTIVE':'● STANDBY';lamp.classList.toggle('is-active',state.recording);$('#ed-live-count').textContent=`入力ノーツ ${state.song.notes.length}`;$('#ed-record').disabled=state.recording;$('#ed-stop').disabled=!state.recording;$('#ed-mode-manual').classList.toggle('ed-mode-active',state.mode==='manual');$('#ed-mode-live').classList.toggle('ed-mode-active',state.mode==='live')}
 function endLive(message='リアルタイム入力を終了しました。配置したノーツを確認できます。'){for(const l of [...state.recordStarts.keys()])up(l);state.recording=false;state.recordStarts.clear();player.pause();updateLiveUI();status(message)}
 function setMode(mode){if(state.recording)endLive();state.mode=mode;$('#ed-live-panel').hidden=mode!=='live';$('#ed-mode-help').textContent=mode==='live'?'音楽を流しながらEFJIで入力。入力中は赤いランプが点灯します。':'タイムラインのマスをクリックしてノーツを配置します。';updateLiveUI()}
 $('#ed-mode-manual').onclick=()=>setMode('manual');$('#ed-mode-live').onclick=()=>setMode('live');
 $('#ed-record').onclick=async()=>{if(!player.src){status('先に音源を読み込んでください');return}try{player.currentTime=Math.max(0,Number($('#ed-chart-start').value)||0);await player.play();state.recording=true;updateLiveUI();status('リアルタイム入力中：EFJIキーまたは入力パッドでノーツを追加できます')}catch{status('音源の再生に失敗しました')}};
 $('#ed-stop').onclick=()=>endLive();
 $('#ed-test').onclick=()=>{if(state.recording)endLive('試聴モードに切り替えました');player.currentTime=Math.max(0,Number($('#ed-chart-start').value)||0);player.play().catch(()=>status('音源を再生できません'))};
 player.addEventListener('ended',()=>{if(state.recording)endLive('音源の再生が終了したため入力を停止しました')});
 player.addEventListener('pause',()=>{if(state.recording)endLive('音源が一時停止されたため入力を停止しました')});
 player.addEventListener('timeupdate',()=>{const el=$('#ed-live-time');if(!el)return;const t=Math.max(0,player.currentTime);el.textContent=`${String(Math.floor(t/60)).padStart(2,'0')}:${(t%60).toFixed(2).padStart(5,'0')}`;const end=Number($('#ed-chart-end').value);if(state.recording&&$('#ed-chart-end').value!==''&&player.currentTime>=end)endLive('譜面終了位置に達したため入力を停止しました')});
 const touch=document.createElement('div');touch.className='ed-touch';touch.innerHTML=['E','F','J','I'].map((n,i)=>`<button data-edit-lane="${i}" aria-label="${n}レーンに入力">${n}</button>`).join('');$('#ed-grid').parentElement.after(touch);
 function down(l){if(!state.recording||player.paused||state.recordStarts.has(l))return;const t=player.currentTime-(Number($('#ed-chart-start').value)||0);state.recordStarts.set(l,{time:t,noteTime:Math.max(0,quantize(t))});addNote(l,t,0,true);touch.querySelector(`[data-edit-lane="${l}"]`)?.classList.add('ed-pad-pressed')}
 function up(l){if(!state.recordStarts.has(l))return;const entry=state.recordStarts.get(l),duration=player.currentTime-(Number($('#ed-chart-start').value)||0)-entry.time;state.recordStarts.delete(l);touch.querySelector(`[data-edit-lane="${l}"]`)?.classList.remove('ed-pad-pressed');if(duration>.35)addNote(l,entry.noteTime,Math.round(duration*100)/100,true);status(`${'EFJI'[l]}レーンにノーツを追加しました（${state.song.notes.length}個）`)}
 touch.querySelectorAll('button').forEach(btn=>{const l=Number(btn.dataset.editLane);btn.addEventListener('pointerdown',e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);down(l)});btn.addEventListener('pointerup',()=>up(l));btn.addEventListener('pointercancel',()=>up(l))});
 state.down=down;state.up=up;
 $('#ed-delete').onclick=()=>{if(state.song.notes.length){state.song.notes.pop();renderGrid();status('最後のノーツを削除しました')}};
 function collect(){state.song.title=$('#ed-title').value.trim()||'無題の楽曲';state.song.artist=$('#ed-artist').value.trim();state.song.bpm=bpm();state.song.difficulty=$('#ed-difficulty').value;state.song.preview=Math.max(0,Number($('#ed-preview').value)||0);state.song.chartStart=Math.max(0,Number($('#ed-chart-start').value)||0);state.song.chartEnd=$('#ed-chart-end').value===''?null:Number($('#ed-chart-end').value);state.song.timeSignatures=signatureEvents(state.song);state.song.tempoChanges=tempoEvents(state.song).slice(1);state.song.notes.sort((a,b)=>a.t-b.t);return state.song}
 $('#ed-save').onclick=async()=>{const song=collect();if(existing?.kind==='user'||isOfficial)song.id=existing.id;if(song.chartEnd!==null&&(!Number.isFinite(song.chartEnd)||song.chartEnd<=song.chartStart)){status('譜面終了位置は開始位置より後に設定してください');return}if(song.notes.some(n=>n.t<0||(song.chartEnd!==null&&n.t+(Number(n.duration)||0)>song.chartEnd-song.chartStart))){status('譜面範囲外のノーツがあります。範囲またはノーツを修正してください');return}if(!song.audioBlob&&!song.audioUrl){status('保存するには音声ファイルを読み込んでください');return}try{if(isOfficial){const saved=await saveOfficialChart(song);status(saved?'公式譜面を上書き保存しました。Gitで変更を反映すると公開版にも反映されます。':'公式譜面ファイルをダウンロードしました。assets/official-charts.json に上書きしてください。');if(saved)notify('公式譜面を保存しました')}else{if(song.kind!=='user'||officialBase(song.id))throw Error('公式曲は編集できません');await putSong(song);status('上書き保存しました。ライブ会場にも変更が反映されます');notify('譜面を保存しました')}}catch(e){status(e.name==='AbortError'?'保存をキャンセルしました。':isOfficial?'公式譜面の保存に失敗しました：'+(e.message||'ファイルへの書き込みを確認してください'):'保存できませんでした。端末の空き容量・ブラウザの保存制限を確認してください')}};
 // Only a previously saved PLAYER ORIGINAL can be deleted. Official charts are protected.
 const deleteButton=$('#ed-delete-song');
 if(existing?.kind==='user'){
  deleteButton.hidden=false;
  deleteButton.onclick=()=>{
   if(state.recording){status('リアルタイム入力を終了してから削除してください');return}
   if($('#ed-delete-confirm'))return;
   const dialog=document.createElement('div');dialog.id='ed-delete-confirm';dialog.className='ed-delete-backdrop';
   const panel=document.createElement('div');panel.className='ed-delete-dialog';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-labelledby','ed-delete-heading');
   const heading=document.createElement('h3');heading.id='ed-delete-heading';heading.textContent='自作曲を削除しますか？';
   const description=document.createElement('p');description.textContent=`「${existing.title||'無題の楽曲'}」の音源・ジャケット・譜面を削除します。削除したデータは戻せません。`;
   const actions=document.createElement('div');actions.className='actions';
   const cancel=document.createElement('button');cancel.type='button';cancel.className='alt';cancel.textContent='キャンセル';
   const confirm=document.createElement('button');confirm.type='button';confirm.className='ed-danger';confirm.textContent='削除する';
   actions.append(cancel,confirm);panel.append(heading,description,actions);dialog.append(panel);document.body.append(dialog);
   const close=()=>{dialog.remove();deleteButton.focus()};cancel.onclick=close;
   dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
   confirm.onclick=async()=>{
    confirm.disabled=true;cancel.disabled=true;confirm.textContent='削除中…';
    try{
     const stored=await getSong(existing.id);
     if(!stored||stored.kind!=='user')throw Error('対象の自作曲が見つかりません');
     await deleteSong(existing.id);
     dialog.remove();stopEditorAudio();notify('自作曲を削除しました');musicSelect();
    }catch(err){confirm.disabled=false;cancel.disabled=false;confirm.textContent='削除する';description.textContent='削除に失敗しました。もう一度お試しください。 '+(err?.message||'')}
   };
   cancel.focus();
  };
 }
 $('#ed-export').onclick=()=>{const song=collect();const data={format:'masterbeat-chart-v1',title:song.title,artist:song.artist,bpm:song.bpm,preview:song.preview,chartStart:song.chartStart,chartEnd:song.chartEnd,difficulty:song.difficulty||'HARD',timeSignatures:song.timeSignatures,tempoChanges:song.tempoChanges,notes:song.notes};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='masterbeat-chart.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)};
 $('#ed-json').onchange=async e=>{try{const data=JSON.parse(await e.target.files[0].text());if(!Array.isArray(data.notes)||!data.notes.every(n=>Number.isFinite(n.t)&&Array.isArray(n.l)&&n.l.every(l=>Number.isInteger(l)&&l>=0&&l<4)))throw Error('invalid');if(['HARD','MASTER'].includes(data.difficulty)){if(isOfficial&&data.difficulty!==existing.difficulty){status('編集している難易度と一致する譜面を読み込んでください');return}if(!isOfficial){$('#ed-difficulty').value=data.difficulty;state.song.difficulty=data.difficulty}}if(Number.isFinite(data.chartStart))$('#ed-chart-start').value=data.chartStart;if(data.chartEnd===null||Number.isFinite(data.chartEnd))$('#ed-chart-end').value=data.chartEnd??'';if(Array.isArray(data.timeSignatures)){state.song.timeSignatures=signatureEvents({timeSignatures:data.timeSignatures});renderSignatures()}if(Number.isFinite(data.bpm)&&data.bpm>=30&&data.bpm<=300){$('#ed-bpm').value=data.bpm;state.song.bpm=data.bpm}state.song.tempoChanges=tempoEvents({...state.song,tempoChanges:Array.isArray(data.tempoChanges)?data.tempoChanges:[]}).slice(1);renderTempos();state.song.notes=data.notes.map(n=>({t:n.t,l:n.l,type:n.type==='hold'?'hold':n.l.length>1?'double':'tap',duration:Math.max(0,Number(n.duration)||0)}));renderGrid();status('譜面JSONを読み込みました')}catch{status('対応していない譜面JSONです')}};
 renderSignatures();renderTempos();renderGrid();setMode('manual');
}
document.addEventListener('keydown',e=>{if(!editorState||!editorState.recording||e.repeat||e.target.closest('input,textarea,select'))return;const l=KEY_TO_LANE[e.key.toLowerCase()];if(l===undefined)return;e.preventDefault();editorState.down(l)});
document.addEventListener('keyup',e=>{if(!editorState||e.target.closest('input,textarea,select'))return;const l=KEY_TO_LANE[e.key.toLowerCase()];if(l===undefined)return;e.preventDefault();editorState.up(l)});

