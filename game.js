'use strict';
/* M@STER BEAT: characters and animation definitions are kept per character. */
const CHARACTERS=[{id:'ayumu',name:'舞浜 歩',imageColor:'#e65aa8',voice:'あ、アンタがアタシのプロデューサー？アタシ、舞浜歩！アンタの名前は？',reply:n=>`${n}Pって言うんだ、これからよろしく！`,returnReply:n=>`おっ、${n}P！ これから一緒に頑張ろうな！`,profile:'765プロダクション / 19歳 / ダンスが得意',sprite:'assets/ayumu.png?v=43',frame:[192,208],columns:8,rows:11,animations:{idle:{row:0,count:6,fps:5},neutral:{row:0,start:6,count:1,fps:1},right:{row:1,count:8,fps:12},left:{row:2,count:8,fps:12},wave:{row:3,count:4,fps:6},jump:{row:4,count:5,fps:8},fail:{row:5,count:8,fps:8},wait:{row:6,count:6,fps:5},work:{row:7,count:6,fps:7},check:{row:8,count:6,fps:6},lookA:{row:9,count:8,fps:7},lookB:{row:10,count:8,fps:7}}},{id:'chihaya',name:'如月千早',imageColor:'#3975d7',voice:'初めまして。如月千早です。歌に真剣に向き合っていきたいと思っています。プロデューサーのお名前を教えていただけますか？',reply:n=>`${n}プロデューサー、これからよろしくお願いします。`,returnReply:n=>`${n}プロデューサーですね。これからも、よろしくお願いします。`,profile:'765プロダクション / 16歳 / 歌が得意',sprite:'assets/chihaya.png?v=45',frame:[576,624],columns:8,rows:11,animations:{idle:{row:0,count:7,fps:5},neutral:{row:0,start:0,count:1,fps:1},right:{row:1,count:8,fps:12},left:{row:2,count:8,fps:12},wave:{row:3,count:4,fps:6},jump:{row:4,count:5,fps:8},fail:{row:5,count:8,fps:8},wait:{row:6,count:6,fps:5},joy:{row:6,count:6,fps:7},work:{row:7,count:6,fps:7},check:{row:8,count:6,fps:6},lookA:{row:9,count:8,fps:7},lookB:{row:10,count:8,fps:7}}},{id:'arisa',name:'松田 亜利沙',imageColor:'#b54461',selectLine:'ありさと一緒に、アイドルちゃんの魅力をいっぱい見つけましょう！',voice:'はじめましてっ！ 松田亜利沙です！ プロデューサーさんのお名前、ありさに教えてください！',reply:n=>`${n}Pさんですねっ！ ありさ、精一杯頑張ります！`,returnReply:n=>`${n}Pさんっ！ ありさと一緒に、最高のステージを作りましょう！`,profile:'765プロダクション / 16歳 / アイドル研究が趣味',sprite:'assets/arisa.png?v=47',frame:[576,624],columns:8,rows:11,animations:{idle:{row:0,count:7,fps:5},neutral:{row:0,start:0,count:1,fps:1},right:{row:1,count:6,fps:9},left:{row:2,count:6,fps:9},wave:{row:3,count:4,fps:6},jump:{row:4,count:5,fps:8},fail:{row:5,count:8,fps:8},wait:{row:6,count:6,fps:5},joy:{row:6,count:6,fps:7},work:{row:7,count:6,fps:7},check:{row:8,count:6,fps:6},lookA:{row:9,count:8,fps:7},lookB:{row:10,count:8,fps:7}}},{id:'akane',name:'野々原 茜',imageColor:'#eb613f',selectLine:'プロちゃん、茜ちゃんと一緒なら絶対楽しくなるよ！',voice:'やっほー！ 野々原茜ちゃんだよ！ ところでプロちゃんのお名前、なんていうの？',reply:n=>`${n}プロちゃんね！ これから茜ちゃんとたくさん遊ぼうね！`,returnReply:n=>`${n}プロちゃん、茜ちゃんの出番だね！ 今日も楽しくいっちゃおー！`,profile:'765プロダクション / 16歳 / プリンが好き',sprite:'assets/akane.png?v=47',frame:[576,624],columns:8,rows:11,animations:{idle:{row:0,count:7,fps:5},neutral:{row:0,start:0,count:1,fps:1},right:{row:1,count:8,fps:12},left:{row:2,count:8,fps:12},wave:{row:3,count:4,fps:6},jump:{row:4,count:5,fps:8},fail:{row:5,count:8,fps:8},wait:{row:6,count:6,fps:5},joy:{row:6,count:6,fps:7},work:{row:7,count:6,fps:7},check:{row:8,count:6,fps:6},lookA:{row:9,count:8,fps:7},lookB:{row:10,count:8,fps:7}}},
{"id":"minako","name":"佐竹 美奈子","imageColor":"#58a6dc","selectLine":"元気いっぱいのライブにしましょう！ お腹がすいたら、私に任せてくださいね。","voice":"佐竹美奈子です！ これからお世話になります。プロデューサーさんのお名前は？","profile":"765プロダクション / 18歳 / 料理","sprite":"assets/minako.png?v=68","frame":[576,624],"columns":8,"rows":10,"animations":{"idle":{"row":0,"count":7,"fps":5},"neutral":{"row":0,"count":1,"fps":1},"right":{"row":1,"count":6,"fps":9},"left":{"row":2,"count":6,"fps":9},"wave":{"row":3,"count":4,"fps":6},"jump":{"row":4,"count":5,"fps":8},"fail":{"row":5,"count":8,"fps":8},"wait":{"row":6,"count":6,"fps":5},"joy":{"row":6,"count":6,"fps":7},"work":{"row":7,"count":6,"fps":7},"check":{"row":7,"count":6,"fps":6},"lookA":{"row":8,"count":8,"fps":7},"lookB":{"row":9,"count":8,"fps":7}},reply:n=>n+"プロデューサーさんですね！ 一緒に頑張りましょう！",returnReply:n=>n+"プロデューサーさん、今日も元気いっぱいでいきましょうね！"},
{"id":"kana","name":"矢吹 可奈","imageColor":"#f5ad3b","selectLine":"歌って踊って、みんなを笑顔にしたいな♪","voice":"矢吹可奈です！ えっと、プロデューサーさんのお名前を聞いてもいいですか？","profile":"765プロダクション / 14歳 / 合唱","sprite":"assets/kana.png?v=68","frame":[576,624],"columns":8,"rows":10,"animations":{"idle":{"row":0,"count":7,"fps":5},"neutral":{"row":0,"count":1,"fps":1},"right":{"row":1,"count":6,"fps":9},"left":{"row":2,"count":6,"fps":9},"wave":{"row":3,"count":4,"fps":6},"jump":{"row":4,"count":5,"fps":8},"fail":{"row":5,"count":8,"fps":8},"wait":{"row":6,"count":6,"fps":5},"joy":{"row":6,"count":6,"fps":7},"work":{"row":7,"count":6,"fps":7},"check":{"row":7,"count":6,"fps":6},"lookA":{"row":8,"count":8,"fps":7},"lookB":{"row":9,"count":8,"fps":7}},reply:n=>n+"プロデューサーさん！ よろしくお願いしまーす♪",returnReply:n=>n+"プロデューサーさん、今日も楽しい歌を届けたいです！"},
{"id":"tomoka","name":"天空橋 朋花","imageColor":"#bee3e3","selectLine":"子豚ちゃんたちに、素敵なステージをお見せしましょうね～。","voice":"天空橋朋花です～。ふふ、あなたのお名前を伺ってもよろしいですか？","profile":"765プロダクション / 15歳 / 口げんか、礼儀作法","sprite":"assets/tomoka.png?v=68","frame":[576,624],"columns":8,"rows":10,"animations":{"idle":{"row":0,"count":7,"fps":5},"neutral":{"row":0,"count":1,"fps":1},"right":{"row":1,"count":6,"fps":9},"left":{"row":2,"count":6,"fps":9},"wave":{"row":3,"count":4,"fps":6},"jump":{"row":4,"count":5,"fps":8},"fail":{"row":5,"count":8,"fps":8},"wait":{"row":6,"count":6,"fps":5},"joy":{"row":6,"count":6,"fps":7},"work":{"row":7,"count":6,"fps":7},"check":{"row":7,"count":6,"fps":6},"lookA":{"row":8,"count":8,"fps":7},"lookB":{"row":9,"count":8,"fps":7}},reply:n=>n+"プロデューサーさんですね～。これから期待していますよ♪",returnReply:n=>n+"プロデューサーさん、今日も立派なお仕事をお願いしますね～♪"},
{"id":"umi","name":"高坂 海美","imageColor":"#e9739b","selectLine":"体を動かしたくてウズウズしてるよ！ 一緒にライブしよっ！","voice":"高坂海美だよ！ プロデューサー、名前を教えてっ！","profile":"765プロダクション / 16歳 / バレエ","sprite":"assets/umi.png?v=68","frame":[576,624],"columns":8,"rows":10,"animations":{"idle":{"row":0,"count":7,"fps":5},"neutral":{"row":0,"count":1,"fps":1},"right":{"row":1,"count":6,"fps":9},"left":{"row":2,"count":6,"fps":9},"wave":{"row":3,"count":4,"fps":6},"jump":{"row":4,"count":5,"fps":8},"fail":{"row":5,"count":8,"fps":8},"wait":{"row":6,"count":6,"fps":5},"joy":{"row":6,"count":6,"fps":7},"work":{"row":7,"count":6,"fps":7},"check":{"row":7,"count":6,"fps":6},"lookA":{"row":8,"count":8,"fps":7},"lookB":{"row":9,"count":8,"fps":7}},reply:n=>n+"プロデューサーだね！ 一緒に全力でいこーっ！",returnReply:n=>n+"プロデューサー！ 準備はバッチリだよ、行こ行こ！"},
{"id":"konomi","name":"馬場 このみ","imageColor":"#f1becb","selectLine":"大人の余裕ってものを、ステージで見せてあげるわ！","voice":"馬場このみよ。あなたがプロデューサーさん？ お名前を教えてちょうだい。","profile":"765プロダクション / 24歳 / 麻雀","sprite":"assets/konomi.png?v=68","frame":[576,624],"columns":8,"rows":10,"animations":{"idle":{"row":0,"count":7,"fps":5},"neutral":{"row":0,"count":1,"fps":1},"right":{"row":1,"count":6,"fps":9},"left":{"row":2,"count":6,"fps":9},"wave":{"row":3,"count":4,"fps":6},"jump":{"row":4,"count":5,"fps":8},"fail":{"row":5,"count":8,"fps":8},"wait":{"row":6,"count":6,"fps":5},"joy":{"row":6,"count":6,"fps":7},"work":{"row":7,"count":6,"fps":7},"check":{"row":7,"count":6,"fps":6},"lookA":{"row":8,"count":8,"fps":7},"lookB":{"row":9,"count":8,"fps":7}},reply:n=>n+"プロデューサーさんね。これからよろしく頼むわ！",returnReply:n=>n+"プロデューサーさん、今日もお姉さんに任せてちょうだい！"},
{"id":"momoko","name":"周防 桃子","imageColor":"#efb864","selectLine":"桃子ならちゃんとできるよ。お兄ちゃんも頑張ってね。","voice":"周防桃子だよ。お兄ちゃん、プロデューサーなんでしょ？ 名前は？","profile":"765プロダクション / 11歳 / 演技や台詞の暗記","sprite":"assets/momoko.png?v=68","frame":[576,624],"columns":8,"rows":10,"animations":{"idle":{"row":0,"count":7,"fps":5},"neutral":{"row":0,"count":1,"fps":1},"right":{"row":1,"count":6,"fps":9},"left":{"row":2,"count":6,"fps":9},"wave":{"row":3,"count":4,"fps":6},"jump":{"row":4,"count":5,"fps":8},"fail":{"row":5,"count":8,"fps":8},"wait":{"row":6,"count":6,"fps":5},"joy":{"row":6,"count":6,"fps":7},"work":{"row":7,"count":6,"fps":7},"check":{"row":7,"count":6,"fps":6},"lookA":{"row":8,"count":8,"fps":7},"lookB":{"row":9,"count":8,"fps":7}},reply:n=>n+"お兄ちゃんね。桃子のこと、よろしくね。",returnReply:n=>n+"お兄ちゃん、桃子の出番だよね？ ちゃんと見ててね。"},
{"id":"yayoi","name":"高槻 やよい","imageColor":"#f39939","selectLine":"みんなに元気をいっぱい届けられるように頑張りますっ！","voice":"高槻やよいですっ！ プロデューサーのお名前、教えてください！","profile":"765プロダクション / 14歳 / 節約、家庭菜園","sprite":"assets/yayoi.png?v=68","frame":[576,624],"columns":8,"rows":10,"animations":{"idle":{"row":0,"count":7,"fps":5},"neutral":{"row":0,"count":1,"fps":1},"right":{"row":1,"count":6,"fps":9},"left":{"row":2,"count":6,"fps":9},"wave":{"row":3,"count":4,"fps":6},"jump":{"row":4,"count":5,"fps":8},"fail":{"row":5,"count":8,"fps":8},"wait":{"row":6,"count":6,"fps":5},"joy":{"row":6,"count":6,"fps":7},"work":{"row":7,"count":6,"fps":7},"check":{"row":7,"count":6,"fps":6},"lookA":{"row":8,"count":8,"fps":7},"lookB":{"row":9,"count":8,"fps":7}},reply:n=>n+"プロデューサーですねっ！ よろしくお願いしますー！",returnReply:n=>n+"プロデューサー！ 今日も一緒に頑張りましょうねっ！"},
{"id":"nao","name":"横山 奈緒","imageColor":"#788bc5","selectLine":"一緒に会場を盛り上げよな！ 私、めっちゃ頑張るで！","voice":"横山奈緒やで！ プロデューサーさん、名前なんていうん？","profile":"765プロダクション / 17歳 / スタミナがある","sprite":"assets/nao.png?v=68","frame":[576,624],"columns":8,"rows":10,"animations":{"idle":{"row":0,"count":7,"fps":5},"neutral":{"row":0,"count":1,"fps":1},"right":{"row":1,"count":6,"fps":9},"left":{"row":2,"count":6,"fps":9},"wave":{"row":3,"count":4,"fps":6},"jump":{"row":4,"count":5,"fps":8},"fail":{"row":5,"count":8,"fps":8},"wait":{"row":6,"count":6,"fps":5},"joy":{"row":6,"count":6,"fps":7},"work":{"row":7,"count":6,"fps":7},"check":{"row":7,"count":6,"fps":6},"lookA":{"row":8,"count":8,"fps":7},"lookB":{"row":9,"count":8,"fps":7}},reply:n=>n+"プロデューサーさんやな！ これからよろしゅうな！",returnReply:n=>n+"プロデューサーさん、今日も楽しいライブにしよな！"}
];
// Profile facts: https://millionlive-theaterdays.idolmaster-official.jp/idol/ (individual idol pages).
// New idol colors: https://imas-db.jp/misc/color.html . New game dialogue is original.
// New 10-row sheets: row 7 is shared by work/check; rows 8 and 9 are the gaze sequence.
const IDOL_PROFILES={
 ayumu:{reading:'まいはま あゆむ',cv:'戸田めぐみ',type:'Fairy',age:'19歳',birthday:'7月23日',blood:'A型',sign:'獅子座',hand:'右',height:'158cm',weight:'49.9kg',measurements:'86 / 60 / 88',origin:'愛媛県',hobby:'ショッピング',skill:'ダンス',favorite:'わさび'},
 chihaya:{reading:'きさらぎ ちはや',cv:'今井麻美',type:'Fairy',age:'16歳',birthday:'2月25日',blood:'A型',sign:'魚座',hand:'右',height:'162cm',weight:'41kg',measurements:'72 / 55 / 78',origin:'東京都',hobby:'音楽鑑賞、写真',skill:'歌',favorite:'トレーニング'},
 arisa:{reading:'まつだ ありさ',cv:'村川梨衣',type:'Princess',age:'16歳',birthday:'6月7日',blood:'AB型',sign:'双子座',hand:'右',height:'154cm',weight:'40kg',measurements:'81 / 54 / 80',origin:'東京都',hobby:'アイドルのデータ集め、カメラ',skill:'アイドルの変装を見破れる',favorite:'ファミレスのデザート'},
 akane:{reading:'ののはら あかね',cv:'小笠原早紀',type:'Angel',age:'16歳',birthday:'12月3日',blood:'AB型',sign:'射手座',hand:'左',height:'150cm',weight:'42kg',measurements:'80 / 58 / 79',origin:'埼玉県',hobby:'スキップ',skill:'インラインスケート',favorite:'プリン'},
 minako:{"reading":"さたけ みなこ","type":"Princess","age":"18歳","birthday":"3月22日","blood":"O型","sign":"牡羊座","hand":"右","height":"158cm","weight":"45kg","measurements":"86 / 54 / 82","origin":"東京都","hobby":"格闘ゲーム","skill":"料理","favorite":"友達との長電話"},
 kana:{"reading":"やぶき かな","type":"Princess","age":"14歳","birthday":"8月18日","blood":"A型","sign":"獅子座","hand":"右","height":"155cm","weight":"43kg","measurements":"77 / 54 / 76","origin":"神奈川県","hobby":"なんでも歌にすること","skill":"合唱","favorite":"屋上で歌うこと"},
 tomoka:{"reading":"てんくうばし ともか","type":"Fairy","age":"15歳","birthday":"11月11日","blood":"AB型","sign":"蠍座","hand":"左","height":"156cm","weight":"41kg","measurements":"80 / 56 / 79","origin":"東京都","hobby":"ファンに喜んでもらうこと","skill":"口げんか、礼儀作法","favorite":"かわいい扇子"},
 umi:{"reading":"こうさか うみ","type":"Princess","age":"16歳","birthday":"8月10日","blood":"O型","sign":"獅子座","hand":"右","height":"155cm","weight":"45kg","measurements":"82 / 57 / 84","origin":"千葉県","hobby":"ボルダリング","skill":"バレエ","favorite":"女子力！"},
 konomi:{"reading":"ばば このみ","type":"Angel","age":"24歳","birthday":"6月12日","blood":"A型","sign":"双子座","hand":"右","height":"143cm","weight":"37kg","measurements":"75 / 55 / 79","origin":"山口県","hobby":"北米ドラマ鑑賞","skill":"麻雀","favorite":"日本酒"},
 momoko:{"reading":"すおう ももこ","type":"Fairy","age":"11歳","birthday":"11月6日","blood":"B型","sign":"蠍座","hand":"右","height":"140cm","weight":"35kg","measurements":"73 / 53 / 74","origin":"東京都","hobby":"かわいいシール集め","skill":"演技や台詞の暗記","favorite":"ホットケーキ"},
 yayoi:{"reading":"たかつき やよい","type":"Angel","age":"14歳","birthday":"3月25日","blood":"O型","sign":"牡羊座","hand":"右","height":"145cm","weight":"37kg","measurements":"74 / 54 / 78","origin":"埼玉県","hobby":"オセロ、野球","skill":"節約、家庭菜園","favorite":"家族"},
 nao:{"reading":"よこやま なお","type":"Princess","age":"17歳","birthday":"2月12日","blood":"O型","sign":"水瓶座","hand":"右","height":"159cm","weight":"46kg","measurements":"84 / 57 / 83","origin":"大阪府","hobby":"銭湯＆温泉巡り","skill":"スタミナがある","favorite":"友達とおしゃべり"}
};
// v69: add the entire 765 MILLION ALLSTARS roster without changing the existing save key.
const IDOL_TYPES=['ALL','Fairy','Princess','Angel','765AS'];
const IDOL_765AS_IDS=new Set(['haruka','chihaya','yukiho','yayoi','ritsuko','azusa','iori','makoto','ami','mami','miki','takane','hibiki']);
const IDOL_NAME_COLLATOR=new Intl.Collator('ja',{usage:'sort'});
function compareIdolListOrder(a,b){
 const ca=CHARACTERS[a],cb=CHARACTERS[b];
 const group=Number(!IDOL_765AS_IDS.has(ca.id))-Number(!IDOL_765AS_IDS.has(cb.id));
 if(group)return group;
 const reading=c=>(IDOL_PROFILES[c.id]?.reading||c.name).replace(/\s+/g,'');
 return IDOL_NAME_COLLATOR.compare(reading(ca),reading(cb))||IDOL_NAME_COLLATOR.compare(ca.id,cb.id);
}
const IDOL_ROW_COUNTS=Object.freeze([7,6,6,4,5,8,6,6,8,8]);
const makeModernAnimations=()=>({
 idle:{row:0,count:7,fps:5},neutral:{row:0,count:1,fps:1},
 right:{row:1,count:6,fps:9},left:{row:2,count:6,fps:9},
 wave:{row:3,count:4,fps:6},jump:{row:4,count:5,fps:8},fail:{row:5,count:8,fps:8},
 wait:{row:6,count:6,fps:5},joy:{row:6,count:6,fps:7},
 work:{row:7,count:6,fps:7},check:{row:7,count:6,fps:6},
 lookA:{row:8,count:8,fps:7},lookB:{row:9,count:8,fps:7}
});
const fillIdolName=(line,name)=>String(line).split('${name}').join(name);
if(!Array.isArray(window.IDOL_ROSTER_V69))throw Error('アイドルのデータを読み込めませんでした');
for(const entry of window.IDOL_ROSTER_V69){
 const {id,name,imageColor,selectLine,voice,reply,returnReply,profileFacts}=entry;
 const existing=CHARACTERS.find(c=>c.id===id);
 if(existing){existing.imageColor=imageColor;IDOL_PROFILES[id]={...IDOL_PROFILES[id],...profileFacts};continue}
 CHARACTERS.push({id,name,imageColor,selectLine,voice,reply:n=>fillIdolName(reply,n),returnReply:n=>fillIdolName(returnReply,n),profile:`765プロダクション / ${profileFacts.age} / ${profileFacts.skill}`,frame:[576,624],columns:8,rows:10,animations:makeModernAnimations()});
 IDOL_PROFILES[id]=profileFacts;
}
for(const c of CHARACTERS){
 const assetVersion=["mizuki","anna","konomi","noriko","serika","tomoka","fuka","sayoko","elena","rio","akane","umi","hinata","arisa","tsumugi","nao","miya","momoko","megumi","yuriko","matsuri","julia","roco"].includes(c.id)?"74-motion23":c.id==="chizuru"?"74-chizuru-run":c.id==="subaru"?"74-subaru-mouth":["mami","miki","yukiho","tsubasa","tamaki","mirai","reika"].includes(c.id)?"73-motion7":c.id==="mizuki"?"70-mizuki1":"69";
 const spriteFormat=["akane","arisa"].includes(c.id)?"webp":"png";
 c.sprite=`assets/${c.id}.${spriteFormat}?v=${assetVersion}`;c.thumb=`assets/portraits/${c.id}.png?v=${assetVersion}`;c.frame=[576,624];
 // Existing 4 legacy sheets retain their 11-row / per-character running count.
 if(c.rows===10){c.animations=makeModernAnimations();if(c.id==="hinata"){c.animations.right.count=8;c.animations.left.count=8}}
}
if(CHARACTERS.length!==52||new Set(CHARACTERS.map(c=>c.id)).size!==52)throw Error('アイドルのデータが52人分揃っていません');
const KEY_TO_LANE={e:0,f:1,j:2,i:3};
const LANE_NAMES=['E','F','J','I'];
const STORE='masterbeat_v1';
const SETTINGS_KEY='masterbeat_settings_v1';
const volumeDefaults={fieldBgm:45,fieldSe:100,playBgm:100,playSe:100};
const volumes={...volumeDefaults};
let timingOffsetMs=0,noteSpeed=1;try{const settings=JSON.parse(localStorage.getItem(SETTINGS_KEY))||{};timingOffsetMs=Math.max(-200,Math.min(200,Number(settings.timingOffsetMs)||0));noteSpeed=Math.max(.5,Math.min(2,Number(settings.noteSpeed)||1));for(const k of Object.keys(volumes)){if(Number.isFinite(settings[k]))volumes[k]=Math.max(0,Math.min(100,settings[k]))}}catch{}
function savePlaySettings(){try{localStorage.setItem(SETTINGS_KEY,JSON.stringify({timingOffsetMs,noteSpeed,...volumes}))}catch{notify('設定を保存できませんでした')}}
function normalizeBpm(value,fallback=120){const n=Number(value);return Math.max(1,Math.min(320,Math.round(Number.isFinite(n)&&n>0?n:fallback)))}
function validBpm(value){return /^\d{1,3}$/.test(String(value))&&Number(value)>=1&&Number(value)<=320}
function noteTravelSeconds(song){return 6*60/(normalizeBpm(song?.bpm)*noteSpeed)}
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
const mediaGains=new WeakMap(),mediaFades=new WeakMap(),mediaLevels=new WeakMap(),mediaNormalization=new WeakMap(),mediaAnalysisToken=new WeakMap();
const LOUDNESS_TARGET=-20;
const BUNDLED_LOUDNESS={"assets/potion.wav":{"lufs":-20.85,"peakDb":-2.43,"truePeak":true},"assets/Brand New Theater!.m4a":{"lufs":-5.64,"peakDb":2.61,"truePeak":true},"assets/seishun.mp3":{"lufs":-11.42,"peakDb":2.26,"truePeak":true},"assets/cipher.mp3":{"lufs":-4.9,"peakDb":2.95,"truePeak":true},"assets/tutorial.wav":{"lufs":-10.72,"peakDb":0.16,"truePeak":true}};
function validLoudness(v){return v&&Number.isFinite(v.lufs)&&Number.isFinite(v.peakDb)}
const SONG_GAIN_ADJUST_DB={'assets/official-hoshifuru.m4a':6,'assets/official-kamen.m4a':2.5};
function normalizationGain(info,song){
 if(!validLoudness(info))return Math.pow(10,-12/20);
 const peakLimit=info.truePeak?-1.2:-2;
 return Math.pow(10,Math.min(LOUDNESS_TARGET-info.lufs+(SONG_GAIN_ADJUST_DB[song?.audioUrl]||0),peakLimit-info.peakDb,12)/20);
}
function prepareMedia(el,source){
 if(mediaGains.has(el))return;
 try{const u=new URL(source,location.href);if(u.protocol!=='blob:'&&u.origin!==location.origin)return;const ac=audio();const gain=ac.createGain();gain.gain.value=1;ac.createMediaElementSource(el).connect(gain);gain.connect(ac.destination);mediaGains.set(el,gain);el.volume=1}catch{}
}
function mediaVolume(el,v){if(!el)return;v=Math.max(0,Math.min(1,v));mediaLevels.set(el,v);const output=v*(mediaNormalization.get(el)??1),gain=mediaGains.get(el);if(gain)gain.gain.value=output;else el.volume=Math.min(1,output)}
function currentVolume(el){return el?(mediaLevels.get(el)??el.volume):1}
function disposeMedia(el){if(!el)return;cancelFade(el);mediaAnalysisToken.delete(el);const gain=mediaGains.get(el);if(gain){try{gain.disconnect()}catch{}mediaGains.delete(el)}}
const loudnessCache=new WeakMap();let loudnessQueue=Promise.resolve();
// Approximate BS.1770 gated integrated loudness for imported user audio.
// Decode at 48 kHz, apply K-weighting, calculate 400 ms windows with 100 ms hops.
async function analyzeImportedAudio(blob){
 const Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext;
 if(!Offline)return null;
 const decoder=new Offline(1,1,48000),buffer=await decoder.decodeAudioData(await blob.arrayBuffer());
 const rate=buffer.sampleRate,step=Math.max(1,Math.round(rate*.1)),chunks=Math.ceil(buffer.length/step),energy=new Float64Array(chunks),counts=new Uint32Array(chunks);
 let peak=0;
 for(let ch=0;ch<buffer.numberOfChannels;ch++){
  const samples=buffer.getChannelData(ch),weight=buffer.numberOfChannels===6&&ch===3?0:ch>=4?1.41:1;
  let x1=0,x2=0,y1=0,y2=0,z1=0,z2=0;
  for(let k=0;k<chunks;k++){
   const start=k*step,end=Math.min(samples.length,start+step);let sum=0;
   for(let i=start;i<end;i++){
    const x=samples[i];peak=Math.max(peak,Math.abs(x));
    const y=1.53512485958697*x-2.69169618940638*x1+1.19839281085285*x2+1.69065929318241*y1-.73248077421585*y2;
    const z=y-2*y1+y2+1.99004745483398*z1-.99007225036621*z2;
    x2=x1;x1=x;y2=y1;y1=y;z2=z1;z1=z;sum+=z*z;
   }
   energy[k]+=sum*weight;if(ch===0)counts[k]=end-start;
   if(k%30===29)await new Promise(resolve=>setTimeout(resolve,0));
  }
 }
 const blocks=[];
 for(let i=0;i<chunks;i++){if(i+4>chunks&&i>0)break;let sum=0,n=0;for(let j=i;j<Math.min(i+4,chunks);j++){sum+=energy[j];n+=counts[j]}const mean=sum/Math.max(1,n);if(mean>0&&-.691+10*Math.log10(mean)>=-70)blocks.push(mean)}
 if(!blocks.length||peak<=0)return null;
 const absolute=blocks.reduce((a,b)=>a+b,0)/blocks.length,relative=blocks.filter(x=>x>=absolute*.1),mean=relative.reduce((a,b)=>a+b,0)/relative.length;
 return {lufs:-.691+10*Math.log10(mean),peakDb:20*Math.log10(peak),truePeak:false};
}
function songLoudness(song){return BUNDLED_LOUDNESS[song.audioUrl]|| (validLoudness(song.loudness)?song.loudness:null)}
function ensureSongLoudness(song){
 const known=songLoudness(song);if(known)return Promise.resolve(known);
 const blob=song.audioBlob;if(!blob)return Promise.resolve(null);
 let task=loudnessCache.get(blob);if(!task){task=loudnessQueue.then(()=>analyzeImportedAudio(blob)).catch(()=>null);loudnessQueue=task.then(()=>{});loudnessCache.set(blob,task)}
 return task.then(info=>{if(info&&song.audioBlob===blob)song.loudness=info;return info});
}
async function cacheSavedLoudness(song,info){
 if(song.kind!=='user'||!song.audioBlob||!validLoudness(info))return;
 try{const db=await openSongs(),tx=db.transaction('songs','readwrite'),store=tx.objectStore('songs'),req=store.get(song.id);
 req.onsuccess=()=>{const old=req.result,blob=old?.audioBlob,source=song.audioBlob;if(old?.kind==='user'&&blob&&source&&blob.size===source.size&&blob.type===source.type&&blob.name===source.name&&blob.lastModified===source.lastModified&&!validLoudness(old.loudness))store.put({...old,loudness:info})};
 }catch{}
}
function applySongNormalization(el,song,persistAnalysis=true){
 const token=Symbol();mediaAnalysisToken.set(el,token);
 const known=songLoudness(song);mediaNormalization.set(el,normalizationGain(known,song));mediaVolume(el,currentVolume(el));
 if(known)return Promise.resolve(known);
 return ensureSongLoudness(song).then(info=>{
  if(info&&persistAnalysis)cacheSavedLoudness(song,info);
  if(mediaAnalysisToken.get(el)!==token)return info;
  if(info){mediaNormalization.set(el,normalizationGain(info,song));mediaVolume(el,currentVolume(el))}
  return info;
 });
}
function cancelFade(el){if(el){cancelAnimationFrame(mediaFades.get(el)||0);mediaFades.delete(el)}}
function fadeIn(el,target,duration=350,curve=1){cancelFade(el);const start=performance.now();mediaVolume(el,0);function step(t){if(el.paused){mediaFades.delete(el);return}const f=Math.max(0,Math.min(1,(t-start)/duration));mediaVolume(el,target()*Math.pow(f,curve));if(f<1)mediaFades.set(el,requestAnimationFrame(step));else mediaFades.delete(el)}mediaFades.set(el,requestAnimationFrame(step))}
function playFaded(el,target,duration=350,curve=1){cancelFade(el);mediaVolume(el,0);return el.play().then(()=>{if(!el.paused)fadeIn(el,target,duration,curve)})}
// Demo, live and editor share the same persisted music volume and normalization.
function songVolume(){return volumes.playBgm/100}
function updateFieldVolume(){if(townBgm&&!mediaFades.has(townBgm))mediaVolume(townBgm,volumes.fieldBgm/100)}
function updateSongVolume(){for(const el of [previewAudio,songAudio,editorAudio])if(el&&!mediaFades.has(el))mediaVolume(el,songVolume())}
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
// Non-live sprites: crop the selected cell at source resolution, then scale only
// the cell with high-quality sampling. Keep the decoded sheets and frame cache bounded.
const spriteFrames=new Map(),spritePending=new Map(),spriteStates=new WeakMap();
const MAX_CACHED_FRAMES=24;
let activeSheet=null,spriteQueue=Promise.resolve(),spriteEpoch=0;
function resetSpriteView(){
 spriteEpoch++;activeSheet=null;spriteFrames.clear();spritePending.clear();
}
function loadSpriteSheet(c){
 if(activeSheet?.url===c.sprite)return activeSheet.promise;
 const promise=new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=c.sprite});
 activeSheet={url:c.sprite,promise};promise.catch(()=>{if(activeSheet?.promise===promise)activeSheet=null});return promise;
}
function spriteFrameKey(c,row,col){return c.sprite+'|'+row+'|'+col}
function getSpriteFrame(c,row,col){
 const key=spriteFrameKey(c,row,col),epoch=spriteEpoch;
 if(spriteFrames.has(key)){const frame=spriteFrames.get(key);spriteFrames.delete(key);spriteFrames.set(key,frame);return Promise.resolve(frame)}
 const pending=spritePending.get(key);if(pending?.epoch===epoch)return pending.task;
 // Queue full-sheet decoding and cancel obsolete queued work at screen changes.
 const task=spriteQueue.then(async()=>{
  if(epoch!==spriteEpoch)throw Error('sprite view changed');
  const img=await loadSpriteSheet(c),fw=img.naturalWidth/c.columns,fh=img.naturalHeight/c.rows;
  if(epoch!==spriteEpoch)throw Error('sprite view changed');
  const cell=document.createElement('canvas');cell.width=Math.round(fw);cell.height=Math.round(fh);
  const ctx=cell.getContext('2d');ctx.drawImage(img,col*fw,row*fh,fw,fh,0,0,cell.width,cell.height);
  spriteFrames.set(key,cell);while(spriteFrames.size>MAX_CACHED_FRAMES)spriteFrames.delete(spriteFrames.keys().next().value);
  return cell;
 });
 const entry={epoch,task};spriteQueue=task.catch(()=>{});spritePending.set(key,entry);
 const cleanup=()=>{if(spritePending.get(key)===entry)spritePending.delete(key)};task.then(cleanup,cleanup);return task;
}
function paintSprite(el,state,cell,key){
 if(!el.isConnected||state.key!==key)return;
 const ratio=Math.min(3,window.devicePixelRatio||1),w=Math.max(1,Math.round(el.clientWidth*ratio)),h=Math.max(1,Math.round(el.clientHeight*ratio));
 if(state.painted===key&&state.canvas.width===w&&state.canvas.height===h)return;
 state.canvas.width=w;state.canvas.height=h;
 const ctx=state.canvas.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 ctx.clearRect(0,0,w,h);ctx.drawImage(cell,0,0,w,h);state.painted=key;state.cell=cell;el.classList.add('sprite-canvas-ready');
}
const spriteObserver=typeof ResizeObserver==='function'?new ResizeObserver(entries=>{for(const entry of entries){const el=entry.target,st=spriteStates.get(el);if(st?.cell&&st.key===st.painted)paintSprite(el,st,st.cell,st.key)}}):null;
function renderSpriteFrame(el,c,row,col){
 if(!el||!c)return;
 const key=spriteFrameKey(c,row,col);let state=spriteStates.get(el);
 if(!state){const cv=document.createElement('canvas');cv.className='sprite-frame';cv.setAttribute('aria-hidden','true');el.append(cv);state={canvas:cv,key:null,painted:null,cell:null};spriteStates.set(el,state);spriteObserver?.observe(el)}
 if(state.key===key){if(state.cell&&state.painted===key)paintSprite(el,state,state.cell,key);return}
 state.key=key;
 // An exact neutral-cell PNG is shown until the requested high-quality frame is ready.
 const cached=spriteFrames.get(key);
 if(cached){paintSprite(el,state,cached,key);return}
 getSpriteFrame(c,row,col).then(cell=>paintSprite(el,state,cell,key)).catch(()=>{});
}

// Town motion cache: only the current idol, at actual display pixel resolution.
// Unlike the general 24-cell LRU this retains ALL of the town's running, idle,
// jump and gaze frames, so switching directions cannot evict running frames.
let townMotionCache=null;
function townFrameSize(el){
 const ratio=Math.min(3,window.devicePixelRatio||1);
 return [Math.max(1,Math.round(el.clientWidth*ratio)),Math.max(1,Math.round(el.clientHeight*ratio))];
}
function townFrameKey(row,col){return row+'|'+col}
function townMotionPlan(c){
 const frames=[],seen=new Set();
 function add(a){if(!a)return;for(let i=0;i<a.count;i++){const col=(a.start||0)+i,key=townFrameKey(a.row,col);if(!seen.has(key)){seen.add(key);frames.push({row:a.row,col,key})}}}
 // Idle and both running directions must be completely resident before movement.
 add(c.animations.idle);add(c.animations.right);add(c.animations.left);
 const runCount=frames.length;
 add(c.animations.jump);
 const jumpCount=frames.length;
 add(c.animations.lookA);add(c.animations.lookB);
 return {frames,runCount,jumpCount};
}
function prepareTownMotion(c,el,reuseSheet=null){
 const [w,h]=townFrameSize(el),key=c.sprite+'|'+w+'x'+h;
 const old=townMotionCache;
 if(old?.key===key&&(!old.failed||performance.now()<old.retryAt))return old;
 const plan=townMotionPlan(c),columns=Math.min(8,plan.frames.length);
 const atlas=document.createElement('canvas');atlas.width=w*columns;atlas.height=h*Math.ceil(plan.frames.length/columns);
 const entry={key,url:c.sprite,w,h,columns,atlas,slots:new Map(),runReady:false,jumpReady:false,complete:false,failed:false,retryAt:0};
 townMotionCache=entry;
 atlas.addEventListener('contextlost',()=>{if(townMotionCache===entry){entry.runReady=false;entry.jumpReady=false;entry.complete=false;entry.failed=true;entry.retryAt=performance.now()+350}});
 const sheetPromise=reuseSheet||loadSpriteSheet(c);
 // Cancel stale work between characters/screens/viewport sizes. Never enqueue
 // live running frames behind the portrait renderer's obsolete requests.
 entry.task=(async()=>{
  const img=await sheetPromise;
  if(townMotionCache!==entry)return;
  if(typeof img.decode==='function'){try{await img.decode()}catch{/* onload already succeeded */}}
  if(townMotionCache!==entry)return;
  const fw=img.naturalWidth/c.columns,fh=img.naturalHeight/c.rows;
  if(!(fw>0&&fh>0))throw Error('invalid sprite dimensions');
  const ctx=atlas.getContext('2d');if(!ctx)throw Error('town canvas unavailable');
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  for(let i=0;i<plan.frames.length;i++){
   if(townMotionCache!==entry||entry.failed)return;
   const f=plan.frames[i],x=(i%columns)*w,y=Math.floor(i/columns)*h;
   ctx.drawImage(img,f.col*fw,f.row*fh,fw,fh,x,y,w,h);
   entry.slots.set(f.key,{x,y});
   if(i+1===plan.runCount)entry.runReady=true;
   if(i+1===plan.jumpCount)entry.jumpReady=true;
   // Yield between small batches so tapping/holding controls is responsive.
   if((i+1)%4===0&&i+1<plan.frames.length)await new Promise(requestAnimationFrame);
  }
  entry.complete=true;
 })().catch(()=>{
  if(townMotionCache!==entry)return;
  entry.failed=true;entry.retryAt=performance.now()+1800;
 }).finally(()=>{
  // The cached city atlas contains just the needed display pixels; drop the
  // large full-sheet reference (do not clear another screen's newer sheet).
  if(activeSheet?.promise===sheetPromise)activeSheet=null;
 });
 return entry;
}
function renderTownFrame(el,entry,row,col){
 const slot=entry?.slots.get(townFrameKey(row,col));if(!slot)return false;
 let state=spriteStates.get(el);
 if(!state){
  const cv=document.createElement('canvas');cv.className='sprite-frame';cv.setAttribute('aria-hidden','true');el.append(cv);
  state={canvas:cv,painted:null};spriteStates.set(el,state);
 }
 const key=entry.key+'|'+row+'|'+col;
 if(state.painted===key)return true;
 if(state.canvas.width!==entry.w)state.canvas.width=entry.w;
 if(state.canvas.height!==entry.h)state.canvas.height=entry.h;
 const ctx=state.canvas.getContext('2d');if(!ctx||ctx.isContextLost?.())return false;
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 try{ctx.clearRect(0,0,entry.w,entry.h);ctx.drawImage(entry.atlas,slot.x,slot.y,entry.w,entry.h,0,0,entry.w,entry.h)}catch{return false}
 state.painted=key;el.classList.add('sprite-canvas-ready');
 return true;
}
function initSpriteViews(){
 for(const el of screen.querySelectorAll('[data-sprite-id]')){
  const c=CHARACTERS.find(x=>x.id===el.dataset.spriteId);if(c)renderSpriteFrame(el,c,Number(el.dataset.spriteRow)||0,Number(el.dataset.spriteCol)||0)
 }
}
let portraitRaf=0;
let officeRoomCleanup=null;
function view(html,{keepTown=false}={}){officeRoomCleanup?.();officeRoomCleanup=null;if(townMotionCache&&(!townMotionCache.complete||townMotionCache.url!==character().sprite||html.includes('class="game-shell"')))townMotionCache=null;resetSpriteView();spriteObserver?.disconnect();cancelAnimationFrame(portraitRaf);if(homeKeyHandler){document.removeEventListener('keydown',homeKeyHandler);homeKeyHandler=null}if(!keepTown)stopTownBgm();stopGame();if(cityState){cancelAnimationFrame(cityState.raf);cityState=null}screen.innerHTML=html;userLabel();initSpriteViews()}
function animatePortrait(interactive=false){
 const el=screen.querySelector('.portrait');if(!el)return;const c=character(),anims=c.animations;let motion='idle',started=performance.now(),tapIndex=0;
 el.classList.remove('portrait-animated');el.classList.add('portrait-live');
 if(interactive){el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',c.name+'のモーション');const trigger=()=>{const order=['wave','jump','work',anims.joy?'joy':'wait'];motion=order[tapIndex++%order.length];started=performance.now();fieldSound()};el.onclick=trigger;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();trigger()}}}
 function frame(t){if(!el.isConnected)return;let a=anims[motion],elapsed=(t-started)/1000;if(motion!=='idle'&&elapsed>=a.count/a.fps){motion='idle';started=t;a=anims.idle;elapsed=0}const i=(a.start||0)+Math.floor(Math.max(0,elapsed)*a.fps)%a.count;renderSpriteFrame(el,c,a.row,i);portraitRaf=requestAnimationFrame(frame)}portraitRaf=requestAnimationFrame(frame)
}
function portrait(extra=''){const c=character();return `<div class="portrait ${extra}" data-sprite-id="${c.id}" data-sprite-row="0" data-sprite-col="0" style="background-image:url('${c.thumb}');background-size:contain;background-position:center;--idol-glow:${c.imageColor||'#d58cff'};--sheet-cols:${c.columns};--sheet-rows:${c.rows};--idle-steps:${c.animations.idle.count};--idle-pos:${c.animations.idle.count*100/(c.columns-1)}%;--idle-duration:${c.animations.idle.count/c.animations.idle.fps}s" aria-label="${c.name}"></div>`}
function title(){view(`<section class="title-panel"><p class="sub">✦ THE SPARKLING RHYTHM WORLD ✦</p><h1 class="hero">M@STER BEAT</h1><div class="actions"><button id="start">スタート！</button></div></section>`);const saved=save.name&&CHARACTERS.find(c=>c.id===save.character);if(saved&&townMotionCache?.url!==saved.sprite)loadSpriteSheet(saved).catch(()=>{});$('#start').onclick=()=>{if(save.name&&CHARACTERS.some(c=>c.id===save.character)){selected=Math.max(0,CHARACTERS.findIndex(c=>c.id===save.character));city()}else {idolFilter='ALL';choose()}}}
document.addEventListener('keydown',e=>{
 const start=screen.querySelector('.title-panel #start');
 if(!start||e.key.toLowerCase()!=='l'||e.ctrlKey||e.altKey||e.metaKey)return;
 e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)start.click();
},true);
let idolListPage=0,idolFilter='ALL';
function filteredIdolIndices(filter=idolFilter){
 return CHARACTERS.map((_,i)=>i).filter(i=>{
  const id=CHARACTERS[i].id;
  return filter==='ALL'||(filter==='765AS'?IDOL_765AS_IDS.has(id):IDOL_PROFILES[id]?.type===filter);
 }).sort(compareIdolListOrder);
}
function idolDetailPage(){const i=filteredIdolIndices().indexOf(selected);return Math.max(0,Math.floor(i/idolPageSize()))}
function stepIdolDetail(delta){const ids=filteredIdolIndices(),i=ids.indexOf(selected);selected=ids[(Math.max(0,i)+delta+ids.length)%ids.length];idolDetail()}
function setIdolFilter(type,keyboard=false){
 idolFilter=type===idolFilter?'ALL':type;choose(0,keyboard?type:null);
}
const MENU_DIRECTIONS={w:[0,-1],a:[-1,0],s:[0,1],d:[1,0]};
function menuTextEntry(e){return e.isComposing||e.target.closest?.('input:not([type="range"]),textarea,select,[contenteditable]:not([contenteditable="false"])')}
function visibleButtons(root=screen){return [...root.querySelectorAll('button:not(:disabled)')].filter(b=>b.getClientRects().length>0&&!b.closest('[hidden]'))}
function spatialChoice(buttons,current,key){
 const dir=MENU_DIRECTIONS[key];if(!dir||!buttons.length)return current;
 if(!buttons.includes(current))return buttons[0];
 const r=current.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 let best=current,score=Infinity;
 for(const b of buttons){if(b===current)continue;const q=b.getBoundingClientRect(),dx=q.left+q.width/2-x,dy=q.top+q.height/2-y;
  const along=dx*dir[0]+dy*dir[1],across=Math.abs(dx*dir[1]-dy*dir[0]);if(along<=2)continue;
  const cost=along+across*2.5;if(cost<score){score=cost;best=b}
 }return best;
}
function idolPageSize(){return 8}
let idolListCursor=null;
let idolListCursorMode=null;
function idolListControls(list){return [...list.querySelectorAll('button:not(:disabled)')]}
function setIdolListCursor(list,button,mode){
 for(const b of idolListControls(list))b.classList.toggle('idol-cursor',b===button);
 idolListCursor=button;idolListCursorMode=mode;
}
function closeIdolList(){if(save.name){selected=Math.max(0,CHARACTERS.findIndex(x=>x.id===save.character));office()}else title()}
function choose(page=null,focusFilter=null){
 const size=idolPageSize(),indices=filteredIdolIndices(),pages=Math.max(1,Math.ceil(indices.length/size));
 idolListPage=Math.max(0,Math.min(pages-1,Number.isInteger(page)?page:idolDetailPage()));
 const start=idolListPage*size,items=indices.slice(start,start+size);
 const cards=items.map(index=>{const c=CHARACTERS[index];return `<button type="button" class="idol-list-card" data-idol-index="${index}" aria-label="${c.name}" style="--idol-glow:${c.imageColor||'#d58cff'}"><img class="idol-list-sprite" src="${c.thumb}" alt="" decoding="async" loading="lazy" width="576" height="624" draggable="false"></button>`}).join('');
 const blanks=Array.from({length:size-items.length},()=>'<div class="idol-list-empty" aria-hidden="true"></div>').join('');
 const nav=pages>1?`<button type="button" class="alt" id="idol-prev-page" ${idolListPage===0?'disabled':''} aria-label="前のページ">❮</button><span class="idol-page-count">${idolListPage+1} / ${pages}</span><button type="button" class="alt" id="idol-next-page" ${idolListPage===pages-1?'disabled':''} aria-label="次のページ">❯</button>`:'';
 const filters=IDOL_TYPES.map(type=>`<button type="button" class="alt idol-filter" data-idol-filter="${type}" aria-pressed="${type===idolFilter}">${type}</button>`).join('');
 view(`<section class="panel idol-list-panel"><h2><span class="idol-room-tag">控室</span><span>好きなアイドルを選んでね</span></h2><div class="idol-filters" role="group" aria-label="アイドルのタイプで絞り込み">${filters}</div><div class="idol-list-grid">${cards}${blanks}</div><div class="idol-list-footer"><div class="idol-page-nav">${nav}<span class="idol-filter-count" aria-live="polite">${indices.length}人</span></div><button class="alt" id="idol-list-back">戻る</button></div></section>`);
 const list=screen.querySelector('.idol-list-panel');
 setIdolListCursor(list,null,null);
 // One explicit cursor, never a persistent CSS hover after switching input modes.
 list.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch')return;
  const b=e.target.closest('button:not(:disabled)');
  setIdolListCursor(list,b&&list.contains(b)?b:null,'pointer');
 });
 list.addEventListener('pointerleave',()=>{if(idolListCursorMode==='pointer')setIdolListCursor(list,null,null)});
 list.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')setIdolListCursor(list,null,null)});
 list.addEventListener('focusin',e=>{
  if(e.target.matches('button:not(:disabled):focus-visible'))setIdolListCursor(list,e.target,'keyboard');
 });
 for(const card of screen.querySelectorAll('[data-idol-index]')){
  card.onclick=()=>{selected=Number(card.dataset.idolIndex);idolDetail()};
 }
 for(const b of list.querySelectorAll('[data-idol-filter]'))b.onclick=e=>setIdolFilter(b.dataset.idolFilter,e.detail===0);
 if(focusFilter){const b=list.querySelector(`[data-idol-filter="${focusFilter}"]`);if(b){setIdolListCursor(list,b,'keyboard');b.focus({preventScroll:true})}}
 $('#idol-list-back').onclick=closeIdolList;
 const prev=$('#idol-prev-page'),next=$('#idol-next-page');
 if(prev)prev.onclick=()=>{selected=indices[Math.max(0,(idolListPage-1)*size)];choose(idolListPage-1)};
 if(next)next.onclick=()=>{selected=indices[Math.min(indices.length-1,(idolListPage+1)*size)];choose(idolListPage+1)};
}
function idolDetail(){
 const c=character(),p=IDOL_PROFILES[c.id]||{};
 const fact=(label,key,wide=false)=>`<div class="idol-fact${wide?' idol-fact-wide':''}"><dt>${label}</dt><dd>${p[key]||'—'}</dd></div>`;
 const facts=[fact('年齢','age'),fact('誕生日','birthday'),fact('血液型','blood'),fact('星座','sign'),fact('利き手','hand'),fact('身長','height'),fact('体重','weight'),fact('出身地','origin'),fact('スリーサイズ','measurements',true),fact('趣味','hobby',true),fact('特技','skill',true),fact('好きなもの','favorite',true)].join('');
 view(`<div class="idol-detail-shell"><button class="alt idol-out-arrow" id="prev" aria-label="前のアイドル">❮</button><section class="panel idol-detail-panel" style="--idol-glow:${c.imageColor||'#d58cff'}"><div class="idol-detail-main"><div class="idol-detail-visual">${portrait('portrait-animated')}</div><div class="idol-detail-info"><div class="idol-nameplate"><span class="idol-reading">${p.reading||''}</span><h2>${c.name}</h2><div class="idol-credit">${p.type||''}</div></div><dl class="idol-facts">${facts}</dl></div></div><div class="bubble idol-detail-dialogue">「${c.selectLine||(c.id==='chihaya'?'歌なら、私に任せてください。':'よーし、アタシに任せて！')}」</div><div class="actions idol-detail-actions"><button id="confirm">このアイドルに決定！</button><button class="alt" id="back">戻る</button></div></section><button class="alt idol-out-arrow" id="next" aria-label="次のアイドル">❯</button></div>`);
 $('#prev').onclick=()=>stepIdolDetail(-1);
 $('#next').onclick=()=>stepIdolDetail(1);
 $('#confirm').onclick=()=>{if(save.name){save.character=c.id;persist();greeting(true)}else story()};
 $('#back').onclick=()=>choose(idolDetailPage());
 animatePortrait(true);
}
document.addEventListener('keydown',e=>{
 const list=screen.querySelector('.idol-list-panel'),detail=screen.querySelector('.idol-detail-shell');
 if((!list&&!detail)||e.ctrlKey||e.metaKey||e.altKey||menuTextEntry(e))return;
 const k=e.key.toLowerCase();if(!['j','k','l','escape','w','a','s','d'].includes(k))return;
 e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
 if(detail){
  if(k==='j'||k==='k'){stepIdolDetail(k==='j'?-1:1)}
  else if(MENU_DIRECTIONS[k]){const buttons=visibleButtons(detail);const focused=document.activeElement;spatialChoice(buttons,buttons.includes(focused)?focused:$('#confirm'),k)?.focus({preventScroll:true})}
  else if(k==='escape')$('#back').click();
  else {const focused=document.activeElement;((focused instanceof HTMLButtonElement&&detail.contains(focused))?focused:$('#confirm')).click()}
 }else{
  if(k==='escape'){$('#idol-list-back').click();return}
  const buttons=idolListControls(list);
  const initial=list.querySelector(`[data-idol-index="${selected}"]`)||list.querySelector('[data-idol-index]')||buttons[0];
  const current=buttons.includes(idolListCursor)?idolListCursor:initial;
  if(k==='l'){current?.click();return}
  const old=buttons.indexOf(current);
  const next=MENU_DIRECTIONS[k]?spatialChoice(buttons,current,k):buttons[(old+(k==='j'?-1:1)+buttons.length)%buttons.length];
  if(next){setIdolListCursor(list,next,'keyboard');next.focus({preventScroll:true})}
 }
},true);
function story(){const c=character();save.character=c.id;persist();view(`<section class="panel story-screen"><h2>✦ はじまりの出会い ✦</h2>${portrait()}<div class="bubble">「${c.voice}」</div><div class="actions"><button id="next">名前を入力する</button></div></section>`);$('#next').onclick=()=>nameScreen(false)}
const BLOCKED=['ばか','しね','ころす','死ね','殺す','fuck','nigger','sex','admin','administrator','運営','公式'];
function validName(name){if(!name||name.length>14)return false;if(/[<>\x00-\x1f\x7f]/.test(name))return false;return !BLOCKED.some(w=>name.toLocaleLowerCase().includes(w))}
function nameScreen(edit){view(`<section class="panel"><h2>${edit?'プロデューサー名の変更':'あなたの名前は？'}</h2><p class="muted">1〜14文字 / 公開ランキングを想定した名前チェック（暫定）</p><form id="name-form"><input class="name-input" id="name" maxlength="14" autocomplete="off" placeholder="プロデューサー名" aria-label="プロデューサー名"><div class="actions"><button type="submit">決定</button><button class="alt" type="button" id="cancel">戻る</button></div></form></section>`);$('#name').value=save.name;$('#cancel').onclick=edit?home:story;$('#name-form').onsubmit=e=>{e.preventDefault();const name=$('#name').value.trim();if(!validName(name)){notify('その名前は使えません。別の名前を入力してね');return}save.name=name;persist();if(edit){home()}else greeting()}}
function greeting(reselected=false){view(`<section class="panel greeting-screen"><h2>✦ よろしくね！ ✦</h2>${portrait()}<div class="bubble" id="reply"></div><div class="actions"><button id="go">街へ行こう！</button></div></section>`);$('#reply').textContent=`「${(reselected?character().returnReply||character().reply:character().reply)(save.name)}」`;$('#go').onclick=()=>city();animatePortrait()}
let cityState=null;
function city(position=null){
 if(position instanceof Event)position=null;
 const c=character(),priorSheet=activeSheet?.url===c.sprite?activeSheet.promise:null;
 view(`<section class="city-screen" aria-label="M@STER TOWN"><div class="city" id="city-map"><div class="town-ground" aria-hidden="true"><div class="town-road"></div><div class="town-path town-path-top"></div><div class="town-path town-path-home"></div><div class="town-plaza"></div><div class="town-flowerbed f1"></div><div class="town-flowerbed f2"></div><div class="town-tree t1"></div><div class="town-tree t2"></div><div class="town-tree t3"></div><div class="town-tree t4"></div></div>
<div class="town-building town-office" data-dest="office" aria-label="765プロダクション（事務所）"><div class="town-building-shadow"></div><img class="office-town-art" src="assets/office-town.svg?v=71" alt="" draggable="false"><div class="town-label">事務所</div></div>
<div class="town-building town-live" data-dest="live" aria-label="765 LIVE THEATER（ライブ会場）"><div class="town-building-shadow"></div><img class="theater-town-art" src="assets/theater-town.svg?v=71-papillon2" alt="" draggable="false"><div class="town-label">ライブ会場</div></div>
<div class="town-building town-home" data-dest="home" aria-label="自宅"><div class="town-building-shadow"></div><div class="town-side"></div><div class="town-front"><div class="home-window"></div><div class="town-door"></div></div><div class="home-roof"></div><div class="town-label">自宅</div></div><div class="town-player-shadow" aria-hidden="true"></div><div class="city-player" id="city-player" role="button" tabindex="0" aria-label="アイドルをジャンプさせる"></div><div class="city-banner">M@STER TOWN</div><button class="alt town-settings-btn" id="town-settings">⚙ 設定</button><div class="city-bottom"><div class="city-hint" id="city-hint">WASD 移動 / L 入る</div><button id="enter-building" disabled>近づいて入る（L）</button></div><div class="city-controls" aria-label="スマホ用移動キー"><button data-move="up" aria-label="上へ">▲</button><div><button data-move="left" aria-label="左へ">◀</button><button data-move="down" aria-label="下へ">▼</button><button data-move="right" aria-label="右へ">▶</button></div></div></div></section>`,{keepTown:true});playTownBgm();
 cityState={x:position?.x??50,y:position?.y??63,keys:new Set(),touchMoves:new Map(),near:null,frame:0,last:performance.now(),facing:'right',cursor:null,jumpAt:null};
 $('#town-settings').onclick=()=>fieldSettings({x:cityState.x,y:cityState.y});
 const destinations=[{x:25,y:40,name:'事務所',go:office},{x:75,y:40,name:'ライブ会場',go:musicSelect},{x:75,y:76,name:'自宅',go:home}];
 const player=$('#city-player'),enter=$('#enter-building'),hint=$('#city-hint');
 const mobileTown=window.matchMedia('(pointer:coarse)').matches;enter.textContent=mobileTown?'近づいて入る':'近づいて入る（L）';
 const map=$('#city-map'),shadow=map.querySelector('.town-player-shadow');
 const buildings=[...map.querySelectorAll('.town-building')];
 const jump=()=>{if(cityState?.motion?.jumpReady&&cityState.jumpAt===null){cityState.jumpAt=performance.now();fieldSound()}};
 player.addEventListener('click',e=>{e.stopPropagation();jump()});
 player.addEventListener('contextmenu',e=>e.preventDefault());
 player.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();jump()}});
 player.style.backgroundImage=`url("${character().thumb}")`;
 player.style.backgroundSize='contain';player.style.backgroundPosition='center';
 cityState.motion=prepareTownMotion(c,player,priorSheet);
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
  // A direction pressed while loading is held normally, but no position
  // changes until EVERY run frame is ready. The current face cannot slide.
  const [motionW,motionH]=townFrameSize(player);
  if(!st.motion||st.motion.w!==motionW||st.motion.h!==motionH||(st.motion.failed&&timestamp>=st.motion.retryAt)){
   st.motion=prepareTownMotion(c,player);
  }
  const moving=!!(dx||dy)&&st.motion.runReady;
  const previous={x:st.x,y:st.y,frame:st.frame};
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
  enter.textContent=(near?`${near.name}に入る`:'近づいて入る')+(mobileTown?'':'（L）');
  hint.textContent=!st.motion.runReady?(st.motion.failed?'モーション再読み込み中…':'モーション読み込み中…'):(near?`${near.name}に到着！ Lキーで入る`:'WASD 移動 / L 入る');
  player.style.left=shadow.style.left=st.x+'%';player.style.top=shadow.style.top=st.y+'%';
  let a,frame;
  const jumpAnim=c.animations.jump;
  const jumpDuration=jumpAnim.count/jumpAnim.fps;
  let jumpTime=st.jumpAt===null?null:Math.max(0,(timestamp-st.jumpAt)/1000);
  if(jumpTime!==null&&!st.motion.jumpReady){st.jumpAt=timestamp;jumpTime=null}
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
   if(st.cursor&&dist<110&&dist>12&&c.animations.lookA&&c.animations.lookB){
    // 元画像の「lookA」「lookB」は顔の向きが少しずつ異なる8コマ。
    // 走行コマではなく、この静止コマを選んで顔を向ける。
    const index=(Math.round((Math.atan2(my,mx)+Math.PI/2)/(Math.PI/8))+16)%16;
    a=index<8?c.animations.lookA:c.animations.lookB;
    frame=index%8;
   }else{
    a=c.animations.idle;
    frame=Math.floor(timestamp/1000*a.fps)%a.count;
   }
  }
  if(!renderTownFrame(player,st.motion,a.row,frame+(a.start||0))){
   if(moving){
    // In the rare event of a lost canvas, undo this tick's translation instead
    // of sliding with an idle picture; rebuild the cache before moving again.
    Object.assign(st,previous);
    player.style.left=shadow.style.left=st.x+'%';player.style.top=shadow.style.top=st.y+'%';
    st.motion.runReady=false;st.motion.jumpReady=false;st.motion.complete=false;st.motion.failed=true;st.motion.retryAt=performance.now()+350;
   }else{
    const idle=c.animations.idle;renderTownFrame(player,st.motion,idle.row,idle.start||0);
   }
  }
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
// Recreate the supplied small 765 office reference in the same simple
// perspective as the producer's home, with no external image dependency.
function drawOfficeRoom(canvas){
 const cw=canvas.clientWidth||1000,ch=canvas.clientHeight||640;
 if(cw<1||ch<1)return;
 const W=1000,H=W*ch/cw,tall=H>820,ratio=Math.min(2,window.devicePixelRatio||1,2400/cw,1800/ch);
 canvas.width=Math.max(1,Math.round(cw*ratio));canvas.height=Math.max(1,Math.round(ch*ratio));
 const c=canvas.getContext('2d');if(!c)return;
 c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 const eye=3.12,far=8.4,wallH=4.35;
 // Portrait moves the viewpoint forward for a readable vertical scene;
 // ultra-wide fields preserve the same proportions instead of stretching.
 const focal=tall?1240:Math.min(1000,H*1.80);
 const horizon=tall?H*.205:H*.235;
 const front=Math.min(-.15,eye*focal/(H-horizon)-6-.26);
 const P=(x,y,z)=>{const k=focal/(6+z);return [W/2+x*k,horizon+(eye-y)*k]};
 // Keep the existing furniture and camera, but widen the room shell only when
 // the foreground walking depth would otherwise end at a visible side wall.
 const footY=H*(tall?.87:.94),iz=eye*focal/(footY-horizon)-6;
 const roomX=Math.max(5.2,(W/2+12)*(6+iz)/focal+.38);
 function poly(points,fill,stroke=null,width=1){
  c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();
  if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
 }
 function line(points,color,width=1){c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 function face(x0,x1,y0,y1,z,fill,stroke=null,width=.8){poly([P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z)],fill,stroke,width)}
 function flat(x0,x1,z0,z1,y,fill,stroke=null){poly([P(x0,y,z0),P(x1,y,z0),P(x1,y,z1),P(x0,y,z1)],fill,stroke,.8)}
 function side(x,z0,z1,y0,y1,fill,stroke=null){poly([P(x,y0,z0),P(x,y0,z1),P(x,y1,z1),P(x,y1,z0)],fill,stroke,.8)}
 function box(x0,x1,z0,z1,y0,y1,frontColor,top,sideColor,edge='#757d76'){
  if(x1<=0)side(x1,z0,z1,y0,y1,sideColor,edge);
  if(x0>=0)side(x0,z0,z1,y0,y1,sideColor,edge);
  face(x0,x1,y0,y1,z0,frontColor,edge);flat(x0,x1,z0,z1,y1,top,edge);
 }
 function shadow(x0,x1,z0,z1){flat(x0-.13,x1+.13,z0-.17,z1+.08,.009,'#493e3728')}
 function dot(x,y,z,r,fill,stroke=null){const pt=P(x,y,z);c.beginPath();c.arc(...pt,r,0,2*Math.PI);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=.9;c.stroke()}}
 function label(text,x,y,z,size=15,color='#314653',align='center'){
  const at=P(x,y,z);c.font='700 '+(size*Math.min(1,focal/1000))+'px "Noto Sans CJK JP", system-ui, sans-serif';c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(text,at[0],at[1]);
 }
 function gradient(y0,y1,top,bottom){const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,top);g.addColorStop(1,bottom);return g}
 // A gray-green office wall, brown floor tiles and white ceiling.
 c.fillStyle='#d7d7cc';c.fillRect(0,0,W,H);
 face(-roomX,roomX,0,wallH,far,gradient(0,H*.62,'#e6e7dc','#cbd0c1'));
 side(-roomX,front,far,0,wallH,gradient(0,H,'#d6d8cb','#b9c2b5'));side(roomX,front,far,0,wallH,gradient(0,H,'#c8d0c2','#aab7ab'));
 flat(-roomX,roomX,front,far,wallH,'#e9e9e1');
 for(let x=-roomX+.05;x<roomX;x+=1.7)line([P(x,wallH,front),P(x,wallH,far)],'#bdc3bb',1);
 for(let z=front+.7;z<far;z+=1.8)line([P(-roomX,wallH,z),P(roomX,wallH,z)],'#c4c8c0',1);
 // The narrow fluorescent lights in the reference, inset in the ceiling.
 for(const x of [-2.95,1.25]){
  flat(x,x+1.60,3.7,4.03,wallH-.014,'#8b9894','#8b9894');
  flat(x+.05,x+1.55,3.73,4.00,wallH-.024,'#f7f9ed');
  line([P(x+.10,wallH-.029,3.79),P(x+1.50,wallH-.029,3.79)],'#fff',2);
 }
 flat(-roomX,roomX,front,far,0,gradient(H*.45,H,'#ac795b','#a0694a'));
 const gridZ=front-Math.floor(front);
 for(let x=-roomX+.05;x<=roomX;x+=.93)line([P(x,.002,front),P(x,.002,far)],'#d6b49b',1.1);
 for(let z=front+gridZ;z<far;z+=.93)line([P(-roomX,.003,z),P(roomX,.003,z)],'#ddbea4',1.05);
 // Baseboards and teal-green posts help frame the functional interior.
 face(-roomX,roomX,0,.12,far-.015,'#7f8f83');
 side(-roomX,front,far,0,.12,'#77877c');side(roomX,front,far,0,.12,'#6e7e74');
 box(.28,.48,far-.28,far,0,wallH,'#86a7a2','#b8cfc7','#6a918e','#78938d');

 // Broad rear windows, frosted city light and partially closed white blinds.
 face(-4.83,.22,1.36,3.52,far-.025,'#829b9b','#75908e',1.3);
 face(-4.73,.12,1.44,3.44,far-.04,'#dce7e3');
 face(-4.68,.07,1.49,3.39,far-.05,gradient(H*.08,H*.55,'#e6f7f6','#b5d3d7'));
 // Soft city silhouettes, not a detailed exterior scene.
 const city=[[-4.65,-4.02,2.08],[-4,-3.62,2.42],[-3.55,-2.95,2.2],[-2.87,-2.26,2.64],[-2.16,-1.65,2.09],[-1.55,-.9,2.36],[-.82,-.25,2.14]];
 for(const [a,b,h] of city){face(a,b,1.5,h,far-.06,'#a6c9cc66');for(let y=1.66;y<h-.12;y+=.18)face(a+.08,b-.08,y,y+.045,far-.064,'#dfedef66')}
 // Aluminum mullions, pale blind slats, cords and sill.
 for(const x of [-4.73,-3.55,-2.37,-1.19,.05])face(x,x+.055,1.42,3.46,far-.075,'#7f999b');
 face(-4.74,.11,2.42,2.49,far-.078,'#8fa7a5');
 for(let i=0;i<23;i++){const y=1.51+i*.081;face(-1.13,.05,y,y+.069,far-.09,i%2?'#e6ebe5':'#d5dfd9');line([P(-1.13,y,far-.095),P(.05,y,far-.095)],'#b6c8c3',.75)}
 for(let i=0;i<8;i++){const y=2.81+i*.073;face(-4.65,-1.20,y,y+.055,far-.09,'#e5eae0');line([P(-4.65,y,far-.095),P(-1.20,y,far-.095)],'#c3d0c7',.65)}
 line([P(-.57,3.31,far-.105),P(-.57,2.0,far-.105)],'#b0bfb7',1.1);
 dot(-.57,1.99,far-.108,2.1,'#aaa9a0');
 box(-4.88,.24,far-.32,far-.055,1.31,1.44,'#aab9b2','#edf1e5','#819d95');

 // Yellow tape signage is applied on the glass facing the street.
 // From INSIDE, reverse the full 765 graphic, including each stroke.
 const tapeCenter=P(-3.18,2.91,far-.105),tapeScale=focal/(6+far-.105);
 c.save();c.translate(...tapeCenter);c.scale(-tapeScale,tapeScale);
 const digits=[[[0,0],[.55,0],[.18,.74]],[[.52,0],[.08,0],[.02,.38],[.02,.74],[.53,.74],[.53,.38],[.02,.38]],[[.55,0],[.02,0],[.02,.36],[.53,.36],[.53,.74],[.02,.74]]];
 for(let d=0;d<3;d++){
  const pts=digits[d].map(([x,y])=>[x-1.03+d*.76,y-.37]);
  c.lineCap='square';c.lineJoin='miter';c.strokeStyle='#d8b63ccf';c.lineWidth=.095;
  for(let j=1;j<pts.length;j++){c.beginPath();c.moveTo(...pts[j-1]);c.lineTo(...pts[j]);c.stroke()}
 }
 c.restore();
  // Small older wall-mounted air conditioning unit above the window.
 box(-1.82,-.44,far-.26,far-.03,3.60,3.91,'#d6ded5','#f0f2e7','#a4b7ae','#a5b6ac');
 face(-1.73,-.53,3.64,3.74,far-.275,'#b3c4ba');
 for(let y=3.65;y<3.735;y+=.024)line([P(-1.70,y,far-.28),P(-.56,y,far-.28)],'#82988f',.7);
 dot(-.55,3.84,far-.28,1.3,'#78988b');
 // Discreet office plaque, analog clock, and paper schedule board.
 face(-.28,1.63,3.64,4.12,far-.12,'#7d8d83','#6a796e');
 face(-.20,1.55,3.71,4.04,far-.13,'#eaece1');
 label('765 PRODUCTION',.67,3.90,far-.14,12,'#315862');
 label('OFFICE',.67,3.76,far-.14,7,'#738d88');
 const cp=P(4.44,3.70,far-.1);c.fillStyle='#7a867d';c.beginPath();c.arc(...cp,18,0,2*Math.PI);c.fill();c.fillStyle='#edf0e5';c.beginPath();c.arc(...cp,15,0,2*Math.PI);c.fill();
 for(let i=0;i<12;i++){const a=i*Math.PI/6;line([[cp[0]+12*Math.sin(a),cp[1]+12*Math.cos(a)],[cp[0]+14*Math.sin(a),cp[1]+14*Math.cos(a)]],'#71837a',1)}
 line([cp,[cp[0]-5,cp[1]-7]],'#465952',2);line([cp,[cp[0]+9,cp[1]-3]],'#465952',1.5);
 // Whiteboard showing a compact hand-written weekly calendar, not a new feature.
 face(.57,1.67,1.75,3.28,far-.095,'#82978e','#6c837b');
 face(.63,1.61,1.84,3.19,far-.105,'#f0f1e7');
 label('予定表',1.12,3.02,far-.11,11,'#627d75');
 for(let y=2.04;y<2.91;y+=.17)line([P(.68,y,far-.12),P(1.56,y,far-.12)],'#bfcbc2',.65);
 for(let x=.68;x<1.57;x+=.176)line([P(x,1.96,far-.12),P(x,2.9,far-.12)],'#bfcbc2',.65);
 for(const [x,y,col] of [[.76,2.73,'#91b5c8'],[1.12,2.56,'#b1c6a0'],[1.30,2.39,'#dea989'],[.94,2.22,'#e1ce88'],[1.30,2.05,'#91b5c8']])face(x,x+.10,y,y+.075,far-.125,col);

 // Packed gray-green file shelves. Repeating real shelf dimensions and
 // varied ring binders give the slightly crowded 765 office feeling.
 const fileColors=['#e4e7df','#d4e6e1','#ece5c4','#557a9c','#f2f0e7','#6c9995','#a1b6c3','#597866','#bc9b70','#d0e0d9','#465d77','#e4e9e1'];
 function binder(x0,x1,y0,y1,z,i){
  const col=fileColors[(i+36)%fileColors.length],isBlue=i%3===0||i%5===0;
  box(x0,x1,z,z+.28,y0,y1,col,'#e1e4dc','#59716a','#7b9288');
  face(x0+.025,x1-.025,y1-.19,y1-.055,z-.007,isBlue?'#365e8a':'#f5f2de');
  face(x0+.026,x1-.026,y0+.10,y0+.24,z-.008,isBlue?'#cce1e7':'#91aaa4');
  if((x1-x0)>.10)dot((x0+x1)/2,y0+.07,z-.01,1.1,'#69726b');
 }
 function shelf(x0,x1,z0,z1,yTop,levels,index,closedBottom=false){
  shadow(x0,x1,z0,z1);
  box(x0,x1,z0,z1,.045,yTop,'#98aa9e','#d6ded1','#758b80','#60796e');
  const lower=closedBottom?.83:.16,top=yTop-.13,step=(top-lower)/levels;
  for(let k=0;k<levels;k++){
   const y=lower+k*step,hh=step-.075;
   const mid=(x0+x1)/2;
   box(x0+.02,x1-.02,z0-.035,z1,y,y+.048,'#b4c3b6','#d8ded4','#8d9f94');
   for(const [a,b,j] of [[x0+.10,mid-.05,0],[mid+.05,x1-.10,1]]){
    face(a,b,y+.045,y+hh,z0-.002,'#647a70');
    let x=a+.04,n=0;
    while(x<b-.12){
     const bw=Math.min(.10+((n+k+index+j)%3)*.033,b-.035-x);
     if(bw<.055)break;
     const bh=hh-.095-((n+k)%4===0?.075:0);
     binder(x,x+bw,y+.07,y+bh,z0-.015,(n+k*3+j*5+index));
     x+=bw+.014;n++;
    }
   }
   face(mid-.026,mid+.026,y,y+step,z0-.055,'#c3cec1');
  }
  if(closedBottom){
   for(const [a,b] of [[x0+.08,(x0+x1)/2-.025],[(x0+x1)/2+.025,x1-.08]]){
    face(a,b,.12,.78,z0-.04,'#c1cbc0','#859b8e');line([P((a+b)/2,.57,z0-.055),P((a+b)/2,.65,z0-.055)],'#637970',2.5);
   }
  }
  face(x0,x0+.078,.045,yTop,z0-.06,'#8aa095');face(x1-.078,x1,.045,yTop,z0-.06,'#8aa095');
  box(x0-.025,x1+.025,z0-.04,z1,yTop-.04,yTop+.055,'#aebeb1','#e3e8dc','#849b8e');
 }
 // Rear cabinet with two main bays and stacked stationery/storage trays.
 shelf(1.81,3.52,7.35,8.14,3.04,3,1,true);
 for(const [a,b,z,col] of [[1.95,2.40,7.56,'#bcab83'],[2.48,2.98,7.46,'#7a8ea3'],[3.03,3.47,7.57,'#a1afa6']]){
  box(a,b,z,z+.40,3.09,3.34,col,'#e5e2ce','#73897d');
  face(a+.07,b-.07,3.12,3.18,z-.006,'#f2f0db');
 }
 // Entrance door in the visible rear-right bay; no furniture blocks its face.
 box(3.68,4.96,far-.23,far-.01,.015,2.99,'#66766d','#aebcb0','#53635d');
 face(3.77,4.87,.085,2.90,far-.245,'#b5bdae','#465f58',1.3);
 face(3.83,4.81,1.47,2.75,far-.257,'#91b0b4','#617f81',1.3);
 for(let y=1.53;y<2.73;y+=.11)line([P(3.85,y,far-.264),P(4.79,y,far-.264)],'#c5d7d3',.8);
 face(3.86,4.78,.19,1.28,far-.257,'#a6b2a3','#8a9b90');
 face(3.94,4.69,2.99,3.28,far-.27,'#527b70','#315e55');
 label('EXIT',4.315,3.13,far-.28,11,'#f4f5de');
 dot(4.71,1.30,far-.28,3.2,'#555b50');
 // Filing drawer unit on the far side, low enough to show board and clock.
 box(.64,1.54,7.52,8.07,0,.96,'#a6b5ac','#e1e6dd','#81978f');
 for(let i=0;i<3;i++){const y=.10+i*.27;face(.71,1.47,y,y+.22,7.49,'#c4d0c4','#8da198');line([P(.96,y+.13,7.48),P(1.21,y+.13,7.48)],'#778c83',2.4)}
 // Two white desks, blue office chairs, PC monitors and paper clutter.
 const deskShift=tall?.08:0;
 function desk(x0,x1,z0,z1,variant){
  shadow(x0,x1,z0,z1);
  for(const x of [x0+.09,x1-.19])for(const z of [z0+.07,z1-.18])box(x,x+.10,z,z+.10,0,.86,'#899995','#e5e9e0','#657c77');
  const d0=x1-.75,d1=x1-.08;
  box(d0,d1,z0+.075,z1-.12,.035,.84,'#d0d6cc','#f3f4ea','#a4b2aa');
  for(let i=0;i<3;i++){const y=.095+i*.225;face(d0+.055,d1-.055,y,y+.19,z0+.052,'#e2e8db','#a2b4aa');line([P(d0+.19,y+.125,z0+.04),P(d1-.18,y+.125,z0+.04)],'#8ca095',2.7)}
  box(x0-.035,x1+.035,z0-.035,z1+.03,.83,.97,'#dbdfd1','#fafaf1','#aabdb4');
  // Dark monitor frame, pedestal, keyboard and a small blue-gray desktop.
  const mx=x0+.26,mw=Math.min(1.39,x1-x0-.50),mz=z1-.54;
  box(mx+.43,mx+mw-.36,mz-.17,mz+.19,.97,1.02,'#454e50','#6e7b7c','#303d3f');
  box(mx+mw*.45,mx+mw*.55,mz,mz+.12,1.02,1.30,'#4b5658','#85908c','#344244');
  box(mx,mx+mw,mz-.05,mz+.12,1.25,2.13,'#343f44','#758487','#253337');
  face(mx+.075,mx+mw-.075,1.33,2.06,mz-.061,gradient(H*.20,H*.58,'#1b303c','#3e5360'));
  face(mx+.115,mx+mw-.11,1.40,1.93,mz-.068,variant?'#2b4453':'#456a7b');
  if(!variant){
   for(let i=0;i<4;i++)face(mx+.18,mx+.76+(i%2)*.25,1.45+i*.10,1.48+i*.10,mz-.073,'#9fcbd2');
   face(mx+.125,mx+mw-.12,1.39,1.435,mz-.076,'#364f65');
  }
  for(const [x,y,col] of [[mx+.11,2.02,'#7bc3c6'],[mx+mw-.15,1.93,'#e9d180'],[mx+mw-.13,1.44,'#e19c97']])face(x,x+.14,y-.12,y+.02,mz-.081,col);
  const kbz=z0+.20;
  box(mx+.04,mx+mw-.03,kbz,kbz+.27,.97,1.019,'#465457','#6b7b7d','#324448');
  for(let x=mx+.12;x<mx+mw-.09;x+=.095)line([P(x,1.023,kbz+.035),P(x,1.023,kbz+.235)],'#36474a',.8);
  box(mx+mw+.09,mx+mw+.28,kbz+.03,kbz+.24,.97,1.045,'#425156','#7c8888','#2f3f42');
  // File rack, printed paperwork, mug and desktop stationery.
  const px=x1-.68;
  for(let i=0;i<3;i++)box(px,px+.49,z0+.18+i*.016,z0+.61,.976+i*.027,1.001+i*.027,'#d6dbd1','#f9faf0','#9caea4');
  for(let i=0;i<3;i++)line([P(px+.09,1.056,z0+.24+i*.09),P(px+.39,1.056,z0+.24+i*.09)],'#a1b1aa',.8);
  if(x1-x0>2.4){
   for(let i=0;i<4;i++)binder(x1-.70+i*.14,x1-.58+i*.14,1.0,1.56,z1-.47,i+4);
  }
  box(x0+.04,x0+.23,z0+.29,z0+.48,.97,1.21,'#f0e7ce','#f8f5e3','#bfc1aa');
  dot(x0+.135,1.215,z0+.385,5.1,'#806e55','#c1c1aa');
 }
 function chair(x,z){
  const b=.54;
  shadow(x-b,x+b,z-.42,z+.42);
  const hub=P(x,.21,z);
  for(const [dx,dz] of [[-.55,.10],[.55,.10],[-.37,-.36],[.37,-.36],[0,.53]]){
   line([hub,P(x+dx,.10,z+dz)],'#4e6463',3.3);dot(x+dx,.055,z+dz,3.2,'#5a6764');
  }
  box(x-.065,x+.065,z-.065,z+.065,.21,.58,'#7a9290','#c4d2c7','#506b6a');
  box(x-b,x+b,z-.38,z+.45,.55,.73,'#326d91','#608eb0','#2c5977','#416e83');
  // The backrest faces the viewer, as in the blue-chair reference.
  box(x-.40,x+.40,z-.37,z-.18,.74,1.39,'#31678a','#75a7be','#28516d','#3e687b');
  face(x-.31,x+.31,.88,1.29,z-.392,'#668da4','#48718b',1.1);
  face(x-.20,x+.20,1.00,1.13,z-.399,'#547c93');
  for(const dx of [-.55,.49])box(x+dx,x+dx+.075,z-.06,z+.35,.68,.93,'#536970','#95a4a3','#405257');
 }
 // Desk-area blue carpet squares (second reference), with the old terracotta
 // tile floor retained around the seating and entrance.
 flat(-3.25,2.73,4.15,7.17,.02,'#607e934b');
 for(let z=4.4;z<7.16;z+=.90)line([P(-3.25,.023,z),P(2.73,.023,z)],'#8b9c9e5e',1.0);
 desk(-3.15,.12,5.75+deskShift,7.09+deskShift,false);
 desk(.43,2.65,5.79+deskShift,6.95+deskShift,true);
 chair(-1.61,4.92+deskShift);chair(1.43,4.92+deskShift);
 // Paper cartons with tape seams and printed handling marks.
 function carton(x0,x1,z0,z1,y0,y1){
  box(x0,x1,z0,z1,y0,y1,'#b49666','#d2b88c','#95794f','#9b8259');
  const m=(x0+x1)/2;
  flat(m-.10,m+.10,z0,z1,y1+.005,'#decb9e');
  face(m-.10,m+.10,y1-.18,y1,z0-.009,'#d5bd8d');
  line([P(m,y0+.055,z0-.007),P(m,y1-.2,z0-.007)],'#a98d62',.9);
  const p=P(x0+.17,y0+.17,z0-.011);c.strokeStyle='#766e57';c.lineWidth=.8;c.strokeRect(p[0]-5,p[1]-4,11,8);
  line([[p[0]-2,p[1]+2],[p[0]-2,p[1]-2]],'#766e57',1);
  line([[p[0]+2,p[1]+2],[p[0]+2,p[1]-2]],'#766e57',1);
 }
 const boxZ=tall?3.47:3.68;
 shadow(.30,1.56,boxZ,boxZ+.91);
 carton(.37,1.38,boxZ,boxZ+.86,.015,.66);carton(.46,1.29,boxZ+.05,boxZ+.80,.67,1.22);
 carton(-.23,.34,boxZ+.20,boxZ+.84,.015,.46);

 // The low green-gray bookcase divider near the entry, a portable clothing
 // rack and a few wooden hangers (old office reference).
 const pz=tall?3.30:3.44;
 shelf(-4.88,-3.30,pz,pz+.74,1.90,3,6,false);
 // Frosted half-partition rising above the crowded low bookshelf.
 face(-4.80,-3.36,1.92,2.77,pz+.58,'#8ba5a0','#658a85');
 face(-4.71,-3.45,2.00,2.68,pz+.565,'#e1eae2');
 const charm=P(-3.53,2.06,pz+.16),charmR=focal/(6+pz+.16)*.16;
 c.fillStyle='#b74f36';c.beginPath();c.ellipse(charm[0],charm[1],charmR*.94,charmR*1.08,0,0,Math.PI*2);c.fill();
 c.fillStyle='#e7d7b5';c.beginPath();c.ellipse(charm[0],charm[1]-charmR*.15,charmR*.70,charmR*.53,0,0,Math.PI*2);c.fill();
 c.fillStyle='#57413a';for(const dx of [-.25,.25]){c.beginPath();c.arc(charm[0]+dx*charmR,charm[1]-charmR*.21,charmR*.11,0,2*Math.PI);c.fill()}
 line([[charm[0]-charmR*.25,charm[1]+charmR*.12],[charm[0]+charmR*.25,charm[1]+charmR*.12]],'#684c39',1);
 const rackZ=tall?4.15:4.04,rx=-2.82;
 for(const dx of [0,.99]){
  box(rx+dx-.04,rx+dx+.04,rackZ-.04,rackZ+.04,.15,2.60,'#8ca09e','#d9e3d9','#677d7a');
  box(rx+dx-.04,rx+dx+.04,rackZ-.38,rackZ+.38,.08,.15,'#859a96','#d6ded5','#637c76');
  for(const z of [rackZ-.30,rackZ+.30])dot(rx+dx,.045,z,3.0,'#445b58');
 }
 line([P(rx,2.62,rackZ),P(rx+.99,2.62,rackZ)],'#8ca29e',4.1);
 for(let j=0;j<3;j++){
  const x=rx+.20+j*.29,z=rackZ-.012;
  line([P(x,2.60,z),P(x+.04,2.52,z),P(x,2.45,z)],'#627b78',1.25);
  poly([P(x,2.45,z),P(x-.20,2.19,z),P(x+.20,2.19,z)],null,'#b0895e',2.25);
 }
 // Vintage moss-green waiting sofa with light cushions and dark wooden arms.
 const sz=tall?2.47:3.20,sx0=tall?1.63:2.01,sx1=tall?3.87:4.54,depth=1.18;
 shadow(sx0,sx1,sz,sz+depth);
 for(const x of [sx0+.13,sx1-.25])for(const z of [sz+.13,sz+depth-.18])box(x,x+.12,z,z+.09,0,.27,'#705d46','#ab9371','#4f4d3c');
 box(sx0+.07,sx1-.07,sz,sz+depth,.25,.53,'#607346','#758758','#425337','#52623c');
 box(sx0+.17,sx1-.17,sz+.08,sz+depth-.11,.53,.73,'#778a50','#9ea96c','#5a713d','#607646');
 // Seat cushion seams.
 line([P((sx0+sx1)/2,.735,sz+.13),P((sx0+sx1)/2,.735,sz+depth-.16)],'#5e7442',1.3);
 box(sx0+.10,sx1-.10,sz+depth-.31,sz+depth,.73,1.65,'#6f8150','#a2ad72','#53643e','#586d45');
 for(const dx of [0,1]){
  const x=sx0+.10+dx*(sx1-sx0-.20);
  box(dx?x-.19:x-.04,dx?x+.04:x+.19,sz,sz+depth,.53,1.01,'#594d39','#8d7d5b','#493c2d','#584b36');
  box(dx?x-.23:x-.07,dx?x+.07:x+.23,sz-.045,sz+depth+.035,1.00,1.085,'#c0b6a0','#e2d9c2','#9b9079','#8b826e');
 }
 // Soft pale cushions resting against the upholstered back.
 const sm=(sx0+sx1)/2;
 for(const [a,b,off] of [[sx0+.30,sm-.06,.03],[sm+.06,sx1-.31,.09]]){
  poly([P(a,.82,sz+depth-.38),P(b,.79,sz+depth-.38),P(b-.05,1.38+off,sz+depth-.43),P(a+.06,1.42+off,sz+depth-.43)],'#dddcc0','#a4a886',1.1);
  line([P(a+.04,.87,sz+depth-.41),P(a+.08,1.35+off,sz+depth-.46)],'#efecd2',1.15);
 }
 // A narrow low table and scattered magazines in front of the waiting sofa.
 const tz=tall?1.35:2.42,tx0=tall?1.60:1.91,tx1=tall?3.35:3.86;
 shadow(tx0,tx1,tz,tz+.82);
 for(const x of [tx0+.09,tx1-.17])for(const z of [tz+.09,tz+.69])box(x,x+.08,z,z+.08,0,.47,'#6f827a','#b7c0af','#4f645c');
 box(tx0,tx1,tz,tz+.82,.47,.59,'#b9b8a2','#e5e5d3','#919e88');
 for(let i=0;i<3;i++)box(tx0+.18+i*.026,tx0+.74+i*.026,tz+.25,tz+.62,.60+i*.021,.621+i*.021,i%2?'#a09e8b':'#c6be9c',i===2?'#6f9294':'#dcd6c2','#82978b');
 if(tx1-tx0>1.3){box(tx1-.38,tx1-.16,tz+.26,tz+.49,.59,.81,'#e5ddc7','#f8f4de','#b9b2a0');dot(tx1-.27,.82,tz+.375,4.8,'#806e57','#c9c8b0')}
 // Fixed floor-depth walking band in front of every piece of furniture.
 const ih=Math.min((tall?1.80:2.20)*focal/(6+iz),W*.46*624/576,H*.49),iw=ih*576/624;
 const left=iw/2+2,right=W-iw/2-2;
 const point=(a)=>({x:a[0],y:a[1]});
 return {width:W,height:H,idol:{x:(left+right)/2,y:footY,width:iw,height:ih,left,right,depth:iz},hotspots:{
  switch:point(P(-2.14,2.20,6.45+deskShift)),
  title:point(P(.67,3.90,far-.14)),
  city:point(P(4.30,1.86,far-.26))
 }};
}
// Office-only opaque bounds across all idle/running atlas cells. Even if the
// neutral pose is narrower, the extreme swing frames stay fully on screen.
function officeWalkBounds(motion,c){
 if(!motion?.runReady)return null;
 const key='officeWalkBounds';if(motion[key])return motion[key];
 let lo=motion.w,hi=-1;
 try{
  const ctx=motion.atlas.getContext('2d');if(!ctx)return null;
  const animations=[c.animations.idle,c.animations.right,c.animations.left];
  for(const a of animations)for(let i=0;i<a.count;i++){
   const slot=motion.slots.get(townFrameKey(a.row,(a.start||0)+i));if(!slot)return null;
   const pixels=ctx.getImageData(slot.x,slot.y,motion.w,motion.h).data;
   for(let y=0;y<motion.h;y++)for(let x=0;x<motion.w;x++)if(pixels[(y*motion.w+x)*4+3]>0){lo=Math.min(lo,x);hi=Math.max(hi,x)}
  }
 }catch{return null}
 if(hi<lo)return null;
 return motion[key]={left:lo/motion.w,right:(hi+1)/motion.w};
}
function office(){
 const c=character(),priorSheet=activeSheet?.url===c.sprite?activeSheet.promise:null;
 view(`<section class="office-screen office-room" aria-label="765プロダクションの事務所">
  <div class="office-room-bar"><div class="office-room-brand"><span>765 PRODUCTION</span><h2>事務所</h2></div>
   <div class="office-room-current"><span>現在のアイドル</span><strong id="office-idol-name"></strong></div></div>
  <div class="office-room-scene"><canvas id="office-room-art" aria-hidden="true"></canvas><div class="office-walk-shadow" aria-hidden="true"></div>${portrait('office-idol')}
   <button class="office-hotspot" id="switch" type="button" aria-label="パソコン：キャラを変更"><span>キャラを変更</span></button>
   <button class="office-hotspot" id="title" type="button" aria-label="事務所の看板：タイトルに戻る"><span>タイトルに戻る</span></button>
   <button class="office-hotspot" id="city" type="button" aria-label="事務所の入口：街へ戻る"><span>街へ戻る</span></button>
  </div>
  <div class="office-walk-controls" role="group" aria-label="左右の移動"><button type="button" data-walk="left" aria-label="左へ移動">◀</button><span id="office-walk-hint" role="status">モーション読み込み中…</span><button type="button" data-walk="right" aria-label="右へ移動">▶</button></div>
 </section>`);
 const scene=screen.querySelector('.office-room-scene'),canvas=$('#office-room-art'),idol=scene.querySelector('.office-idol'),shadow=scene.querySelector('.office-walk-shadow');
 const ids=['switch','title','city'],actions=[()=>{idolFilter='ALL';choose()},title,city],buttons=ids.map(id=>$('#'+id)),walkButtons=[...screen.querySelectorAll('[data-walk]')],hint=$('#office-walk-hint');
 $('#office-idol-name').textContent=c.name;
 let layout=null,x=.5,raf=0,last=performance.now(),motion=null,running='',since=last,focus=-1,disposed=false,readyText='';
 // Until the atlas is available, retain the full sprite rectangle.
 let inkBounds=null;
 const keys=new Set(),pointers=new Map(),listeners=[];
 function on(target,event,fn,options){target.addEventListener(event,fn,options);listeners.push(()=>target.removeEventListener(event,fn,options))}
 function walkRange(){
  if(!layout)return [0,0];
  const a=layout.idol;
  // Keep the opaque silhouette and antialiased edge inside the scene with
  // two CSS pixels of safety, including all frames of both running directions.
  const pad=2*layout.width/canvas.clientWidth;
  if(!inkBounds)return [a.width/2+pad,layout.width-a.width/2-pad];
  return [Math.max(pad,(.5-inkBounds.left)*a.width+pad),Math.min(layout.width-pad,layout.width-(inkBounds.right-.5)*a.width-pad)];
 }
 function moveTo(){
  if(!layout)return;
  const a=layout.idol,W=layout.width,H=layout.height,[left,right]=walkRange(),px=left+(right-left)*x;
  idol.style.left=shadow.style.left=px/W*100+'%';idol.style.top=a.y/H*100+'%';idol.style.width=a.width/W*100+'%';
  shadow.style.top=(a.y-a.height*.025)/H*100+'%';shadow.style.width=a.width*.56/W*100+'%';shadow.style.height=a.height*.07/H*100+'%';
 }
 function repaint(){
  if(disposed||!canvas.isConnected||!canvas.clientWidth||!canvas.clientHeight)return;
  layout=drawOfficeRoom(canvas);if(!layout)return;moveTo();
  // Keep all object controls within the safe scene and separated horizontally.
  const sw=canvas.clientWidth,sh=canvas.clientHeight;
  buttons.forEach((b,i)=>{const p=layout.hotspots[ids[i]],hw=Math.min(72,sw/6-4);b.style.left=Math.max(hw,Math.min(sw-hw,p.x/layout.width*sw))+'px';b.style.top=Math.max(24,Math.min(sh-24,p.y/layout.height*sh))+'px';});
 }
 repaint();
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(repaint):null;
 if(observer)observer.observe(scene);else on(window,'resize',repaint);
 motion=prepareTownMotion(c,idol,priorSheet);
 function clear(){keys.clear();pointers.clear();running='';since=performance.now()}
 function select(i){focus=(i+ids.length)%ids.length;buttons.forEach((b,j)=>b.classList.toggle('room-focused',focus===j));buttons[focus].focus({preventScroll:true})}
 buttons.forEach((b,i)=>{b.onclick=()=>actions[i]();on(b,'focus',()=>{focus=i;buttons.forEach((el,j)=>el.classList.toggle('room-focused',i===j))})});
 const dir=k=>k==='a'||k==='arrowleft'?'left':k==='d'||k==='arrowright'?'right':null;
 on(document,'keydown',e=>{
  if(disposed||e.altKey||e.ctrlKey||e.metaKey||menuTextEntry(e))return;
  const k=e.key.toLowerCase(),d=dir(k);
  if(d){e.preventDefault();e.stopImmediatePropagation();keys.add(k)}
  else if(['j','k','l'].includes(k)){e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(k==='l'){if(focus>=0)actions[focus]();else select(0)}else select(focus<0?0:focus+(k==='j'?-1:1))}
 },true);
 on(document,'keyup',e=>{const d=dir(e.key.toLowerCase());if(d)keys.delete(e.key.toLowerCase())},true);
 on(window,'blur',clear);on(document,'visibilitychange',()=>{if(document.hidden)clear()});
 for(const b of walkButtons){
  on(b,'pointerdown',e=>{e.preventDefault();b.setPointerCapture?.(e.pointerId);pointers.set(e.pointerId,b.dataset.walk)});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])on(b,event,e=>pointers.delete(e.pointerId));
  on(b,'contextmenu',e=>e.preventDefault());
 }
 function frame(t){
  if(disposed||!idol.isConnected)return;
  const dt=Math.max(0,Math.min(.05,(t-last)/1000));last=t;
  const [w,h]=townFrameSize(idol);
  if(!motion||motion.w!==w||motion.h!==h||(motion.failed&&t>=motion.retryAt))motion=prepareTownMotion(c,idol);
  const nextBounds=officeWalkBounds(motion,c);
  if(nextBounds!==inkBounds){
   const [oldLeft,oldRight]=walkRange(),oldX=oldLeft+(oldRight-oldLeft)*x;
   inkBounds=nextBounds;
   const [newLeft,newRight]=walkRange();
   if(newRight>newLeft)x=Math.max(0,Math.min(1,(oldX-newLeft)/(newRight-newLeft)));
   moveTo();
  }
  const held=d=>[...keys].some(k=>dir(k)===d)||[...pointers.values()].includes(d),dx=Number(held('right'))-Number(held('left'));
  const next=layout&&motion.runReady&&((dx>0&&x<1)||(dx<0&&x>0))?(dx<0?'left':'right'):'';
  if(next!==running){running=next;since=t}
  const a=c.animations[running||'idle'],col=(a.start||0)+Math.floor(Math.max(0,t-since)*a.fps/1000)%a.count;
  // Position advances only after the matching run frame was painted.
  const painted=renderTownFrame(idol,motion,a.row,col);
  if(painted&&running){const [left,right]=walkRange(),span=(right-left)/layout.width*canvas.clientWidth;
   if(span>0)x=Math.max(0,Math.min(1,x+dx*Math.min(canvas.clientWidth,canvas.clientHeight)*.48*dt/span));moveTo();}
  const status=motion.runReady?'A・D / ←・→　移動　J・K / L 選択・決定':motion.failed?'モーション再読み込み中…':'モーション読み込み中…';
  if(status!==readyText){hint.textContent=status;readyText=status}
  raf=requestAnimationFrame(frame);
 }
 raf=requestAnimationFrame(frame);
 officeRoomCleanup=()=>{disposed=true;clear();cancelAnimationFrame(raf);observer?.disconnect();listeners.forEach(remove=>remove())};
}
// A single perspective drawing: all furniture shares the same floor, wall and vanishing point.
function drawProducerRoom(canvas){
 const c=canvas.getContext('2d'),W=1000,H=640;
 const ratio=Math.min(2,window.devicePixelRatio||1);canvas.width=W*ratio;canvas.height=H*ratio;c.scale(ratio,ratio);
 const P=(x,y,z)=>{const k=1000/(6+z);return [500+x*k,160+(3.15-y)*k]};
 function poly(points,fill,stroke=null,width=1){c.beginPath();points.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
 function line(points,color,width=1){c.beginPath();points.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 function face(x0,x1,y0,y1,z,fill,stroke){poly([P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z)],fill,stroke)}
 function flat(x0,x1,z0,z1,y,fill,stroke){poly([P(x0,y,z0),P(x1,y,z0),P(x1,y,z1),P(x0,y,z1)],fill,stroke)}
 function box(x0,x1,z0,z1,y0,y1,front,top,side,edge='#594d43'){
  // Front and the one side visible from the eye position.
  if(x1<=0)poly([P(x1,y0,z0),P(x1,y0,z1),P(x1,y1,z1),P(x1,y1,z0)],side,edge,.8);
  if(x0>=0)poly([P(x0,y0,z0),P(x0,y0,z1),P(x0,y1,z1),P(x0,y1,z0)],side,edge,.8);
  face(x0,x1,y0,y1,z0,front,edge);flat(x0,x1,z0,z1,y1,top,edge);
 }
 function shade(x0,x1,z0,z1){flat(x0-.12,x1+.16,z0-.16,z1+.12,.012,'rgba(69,43,25,.18)')}
 function target(id,x0,x1,y0,y1,z,extra=0){
  const a=P(x0,y1,z),b=P(x1,y0,z),el=$('#'+id);
  if(!el)return;el.style.left=((a[0]-extra)/W*100)+'%';el.style.top=((a[1]-extra)/H*100)+'%';el.style.width=((b[0]-a[0]+2*extra)/W*100)+'%';el.style.height=((b[1]-a[1]+2*extra)/H*100)+'%';
 }
 c.fillStyle='#e2d6c7';c.fillRect(0,0,W,H);
 const wall=c.createLinearGradient(0,0,0,400);wall.addColorStop(0,'#efeadf');wall.addColorStop(1,'#dcd1bf');
 face(-5,5,0,4.35,8,wall);
 poly([P(-5,0,0),P(-5,0,8),P(-5,4.35,8),P(-5,4.35,0)],'#c7b8a4');
 poly([P(5,0,0),P(5,0,8),P(5,4.35,8),P(5,4.35,0)],'#bfae99');
 poly([P(-5,4.35,0),P(5,4.35,0),P(5,4.35,8),P(-5,4.35,8)],'#f6f1e8');
 const floor=c.createLinearGradient(0,370,0,640);floor.addColorStop(0,'#b89471');floor.addColorStop(1,'#d0ae88');
 flat(-5,5,0,8,0,floor);
 // Wood planks run front-to-back, with staggered joints.
 for(let x=-5;x<=5;x+=.62){line([P(x,.001,0),P(x,.001,8)],'#987757',1.15);for(let z=((Math.round((x+5)/.62)%3)*.86)+.4;z<8;z+=2.5)line([P(x,.002,z),P(Math.min(5,x+.62),.002,z)],'#977554',.85)}
 face(-5,5,0,.13,7.995,'#91785f');poly([P(-5,0,0),P(-5,0,8),P(-5,.13,8),P(-5,.13,0)],'#8e7359');poly([P(5,0,0),P(5,0,8),P(5,.13,8),P(5,.13,0)],'#806951');
 // Window with timber trim, daylight and curtains.
 face(-4.28,-2.05,1.62,3.4,7.97,'#a39886');face(-4.18,-2.15,1.73,3.29,7.95,'#d9e9ee','#fbf7ed');
 face(-4.13,-2.20,1.78,3.24,7.94,'#a8ccdb');
 face(-4.13,-2.20,1.78,2.13,7.93,'#9eae8d');
 face(-3.19,-3.12,1.73,3.29,7.92,'#fffaf0');face(-4.18,-2.15,2.45,2.52,7.92,'#fffaf0');
 box(-4.35,-1.98,7.74,7.98,1.58,1.69,'#ded3bd','#fff8e9','#ab9a83');
 line([P(-4.52,3.5,7.78),P(-1.82,3.5,7.78)],'#826e5a',4);
 for(let i=0;i<6;i++){let x=-4.48+i*.093;face(x,x+.1,1.48,3.45,7.74,i%2?'#d4bba0':'#e7d5bd')}
 for(let i=0;i<6;i++){let x=-2.34+i*.093;face(x,x+.1,1.48,3.45,7.74,i%2?'#d4bba0':'#e7d5bd')}
 // Interior door (normal hinged timber door with handle).
 face(3.03,4.47,0,2.55,7.96,'#6f5a49');face(3.13,4.37,.025,2.44,7.94,'#bd9875','#84684f');
 face(3.23,4.27,.20,2.24,7.93,'#c4a17e','#a37a58');
 face(3.31,4.19,1.4,2.15,7.92,'#d1b191','#a37a58');
 face(3.31,4.19,.30,1.29,7.92,'#c4a17e','#a37a58');
 const knob=P(3.32,1.08,7.89);c.fillStyle='#947746';c.beginPath();c.arc(...knob,5,0,Math.PI*2);c.fill();
 target('city',3.03,4.47,0,2.55,7.92,4);
 // Framed graphic above the desk.
 face(-.58,1.45,2.48,3.37,7.97,'#8b725c');face(-.51,1.38,2.55,3.3,7.95,'#e7d8bd');
 face(-.40,1.27,2.65,3.20,7.94,'#596d85');const poster=P(.435,2.92,7.92);c.fillStyle='#f5e7bd';c.textAlign='center';c.font='bold 13px system-ui';c.fillText('M@STER BEAT',...poster);
 // Rug and soft floor shadows.
 flat(-1.8,2.8,1.1,5.7,.018,'#8c7762');flat(-1.72,2.72,1.19,5.61,.02,'#e0c7a7');flat(-1.52,2.52,1.4,5.4,.022,'#d7b99a');flat(-1.42,2.42,1.5,5.3,.024,'#e2ccb1');
 shade(-4,-2.05,3.05,7.55);shade(-.7,2.25,6.05,7.8);
 // Bed flush to the left back wall; timber legs, frame, mattress, linen and pillows.
 box(-4.12,-2.05,7.27,7.55,.08,1.18,'#ac815c','#d1ad85','#795b43');
 for(const x of [-4.03,-2.23])for(const z of [3.12,7.0])box(x,x+.13,z,z+.15,0,.31,'#927251','#b89773','#77583d');
 box(-4.1,-2.06,3.06,7.28,.29,.51,'#ae815b','#c7a079','#79583b');
 box(-4.04,-2.12,3.11,7.23,.51,.75,'#e8e2d9','#fff9ed','#c8c0b3','#bcb4a6');
 box(-3.84,-2.32,6.35,7.08,.75,.90,'#e2ddd3','#fdf9f1','#d0c6b9','#ccc4b5');
 box(-4.02,-2.14,3.15,6.35,.67,.81,'#668f9b','#8cb1be','#587e8b','#688b94');
 flat(-4.00,-2.16,5.98,6.35,.827,'#cee0df');for(let z=3.55;z<5.95;z+=.62)line([P(-3.98,.826,z),P(-2.18,.826,z)],'#729ba9',1);
 // Back-wall work desk, drawers and PC. Screen and keyboard are on the same desktop.
 for(const x of [-.68,2.06])box(x,x+.12,6.25,6.4,0,.91,'#9f764f','#c39b71','#795a3d');
 box(1.39,2.16,6.32,7.62,.06,.85,'#ba9169','#cda77e','#8f694b');
 for(let h=.25;h<.8;h+=.24){face(1.43,2.12,h-.15,h+.05,6.315,'#cca37b','#967453');line([P(1.68,h-.055,6.30),P(1.88,h-.055,6.30)],'#6a5745',3)}
 box(-.78,2.25,6.12,7.68,.83,.98,'#b48b62','#ddbd96','#8b694c');
 // Monitor with a simple desktop display, not a decorative emblem.
 box(.58,1.18,6.79,7.19,.98,1.04,'#4b5155','#666e72','#30383c');
 box(.78,.98,6.96,7.13,1.04,1.31,'#52585d','#70767b','#30383c');
 box(.06,1.69,6.91,7.11,1.26,2.22,'#34393e','#61686b','#252b2f');
 face(.14,1.61,1.35,2.13,6.90,'#143b55');face(.19,1.56,1.40,1.98,6.89,'#547b91');
 for(let i=0;i<4;i++)face(.29,.97+(i%2)*.32,1.48+i*.10,1.51+i*.10,6.88,'#a5ccd9');
 box(.19,1.46,6.27,6.59,.98,1.025,'#45494a','#6b7173','#30363a');for(let x=.25;x<1.4;x+=.12)line([P(x,1.028,6.30),P(x,1.028,6.55)],'#3b4143',1);
 box(1.67,1.91,6.30,6.56,.98,1.04,'#4d5152','#7a8082','#383d3e');
 target('home-ranking',.02,1.73,1.20,2.26,6.88,6);
 // Chair facing the desk; seat and rear backrest on actual legs.
 shade(.06,1.34,4.55,5.70);
 for(const x of [.15,1.15])for(const z of [4.68,5.58])box(x,x+.09,z,z+.09,0,.5,'#82694f','#b49873','#64513e');
 box(.06,1.35,4.58,5.72,.47,.62,'#647d83','#90a8a7','#50676e');
 box(.10,1.31,4.58,4.74,.62,1.18,'#799397','#a2b8b6','#587378');
 // Independent bedside cabinet and the notebook used for the name change.
 shade(-1.77,-.70,3.1,4.17);
 box(-1.77,-.70,3.13,4.17,.05,.73,'#ae855e','#d5b08b','#846447');
 face(-1.69,-.78,.20,.52,3.12,'#c59b72','#967451');line([P(-1.35,.37,3.11),P(-1.12,.37,3.11)],'#66513b',3);
 box(-1.6,-.89,3.35,3.96,.73,.80,'#c0b39e','#6b5778','#4a4057');
 flat(-1.5,-.99,3.46,3.84,.804,'#f0e4ce');line([P(-1.47,.808,3.66),P(-1.01,.808,3.66)],'#aa9687',1);
 target('rename',-1.68,-.83,.67,.865,3.35,8);
 // Shredder on the floor to the right, separated from the door and desktop.
 shade(3.13,4.02,2.94,3.94);
 box(3.13,4.02,2.98,3.90,0,.72,'#6a7074','#a3a8a9','#4b5054','#4d5356');
 box(3.10,4.05,2.95,3.93,.70,.79,'#656c70','#b8bec0','#4b5054');
 flat(3.23,3.92,3.30,3.44,.795,'#30363b');
 face(3.40,3.72,.78,1.12,3.37,'#f8f4e7','#d6d1c7');
 face(3.22,3.94,.14,.56,2.97,'#777f83','#51575b');
 target('memory-reset',3.08,4.06,0,1.12,2.95,5);
}
function home(){
 view(`<section class="home-room natural-room" aria-label="プロデューサーの自室">
  <div class="room-title">MY ROOM <small id="room-owner"></small></div>
  <div class="natural-room-scene">
   <canvas id="producer-room-art" width="1000" height="640" aria-hidden="true"></canvas>
   <button class="room-hotspot" id="home-ranking" aria-label="パソコン：楽曲別ランキング"><span>楽曲別ランキング</span></button>
   <button class="room-hotspot" id="rename" aria-label="手帳：名前を変更"><span>名前を変更</span></button>
   <button class="room-hotspot" id="city" aria-label="部屋のドア：街へ戻る"><span>街へ戻る</span></button>
   <button class="room-hotspot" id="memory-reset" aria-label="シュレッダー：記憶を消去する"><span>記憶を消去する</span></button>
  </div><div class="room-hint">WASD / J・K 選択　L 決定　I 戻る</div></section>`);
 drawProducerRoom($('#producer-room-art'));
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
   if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||menuTextEntry(e))return;
   const k=e.key.toLowerCase();
   if(['j','k','l','arrowleft','arrowright','w','a','s','d'].includes(k)){
     e.preventDefault();e.stopImmediatePropagation();
     if(k==='j'||k==='arrowleft')select(focus<0?0:focus-1);
     else if(k==='k'||k==='arrowright')select(focus<0?0:focus+1);
     else if(MENU_DIRECTIONS[k]){const buttons=ids.map(id=>$('#'+id));const next=spatialChoice(buttons,buttons[focus],k);select(buttons.indexOf(next))}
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
   save={name:'',character:'ayumu',records:[]};selected=0;activeSong=null;songSelectState=null;officialDrafts=Object.create(null);officialFileHandle=null;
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
async function homeRanking(){
 view(`<section class="panel ranking-panel" aria-label="楽曲別ランキング">
  <div class="ranking-heading"><button type="button" class="alt" id="back-home" aria-label="自宅へ戻る">← 戻る</button><h2>楽曲別ランキング</h2></div>
  <div class="ranking-scroll" tabindex="0" aria-label="楽曲別スコア一覧">
   <p class="muted">公式提供楽曲のみ対象。現在はこの端末の自己ベストを表示しています。オンライン公開ランキングは未実装です。</p>
   <div id="ranking-list" aria-live="polite">読み込み中…</div>
  </div>
 </section>`);
 const root=$('#ranking-list');
 $('#back-home').onclick=home;
 // Keep the navigation usable even while the official catalog is loading.
 try{
  await loadOfficialEdits();
  if(!root.isConnected)return;
  const official=officialCatalog();
  root.textContent='';
  for(const song of official){
   const box=document.createElement('div');box.className='ranking-song';
   const h=document.createElement('h3');h.textContent=song.title;box.append(h);
   for(const difficulty of song.id==='tutorial'?['HARD','MASTER','ULTIMATE']:['HARD','MASTER']){
    const best=save.records.filter(r=>r.song===song.id&&r.difficulty===difficulty).sort((a,b)=>b.score-a.score)[0];
    const line=document.createElement('p');line.textContent=`${difficulty}　${best?best.score.toLocaleString()+' SCORE / '+(best.cleared?'CLEAR':'FAILED'):'記録なし'}`;box.append(line);
   }
   root.append(box);
  }
  if(!official.length)root.textContent='対象楽曲がありません。';
 }catch{
  if(root.isConnected)root.textContent='ランキングを読み込めませんでした。自宅へ戻って再度お試しください。';
 }
}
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
let officialEdits=Object.create(null),officialDrafts=Object.create(null),officialBackup=Object.create(null),officialDiskSignature=null;
let officialRecovered=false;
const OFFICIAL_PENDING_ID='__official_saved_pending__';
const OFFICIAL_HANDLE_ID='__official_file_handle__:'+location.pathname;
let officialFileHandle=null;
async function forgetOfficialFileHandle(){
 officialFileHandle=null;
 try{await deleteSong(OFFICIAL_HANDLE_ID)}catch{}
}
async function rememberOfficialFileHandle(handle){
 officialFileHandle=handle;
 try{await putSong({id:OFFICIAL_HANDLE_ID,kind:'internal',handle})}catch{}
}

const OFFICIAL_RESUME_KEY='masterbeat_official_save_resume_v1';
function clearOfficialResume(){try{sessionStorage.removeItem(OFFICIAL_RESUME_KEY)}catch{}}
function rememberOfficialResume(data){try{sessionStorage.setItem(OFFICIAL_RESUME_KEY,JSON.stringify({...data,at:Date.now()}))}catch{}}
async function restoreOfficialEditorAfterReload(){
 let resume=null;
 try{resume=JSON.parse(sessionStorage.getItem(OFFICIAL_RESUME_KEY)||'null')}catch{}
 clearOfficialResume();
 if(!LOCAL_OFFICIAL_EDITOR||!resume||Date.now()-resume.at>30000||performance.getEntriesByType('navigation')[0]?.type!=='reload'||!officialBase(resume.id)||!['HARD','MASTER'].includes(resume.difficulty)){title();return}
 await loadOfficialEdits();
 if(officialDiskSignature!==resume.signature){title();return}
 await openEditor(officialDifficulty(resume.id,resume.difficulty),resume);
 notify('保存しました。');
}

function officialFileSignature(data){const raw=JSON.stringify(data);let h=2166136261;for(let i=0;i<raw.length;i++)h=Math.imul(h^raw.charCodeAt(i),16777619);return raw.length+':'+(h>>>0).toString(16)}
function officialBase(id){return OFFICIAL_BASE.find(song=>song.id===id)}
function validOfficialCover(url){return typeof url==='string'&&/^data:image\/[a-z0-9.+-]+;base64,[a-z0-9+/=]+$/i.test(url)}
function cleanOfficialData(data){
 if(!data||data.format!==OFFICIAL_FORMAT||!data.songs||typeof data.songs!=='object')throw Error('公式譜面ファイルではありません');
 const out=Object.create(null);
 for(const base of OFFICIAL_BASE){const meta=data.songs[base.id]?.meta;if(meta&&typeof meta==='object'){(out[base.id]??=Object.create(null)).meta={title:String(meta.title??base.title).slice(0,70).trim()||base.title,artist:String(meta.artist??base.artist??'').slice(0,70).trim(),...(typeof meta.preview==='number'&&Number.isFinite(meta.preview)&&meta.preview>=0?{preview:meta.preview}:{}),...(validOfficialCover(meta.coverUrl)?{coverUrl:meta.coverUrl}:{})}}}
 for(const base of OFFICIAL_BASE)for(const difficulty of ['HARD','MASTER']){
  const chart=data.songs[base.id]?.[difficulty];if(!chart)continue;
  if(!Array.isArray(chart.notes)||chart.notes.length>30000||!Number.isFinite(chart.bpm)||chart.bpm<1||chart.bpm>320)throw Error('譜面形式に問題があります');
  const start=Number(chart.chartStart)||0,end=chart.chartEnd===null?null:Number(chart.chartEnd);
  if(start<0||!Number.isFinite(start)||(end!==null&&(!Number.isFinite(end)||end<=start)))throw Error('譜面の再生範囲が不正です');
  const notes=chart.notes.map(n=>{
   if(!Number.isFinite(n.t)||n.t<0||!Array.isArray(n.l)||!n.l.length||n.l.length>4||new Set(n.l).size!==n.l.length||!n.l.every(l=>Number.isInteger(l)&&l>=0&&l<4))throw Error('ノーツが不正です');
   const duration=n.type==='hold'?Number(n.duration)||0:0;
   if(duration<0||!Number.isFinite(duration)||(end!==null&&n.t+duration>end-start+.0001))throw Error('譜面範囲外のノーツがあります');
   if(n.type==='hold'&&duration<=0)throw Error('長押し時間が不正です');
   return {t:n.t,l:[...n.l],type:duration>0?'hold':n.l.length>1?'double':'tap',...(duration>0?{duration}:{})};
  }).sort((a,b)=>a.t-b.t);
  (out[base.id]??=Object.create(null))[difficulty]={bpm:normalizeBpm(chart.bpm),chartStart:start,chartEnd:end,timeSignatures:signatureEvents(chart),tempoChanges:tempoEvents(chart).slice(1),notes};
 }
 return out;
}
async function loadOfficialEdits(){
 let diskLoaded=false;try{const r=await fetch(OFFICIAL_FILE,{cache:'no-store'});if(!r.ok)throw Error('公式譜面ファイルがありません');officialEdits=cleanOfficialData(await r.json());officialDiskSignature=officialFileSignature(officialEdits);diskLoaded=true}catch{officialEdits=Object.create(null);officialDiskSignature=null}
 if(LOCAL_OFFICIAL_EDITOR)try{
  try{const savedHandle=(await getSong(OFFICIAL_HANDLE_ID))?.handle;if(savedHandle?.kind==='file'&&savedHandle.name==='official-charts.json')officialFileHandle=savedHandle}catch{}
  const pending=await getSong(OFFICIAL_PENDING_ID);
  officialDrafts=Object.create(null);officialRecovered=false;
  if(pending?.data){
   officialBackup=cleanOfficialData(pending.data);
   if(!diskLoaded||!Object.keys(officialEdits).length||pending.base===officialDiskSignature){
    officialDrafts=officialBackup;
    officialRecovered=Object.keys(officialBackup).length>0&&(!diskLoaded||!Object.keys(officialEdits).length);
   }
   // A different repository revision never deletes the previously saved backup.
  }else if(diskLoaded&&Object.keys(officialEdits).length){
   officialBackup=officialEdits;
   await putSong({id:OFFICIAL_PENDING_ID,kind:'internal',base:officialDiskSignature,data:{format:OFFICIAL_FORMAT,songs:officialEdits}});
  }
 }catch{/* Keep already-saved in-memory edits if local storage is unavailable. */}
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
  for(const [d,v] of Object.entries(edits[base.id]||{}))if(d==='HARD'||d==='MASTER')charts[d]=v.notes;
  if(base.id==='tutorial'&&charts.HARD)charts.ULTIMATE=charts.HARD;
  return {...base,...edits[base.id]?.meta,charts};
 });
}
function officialDifficulty(id,difficulty){
 if(difficulty==='ULTIMATE'){
  if(id!=='tutorial')return null;
  const hard=officialDifficulty(id,'HARD');
  return hard?{...hard,difficulty:'ULTIMATE',ultimateMotion:true}:null;
 }
 const base=officialBase(id);if(!base)return null;
 const override=currentOfficialEdits()[id]?.[difficulty];
 const notes=override?.notes??base.charts?.[difficulty]??((base.difficulty||'HARD')===difficulty?base.notes:[])??[];
 return {...base,...currentOfficialEdits()[id]?.meta,...override,difficulty,notes:notes.map(n=>({...n,l:[...n.l]})),chartStart:override?.chartStart??base.chartStart??0,chartEnd:override?override.chartEnd:(base.chartEnd??((base.chartStart||0)+base.duration))};
}
function canEditSong(song){return !!song&&(song.kind==='user'&&!officialBase(song.id)||LOCAL_OFFICIAL_EDITOR&&!!officialBase(song.id))}
function openOfficialDifficulty(song){
 if(!LOCAL_OFFICIAL_EDITOR||!officialBase(song.id))return;
 const difficulty=song.charts?.HARD?'HARD':Object.keys(song.charts||{})[0]||'HARD';
 openEditor(officialDifficulty(song.id,difficulty));
}
function downloadOfficialFile(text,name='official-charts.json'){
 const url=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);
}
async function saveOfficialChart(song,otherDrafts={},changedDifficulties=null,resume=null){
 if(!LOCAL_OFFICIAL_EDITOR||!officialBase(song.id)||!['HARD','MASTER'].includes(song.difficulty))throw Error('公式曲の編集は開発用のローカル環境に限られます');
 const patches={meta:{title:song.title,artist:song.artist,preview:song.preview,...(validOfficialCover(song.coverUrl)?{coverUrl:song.coverUrl}:{})}};
 for(const [difficulty,chart] of Object.entries({...otherDrafts,[song.difficulty]:song})){
  if(!['HARD','MASTER'].includes(difficulty)||changedDifficulties&&!changedDifficulties.has(difficulty))continue;
  patches[difficulty]={bpm:chart.bpm,chartStart:chart.chartStart,chartEnd:chart.chartEnd,timeSignatures:chart.timeSignatures,tempoChanges:chart.tempoChanges||[],notes:chart.notes};
 }
 const own=cleanOfficialData({format:OFFICIAL_FORMAT,songs:{[song.id]:patches}})[song.id];
 let fileData=currentOfficialEdits(),handle=null;
 const types=[{description:'公式譜面ファイル',accept:{'application/json':['.json']}}];
 if(typeof window.showSaveFilePicker==='function'){
  if(officialFileHandle){
   const opts={mode:'readwrite'};
   const permission=await officialFileHandle.queryPermission(opts);
   if(permission!=='granted'&&await officialFileHandle.requestPermission(opts)!=='granted')throw Error('保存先への書き込みが許可されていません。「保存先を変更」で再設定できます。');
   handle=officialFileHandle;
  }else handle=await window.showSaveFilePicker({id:'masterbeat-official-charts',suggestedName:'official-charts.json',types});
 }
 if(handle){
  if(handle.name!=='official-charts.json')throw Error('assets/official-charts.json を選んでください');
  let raw;
  try{raw=await (await handle.getFile()).text()}catch{throw Error('保存先を読み込めません。「保存先を変更」で再設定してください。')}
  const diskData=raw.trim()?cleanOfficialData(JSON.parse(raw)):Object.create(null);
  if((Object.keys(diskData).length||handle===officialFileHandle&&officialDiskSignature!==null)&&officialFileSignature(diskData)!==officialDiskSignature)throw Error('公式譜面ファイルが読み込み時と異なります。保存先を確認するか、ページを再読み込みしてから保存してください');
  fileData=Object.keys(diskData).length?diskData:currentOfficialEdits();
  for(const [id,entry] of Object.entries(officialDrafts))fileData[id]={...fileData[id],...entry};
 }
 fileData[song.id]={...fileData[song.id],...own};
 fileData=cleanOfficialData({format:OFFICIAL_FORMAT,songs:fileData});
 const output=JSON.stringify({format:OFFICIAL_FORMAT,songs:fileData},null,2);
 if(handle){
  await rememberOfficialFileHandle(handle);
  const writer=await handle.createWritable();
  try{
   await writer.write(output);
   // Live Server may reload as soon as the file is committed. Restore the same editor only
   // if the on-disk content matches this save, rather than restoring a stale draft.
   if(resume)rememberOfficialResume({...resume,signature:officialFileSignature(fileData)});
   await writer.close();
  }catch(e){clearOfficialResume();try{await writer.abort()}catch{}throw e}
 }
 else downloadOfficialFile(output);
 officialDrafts=fileData;
 officialEdits=fileData;officialBackup=fileData;officialRecovered=false;
 if(handle)officialDiskSignature=officialFileSignature(fileData);
 // Keep a durable local copy of explicitly saved edits, even when the repository
 // file changes. The repository file remains authoritative when nonempty and newer.
 try{await putSong({id:OFFICIAL_PENDING_ID,kind:'internal',base:officialDiskSignature,data:{format:OFFICIAL_FORMAT,songs:fileData}})}catch{}
 return !!handle;
}

function openSongs(){if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{const r=indexedDB.open(DB_NAME,1);r.onupgradeneeded=()=>r.result.createObjectStore('songs',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});return dbPromise}
async function songStore(mode,fn){const db=await openSongs();return new Promise((resolve,reject)=>{const tx=db.transaction('songs',mode),st=tx.objectStore('songs');const request=fn(st);let result;request.onsuccess=()=>{result=request.result};request.onerror=()=>reject(request.error);tx.oncomplete=()=>resolve(result);tx.onabort=()=>reject(tx.error||Error('保存が中断されました'));tx.onerror=()=>reject(tx.error||request.error)})}
const getSongs=()=>songStore('readonly',st=>st.getAll());
const getSong=id=>songStore('readonly',st=>st.get(id));
const putSong=song=>songStore('readwrite',st=>st.put(song));
const deleteSong=id=>songStore('readwrite',st=>st.delete(id));
let previewState=null;
function stopPreview(){previewState=null;if(previewAudio){disposeMedia(previewAudio);previewAudio.onloadedmetadata=null;previewAudio.onended=null;previewAudio.pause();previewAudio.removeAttribute('src');previewAudio.load();previewAudio=null}if(previewURL){URL.revokeObjectURL(previewURL);previewURL=null}}
function stopSongAudio(){if(songAudio){const el=songAudio;songAudio=null;cancelFade(el);mediaVolume(el,0);el.pause();disposeMedia(el);el.removeAttribute('src');el.load()}if(songURL){URL.revokeObjectURL(songURL);songURL=null}}
function stopEditorAudio(){editorState?.cleanup?.();if(editorAudio){disposeMedia(editorAudio);editorAudio.pause();editorAudio.src='';editorAudio=null}if(editorURL){URL.revokeObjectURL(editorURL);editorURL=null}editorState=null}
function coverUrl(song){if(song.coverBlob)return URL.createObjectURL(song.coverBlob);return null}
function songTile(song){const el=document.createElement('button');el.type='button';el.className='song-tile';el.dataset.songId=song.id;el.classList.add(song.kind==='user'?'song-user':'song-official');const cover=document.createElement('div');cover.className='song-cover';if(song.coverBlob||song.coverUrl){const u=song.coverBlob?coverUrl(song):song.coverUrl;cover.style.backgroundImage=`url("${u}")`;if(song.coverBlob)el._coverURL=u}else{cover.textContent=song.coverTheme?song.title:song.kind==='tutorial'?'MB':'♫';cover.classList.add('song-cover-default');if(song.coverTheme){cover.classList.add('official-text-cover');cover.style.backgroundImage='linear-gradient(135deg,'+song.coverTheme+')'}}const title=document.createElement('strong');title.textContent=song.title;const artist=document.createElement('small');artist.className='song-artist';artist.textContent=String(song.artist||'').trim()||'不明';const bpm=document.createElement('small');bpm.className='song-bpm';bpm.textContent='BPM '+song.bpm;const flag=document.createElement('span');flag.className='song-origin';flag.textContent=song.kind==='user'?'PLAYER ORIGINAL':'OFFICIAL';el.append(cover,flag,title,artist,bpm);return el}
let songSelectState=null;
// Session-only option, explicitly OFF on every fresh game load.
let autoPlaySelected=false;
// Start the same media element during the venue-entry gesture, before loading
// the saved catalog. Reuse it for subsequent previews (important on mobile Safari).
function playPreview(song,{prime=false}={}){
 if(!song?.audioBlob&&!song?.audioUrl){stopPreview();return}
 const previous=previewState;
 let el=previewAudio;
 const same=!!el&&previous?.id===song.id&&previous.blob===song.audioBlob&&previous.url===song.audioUrl;
 if(!el){el=previewAudio=new Audio();el.preload='auto';el.playsInline=true}
 if(!same){
  cancelFade(el);mediaVolume(el,0);el.pause();
  if(previewURL){URL.revokeObjectURL(previewURL);previewURL=null}
  previewURL=song.audioBlob?URL.createObjectURL(song.audioBlob):null;
  el.src=previewURL||song.audioUrl;
 }
 const start=Math.max(0,Number(song.preview)||0);
 const state=previewState={id:song.id,blob:song.audioBlob,url:song.audioUrl,el,prime,blocked:false,start};
 try{audio()}catch{}
 prepareMedia(el,el.src);cancelFade(el);mediaVolume(el,0);applySongNormalization(el,song);
 const current=()=>previewState===state&&previewAudio===el;
 const seek=()=>{if(current())try{el.currentTime=Number.isFinite(el.duration)?Math.min(start,Math.max(0,el.duration-.1)):start}catch{}};
 el.onloadedmetadata=seek;
 if(el.readyState>=1)seek();
 el.onended=()=>{if(!current())return;seek();if(el.paused)el.play().catch(()=>{if(current())state.blocked=true})};
 function attempt(){
  if(!current())return;state.blocked=false;
  try{audio()}catch{}
  const promise=el.play();
  Promise.resolve(promise).then(()=>{if(current()&&!state.prime)fadeIn(el,songVolume,900,2.4)}).catch(()=>{if(current())state.blocked=true});
 }
 state.attempt=attempt;attempt();
}
// Recover only the currently-owned non-live music on a foreground return.
// Safari can pause the element, interrupt the Web Audio context, or leave a
// cancelled fade at zero. Never load another source or seek a running track.
let nonLiveRecovery=null;
function currentNonLiveMusic(){
 if(game||liveEntry||editorAudio)return null;
 if(townBgm)return {el:townBgm,owner:townBgm,target:()=>volumes.fieldBgm/100};
 if(previewAudio&&previewState&&!previewState.prime&&
    (screen.querySelector('.song-screen')||screen.querySelector('.settings-panel')))
  return {el:previewAudio,owner:previewState,target:songVolume};
 return null;
}
function rememberNonLiveMusic(){
 const music=currentNonLiveMusic();
 nonLiveRecovery=music?{...music,interrupted:true,playPending:null,resumePending:null,gestureAt:-Infinity}:null;
}
function recoverNonLiveMusic(trusted=false){
 if(document.hidden)return false;
 const music=currentNonLiveMusic();
 if(!music){nonLiveRecovery=null;return false}
 const {el,owner,target}=music;
 const ac=mediaGains.has(el)?ctxAudio:null;
 const contextNeedsResume=()=>!!ac&&ac.state!=='running'&&ac.state!=='closed';
 const needsRecovery=()=>el.paused||el.ended||owner===previewState&&owner.blocked||contextNeedsResume();
 let state=nonLiveRecovery;
 if(!state||state.owner!==owner||state.el!==el){
  // An ordinary trusted interaction is not a return event. Retain the
  // pre-existing initial-preview retry unless a return recovery is pending.
  if(trusted){nonLiveRecovery=null;return false}
  if(!needsRecovery()){nonLiveRecovery=null;return false}
  state=nonLiveRecovery={...music,interrupted:true,playPending:null,resumePending:null,gestureAt:-Infinity};
 }
 const current=()=>{const active=currentNonLiveMusic();return !document.hidden&&nonLiveRecovery===state&&active?.owner===owner&&active?.el===el};
 const finish=()=>{if(!current())return;if(!state.playPending&&!state.resumePending&&!el.paused&&!el.ended&&(!ac||ac.state==='running'||ac.state==='closed')){
   if(owner===previewState)owner.blocked=false;
   nonLiveRecovery=null;
 }};
 // A trusted input must be able to retry a previously blocked/pending Safari
 // promise. Coalesce pointerup/click into one retry and automatic return events
 // into one in-flight operation per existing element.
 const allowRetry=trusted&&performance.now()-state.gestureAt>180;
 if(allowRetry)state.gestureAt=performance.now();
 if(state.interrupted){
  state.interrupted=false;cancelFade(el);mediaVolume(el,target());
 }
 if(contextNeedsResume()&&(!state.resumePending||allowRetry)){
  const token=state.resumePending={};
  try{Promise.resolve(ac.resume()).then(()=>{if(current()&&state.resumePending===token){state.resumePending=null;finish()}},()=>{if(current()&&state.resumePending===token)state.resumePending=null})}
  catch{if(current()&&state.resumePending===token)state.resumePending=null}
 }
 if((el.paused||el.ended||allowRetry&&state.playPending)&&(!state.playPending||allowRetry)){
  const token=state.playPending={};
  // Natural completion retains the existing demo loop start; interruption
  // of an unfinished track preserves its currentTime exactly.
  if(el.ended&&owner===previewState){try{el.currentTime=Number.isFinite(el.duration)?Math.min(owner.start,Math.max(0,el.duration-.1)):owner.start}catch{}}
  try{Promise.resolve(el.play()).then(()=>{if(current()&&state.playPending===token){state.playPending=null;finish()}},()=>{if(current()&&state.playPending===token){state.playPending=null;if(owner===previewState)owner.blocked=true}})}
  catch{if(current()&&state.playPending===token){state.playPending=null;if(owner===previewState)owner.blocked=true}}
 }
 finish();return true;
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)rememberNonLiveMusic();else recoverNonLiveMusic()});
window.addEventListener('pagehide',rememberNonLiveMusic);
window.addEventListener('blur',rememberNonLiveMusic);
window.addEventListener('pageshow',()=>recoverNonLiveMusic());
window.addEventListener('focus',()=>recoverNonLiveMusic());
// A user activation is the fallback only when automatic foreground recovery
// fails. Preserve the existing initial-preview retry for a blocked first play.
for(const event of ['pointerup','click','keydown'])document.addEventListener(event,e=>{
 if(!e.isTrusted)return;
 if(recoverNonLiveMusic(true))return;
 if(previewState?.blocked&&!previewState.prime&&screen.querySelector('.song-screen'))previewState.attempt();
},true);
async function musicSelect(restore=null){
 const returning=!!restore?.songId;if(!returning)stopPreview();stopEditorAudio();activeSong=null;
 view(`<section class="song-screen"><div class="song-top"><div class="song-heading-row"><h2>MUSIC SELECT</h2><div class="song-top-actions"><button id="song-autoplay" class="alt" type="button" aria-pressed="${autoPlaySelected}" title="オートプレイの結果はランキングや自己ベストに保存しません">AUTO: ${autoPlaySelected?'ON':'OFF'}</button><button id="song-settings" class="alt">⚙ 設定</button><button id="back-city" class="alt">街へ戻る</button></div></div><div class="song-help"><p>PC：WASD/J・K 移動　L 決定　I 戻る</p><p>スマホ：左右スライドで楽曲移動・タップで選択</p></div></div><div class="song-rail" id="song-rail" tabindex="0" aria-label="楽曲一覧"></div><div class="difficulty-pick song-difficulties" id="song-difficulties" hidden><button id="diff-hard" type="button">HARD</button><button id="diff-master" type="button">MASTER</button><button id="diff-ultimate" class="ultimate-choice" type="button" hidden>ULTIMATE</button></div><div class="song-info"><div class="song-selection"><div id="song-detail">ランク — / スコア —</div><p id="difficulty-hint" hidden></p></div><div class="actions"><button id="song-editor" class="alt">＋ 楽曲を追加する</button><button id="song-edit" class="alt" hidden>譜面を編集</button></div></div></section>`);
 const page=screen.querySelector('.song-screen');
 const autoToggle=$('#song-autoplay');
 autoToggle.onclick=()=>{
  autoPlaySelected=!autoPlaySelected;
  autoToggle.textContent='AUTO: '+(autoPlaySelected?'ON':'OFF');
  autoToggle.setAttribute('aria-pressed',String(autoPlaySelected));
 };
 if(!previewAudio){
  const initial=officialCatalog().find(song=>song.id===restore?.songId)||officialCatalog()[0];
  if(initial)playPreview(initial,{prime:true});
 }
 $('#back-city').onclick=()=>{songSelectState=null;stopPreview();city()};
 await loadOfficialEdits();let songs=officialCatalog();
 try{songs.push(...(await getSongs()).filter(x=>x.id!=='__tutorial_audio__'&&x.kind==='user'&&!officialBase(x.id)))}catch{notify('保存した楽曲を読み込めませんでした')}
 if(!page.isConnected)return;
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
  for(const d of ['HARD','MASTER','ULTIMATE']){
   const button=$('#diff-'+d.toLowerCase());button.disabled=!available(activeSong).includes(d);
   if(d==='ULTIMATE')button.hidden=button.disabled;
  }
  const first=available(activeSong).includes('HARD')?'HARD':available(activeSong)[0];
  $('#diff-'+first.toLowerCase()).focus({preventScroll:true});
 }
 function launch(d){
  if(!activeSong||!available(activeSong).includes(d))return;
  const song=officialBase(activeSong.id)?officialDifficulty(activeSong.id,d):{...activeSong,difficulty:d,notes:activeSong.charts?.[d]||activeSong.notes||CHART};
  songSelectState=null;stopPreview();startGame(song,autoPlaySelected);
 }
 songs.forEach((song,i)=>{
  const tile=songTile(song);rail.append(tile);
  tile.addEventListener('focus',()=>{if(songSelectState&&!songSelectState.difficultyOpen&&songSelectState.index!==i)highlight(i)});
  tile.addEventListener('click',()=>{if(songSelectState?.index!==i)highlight(i);else openDifficulty()});
 });
 songSelectState.cancelDifficulty=()=>{
  if(!songSelectState?.difficultyOpen)return;
  songSelectState.difficultyOpen=false;
  $('#song-difficulties').hidden=true;$('#difficulty-hint').hidden=true;
  rail.children[songSelectState.index]?.focus({preventScroll:true});
 };
 $('#diff-hard').onclick=()=>launch('HARD');$('#diff-master').onclick=()=>launch('MASTER');$('#diff-ultimate').onclick=()=>launch('ULTIMATE');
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
 highlight(Math.max(0,idx),idx>=0&&!!previewAudio&&!previewState?.prime&&previewState?.id===songs[idx]?.id);
 if(idx>=0&&restore.difficultyOpen)openDifficulty();
}
function volumeRow(key,label){return `<div class="setting-row"><label for="${key}-slider">${label}</label><input id="${key}-slider" type="range" min="0" max="100" step="1" value="${volumes[key]}"><output id="${key}-value">${volumes[key]}%</output></div>`}
function bindVolume(key){const slider=$('#'+key+'-slider'),output=$('#'+key+'-value');const update=n=>{volumes[key]=Math.max(0,Math.min(100,Number(n)));slider.value=String(volumes[key]);output.textContent=volumes[key]+'%';if(key==='fieldBgm')updateFieldVolume();else if(key==='playBgm')updateSongVolume();savePlaySettings()};slider.oninput=()=>update(slider.value);if(key.endsWith('Se'))slider.onchange=()=>{if(key==='fieldSe')fieldSound();else playHitSample()};return update}
function settingsScreen(restore){
 songSelectState=null;
 view(`<section class="panel settings-panel"><h2>プレイ設定</h2><div class="setting-rows"><div class="setting-row"><label for="timing-slider">判定タイミング</label><input id="timing-slider" type="range" min="-200" max="200" step="5" value="${timingOffsetMs}"><output id="timing-value" for="timing-slider">${timingOffsetMs>0?'+':''}${timingOffsetMs} ms</output></div><div class="setting-row"><label for="speed-slider">ノーツ速度</label><input id="speed-slider" type="range" min="0.5" max="2" step="0.1" value="${noteSpeed}"><output id="speed-value" for="speed-slider">×${noteSpeed.toFixed(1)}</output></div>${volumeRow('playBgm','楽曲BGM')}${volumeRow('playSe','プレイSE')}</div><div class="actions"><button id="timing-reset" class="alt">初期値に戻す</button><button id="settings-back">楽曲選択へ</button></div></section>`);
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
// Song selection: preserve track previews and handle navigation by area.
document.addEventListener('keydown',e=>{
 if(!songSelectState||e.altKey||e.ctrlKey||e.metaKey||menuTextEntry(e))return;
 const rawKey=e.key.toLowerCase(),key=rawKey==='arrowleft'?'j':rawKey==='arrowright'?'k':rawKey;
 if(!['j','k','l','w','a','s','d'].includes(key))return;
 e.preventDefault();e.stopImmediatePropagation();
 const st=songSelectState,tiles=[...document.querySelectorAll('#song-rail .song-tile')],tile=tiles[st.index],focused=document.activeElement;
 const horizontal=key==='j'||key==='k'||(['a','d'].includes(key)&&(!visibleButtons(screen).includes(focused)||focused?.closest('#song-rail')));
 if(e.repeat&&(st.difficultyOpen||!horizontal||performance.now()-(st.lastHorizontalMove||0)<105))return;
 if(horizontal)st.lastHorizontalMove=performance.now();
 if(st.difficultyOpen){
  const buttons=visibleButtons($('#song-difficulties'));if(!buttons.length)return;
  const i=buttons.indexOf(focused);
  if(key==='l')(i<0?buttons[0]:buttons[i]).click();
  else{const delta=['j','a','w'].includes(key)?-1:1;buttons[i<0?0:(i+delta+buttons.length)%buttons.length].focus({preventScroll:true})}
  return;
 }
 const actions=visibleButtons(screen).filter(b=>!b.closest('#song-rail')&&!b.closest('#song-difficulties'));
 const current=actions.includes(focused)?focused:tile;
 if(key==='l'){current?.click();return}
 if(key==='j'||key==='k'||((key==='a'||key==='d')&&current===tile)){
  const index=Math.max(0,Math.min(tiles.length-1,st.index+(['j','a'].includes(key)?-1:1)));
  tiles[index]?.focus({preventScroll:true});return;
 }
 const next=spatialChoice([tile,...actions].filter(Boolean),current,key);
 next?.focus({preventScroll:true});
},true);
// Rectangular phone fields extend their long axis while keeping round glyphs.
// Desktop and landscape retain their existing coordinates and key mapping.
const ORIGIN={x:300,y:300}, DIR=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([x,y])=>({x:x/Math.SQRT2,y:y/Math.SQRT2}));
const SQUARE_FIELD={wide:false,halfWidth:300};
function liveField(rect,wide=matchMedia('(orientation:landscape) and (pointer:coarse) and (max-height:600px)').matches,tall=matchMedia('(orientation:portrait) and (pointer:coarse) and (max-width:650px)').matches){
 if(wide&&rect.width>rect.height&&rect.height>0)return {wide:true,halfWidth:300*rect.width/rect.height};
 if(tall&&rect.height>rect.width&&rect.width>0)return {wide:false,tall:true,halfWidth:300,halfHeight:300*rect.height/rect.width};
 return SQUARE_FIELD;
}
const NEAR_DISTANCE=105,FAR_DISTANCE=350;
const ULTIMATE_RING_RADIUS=48,ULTIMATE_TOUCH_RADIUS=76,ULTIMATE_VISUAL_SCALE=ULTIMATE_RING_RADIUS/37;
function approachBeats(speed){return 8/speed}
function laneDistance(gap,travel){return NEAR_DISTANCE+Math.max(0,Math.min(1,gap/travel))*(FAR_DISTANCE-NEAR_DISTANCE)}
// First Sparkle ULTIMATE: original beat-space cues, now with each judgment
// target swinging inside its own quadrant as well as the bending approach track.
const ULTIMATE_CUES=[
 [0,0,0],[8,0,0],[24,.25,.30],[40,.5,.56],[56,.5,.68],
 [72,.25,.42],[88,0,.28],[104,-.25,.72],[120,-.5,.46],
 [136,0,.56],[152,.5,.73],[168,1,.38],[184,.75,.73],
 [200,.5,.43],[216,1,.67],[232,1.5,.55],[248,2,.36],[264,2,.1]
];
function ultimatePose(g,beat){
 if(!g.song.ultimateMotion)return null;
 const b=Math.max(0,beat);let i=0;
 while(i<ULTIMATE_CUES.length-2&&b>ULTIMATE_CUES[i+1][0])i++;
 const a=ULTIMATE_CUES[i],z=ULTIMATE_CUES[i+1];
 const u=Math.max(0,Math.min(1,(b-a[0])/(z[0]-a[0]))),e=u*u*u*(10+u*(-15+6*u));
 return {rotation:(a[1]+(z[1]-a[1])*e)*Math.PI*2,bend:a[2]+(z[2]-a[2])*e,phase:b*Math.PI/8};
}

function clampLane(n,a,b){return Math.max(a,Math.min(b,n))}
// C1 saturation: remain inside the angular sector while easing into its edges.
function softLaneAngle(n,a,b){
 const w=Math.min(.12,(b-a)*.24);
 if(w<=1e-8)return clampLane(n,a,b);
 if(n<=a-w)return a;
 if(n<a+w)return a+(n-a+w)**2/(4*w);
 if(n>=b+w)return b;
 if(n>b-w)return b-(b+w-n)**2/(4*w);
 return n;
}
function lanePoint(pose,l,distance,field=SQUARE_FIELD){
 const d=DIR[l],sx=Math.sign(d.x),sy=Math.sign(d.y);
 const u=clampLane((distance-NEAR_DISTANCE)/(FAR_DISTANCE-NEAR_DISTANCE),0,1);
 if(!pose){
  // All four targets share one centered square, independent of aspect ratio.
  // Only the outer endpoints stretch with the display to keep long approaches.
  const target=145/Math.SQRT2;
  const xEdge=field.halfWidth-(field.wide?34:40),yEdge=(field.halfHeight||300)-40;
  return {x:300+sx*(target+u*(xEdge-target)),y:300+sy*(target+u*(yEdge-target))};
 }
 const halfHeight=field.halfHeight||300;
 const near=165; // Fixed central radius; outer lane still fills its quadrant.
 // A ring stays completely on its side of BOTH dividing lines. Touch areas
 // are confined to the same quadrant (so they never compete across lanes).
 const ringMargin=56,ringLimit=Math.PI/4-Math.asin(ringMargin/near);
 const spin=.70*Math.sin(pose.rotation)+.21*pose.bend*Math.sin(pose.phase+l*Math.PI/2);
 const ringAngle=Math.PI/4+ringLimit*spin;
 // All lanes extend to their own outer corner, without clipping a note.
 // While the judgment target rotates, the path gradually curves outward;
 // a beat-synchronised S-wave is added with zero displacement at both ends.
 const xEdge=field.halfWidth-48,yEdge=halfHeight-53;
 const farR=Math.hypot(xEdge,yEdge)*.98;
 const r=near+u*(farR-near),corner=Math.atan2(yEdge,xEdge);
 const easing=u*u*(3-2*u);
 const wave=.32*pose.bend*Math.sin(2*Math.PI*u+pose.phase+l*Math.PI/2)*Math.sin(Math.PI*u)**2;
 const wanted=ringAngle+(corner-ringAngle)*easing+wave;
 // Enforce the full geometry, not just the center of the target:
 // ring/stroke/note extents remain in their own sector and on the field.
 const margin=ringMargin+u*8;
 const aMin=Math.max(Math.asin(Math.min(1,margin/r)),Math.acos(Math.min(1,xEdge/r)));
 const aMax=Math.min(Math.PI/2-Math.asin(Math.min(1,margin/r)),Math.asin(Math.min(1,yEdge/r)));
 const angle=softLaneAngle(wanted,aMin,aMax);
 return {x:300+sx*Math.cos(angle)*r,y:300+sy*Math.sin(angle)*r};
}
// Extend INITIAL heads only beyond the ordinary lane endpoint. The margin
// accounts for the entire gem and glow; rendering naturally clips to canvas.
const FIRST_ENTRY_MARGIN=70;
function firstIngressGeometry(pose,l,field=SQUARE_FIELD){
 const edge=lanePoint(pose,l,FAR_DISTANCE,field);
 const prev=lanePoint(pose,l,FAR_DISTANCE-.5,field);
 let dx=edge.x-prev.x,dy=edge.y-prev.y,len=Math.hypot(dx,dy);
 if(len<1e-8){dx=edge.x-300;dy=edge.y-300;len=Math.hypot(dx,dy)||1}
 const ux=dx/len,uy=dy/len,sx=Math.sign(edge.x-300),sy=Math.sign(edge.y-300);
 const xOut=sx*ux>1e-8?(field.halfWidth+FIRST_ENTRY_MARGIN-Math.abs(edge.x-300))/(sx*ux):Infinity;
 const yOut=sy*uy>1e-8?((field.halfHeight||300)+FIRST_ENTRY_MARGIN-Math.abs(edge.y-300))/(sy*uy):Infinity;
 const length=Math.min(xOut,yOut);
 return {edge,ux,uy,length,rate:len*(FAR_DISTANCE-NEAR_DISTANCE)/.5};
}
function firstIngressPoint(pose,l,gap,travel,extra,field=SQUARE_FIELD){
 if(gap<=travel||!(extra>0))return lanePoint(pose,l,laneDistance(gap,travel),field);
 const {edge,ux,uy,length,rate}=firstIngressGeometry(pose,l,field);
 const p=clampLane((gap-travel)/extra,0,1);
 // Cubic continuation joins the normal tangent with matching velocity
 // whenever the aspect allows, and always reaches fully offscreen at p=1.
 const m=clampLane(rate*extra/(travel*length),.05,2.5);
 const f=m*p+(2-2*m)*p*p+(m-1)*p*p*p;
 return {x:edge.x+ux*length*f,y:edge.y+uy*length*f};
}
function isInitialHead(g,n){return Number.isFinite(g.firstNoteTime)&&Math.abs(n.t-g.firstNoteTime)<=LINK_EPS}
function lanePath(c,pose,l,from,to,field=SQUARE_FIELD){
 const start=lanePoint(pose,l,from,field);c.moveTo(start.x,start.y);
 const n=pose?Math.max(1,Math.ceil(Math.abs(to-from)/4)):1;
 for(let i=1;i<=n;i++){const p=lanePoint(pose,l,from+(to-from)*i/n,field);c.lineTo(p.x,p.y)}
}
function quadrantLane(x,y){return x<300?(y<300?0:1):(y<300?3:2)}
function ultimateTouchLane(g,x,y){
 const pose=g.renderedLanePose??ultimatePose(g,beatAtTime(g.tempoMap,now()));
 const field=g.renderedField||SQUARE_FIELD;
 const lane=quadrantLane(x,y),p=lanePoint(pose,lane,NEAR_DISTANCE,field);
 return Math.hypot(x-p.x,y-p.y)<=ULTIMATE_TOUCH_RADIUS?lane:-1;
}
function canvasPoint(rect,field,clientX,clientY){
 return {x:300+(clientX-rect.left-rect.width/2)*field.halfWidth*2/rect.width,
         y:field.tall?300+(clientY-rect.top-rect.height/2)*field.halfHeight*2/rect.height:600*(clientY-rect.top)/rect.height};
}
const CHART=[{t:3,l:[0]},{t:4,l:[1]},{t:5,l:[2]},{t:6,l:[3]},{t:7,l:[0]},{t:8,l:[2]},{t:9,l:[1,3],type:'double'},{t:11,l:[0]},{t:12,l:[1]},{t:13,l:[2]},{t:14,l:[3]},{t:15,l:[0,2],type:'double'},{t:17,l:[1],type:'hold',duration:1.5},{t:20,l:[3],type:'hold',duration:1.5},{t:23,l:[0,3],type:'double'},{t:25,l:[1]},{t:26,l:[2]},{t:27,l:[0]},{t:28,l:[3]},{t:29,l:[1,2],type:'double'},{t:31,l:[0]},{t:32,l:[3]}];
const LINK_EPS=.001;
function chartLinks(notes){
 const sorted=[...notes].sort((a,b)=>a.t-b.t),groups=[],blue=new Set();
 let holds=[],i=0;
 while(i<sorted.length){
  const time=sorted[i].t,heads=[];
  while(i<sorted.length&&Math.abs(sorted[i].t-time)<=LINK_EPS)heads.push(sorted[i++]);
  holds=holds.filter(n=>n.t+n.duration>=time-LINK_EPS);
  const participants=[...heads,...holds.filter(n=>n.t<time-LINK_EPS)];
  const lanes=[...new Set(participants.map(n=>n.l))];
  if(lanes.length>1){for(const n of heads)if(n.type!=='hold'&&heads.some(p=>p.type!=='hold'&&p.l!==n.l))blue.add(n);groups.push({time,participants,lanes,heads})}
  holds.push(...heads.filter(n=>n.type==='hold'&&n.duration>0));
 }
 return {groups,blue};
}
function makeNotes(){const chart=activeSong?.notes||CHART;return chart.flatMap((ev,id)=>ev.l.map(l=>({id,l,t:ev.t,type:ev.type||'tap',duration:ev.duration||0,hit:false,miss:false,held:false,done:false})))}
function stopGame(){
 if(liveEntry){const entry=liveEntry;liveEntry=null;disposeLiveEntry(entry)}
 const old=game;game=null;
 if(old){old.running=false;old.resumeController?.abort();old.leadController?.abort();old.entryController?.abort();if(old.startTimer)clearTimeout(old.startTimer);if(old.transitionTimer)clearTimeout(old.transitionTimer);if(old.introEl)old.introEl.remove();if(old.countdownTimer)clearInterval(old.countdownTimer);if(old.resultTimer)clearTimeout(old.resultTimer)}
 screen.inert=false;cancelAnimationFrame(raf);raf=0;silencePauseHits(ctxAudio,true);stopSongAudio();
}
function audio(){
 if(!ctxAudio||ctxAudio.state==='closed'){
  ctxAudio=new(window.AudioContext||window.webkitAudioContext)();
  const ac=ctxAudio;
  ac.addEventListener?.('statechange',()=>{if(ctxAudio===ac&&ac.state!=='running'&&game?.running&&!game.leadIn&&!game.preparing&&!game.ending)interruptLive()});
 }
 if(ctxAudio.state==='suspended'||ctxAudio.state==='interrupted'){try{Promise.resolve(ctxAudio.resume()).catch(()=>{})}catch{}}
 return ctxAudio;
}
const liveHitVoices=new Set();
function tone(freq,when,dur=.1,volume=.06,type='sine',liveHit=false){if(!ctxAudio||ctxAudio.state!=='running'||volume<=0)return;const osc=ctxAudio.createOscillator(),gain=ctxAudio.createGain();osc.type=type;osc.frequency.setValueAtTime(freq,when);gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),when+.008);gain.gain.exponentialRampToValueAtTime(.0001,when+dur);osc.connect(gain);gain.connect(ctxAudio.destination);osc.start(when);osc.stop(when+dur+.015);if(liveHit){const voice={osc,gain};liveHitVoices.add(voice);osc.onended=()=>{liveHitVoices.delete(voice);try{gain.disconnect()}catch{}}}}
function fieldSound(){try{const ac=audio();if(!volumes.fieldSe)return;tone(560,ac.currentTime,.055,.035*volumes.fieldSe/100,'sine')}catch{}}
function playHitSample(){if(!volumes.playSe)return;try{const ac=audio();tone(850,ac.currentTime,.11,.07*volumes.playSe/100,'triangle',!!game)}catch{}}
document.addEventListener('click',e=>{const b=e.target.closest('button:not(:disabled)');if(b&&screen.contains(b)&&!game&&!b.closest('.city-controls')&&!b.closest('.editor-screen'))fieldSound()},true);
// Time-signature events use beat positions relative to the chart start.
function tempoEvents(song){
 const map=new Map([[0,normalizeBpm(song?.bpm)]]);
 for(const e of (Array.isArray(song?.tempoChanges)?song.tempoChanges:[])){const beat=Number(e.beat),bpm=Number(e.bpm);if(Number.isFinite(beat)&&beat>0&&Number.isFinite(bpm)&&bpm>=1&&bpm<=320)map.set(beat,normalizeBpm(bpm))}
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
function liveLeadInPlan(g,speed=noteSpeed,offset=timingOffsetMs/1000,field=g.renderedField||SQUARE_FIELD){
 const valid=g.notes.filter(n=>Number.isFinite(n.t));
 if(!valid.length)return {firstTime:null,extra:0,start:offset,end:offset};
 const firstTime=valid.reduce((first,n)=>Math.min(first,n.t),Infinity),firstBeat=beatAtTime(g.tempoMap,firstTime);
 const travel=approachBeats(speed),lanes=[...new Set(valid.filter(n=>Math.abs(n.t-firstTime)<=LINK_EPS).map(n=>n.l))];
 // Use the longest necessary continuation among the initial chord's lanes
 // and sample possible moving-lane poses. A viewport rotation still reaches
 // the new offscreen endpoint because rendering normalizes the extension.
 let ratio=.15;
 for(const l of lanes)for(const sample of [0,.25,.5,.75,1]){
  const pose=ultimatePose(g,firstBeat-travel*(1+sample));
  const geom=firstIngressGeometry(pose,l,field);
  ratio=Math.max(ratio,geom.length/Math.max(1,geom.rate)*1.05);
 }
 const extra=travel*ratio;
 const reveal=timeAtBeat(g.tempoMap,firstBeat-travel-extra);
 return {firstTime,extra,start:Math.min(offset,reveal),end:offset};
}
function isLiveScreen(){return !!screen.querySelector('.game-shell')}
function clearLiveSelection(){if(!isLiveScreen())return;const sel=window.getSelection?.();if(sel&&!sel.isCollapsed)sel.removeAllRanges()}
for(const event of ['selectstart','contextmenu','dragstart'])document.addEventListener(event,e=>{if(isLiveScreen())e.preventDefault()},true);
document.addEventListener('selectionchange',clearLiveSelection);
document.addEventListener('pointerdown',clearLiveSelection,true);
document.addEventListener('touchstart',clearLiveSelection,{capture:true,passive:true});
// The transition owns its preloaded media until the game is mounted behind the doors.
let liveEntry=null;
const LIVE_WAIT_MS=2000,LIVE_CLOSE_MS=440,LIVE_OPEN_MS=720;
function abortLiveError(){return new DOMException('Live entry cancelled','AbortError')}
function liveTask(promise,signal,timeout=45000){
 return new Promise((resolve,reject)=>{
  if(signal.aborted){reject(abortLiveError());return}
  const finish=(fn,v)=>{clearTimeout(timer);signal.removeEventListener('abort',abort);fn(v)};
  const abort=()=>finish(reject,abortLiveError());
  const timer=setTimeout(()=>finish(reject,Error('読み込みがタイムアウトしました')),timeout);
  signal.addEventListener('abort',abort,{once:true});
  Promise.resolve(promise).then(v=>finish(resolve,v),e=>finish(reject,e));
 });
}
function disposeLiveEntry(entry){
 if(!entry)return;
 entry.controller.abort();entry.intro.remove();
 if(entry.el){cancelFade(entry.el);mediaVolume(entry.el,0);entry.el.pause();disposeMedia(entry.el);entry.el.removeAttribute('src');entry.el.load();entry.el=null}
 if(entry.url){URL.revokeObjectURL(entry.url);entry.url=null}
}
function makeLiveDoors(){
 const intro=document.createElement('div');intro.className='live-transition live-doors';intro.setAttribute('aria-hidden','true');
 intro.innerHTML=['top','right','bottom','left'].map(side=>'<div class="live-door door-'+side+'"><div class="door-metal"></div><div class="door-trim"></div></div>').join('')+'<div class="live-door-lock"><i></i><i></i></div>';
 document.body.append(intro);return intro;
}
let liveLifecycleBlocked=false,liveLifecycleGeneration=0;
function liveVisible(){return !document.hidden&&!liveLifecycleBlocked}
function queueLiveLoop(g){
 cancelAnimationFrame(raf);
 raf=requestAnimationFrame(timestamp=>{if(game===g&&g.running&&!g.paused)loop(timestamp)});
}
async function awaitLiveVisible(signal){while(!liveVisible())await liveFrame(signal);if(signal.aborted)throw abortLiveError()}
function liveFrame(signal){
 return new Promise((resolve,reject)=>{
  if(signal.aborted){reject(abortLiveError());return}
  let id=0;const abort=()=>{cancelAnimationFrame(id);reject(abortLiveError())};
  signal.addEventListener('abort',abort,{once:true});
  id=requestAnimationFrame(t=>{signal.removeEventListener('abort',abort);resolve(t)});
 });
}
async function livePaint(signal){await liveFrame(signal);await liveFrame(signal)}
// A stalled main thread or hidden tab cannot consume the entire visible two seconds.
async function waitLiveVisible(ms,signal,onProgress){
 let elapsed=0;await liveFrame(signal);let previous=performance.now(),generation=liveLifecycleGeneration,wasVisible=liveVisible();
 const earliest=previous+ms;
 onProgress?.(ms);
 while(elapsed<ms||performance.now()<earliest){
  await liveFrame(signal);const t=performance.now();
  const visible=liveVisible();
  if(visible&&wasVisible&&generation===liveLifecycleGeneration)elapsed+=Math.max(0,Math.min(100,t-previous));
  wasVisible=visible;generation=liveLifecycleGeneration;previous=t;onProgress?.(Math.max(0,ms-elapsed));
 }
}
async function moveLiveDoors(entry,closing){
 const intro=entry.intro,signal=entry.controller.signal;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const duration=reduce?180:closing?LIVE_CLOSE_MS:LIVE_OPEN_MS;
 const doors=[...intro.querySelectorAll('.live-door')];
 const offsets=['translateY(-105%)','translateX(105%)','translateY(105%)','translateX(-105%)'];
 // Wait for real, rendered frames before starting; no timer is started before paint.
 await livePaint(signal);
 const moveStartedAt=performance.now();
 intro.classList.toggle('doors-closed',closing);
 const animations=doors.map((door,i)=>{
  const from=closing?offsets[i]:'translate(0,0)',to=closing?'translate(0,0)':offsets[i];
  if(typeof door.animate==='function'){
   door.style.transform=to;
   return door.animate([{transform:from},{transform:to}],{duration,easing:'cubic-bezier(.38,.02,.19,1)',fill:'both'});
  }
  door.style.transition='none';door.style.transform=from;void door.offsetWidth;
  door.style.transition='transform '+duration+'ms cubic-bezier(.38,.02,.19,1)';door.style.transform=to;return null;
 });
 if(animations.every(Boolean)){
  const cancel=()=>animations.forEach(a=>a.cancel());signal.addEventListener('abort',cancel,{once:true});
  try{await Promise.all(animations.map(a=>a.finished))}finally{signal.removeEventListener('abort',cancel);animations.forEach(a=>a.cancel())}
 }else await waitLiveVisible(duration,signal);
 if(signal.aborted)throw abortLiveError();
 // WAAPI can finish early on a restored/throttled page. Require the actual
 // opening interval, force the final transforms, then allow it to paint.
 const remaining=duration-(performance.now()-moveStartedAt);
 if(remaining>0)await waitLiveVisible(remaining,signal);
 doors.forEach((door,i)=>{door.style.transition='none';door.style.transform=closing?'translate(0,0)':offsets[i]});
 void intro.offsetWidth;
 await livePaint(signal);
}
function waitLiveMedia(el,signal){
 return new Promise((resolve,reject)=>{
  const events=['loadeddata','canplay','canplaythrough','seeked','progress','error','abort'];
  const clean=()=>{clearTimeout(timer);clearInterval(poll);events.forEach(e=>el.removeEventListener(e,check));signal.removeEventListener('abort',abort)};
  const done=(fn,v)=>{clean();fn(v)};
  const abort=()=>done(reject,abortLiveError());
  const check=()=>{if(signal.aborted)abort();else if(el.error)done(reject,Error('音源を読み込めませんでした'));else if(!el.seeking&&el.readyState>=3)done(resolve)};
  const timer=setTimeout(()=>done(reject,Error('音源の読み込みがタイムアウトしました')),45000),poll=setInterval(check,50);
  events.forEach(e=>el.addEventListener(e,check));signal.addEventListener('abort',abort,{once:true});check();
 });
}
const LIVE_SEEK_EPS=.006;
const livePlayTokens=new WeakMap();
async function seekLivePosition(el,position,signal,owns=()=>!signal.aborted){
 for(let attempt=0;attempt<3;attempt++){
  if(!owns()||signal.aborted)throw abortLiveError();
  cancelFade(el);mediaVolume(el,0);el.pause();
  if(el.seeking||Math.abs(el.currentTime-position)>LIVE_SEEK_EPS)el.currentTime=position;
  await waitLiveMedia(el,signal);
  if(!owns()||signal.aborted)throw abortLiveError();
  if(!el.seeking&&Math.abs(el.currentTime-position)<=LIVE_SEEK_EPS)return;
 }
 throw Error('音源の再生位置を確認できませんでした');
}
async function readyLiveContext(ac,signal){
 if(!ac||ac.state==='closed')throw Error('音声出力を開始できませんでした');
 if(ac.state!=='running')await liveTask(ac.resume(),signal);
 if(ac.state!=='running')throw Error('音声出力を再開できませんでした');
}
// Start one owned media operation from its own calibrated position only.
// Do not transfer the chart clock until the seek, context and play all agree.
async function playLiveAt(g,el,position,signal,owns){
 const ac=ctxAudio;
 for(let attempt=0;attempt<2;attempt++){
  if(!owns()||!liveVisible())throw abortLiveError();
  await readyLiveContext(ac,signal);
  if(!owns()||!liveVisible())throw abortLiveError();
  if(!el)return;
  if(songAudio!==el)throw abortLiveError();
  await seekLivePosition(el,position,signal,owns);
  if(!owns()||!liveVisible())throw abortLiveError();
  await readyLiveContext(ac,signal);
  if(!owns()||!liveVisible())throw abortLiveError();
  const token={};livePlayTokens.set(el,token);
  const playPromise=Promise.resolve(el.play()).then(()=>{
   if(livePlayTokens.get(el)===token&&(!owns()||!liveVisible())){
    cancelFade(el);mediaVolume(el,0);el.pause();
   }
  });
  await liveTask(playPromise,signal);
  if(!owns()||!liveVisible())throw abortLiveError();
  if(!el.paused&&!el.seeking&&ac.state==='running'&&Math.abs(el.currentTime-position)<=.085){
   // The chart uses the same media element's timestamp from this point.
   fadeIn(el,songVolume);return;
  }
  // A delayed play promise can leave the beginning silently consumed; rewind
  // the exact same position rather than beginning late on a later frame.
  cancelFade(el);mediaVolume(el,0);el.pause();
 }
 throw Error('音源と譜面の開始位置を同期できませんでした');
}
function prepareLiveMedia(song,entry){
 if(!song.audioBlob&&!song.audioUrl)return Promise.resolve();
 const signal=entry.controller.signal;
 entry.url=song.audioBlob?URL.createObjectURL(song.audioBlob):null;
 const el=entry.el=new Audio();el.preload='auto';el.playsInline=true;el.src=entry.url||song.audioUrl;
 prepareMedia(el,el.src);mediaVolume(el,0);applySongNormalization(el,song);
 // Invoke play directly within the difficulty-selection gesture, then hold at
 // the exact chart origin while the closed doors conceal the loading screen.
 let attempt;
 try{attempt=el.play()}catch(e){attempt=Promise.reject(e)}
 return liveTask(attempt,signal).catch(error=>{
  // Native play may be interrupted before the entrance finishes. The media
  // can still load/seek and the owned handoff can retry once foregrounded.
  if(signal.aborted||el.error)throw error;
 }).then(async()=>{
  if(signal.aborted)throw abortLiveError();
  el.pause();mediaVolume(el,0);
  await awaitLiveVisible(signal);
  const origin=Math.max(0,Number(song.chartStart)||0);
  if(song.chartEnd==null&&!song.duration&&Number.isFinite(el.duration))song.duration=Math.max(1,el.duration-origin);
  await seekLivePosition(el,origin,signal);

 });
}
// Prevent another difficulty click or keyboard shortcut from restarting the entrance.
window.addEventListener('keydown',e=>{
 if((liveEntry||game?.preparing)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();e.stopImmediatePropagation()}
},true);
function startGame(song=activeSong||tutorialSong,autoPlay=false){
 if(liveEntry||game?.preparing||document.hidden)return;
 livePageActive();
 window.getSelection?.()?.removeAllRanges();activeSong=song;stopPreview();audio();
 const entry={intro:makeLiveDoors(),controller:new AbortController(),el:null,url:null,autoPlay:!!autoPlay};
 liveEntry=entry;screen.inert=true;
 // Attach a rejection handler immediately, since the doors may still be moving.
 entry.ready=prepareLiveMedia(song,entry).then(()=>({ok:true}),error=>({ok:false,error}));
 (async()=>{
  try{
   await moveLiveDoors(entry,true);if(liveEntry!==entry)return;
   liveEntry=null;
   mountLiveGame(song,entry);
  }catch(e){
   if(liveEntry!==entry&&game?.entryController!==entry.controller)return;
   if(liveEntry===entry)liveEntry=null;
   disposeLiveEntry(entry);screen.inert=false;
   if(e.name!=='AbortError'){notify('ライブの読み込みに失敗しました。');musicSelect({songId:song.id})}
  }
 })();
}

// The synthetic lead clock advances only on visible painted frames and
// stops exactly at the calibrated media origin. It supplies now() before
// playback; there is no fake media seek before chartStart or track retiming.
function advanceLeadInClock(lead,timestamp,visible){
 if(!visible){lead.lastFrame=null;return false}
 const dt=lead.lastFrame==null?0:Math.max(0,Math.min(100,timestamp-lead.lastFrame))/1000;
 lead.lastFrame=timestamp;lead.time=Math.min(lead.end,lead.time+dt);
 return lead.time>=lead.end;
}
async function handoffLeadIn(g,lead){
 if(lead.starting||game!==g||g.leadIn!==lead||g.paused)return;
 lead.starting=true;g.running=false;
 const controller=g.leadController=new AbortController(),signal=controller.signal,el=songAudio,token=lead.token={};
 const owns=()=>game===g&&g.leadIn===lead&&lead.token===token&&!signal.aborted&&!g.paused;
 try{
  if(!liveVisible()){interruptLive();return}
  await playLiveAt(g,el,Math.max(0,Number(g.song.chartStart)||0),signal,owns);
  if(!owns())return;
  if(!liveVisible()){interruptLive();return}
  g.start=ctxAudio.currentTime;g.leadIn=null;g.leadController=null;g.running=true;queueLiveLoop(g);
 }catch(e){
  if(!owns())return;
  // An OS interruption may reject a pending play/resume. Keep the exact lead
  // position and allow another trusted resume instead of skipping its notes.
  interruptLive();
  if(e.name!=='AbortError')notify('音源を再開できませんでした。再開ボタンでもう一度試してください');
 }
}
function mountLiveGame(song,entry){view(`<section class="game-shell${song.ultimateMotion?' ultimate-live':''}"><div class="hud"><span class="hud-stat"><small>${entry.autoPlay?'AUTO PLAY / SCORE':song.ultimateMotion?'ULTIMATE / SCORE':'SCORE'}</small><strong id="hud-score">0</strong></span><button class="alt" id="pause-btn" aria-label="ポーズ">⏸️</button></div><div class="board"><div id="pause-overlay" class="pause-overlay" hidden><div class="pause-heading" id="pause-heading">PAUSE</div><p id="pause-subtitle" hidden></p><button class="alt" id="quit">ライブを終了</button></div><canvas id="game-canvas" width="600" height="600" aria-label="4レーンのリズムゲーム"></canvas></div><div class="touch-controls">${LANE_NAMES.map((n,i)=>`<button data-lane="${i}">${n}</button>`).join('')}</div></section>`);const canvas=$('#game-canvas'),ctx=canvas.getContext('2d');canvas.addEventListener('pointerdown',e=>{if(!game||game.autoPlay)return;e.preventDefault();const r=canvas.getBoundingClientRect(),field=game.renderedField||liveField(r),p=canvasPoint(r,field,e.clientX,e.clientY);const lane=game.song.ultimateMotion?ultimateTouchLane(game,p.x,p.y):quadrantLane(p.x,p.y);const distance=Math.hypot(p.x-300,p.y-300);if(lane<0||!game.song.ultimateMotion&&(distance<62||!field.wide&&!field.tall&&distance>260))return;canvas.setPointerCapture(e.pointerId);if(!game.pointerLanes)game.pointerLanes=new Map();game.pointerLanes.set(e.pointerId,lane);press(lane)});const endPointer=e=>{const lane=game?.pointerLanes?.get(e.pointerId);if(lane!==undefined){release(lane);game.pointerLanes.delete(e.pointerId)}};canvas.addEventListener('pointerup',endPointer);canvas.addEventListener('pointercancel',endPointer);canvas.addEventListener('lostpointercapture',endPointer);const img=new Image();img.src=character().sprite;game={running:false,preparing:true,ctx,img,notes:makeNotes(),song,autoPlay:entry.autoPlay,pressed:new Set(),held:new Map(),score:0,combo:0,maxCombo:0,perfect:0,good:0,miss:0,feedback:'READY?',feedbackAt:0,laneFeedback:Array(4).fill(null),failAt:-Infinity,failDuration:character().animations.fail.count/character().animations.fail.fps,specialAt:-100,specialName:null,lastBeat:-1,start:ctxAudio.currentTime+.3,scheduledUntil:0,ending:false,clearRate:CLEAR_RATE};$('#quit').onclick=()=>{musicSelect()};$('#pause-btn').onclick=()=>togglePause();document.querySelectorAll('[data-lane]').forEach(b=>{const l=Number(b.dataset.lane);b.addEventListener('pointerdown',e=>{e.preventDefault();if(game?.autoPlay)return;b.setPointerCapture(e.pointerId);press(l)});b.addEventListener('pointerup',e=>{e.preventDefault();release(l)});b.addEventListener('pointercancel',()=>release(l));b.addEventListener('lostpointercapture',()=>release(l))});const g=game;g.tempoMap=tempoMap(song);const links=chartLinks(g.notes);g.links=links.groups.map(group=>({...group,beat:beatAtTime(g.tempoMap,group.time)}));for(const n of links.blue)n.linked=true;for(const n of g.notes){n.beat=beatAtTime(g.tempoMap,n.t);n.endBeat=beatAtTime(g.tempoMap,n.t+n.duration)}g.maxScore=g.notes.reduce((sum,n)=>sum+1000+(n.type==='hold'?500:0),0);
 if(g.autoPlay)prepareAutoPlay(g);
 g.entryController=entry.controller;g.introEl=entry.intro;
 songAudio=entry.el;songURL=entry.url;entry.el=null;entry.url=null;
 g.visualStart=performance.now();g.chartStarted=false;g.readyRemaining=LIVE_WAIT_MS;screen.inert=true;
 $('#pause-btn').disabled=true;
 function idleFrame(timestamp){if(game!==g||!g.preparing)return;g.introTime=(timestamp-g.visualStart)/1000;draw(g,0);raf=requestAnimationFrame(idleFrame)}
 raf=requestAnimationFrame(idleFrame);
 function startClock(){
  if(game!==g||!g.doorOpenedAt||g.introEl||performance.now()<g.startEarliest||g.readyRemaining>0)throw Error('開始待機が完了していません');
  const plan=liveLeadInPlan(g);
  g.firstNoteTime=plan.firstTime;g.firstEntryBeats=plan.extra;
  g.leadIn={time:plan.start,end:plan.end,lastFrame:null,starting:false,token:null};
  g.start=ctxAudio.currentTime;g.chartStarted=true;g.preparing=false;g.running=true;screen.inert=false;
  $('#pause-btn').disabled=false;cancelAnimationFrame(raf);
  // Paint the exact starting position (fully outside for an immediate first
  // head) before allowing either the lead clock or media clock to advance.
  draw(g,g.leadIn.time);queueLiveLoop(g)
 }
 (async()=>{
  try{
   const ready=await entry.ready;if(game!==g)return;if(!ready.ok)throw ready.error;
   // Decode the character while the screen is covered. Failure to decode a
   // sprite does not prevent playing a valid chart.
   if(typeof img.decode==='function')await liveTask(img.decode(),entry.controller.signal,15000).catch(e=>{if(e.name==='AbortError')throw e});
   if(game!==g)return;
   await livePaint(entry.controller.signal);
   await moveLiveDoors(entry,false);if(game!==g)return;
   entry.intro.remove();g.introEl=null;
   // Start the two-second countdown ONLY after the doors are fully removed
   // and two uncovered playfield frames have painted. No audio or notes early.
   await livePaint(entry.controller.signal);if(game!==g)return;
   g.doorOpenedAt=performance.now();g.startEarliest=g.doorOpenedAt+LIVE_WAIT_MS;
   await waitLiveVisible(LIVE_WAIT_MS,entry.controller.signal,remaining=>{g.readyRemaining=remaining});
   if(game!==g)return;
   await awaitLiveVisible(entry.controller.signal);
   if(game!==g)return;
   if(songAudio)await seekLivePosition(songAudio,Math.max(0,Number(song.chartStart)||0),entry.controller.signal,()=>game===g);
   await awaitLiveVisible(entry.controller.signal);
   if(game!==g)return;
   // Playback stays paused through the visible lead-in; no previous song clock
   // can be reused. Handoff rechecks the position and context once again.
   startClock();
  }catch(e){
   if(game!==g||entry.controller.signal.aborted)return;
   notify('ライブを開始できませんでした。音源ファイルや通信状況を確認してください');
   musicSelect({songId:song.id});
  }
 })();
}

// The pause control has no SE. Fade out the playing media and any in-flight
// live hit tones before stopping: abruptly cutting a waveform or suspending the
// shared AudioContext can produce a click or replay a partial hit on resume.
// Keep the clock's exact pause position independently of the short audio ramp.
const PAUSE_FADE_SECONDS=.012;
function rampPauseGain(gain,t,seconds){
 if(typeof gain.cancelAndHoldAtTime==='function')gain.cancelAndHoldAtTime(t);
 else{const v=gain.value;gain.cancelScheduledValues(t);gain.setValueAtTime(v,t)}
 gain.linearRampToValueAtTime(0,t+seconds);
}
function silencePauseHits(ac,immediate){
 const t=ac?.currentTime||0;
 for(const voice of liveHitVoices){
  const {osc,gain}=voice;
  if(!immediate){try{rampPauseGain(gain.gain,t,PAUSE_FADE_SECONDS);osc.stop(t+PAUSE_FADE_SECONDS+.002);continue}catch{}}
  try{gain.disconnect()}catch{}
  try{osc.stop(t)}catch{}
  liveHitVoices.delete(voice);
 }
}
function silencePauseAudio(g,forceImmediate=false){
 const el=songAudio,ac=ctxAudio;
 g.pauseContextAt=ac?.currentTime;
 const immediate=forceImmediate||!ac||ac.state!=='running'||!liveVisible();
 silencePauseHits(ac,immediate);
 const lead=g.leadIn;
 if(lead){g.leadController?.abort();g.leadController=null;lead.lastFrame=null;lead.starting=false;lead.token=null}
 if(!el)return;
 const pauseAt=lead?Math.max(0,Number(g.song.chartStart)||0):el.currentTime,param=mediaGains.get(el)?.gain;
 g.pauseMediaAt=pauseAt;
 cancelFade(el);
 let timer=null,finished=false;
 const finish=()=>{
  if(finished)return;finished=true;clearTimeout(timer);
  if(game!==g||songAudio!==el)return;
  el.pause();
  if(Number.isFinite(pauseAt)&&Math.abs(el.currentTime-pauseAt)>.001){
   try{el.currentTime=pauseAt}catch{}
  }
  if(param){try{param.cancelScheduledValues(ac.currentTime)}catch{}}
  mediaVolume(el,0);
  g.finishPauseAudio=null;
 };
 g.finishPauseAudio=finish;
 if(immediate||!param||el.paused){finish();return}
 try{
  // Publish the muted logical level now so a pending loudness-analysis
  // completion cannot restore volume during the pause interval.
  mediaLevels.set(el,0);
  rampPauseGain(param,ac.currentTime,PAUSE_FADE_SECONDS);
  timer=setTimeout(finish,18);
 }catch{finish()}
}
function showLivePause(g){
 if(game!==g)return;
 const overlay=$('#pause-overlay'),heading=$('#pause-heading'),subtitle=$('#pause-subtitle'),pauseButton=$('#pause-btn');
 overlay.hidden=false;overlay.classList.remove('end-result-overlay');heading.textContent='PAUSE';subtitle.textContent='';$('#quit').hidden=false;pauseButton.disabled=false;pauseButton.textContent='▶️';pauseButton.setAttribute('aria-label','再開');
}
function cancelLiveResume(g){
 g.resumeController?.abort();g.resumeController=null;g.countingDown=false;g.running=false;g.paused=true;
 cancelAnimationFrame(raf);
 // If an OS switch happens while play/seek is pending, keep the original
 // frozen pause position instead of replacing it with the partially moving one.
 if(songAudio){cancelFade(songAudio);mediaVolume(songAudio,0);songAudio.pause();if(Number.isFinite(g.pauseMediaAt)&&Math.abs(songAudio.currentTime-g.pauseMediaAt)>LIVE_SEEK_EPS){try{songAudio.currentTime=g.pauseMediaAt}catch{}}}
 if(g.leadIn){g.leadIn.lastFrame=null;g.leadIn.starting=false;g.leadIn.token=null}
 showLivePause(g);
}
function interruptLive(){
 const g=game;if(!g||g.ending||g.preparing)return;
 if(g.countingDown){cancelLiveResume(g);return}
 if(g.paused){g.finishPauseAudio?.();return}
 g.paused=true;g.running=false;cancelAnimationFrame(raf);silencePauseAudio(g,true);
 g.pressed.clear();g.pointerLanes?.clear();showLivePause(g);
}
function togglePause(){
 const g=game;if(!g||g.preparing||g.countingDown||g.ending)return;
 if(!g.paused){g.paused=true;g.running=false;cancelAnimationFrame(raf);silencePauseAudio(g);showLivePause(g);return}
 if(!liveVisible())return;
 g.finishPauseAudio?.();g.countingDown=true;
 const controller=g.resumeController=new AbortController(),signal=controller.signal,el=songAudio;
 const owns=()=>game===g&&g.resumeController===controller&&!signal.aborted&&g.paused&&g.countingDown;
 const overlay=$('#pause-overlay'),heading=$('#pause-heading'),subtitle=$('#pause-subtitle'),pauseButton=$('#pause-btn');
 pauseButton.disabled=true;$('#quit').hidden=true;subtitle.textContent='';heading.textContent='3';
 // Resume the shared output from the original trusted button gesture.
 try{Promise.resolve(ctxAudio?.resume()).catch(()=>{})}catch{}
 (async()=>{
  try{
   await waitLiveVisible(3000,signal,remaining=>{if(owns())heading.textContent=String(Math.max(1,Math.ceil(remaining/1000)))});
   if(!owns())return;
   if(!liveVisible()){cancelLiveResume(g);return}
   if(g.leadIn){await readyLiveContext(ctxAudio,signal);if(!owns())return;g.leadIn.lastFrame=null}
   else if(el){await playLiveAt(g,el,Number.isFinite(g.pauseMediaAt)?g.pauseMediaAt:el.currentTime,signal,owns)}
   else {await readyLiveContext(ctxAudio,signal);if(!owns())return;if(Number.isFinite(g.pauseContextAt))g.start+=ctxAudio.currentTime-g.pauseContextAt}
   if(!owns())return;
   if(!liveVisible()){cancelLiveResume(g);return}
   g.resumeController=null;g.countingDown=false;g.paused=false;g.running=true;g.pauseContextAt=null;g.pauseMediaAt=null;
   overlay.hidden=true;pauseButton.textContent='⏸️';pauseButton.setAttribute('aria-label','ポーズ');pauseButton.disabled=false;queueLiveLoop(g);
  }catch(e){if(!owns())return;cancelLiveResume(g);if(e.name!=='AbortError')notify('音源を再開できませんでした。もう一度再開してください')}
 })();
}
function now(){const offset=timingOffsetMs/1000;if(game?.leadIn)return game.leadIn.time;
 return songAudio?(game?.paused&&Number.isFinite(game.pauseMediaAt)?game.pauseMediaAt:songAudio.currentTime)-(Number(game.song.chartStart)||0)+offset:(game&&ctxAudio?(game.paused&&Number.isFinite(game.pauseContextAt)?game.pauseContextAt:ctxAudio.currentTime)-game.start+offset:0)
}
// Miss reactions are non-interruptible one-shots, not a per-note animation queue.
function triggerFailMotion(g,t){
 if(t-g.failAt>=g.failDuration)g.failAt=t;
 g.specialAt=-100;
}
function failMotionElapsed(g,t){
 const elapsed=t-g.failAt;
 return elapsed>=0&&elapsed<g.failDuration?elapsed:null;
}
function press(l){const g=game;if(!g||g.autoPlay||!g.running||g.paused||g.ending||!liveVisible()||g.pressed.has(l))return;g.pressed.add(l);const t=now();const note=g.notes.filter(n=>n.l===l&&!n.hit&&!n.miss&&Math.abs(n.t-t)<.23).sort((a,b)=>Math.abs(a.t-t)-Math.abs(b.t-t))[0];if(!note)return;note.hit=true;const delta=Math.abs(note.t-t);const points=delta<.085?1000:500;g.score+=points;g.combo++;if([10,30,60,100].includes(g.combo)){g.specialAt=t;g.specialName=g.combo>=30?'jump':'wave'}g.maxCombo=Math.max(g.maxCombo,g.combo);g[points===1000?'perfect':'good']++;g.feedback=points===1000?'PERFECT ✦':'GOOD!';g.feedbackAt=t;g.laneFeedback[l]={text:g.feedback,time:t};if(note.type==='hold'){note.held=true;g.held.set(l,note)}else note.done=true;playHitSample()}
function release(l){const g=game;if(!g||g.autoPlay||g.paused)return;g.pressed.delete(l);const n=g.held.get(l);if(n){if(now()<n.t+n.duration-.17){n.miss=true;g.combo=0;g.miss++;g.feedback='HOLD MISS';g.feedbackAt=now();g.laneFeedback[l]={text:g.feedback,time:now()};triggerFailMotion(g,now())}else{g.score+=500;g.feedback='HOLD OK ✦';g.feedbackAt=now();g.laneFeedback[l]={text:g.feedback,time:now()}}n.done=true;g.held.delete(l)}}
function missNote(g,n,t){if(!n.hit&&!n.miss&&t>n.t+.23){n.miss=true;g.miss++;g.combo=0;g.feedback='MISS';g.feedbackAt=t;g.laneFeedback[n.l]={text:'MISS',time:t};triggerFailMotion(g,t)}}
// Auto events use the same chart clock as manual play; missed animation
// frames cannot discard events. Per-note hold tails also support overlapping
// or simultaneous chart events without simulating fragile keyboard presses.
function prepareAutoPlay(g){
 g.autoEvents=g.notes.flatMap(note=>{
  const events=[{time:note.t,note,tail:false}];
  if(note.type==='hold')events.push({time:note.t+note.duration,note,tail:true});
  return events;
 }).sort((a,b)=>a.time-b.time||Number(a.tail)-Number(b.tail));
 g.autoIndex=0;
}
function advanceAutoPlay(g,t){
 if(!g.autoPlay||!g.running||g.paused||g.preparing||g.ending)return;
 let audible=false;
 while(g.autoIndex<g.autoEvents.length&&g.autoEvents[g.autoIndex].time<=t+1e-7){
  const {time,note,tail}=g.autoEvents[g.autoIndex++];
  if(tail){
   if(!note.hit||note.done)continue;
   note.done=true;note.held=false;g.score+=500;
   g.feedback='HOLD OK ✦';
  }else{
   if(note.hit||note.miss)continue;
   note.hit=true;g.score+=1000;g.combo++;g.perfect++;
   if([10,30,60,100].includes(g.combo)){g.specialAt=time;g.specialName=g.combo>=30?'jump':'wave'}
   g.maxCombo=Math.max(g.maxCombo,g.combo);
   g.feedback='PERFECT ✦';
   if(note.type==='hold')note.held=true;else note.done=true;
   // Do not emit a burst of old sounds after an unusually delayed frame.
   if(t-time<=.085)audible=true;
  }
  g.feedbackAt=time;g.laneFeedback[note.l]={text:g.feedback,time};
 }
 if(audible)playHitSample();
}
function loop(timestamp){const g=game;if(!g||!g.running)return;
 if(!liveVisible()){interruptLive();return}
 // Native media may stop or the iOS audio graph may be interrupted before a
 // visibility event arrives. Hold the current chart position; never advance
 // it from a wall clock or let another song inherit this suspended clock.
 if(!g.leadIn&&((ctxAudio?.state!=='running')||(songAudio&&!songAudio.ended&&(songAudio.paused||songAudio.seeking)))){interruptLive();return}
 if(g.leadIn){
  const frameTime=Number.isFinite(timestamp)?timestamp:performance.now();
  const reached=advanceLeadInClock(g.leadIn,frameTime,liveVisible());
  if(reached){draw(g,g.leadIn.time);handoffLeadIn(g,g.leadIn);return}
 }
 const t=now(),mediaEnded=!g.leadIn&&songAudio?.ended;const end=(Number.isFinite(Number(g.song.chartEnd))&&Number(g.song.chartEnd)>Number(g.song.chartStart||0)?Number(g.song.chartEnd)-Number(g.song.chartStart||0):(g.song.duration||Math.max(5,...g.notes.map(n=>n.t+n.duration+2))));
 if(g.autoPlay)advanceAutoPlay(g,Math.min(mediaEnded?end:t,end));
 if(t>=end||(g.autoPlay&&mediaEnded)){beginEnding();return}
 if(!g.autoPlay){for(const n of g.notes)missNote(g,n,t);for(const [l,n] of g.held){if(t>=n.t+n.duration){n.done=true;g.score+=500;g.held.delete(l);g.feedback='HOLD OK ✦';g.feedbackAt=t;g.laneFeedback[l]={text:g.feedback,time:t}}}}
const beat=Math.floor(beatAtTime(g.tempoMap,t));if(beat>g.lastBeat&&t>=0)g.lastBeat=beat;
draw(g,t);$('#hud-score').textContent=g.score.toLocaleString();queueLiveLoop(g)}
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
  // Colorful metallic concert streamers: short, angular folded tape rather
  // than white, worm-like strokes. The color alternates as the foil turns.
  const foil=[
   ['#ff4c91','#ffb2d5','#bd2868'],['#35c5ff','#a7efff','#087ca9'],
   ['#e09bff','#f4c8ff','#8546c5'],['#ff9e2c','#ffe3a0','#c76b13'],
   ['#58e2a1','#b7ffdb','#168a62'],['#ff6a58','#ffc0a5','#b43c35']
  ];
  for(let i=0;i<18;i++){
   const x=((i*193+t*(12+i%4*3))%660)-30,y=((i*79+t*(21+i%5*5))%720)-60;
   if(Math.hypot(x-300,y-300)<145)continue;
   const palette=foil[i%foil.length],length=28+i%5*4,width=4+i%3;
   const turn=t*1.8+i*1.7,tilt=(i%2?-1:1)*(.32+.25*Math.sin(t*.85+i));
   const foldWidth=width*(.43+.57*Math.abs(Math.cos(turn)));
   c.save();c.translate(x,y);c.rotate(tilt);
   c.globalAlpha=.75;
   // Three connected foil faces with crisp, folded corners and a colored
   // specular face (no continuous white outline).
   const bend=3.6*Math.sin(turn),a=-length/2,m=a+length*.35,n=a+length*.72,z=a+length;
   const points=[[0,a], [bend,m], [-bend*.45,n], [bend*.32,z]];
   for(let j=0;j<3;j++){
    const [x0,y0]=points[j],[x1,y1]=points[j+1];
    const w0=j%2?foldWidth:width,w1=(j+1)%2?foldWidth:width;
    c.fillStyle=palette[(j+Math.floor(turn/Math.PI)%3+3)%3];
    c.beginPath();c.moveTo(x0-w0/2,y0);c.lineTo(x0+w0/2,y0);
    c.lineTo(x1+w1/2,y1);c.lineTo(x1-w1/2,y1);c.closePath();c.fill();
   }
   c.restore();
  }
 }
 c.restore();
}
function drawNoteGem(c,x,y,col,t,scale=1){
 c.save();if(scale!==1){c.translate(x,y);c.scale(scale,scale);x=0;y=0;}c.shadowColor=col;c.shadowBlur=22;c.fillStyle='#18112e';c.beginPath();c.arc(x,y+5,27,0,Math.PI*2);c.fill();
 c.shadowBlur=12;const gem=c.createRadialGradient(x-9,y-11,1,x+6,y+9,30);gem.addColorStop(0,'#ffffff');gem.addColorStop(.18,col);gem.addColorStop(.62,col);gem.addColorStop(1,'#4c164e');c.fillStyle=gem;c.beginPath();c.arc(x,y,25,0,Math.PI*2);c.fill();
 c.shadowBlur=0;c.strokeStyle='rgba(255,255,255,.38)';c.lineWidth=.8;c.beginPath();c.arc(x,y,23,0,Math.PI*2);c.stroke();
 c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(x-9,y-11,8,4,-.6,0,Math.PI*2);c.fill();for(let q=0;q<4;q++){const a=t*2+q*Math.PI/2,sx=x+Math.cos(a)*20,sy=y+Math.sin(a)*20;c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.5;c.beginPath();c.moveTo(sx-5,sy);c.lineTo(sx+5,sy);c.moveTo(sx,sy-5);c.lineTo(sx,sy+5);c.stroke()}c.restore();
}
// A simultaneous-input cue uses the same beat-space travel window as the notes.
const SYNC_RING_TARGET=31,SYNC_RING_OUTER=72;
function syncApproachRings(links,currentBeat,travel,t){
 const rings=[];
 for(const link of links||[]){
  if(link.beat-currentBeat>travel+LINK_EPS||link.time<t-.231)continue;
  const heads=link.heads||[],pendingLanes=new Set(),headLanes=new Set(heads.map(n=>n.l));
  const addRing=(lane,gap,late)=>{
   if(gap>travel||late>.23)return false;
   const p=Math.max(0,Math.min(1,gap/travel));
   rings.push({lane,radius:SYNC_RING_TARGET+(SYNC_RING_OUTER-SYNC_RING_TARGET)*p,alpha:(.52-.30*p)*Math.max(0,1-Math.max(0,late)/.23)});
   return true;
  };
  for(const n of heads){
   if(n.hit||n.miss||n.done)continue;
   if(addRing(n.l,n.beat-currentBeat,t-n.t))pendingLanes.add(n.l);
  }
  // A hold that began earlier also participates in this later chord.
  // Its original head has already been judged, but it still needs the
  // same approaching-ring cue at the LINK time, not at the hold start.
  // The cue is visual only: continue holding, do not press the hold again.
  if(pendingLanes.size){
   const heldLanes=new Set();
   for(const n of link.participants||[]){
    if(n.type!=='hold'||n.t>=link.time-LINK_EPS||n.t+n.duration<link.time-LINK_EPS||
       n.miss||n.done||headLanes.has(n.l)||heldLanes.has(n.l))continue;
    if(addRing(n.l,link.beat-currentBeat,t-link.time))heldLanes.add(n.l);
   }
  }
 }
 // Draw earlier/larger faint rings first, keeping the next input most visible.
 return rings.sort((a,b)=>b.radius-a.radius);
}
function drawSyncApproachRings(c,links,currentBeat,travel,t,pose=null,field=SQUARE_FIELD){
 const rings=syncApproachRings(links,currentBeat,travel,t);
 if(!rings.length)return;
 c.save();c.lineWidth=2.2;c.strokeStyle='#9aeaff';c.shadowColor='#46dfff';c.shadowBlur=8;
 for(const ring of rings){
  const p=lanePoint(pose,ring.lane,NEAR_DISTANCE,field);c.globalAlpha=ring.alpha;
  // The faint expanding sync cue is decorative, clipped to the lane's sector.
  if(pose){const d=DIR[ring.lane],halfHeight=field.halfHeight||300;c.save();c.beginPath();c.rect(d.x<0?300-field.halfWidth:300,d.y<0?300-halfHeight:300,field.halfWidth,halfHeight);c.clip()}
  c.beginPath();c.arc(p.x,p.y,pose?ULTIMATE_RING_RADIUS+(ring.radius-SYNC_RING_TARGET)*ULTIMATE_VISUAL_SCALE:ring.radius,0,Math.PI*2);c.stroke();if(pose)c.restore();
 }
 c.restore();
}
function draw(g,t){const c=g.ctx,canvas=c.canvas,rect=canvas.getBoundingClientRect(),ratio=Math.min(2,window.devicePixelRatio||1);
 const field=liveField(rect);g.renderedField=field;
 const h=Math.max(600,Math.min(1800,Math.round(rect.height*ratio)));
 const w=field.wide?Math.round(h*field.halfWidth/300):field.tall?Math.max(1,Math.round(h*300/field.halfHeight)):Math.max(600,Math.min(1800,Math.round(rect.width*ratio)));
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 c.setTransform(w/600,0,0,h/600,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.clearRect(0,0,600,600);const cx=300,cy=300;drawStage(g,g.preparing?(g.introTime||0):t);
 // Keep the backdrop full-width, but gameplay glyphs use an un-stretched
 // coordinate system centered within the wider canvas.
 if(field.wide)c.setTransform(w/(field.halfWidth*2),0,0,h/600,w/2-300*w/(field.halfWidth*2),0);
 else if(field.tall)c.setTransform(w/600,0,0,h/(field.halfHeight*2),0,h/2-300*h/(field.halfHeight*2));
 const currentBeat=beatAtTime(g.tempoMap,t);
const pose=ultimatePose(g,currentBeat),visualScale=pose?ULTIMATE_VISUAL_SCALE:1;g.renderedLanePose=pose;
DIR.forEach((d,l)=>{
 const near=NEAR_DISTANCE,far=FAR_DISTANCE;c.lineCap='round';if(pose)c.lineJoin='round';c.strokeStyle=pose?'#cb77ff55':'#8c83ff30';
 c.lineWidth=54*visualScale;c.beginPath();lanePath(c,pose,l,near,far,field);c.stroke();
 c.strokeStyle=pose?'#f4bcffcc':'#b2eaff90';c.lineWidth=2;c.stroke();
 const {x,y}=lanePoint(pose,l,near,field);c.shadowColor=pose?'#ff9cff':'#aefaff';c.shadowBlur=20;
 c.strokeStyle=pose?'#ffd9fc':'#e2faff';c.lineWidth=5;c.beginPath();c.arc(x,y,pose?ULTIMATE_RING_RADIUS:31,0,Math.PI*2);c.stroke();c.shadowBlur=0;
 c.fillStyle='#fff';c.font=pose?'bold 26px system-ui':'bold 22px system-ui';c.textAlign='center';c.fillText('EFJI'[l],x,y+(pose?9:8));
});
// Faint measure boundaries travel toward the judgment rings on every lane.
if(g.chartStarted&&!g.preparing){
const travel=approachBeats(noteSpeed);
for(const barBeat of measureBeats(g.song,currentBeat+travel+1)){
 const gap=barBeat-currentBeat;if(gap<0||gap>travel)continue;
 const distance=laneDistance(gap,travel);
 c.save();c.strokeStyle='rgba(218,232,255,0.22)';c.lineWidth=2;
 for(let l=0;l<4;l++){
  const p=lanePoint(pose,l,distance,field),a=lanePoint(pose,l,distance-2,field),b=lanePoint(pose,l,distance+2,field);
  const len=Math.hypot(b.x-a.x,b.y-a.y)||1,nx=-(b.y-a.y)/len,ny=(b.x-a.x)/len;
  c.beginPath();c.moveTo(p.x+nx*25*visualScale,p.y+ny*25*visualScale);c.lineTo(p.x-nx*25*visualScale,p.y-ny*25*visualScale);c.stroke();
 }
 c.restore();
}
for(const link of g.links||[]){
 const gap=link.beat-currentBeat,initial=isInitialHead(g,{t:link.time}),extra=initial?(g.firstEntryBeats||0):0;
 if(gap<-.1||gap>travel+extra+(initial?LINK_EPS:0))continue;
 const lanes=[...new Set(link.participants.filter(n=>!n.miss&&(!n.done||n.type==='hold'&&link.time<=n.t+n.duration+LINK_EPS)).map(n=>n.l))];if(lanes.length<2)continue;
 const dist=laneDistance(gap,travel);
 const point=l=>initial?firstIngressPoint(pose,l,gap,travel,extra,field):lanePoint(pose,l,dist,field);
 const points=lanes.map(point);
 let ingressAlpha=1;
 if(extra>0&&gap>travel){
  // A connecting line spanning opposite edges must not flash across an
  // empty board while both heads are still completely offscreen.
  const r=32*visualScale,halfHeight=field.halfHeight||300;
  ingressAlpha=Math.max(...points.map(p=>clampLane((r-Math.max(Math.abs(p.x-300)-field.halfWidth,Math.abs(p.y-300)-halfHeight))/(2*r),0,1)));
  if(ingressAlpha<=0)continue;
 }
 c.save();c.strokeStyle=ingressAlpha===1?'#66e9ffbb':'rgba(102,233,255,'+(187/255*ingressAlpha)+')';c.lineWidth=5*visualScale;
 c.shadowColor=ingressAlpha===1?'#43d9ff':'rgba(67,217,255,'+ingressAlpha+')';c.shadowBlur=8;
 const first=points[0];for(const p of points.slice(1)){c.beginPath();c.moveTo(first.x,first.y);c.lineTo(p.x,p.y);c.stroke()}c.restore();
}
// Keep synchronization cues (including linked ongoing holds) behind the note gems.
drawSyncApproachRings(c,g.links,currentBeat,travel,t,pose,field);
for(const n of g.notes){
 if(n.done||n.miss)continue;
 const dt=n.t-t,gap=n.beat-currentBeat,initial=isInitialHead(g,n),extra=initial?(g.firstEntryBeats||0):0;
 if(extra>0&&gap>=travel+extra-1e-8||gap>travel+extra+(initial?LINK_EPS:0)||(dt<-.23&&!(n.type==='hold'&&n.held&&t<n.t+n.duration)))continue;
 const dist=n.type==='hold'&&n.hit?NEAR_DISTANCE:laneDistance(gap,travel);
 const point=(pGap,pDist)=>initial?firstIngressPoint(pose,n.l,pGap,travel,extra,field):lanePoint(pose,n.l,pDist,field);
 const {x,y}=n.type==='hold'&&n.hit?lanePoint(pose,n.l,NEAR_DISTANCE,field):point(gap,dist);
 const col=n.type==='hold'?'#ffdb53':n.linked?'#4fdfff':'#ff70d9';
 if(n.type==='hold'){
  const endGap=n.endBeat-currentBeat,endDist=laneDistance(endGap,travel);
  c.save();c.strokeStyle='#ffdd6288';c.lineWidth=20*visualScale;c.lineCap='round';c.beginPath();
  // Before the first head enters, its long-note tail continues OUTWARD
  // instead of snapping to an on-screen endpoint ahead of the head.
  if(extra>0&&gap>travel&&!n.hit)c.moveTo(x,y);
  else lanePath(c,pose,n.l,dist,endDist,field);
  if(extra>0&&endGap>travel){const outer=point(endGap,endDist);c.lineTo(outer.x,outer.y)}
  c.stroke();c.restore();
  if(endGap<=travel+extra+(initial?LINK_EPS:0)&&endGap>=-.05){const end=point(endGap,endDist);drawNoteGem(c,end.x,end.y,col,t,visualScale)}
 }
 drawNoteGem(c,x,y,col,t,visualScale);
}
}
// Character performance: music-synchronized bounce and combo-triggered celebrations.
if(g.preparing&&g.doorOpenedAt){
 c.save();c.textAlign='center';c.font='900 34px Impact, sans-serif';c.fillStyle='#fff4d6';c.shadowColor='#ff5edb';c.shadowBlur=13;
 c.fillText(g.readyRemaining>0?'READY  '+Math.ceil(g.readyRemaining/1000):'READY',300,110);c.restore();
}
const ch=character(),anims=ch.animations;
const motionBeat=Math.max(0,currentBeat),phase=(motionBeat%1),pulse=Math.sin(phase*Math.PI);
const failElapsed=failMotionElapsed(g,t),specialElapsed=t-g.specialAt;
let anim=anims.idle,animTime=g.preparing?(g.introTime||0):Math.max(0,t),special=false;
if(failElapsed!==null){anim=anims.fail;animTime=failElapsed;special=true}
else if(specialElapsed>=0&&specialElapsed<.75){anim=anims[g.specialName]||anims.wave;animTime=specialElapsed;special=true}
else if(g.combo>=30){anim=anims.wait;animTime=Math.max(0,t)}
const frame=(anim.start||0)+(special?Math.min(anim.count-1,Math.floor(animTime*anim.fps)):Math.floor(animTime*anim.fps)%anim.count);
const img=g.img;
if(img.complete&&img.naturalWidth){
 const fw=img.naturalWidth/ch.columns,fh=img.naturalHeight/ch.rows;
 const bounce=special?0:pulse*(g.combo>=30?11:7);
 const sway=special?0:Math.sin(motionBeat*Math.PI)*Math.min(0.085,0.035+g.combo*.0008);
 c.save();c.translate(cx,cy+70.5-bounce);c.rotate(sway);
 c.drawImage(img,frame*fw,anim.row*fh,fw,fh,-65,-141,130,141);c.restore();
 if(g.combo>=10&&t>=0&&!special){c.save();c.globalAlpha=.4+.2*pulse;c.fillStyle='#ffb8ee';for(let k=0;k<3;k++){const a=t*1.8+k*Math.PI*2/3;c.beginPath();c.arc(cx+Math.cos(a)*75,cy+Math.sin(a)*65,2.5,0,Math.PI*2);c.fill()}c.restore()}
}else{c.fillStyle='#ff8bdc';c.font='bold 20px system-ui';c.textAlign='center';c.fillText(ch.name,cx,cy)}if(g.combo>0){c.save();c.textAlign='center';c.shadowColor='#ff52c5';c.shadowBlur=14;c.fillStyle='#fff';c.font='900 42px Impact, sans-serif';c.fillText(String(g.combo),cx,150);c.font='900 16px Impact, sans-serif';c.fillText('COMBO',cx,172);c.restore()}for(let l=0;l<4;l++){const f=g.laneFeedback[l];if(!f)continue;const age=t-f.time;if(age<0||age>.48){g.laneFeedback[l]=null;continue;}const p=lanePoint(pose,l,145,field),px=p.x,py=p.y-35;c.save();c.globalAlpha=Math.max(0,1-age/.48);c.textAlign='center';c.font='900 20px Impact, sans-serif';c.fillStyle=f.text.includes('MISS')?'#ff658a':'#fff';c.shadowColor='#ff54c9';c.shadowBlur=12;c.fillText(f.text,px,py);c.restore()}}
function beginEnding(){const g=game;if(!g||g.ending)return;g.ending=true;g.running=false;cancelAnimationFrame(raf);for(const n of g.notes){if(!n.hit&&!n.miss){n.miss=true;g.miss++}else if(n.type==='hold'&&n.held&&!n.done&&!n.miss){n.miss=true;g.miss++;n.done=true}}const total=g.notes.length;const hit=g.notes.filter(n=>n.hit&&!n.miss).length;g.clearRate=total?hit/total:0;g.cleared=g.clearRate>=CLEAR_RATE;const overlay=$('#pause-overlay');overlay.hidden=false;overlay.classList.add('end-result-overlay');$('#pause-heading').textContent=g.cleared?'GAME CLEAR':'FAILED';$('#pause-subtitle').textContent='';$('#quit').hidden=true;$('#pause-btn').disabled=true;cancelFade(songAudio);const startVolume=currentVolume(songAudio);const fadeStart=performance.now(),endT=now();function celebrate(time){if(game!==g)return;draw(g,endT+(time-fadeStart)/1000);raf=requestAnimationFrame(celebrate)}raf=requestAnimationFrame(celebrate);function fade(time){if(game!==g)return;const progress=Math.min(1,(time-fadeStart)/1200);if(songAudio)mediaVolume(songAudio,startVolume*(1-progress));if(progress<1)requestAnimationFrame(fade);else{if(songAudio)songAudio.pause();g.resultTimer=setTimeout(()=>{if(game===g)finish()},900)}}requestAnimationFrame(fade)}
function finish(){
 const g=game;if(!g)return;g.running=false;
 const maxScore=g.notes.reduce((sum,n)=>sum+1000+(n.type==='hold'?500:0),0);
 const percent=maxScore?Math.min(100,Math.max(0,g.score/maxScore*100)):0;
 const rank=resultRank(percent);
 const result={score:g.score,maxCombo:g.maxCombo,perfect:g.perfect,good:g.good,miss:g.miss,date:new Date().toLocaleDateString('ja-JP'),song:g.song.id,difficulty:g.song.difficulty||'HARD',cleared:!!g.cleared,successRate:g.clearRate||0,scorePercent:percent,rank};
 if(!g.autoPlay){save.records.push(result);save.records=save.records.slice(-100);persist();}
 view(`<section class="panel"><h2>${g.autoPlay?'✦ AUTO PLAY ✦':'✦ LIVE RESULT ✦'}</h2><div class="result-clear" id="result-clear"></div><p id="result-song"></p><div class="score-big">${result.score.toLocaleString()}</div><p class="result-rank">RANK <strong>${rank}</strong>　${percent.toFixed(1)}%</p><p>MAX COMBO ${result.maxCombo}</p><div class="bubble">PERFECT ${result.perfect}　GOOD ${result.good}　MISS ${result.miss}</div><div class="actions"><button id="result-next">次へ</button></div></section>`);
 $('#result-clear').textContent=result.cleared?'GAME CLEAR':'FAILED';$('#result-clear').classList.toggle('failed',!result.cleared);
 $('#result-song').textContent=g.song.title+' / '+result.difficulty;
 $('#result-next').onclick=musicSelect;
}
document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='p'&&game&&!e.repeat){e.preventDefault();togglePause();return}const l=KEY_TO_LANE[e.key.toLowerCase()];if(l!==undefined&&game){e.preventDefault();if(!e.repeat)press(l)}});document.addEventListener('keyup',e=>{const l=KEY_TO_LANE[e.key.toLowerCase()];if(l!==undefined&&game){e.preventDefault();release(l)}});function livePageInactive(){
 if(!liveLifecycleBlocked)liveLifecycleGeneration++;liveLifecycleBlocked=true;
 const priming=liveEntry?.el||(game?.preparing?songAudio:null);
 if(priming){cancelFade(priming);mediaVolume(priming,0);priming.pause()}
 interruptLive();
}
function livePageActive(){if(!document.hidden)liveLifecycleBlocked=false}
window.addEventListener('blur',livePageInactive);
window.addEventListener('pagehide',livePageInactive);
window.addEventListener('focus',livePageActive);
window.addEventListener('pageshow',livePageActive);
document.addEventListener('visibilitychange',()=>{if(document.hidden)livePageInactive();else livePageActive()});
if(!Array.isArray(save.records))save.records=[];if(!CHARACTERS.some(c=>c.id===save.character))save.character='ayumu';selected=Math.max(0,CHARACTERS.findIndex(c=>c.id===save.character));

function clearCityInput(){cityState?.keys.clear();cityState?.touchMoves.clear()}
for(const event of ['pointerup','pointercancel'])window.addEventListener(event,e=>cityState?.touchMoves.delete(e.pointerId),true);
window.addEventListener('blur',clearCityInput);window.addEventListener('pagehide',clearCityInput);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearCityInput()});
const CITY_KEYS={arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right'};
document.addEventListener('keydown',e=>{if(!cityState)return;const key=e.key.toLowerCase(),dir=CITY_KEYS[key];if(dir){e.preventDefault();cityState.keys.add(key)}else if((key==='l'||key==='enter'||key===' ')&&cityState.near){e.preventDefault();if(!e.repeat){const go=cityState.near.go;e.stopImmediatePropagation();go()}}});
document.addEventListener('keyup',e=>{const dir=CITY_KEYS[e.key.toLowerCase()];if(dir)cityState?.keys.delete(e.key.toLowerCase())});
// Other menu screens: J/K cycle, WASD move according to the visible layout.
document.addEventListener('keydown',e=>{
 if(game||cityState||editorState||screen.querySelector('.home-room')||e.altKey||e.ctrlKey||e.metaKey||menuTextEntry(e))return;
 const key=e.key.toLowerCase();if(!['j','k','l','w','a','s','d'].includes(key))return;
 const buttons=visibleButtons();if(!buttons.length)return;
 e.preventDefault();if(e.repeat)return;
 const index=buttons.indexOf(document.activeElement);
 if(key==='l'){(index<0?buttons[0]:buttons[index]).click();return}
 const next=MENU_DIRECTIONS[key]?spatialChoice(buttons,buttons[index],key):buttons[index<0?(key==='j'?buttons.length-1:0):(index+(key==='j'?-1:1)+buttons.length)%buttons.length];
 next?.focus({preventScroll:true});
});
// Public chart editor: audio and jacket via local files, drag/drop, or CORS-enabled URL.
async function openEditor(existing=null,resume=null){
 const isOfficial=!!existing&&!!officialBase(existing.id);if(isOfficial&&!LOCAL_OFFICIAL_EDITOR){notify('公式譜面は編集できません');return}if(existing&&!isOfficial&&existing.kind!=='user')return;
 stopPreview();stopEditorAudio();view(`<section class="editor-screen"><div class="editor-heading"><div><span class="sub">CHART CREATOR</span><h2>譜面をつくる</h2></div><button id="editor-back" class="alt">楽曲選択へ</button></div><div class="editor-fields"><label>楽曲名<input id="ed-title" placeholder="楽曲タイトル" maxlength="70"></label><label>アーティスト<input id="ed-artist" placeholder="アーティスト名" maxlength="70"></label><label>難易度<select id="ed-difficulty"><option value="HARD">HARD</option><option value="MASTER">MASTER</option></select></label><label>BPM<input id="ed-bpm" type="text" inputmode="numeric" maxlength="3" pattern="[0-9]+" value="120"></label><label>デモ開始位置（秒）<input id="ed-preview" type="number" min="0" step=".1" value="0"></label><label>譜面開始位置（秒）<input id="ed-chart-start" type="number" min="0" step=".01" value="0"></label><label>譜面終了位置（秒）<input id="ed-chart-end" type="number" min="0" step=".01" placeholder="音源の最後まで"></label></div><div class="editor-import"><div class="drop-zone" id="audio-drop"><strong>♪ 楽曲を取り込む</strong><p>ファイルを選択 / ドラッグ＆ドロップ / URL</p><input id="ed-audio" type="file" accept="audio/*"><input id="ed-audio-url" type="url" placeholder="https://.../song.mp3"><button id="ed-load-audio" class="alt">URLから読み込む</button></div><div class="drop-zone" id="cover-drop"><strong>▣ ジャケット画像</strong><p>ファイルを選択 / ドラッグ＆ドロップ / URL</p><input id="ed-cover" type="file" accept="image/*"><input id="ed-cover-url" type="url" placeholder="https://.../cover.png"><button id="ed-load-cover" class="alt">URLから読み込む</button><img id="ed-cover-preview" alt="ジャケットのプレビュー" hidden></div></div><div class="editor-transport"><div class="editor-mode"><strong>入力方法</strong><div class="editor-mode-options"><button id="ed-mode-manual" type="button" class="ed-mode-active">手動配置</button><button id="ed-mode-live" type="button">リアルタイム入力</button></div><p id="ed-mode-help">タイムラインのマスをクリックしてノーツを配置します。</p></div><div id="ed-live-panel" class="ed-live-panel" hidden><div class="ed-live-header"><span id="ed-live-lamp" class="ed-live-lamp">● STANDBY</span><strong id="ed-live-count">入力ノーツ 0</strong><span id="ed-live-time">00:00.00</span></div><p>開始を押すと音楽が流れます。EFJIキー、または下の4つのパッドを曲に合わせて押してね。入力したノーツはその場で記録されます。</p><div class="actions"><button id="ed-record">▶ 入力開始</button><button id="ed-stop" class="alt" disabled>■ 入力終了</button></div></div><p id="ed-status" role="status">音源を読み込んで編集方法を選択してください。</p></div><div class="editor-tools"><label>スナップ（1拍）<select id="ed-snap"><option value="64">64分</option><option value="32">32分</option><option value="16" selected>16分</option><option value="8">8分</option><option value="4">4分</option><option value="0">なし</option></select></label><div class="ed-grid-tools"><button id="ed-undo" type="button" class="alt ed-tool-icon" title="取り消し" aria-label="取り消し" disabled>↶</button><button id="ed-input-mode" type="button" class="alt ed-tool-active" aria-pressed="true">入力・消去</button><button id="ed-select-mode" type="button" class="alt" aria-pressed="false">選択</button><button id="ed-delete-selected" type="button" class="alt ed-tool-icon" title="選択したノーツを消去" aria-label="選択したノーツを消去" hidden>⌫</button></div></div><p id="ed-grid-help" class="muted editor-grid-help">拍を押すとBPM・拍子変更。マスを押すと単押し、右へドラッグすると長押し。黄色い末端をドラッグして長さを変更。</p><div class="ed-timeline-nav"><button type="button" class="alt" id="ed-prev-bar" aria-label="前の小節">◀</button><input id="ed-scroll" type="range" min="0" max="100" value="0" step=".01" aria-label="譜面の表示位置"><button type="button" class="alt" id="ed-next-bar" aria-label="次の小節">▶</button></div><div class="ed-timeline-shell"><div class="ed-beat-inline" id="ed-beat-inline" hidden><label>BPM<input id="beat-bpm" type="text" inputmode="numeric" maxlength="3" pattern="[0-9]+" aria-label="この拍からのBPM"></label><label>拍子<input id="beat-signature" type="number" inputmode="numeric" min="2" max="12" step="1" aria-label="この拍からの拍子"></label></div><div class="editor-timeline-wrap"><div class="editor-timeline virtual-timeline" id="ed-grid"><canvas id="ed-canvas" aria-label="譜面入力欄。上部の拍でBPMと拍子を設定できます"></canvas></div></div></div><audio class="ed-timeline-audio" id="ed-player" controls preload="metadata" aria-label="譜面確認用の音源再生バー"></audio><div class="editor-footer"><button id="ed-save">上書き保存</button><button id="ed-delete-song" type="button" class="alt ed-danger" hidden>この自作曲を削除</button><button id="ed-export" class="alt">譜面JSONを書き出す</button><label class="import-label">譜面JSONを読み込む<input type="file" id="ed-json" accept="application/json,.json"></label></div></section>`);
 const state=editorState={song:existing?{...existing,id:existing.id,kind:existing.kind,notes:existing.notes.map(n=>({...n,l:[...n.l]}))}:{id:'user-'+Date.now(),title:'',artist:'',bpm:120,preview:0,notes:[],kind:'user',difficulty:'HARD'},recording:false,mode:'manual',selected:-1,recordStarts:new Map()};
 const chartDrafts={};
 state.song.timeSignatures=signatureEvents(state.song);state.song.tempoChanges=tempoEvents(state.song).slice(1);
 const player=$('#ed-player');editorAudio=player;
 player.addEventListener('play',()=>{try{audio()}catch{}});
 $('#ed-difficulty').value=state.song.difficulty||'HARD';$('#ed-title').value=state.song.title;$('#ed-artist').value=state.song.artist||'';$('#ed-bpm').value=normalizeBpm(state.song.bpm);$('#ed-preview').value=state.song.preview||0;$('#ed-chart-start').value=state.song.chartStart||0;$('#ed-chart-end').value=state.song.chartEnd??'';
 let coverObjectURL=null;
 function showCover(){
  const img=$('#ed-cover-preview');if(coverObjectURL){URL.revokeObjectURL(coverObjectURL);coverObjectURL=null}
  const src=state.song.coverBlob?(coverObjectURL=URL.createObjectURL(state.song.coverBlob)):state.song.coverUrl;
  if(src){img.src=src;img.hidden=false}else{img.removeAttribute('src');img.hidden=true}
 }
 function syncAudio(){
  if(editorURL){URL.revokeObjectURL(editorURL);editorURL=null}
  player.pause();const src=state.song.audioBlob?(editorURL=URL.createObjectURL(state.song.audioBlob)):state.song.audioUrl;if(src)player.src=src;else{player.removeAttribute('src');player.load()}
  if(src){prepareMedia(player,src);mediaVolume(player,songVolume());applySongNormalization(player,state.song,false)}
  else{mediaAnalysisToken.delete(player);mediaNormalization.delete(player);mediaVolume(player,songVolume())}
 }
 syncAudio();showCover();
 function status(msg){$('#ed-status').textContent=msg}
 if(isOfficial){
  screen.querySelector('.editor-heading h2').textContent='公式譜面編集';$('#audio-drop').hidden=true;
  status(officialRecovered?'端末の保存済み公式譜面を復元しました。上書き保存して assets/official-charts.json に戻してください。':officialFileHandle?'保存先を設定済みです。':'初回のみ assets/official-charts.json を保存先に指定してください。');
  if(typeof window.showSaveFilePicker==='function'){
   const changeTarget=document.createElement('button');changeTarget.type='button';changeTarget.className='alt';changeTarget.textContent='保存先を変更';
   changeTarget.onclick=async()=>{if(state.saving)return;await forgetOfficialFileHandle();if(editorState===state)status('次の上書き保存で保存先を選択してください。')};$('.editor-footer').append(changeTarget);
  }
  if(Object.keys(officialBackup).length){
   const backup=document.createElement('button');backup.type='button';backup.className='alt';backup.textContent='公式譜面バックアップ';
   backup.onclick=()=>downloadOfficialFile(JSON.stringify({format:OFFICIAL_FORMAT,songs:officialBackup},null,2),'official-charts-backup.json');$('.editor-footer').append(backup);
  }
 }
 function readDataURL(blob){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.readAsDataURL(blob)})}
 let loadingCover=0;
 async function loadFile(file,kind){
  if(!file||(isOfficial&&kind==='audio'))return;
  const good=kind==='audio'?file.type.startsWith('audio/'):file.type.startsWith('image/');
  if(!good){status('対応する音声または画像ファイルを選んでください');return}
  try{
   if(kind==='audio'){
    remember();state.song.audioBlob=file;delete state.song.audioUrl;delete state.song.loudness;syncAudio();renderGrid();
   }else{
    const request=++loadingCover;
    const url=isOfficial?await readDataURL(file):null;
    if(editorState!==state||request!==loadingCover)return;
    if(isOfficial&&!validOfficialCover(url))throw Error('画像形式が不正です');
    remember();if(isOfficial){state.song.coverUrl=url;delete state.song.coverBlob}else{state.song.coverBlob=file;delete state.song.coverUrl}showCover();
   }
   status(file.name+' を取り込みました');
  }catch{if(editorState===state)status('ファイルを取り込めませんでした')}
 }
 for(const kind of ['audio','cover']){$(`#ed-${kind}`).onchange=e=>loadFile(e.target.files[0],kind);const zone=$(`#${kind}-drop`);zone.addEventListener('dragover',e=>{e.preventDefault();zone.classList.add('drag-over')});zone.addEventListener('dragleave',()=>zone.classList.remove('drag-over'));zone.addEventListener('drop',e=>{e.preventDefault();zone.classList.remove('drag-over');loadFile(e.dataTransfer.files[0],kind)});$(`#ed-load-${kind}`).onclick=async()=>{const url=$(`#ed-${kind}-url`).value.trim();if(!/^https:\/\//i.test(url)){status('HTTPSのURLを入力してください');return}try{status('URLを読み込み中…');const res=await fetch(url);if(!res.ok)throw Error(res.status);const blob=await res.blob();if(editorState===state)await loadFile(new File([blob],kind==='audio'?'imported.mp3':'imported.png',{type:blob.type}),kind)}catch{if(editorState===state)status('URLを取得できません。CORS制限や配信元の設定を確認してください')}}}
 $('#editor-back').onclick=()=>{if(state.saving)return;if(state.recording)endLive();if(workingKey()!==savedFingerprint&&!window.confirm('保存していない変更があります。楽曲選択へ戻ると、未保存の内容は失われます。戻りますか？'))return;clearOfficialResume();stopEditorAudio();musicSelect(isOfficial?{songId:existing.id}:null)};
 function bpm(){const value=$('#ed-bpm').value;return validBpm(value)?Number(value):normalizeBpm(state.song.bpm)}
 function editorMap(){return tempoMap({...state.song,bpm:bpm()})}
 // Compatibility hooks for import and difficulty switching; changes are represented in the timeline.
 function renderTempos(){}
 function renderSignatures(){}
 let selectedBeat=null;
 function closeBeatEditor(){
  if(selectedBeat===null)return;
  selectedBeat=null;$('#ed-beat-inline').hidden=true;requestPaint();
 }
 state.cancelBeatEditor=()=>{if(selectedBeat===null)return false;closeBeatEditor();return true};
 function positionBeatEditor(){
  if(selectedBeat===null||!layout)return;
  const panel=$('#ed-beat-inline'),shell=wrap.parentElement;
  const x=wrap.clientLeft+LABEL+selectedBeat*layout.snap*layout.cellWidth+layout.cellWidth/2-wrap.scrollLeft;
  if(x<LABEL||x>shell.clientWidth){closeBeatEditor();return}
  const max=Math.max(0,shell.clientWidth-panel.offsetWidth);
  const left=Math.max(0,Math.min(max,x-panel.offsetWidth/2));
  panel.style.left=left+'px';panel.style.setProperty('--pointer-x',Math.max(9,Math.min(panel.offsetWidth-9,x-left))+'px');
 }
 function openBeatEditor(beat){
  if(state.recording)return;
  selectedBeat=beat;
  const panel=$('#ed-beat-inline'),bpmInput=$('#beat-bpm'),sigInput=$('#beat-signature');
  bpmInput.value=editorMap().filter(e=>e.beat<=beat).at(-1).bpm;
  sigInput.value=signatureEvents(state.song).filter(e=>e.beat<=beat).at(-1).beats;
  sigInput.disabled=!Number.isInteger(beat);
  panel.hidden=false;positionBeatEditor();requestPaint();
 }
 function applyBeatBpm(){
  if(selectedBeat===null)return;
  const input=$('#beat-bpm'),n=Number(input.value),beat=selectedBeat;
  if(!validBpm(input.value))return;
  if(n===editorMap().filter(e=>e.beat<=beat).at(-1).bpm)return;remember();
  if(beat===0){$('#ed-bpm').value=n;state.song.bpm=n}
  else{
   const previous=tempoEvents({...state.song,bpm:bpm()}).filter(e=>e.beat<beat).at(-1).bpm;
   const events=state.song.tempoChanges.filter(e=>e.beat!==beat);
   if(n!==previous)events.push({beat,bpm:n});
   state.song.tempoChanges=tempoEvents({...state.song,bpm:bpm(),tempoChanges:events}).slice(1);
  }
  renderGrid();
 }
 function applyBeatSignature(){
  if(selectedBeat===null||!Number.isInteger(selectedBeat))return;
  const input=$('#beat-signature'),beats=Number(input.value),beat=selectedBeat;
  if(input.value===''||!Number.isInteger(beats)||beats<2||beats>12)return;
  if(beats===signatureEvents(state.song).filter(e=>e.beat<=beat).at(-1).beats)return;remember();
  const previous=signatureEvents(state.song).filter(e=>e.beat<beat).at(-1)?.beats||4;
  const events=state.song.timeSignatures.filter(e=>e.beat!==beat);
  if(beat===0||beats!==previous)events.push({beat,beats});
  state.song.timeSignatures=signatureEvents({...state.song,timeSignatures:events});
  renderGrid();
 }
 // Keep both BPM fields integer-only, including paste and IME input.
 function bindIntegerBpm(input,fallback){
  let last=String(fallback());
  input.addEventListener('focus',()=>{last=validBpm(input.value)?input.value:String(fallback())});
  input.addEventListener('beforeinput',e=>{if(e.data!==null&&e.data!==undefined&&!/^\d+$/.test(e.data))e.preventDefault()});
  input.addEventListener('paste',e=>{const value=e.clipboardData?.getData('text')||'';if(!/^\d{1,3}$/.test(value))e.preventDefault()});
  input.addEventListener('input',()=>{if(input.value==='')return;if(!validBpm(input.value))input.value=last;else last=input.value},true);
  input.addEventListener('blur',()=>{if(!validBpm(input.value))input.value=last});
 }
 bindIntegerBpm($('#ed-bpm'),()=>normalizeBpm(state.song.bpm));
 bindIntegerBpm($('#beat-bpm'),()=>selectedBeat===null?bpm():editorMap().filter(e=>e.beat<=selectedBeat).at(-1).bpm);
 $('#beat-bpm').addEventListener('input',applyBeatBpm);
 $('#beat-signature').addEventListener('input',applyBeatSignature);
 // Restore the last valid value if an incomplete number was left in the input.
 $('#beat-bpm').addEventListener('blur',()=>{if(selectedBeat!==null)$('#beat-bpm').value=editorMap().filter(e=>e.beat<=selectedBeat).at(-1).bpm});
 $('#beat-signature').addEventListener('blur',()=>{if(selectedBeat!==null)$('#beat-signature').value=signatureEvents(state.song).filter(e=>e.beat<=selectedBeat).at(-1).beats});
 function outsideBeatEditor(e){if(selectedBeat!==null&&!e.target.closest('#ed-beat-inline')&&e.target!==cv)closeBeatEditor()}
 document.addEventListener('pointerdown',outsideBeatEditor,true);
 for(const input of [$('#beat-bpm'),$('#beat-signature')])input.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key==='Escape'){e.preventDefault();input.blur();closeBeatEditor()}});
 function quantize(t){const snap=Number($('#ed-snap').value);const map=editorMap();return snap?timeAtBeat(map,Math.round(beatAtTime(map,t)*snap)/snap):Math.round(t*1000)/1000}
 function addNote(l,t,duration=0,fromLive=false){remember();t=Math.max(0,quantize(t));const type=duration>0?'hold':'tap';const map=editorMap(),snap=Number($('#ed-snap').value)||0;const existing=state.song.notes.findIndex(n=>n.l.includes(l)&&(fromLive?Math.abs(n.t-t)<.005:snap?Math.round(beatAtTime(map,n.t)*snap)===Math.round(beatAtTime(map,t)*snap):Math.abs(n.t-t)<.005));if(existing>=0){const n=state.song.notes[existing];if(n.l.length>1){const lanes=n.l.filter(x=>x!==l);state.song.notes[existing]={...n,l:lanes,type:n.type==='hold'?'hold':lanes.length>1?'double':'tap'}}else state.song.notes.splice(existing,1);if(fromLive)state.song.notes.push({t,l:[l],type,duration})}else state.song.notes.push({t,l:[l],type,duration});renderGrid();updateLiveUI();if(fromLive)focusTimeline(t)}
 // Virtualized drawing: a viewport-sized canvas, while the surrounding scroll area
 // retains the full chart length. This avoids thousands of HTML buttons per note grid.
 const grid=$('#ed-grid'),wrap=grid.parentElement,cv=$('#ed-canvas'),cx=cv.getContext('2d'),scrollBar=$('#ed-scroll');
 const LABEL=46,MEASURE_H=26,BEAT_H=34,LANE_H=48,H=MEASURE_H+BEAT_H+4*LANE_H;
 let layout=null,allNotes=[],relations={groups:[],blue:new Set()},selectedNote=null,drag=null,paintRaf=0,dragRaf=0,playbackRaf=0;
 let gridMode='input',selection=new Map();
 function isSelected(n){return selection.get(n.source)?.has(n.l)||false}
 function selectNotes(notes){selection=new Map();for(const n of notes){if(!selection.has(n.source))selection.set(n.source,new Set());selection.get(n.source).add(n.l)}updateSelectionUI();requestPaint()}
 function updateSelectionUI(){const b=$('#ed-delete-selected');b.hidden=gridMode!=='select'||!selection.size}
 function setGridMode(mode){gridMode=mode;selectedNote=null;selectNotes([]);$('#ed-input-mode').classList.toggle('ed-tool-active',mode==='input');$('#ed-select-mode').classList.toggle('ed-tool-active',mode==='select');$('#ed-input-mode').setAttribute('aria-pressed',String(mode==='input'));$('#ed-select-mode').setAttribute('aria-pressed',String(mode==='select'));$('#ed-grid-help').textContent=mode==='select'?'ドラッグで範囲選択。選んだノーツをドラッグでまとめて移動、⌫で消去。':'拍を押すとBPM・拍子変更。マスを押すと単押し、右へドラッグすると長押し。黄色い末端で長さを変更。'}
 $('#ed-input-mode').onclick=()=>setGridMode('input');$('#ed-select-mode').onclick=()=>setGridMode('select');
 function removeSelected(){
  if(!selection.size||state.recording||state.mode!=='manual')return;
  remember();state.song.notes=state.song.notes.flatMap(n=>{const selected=selection.get(n);if(!selected)return [n];const lanes=n.l.filter(l=>!selected.has(l));return lanes.length?[{...n,l:lanes,type:n.type==='hold'?'hold':lanes.length>1?'double':'tap'}]:[]});
  selectNotes([]);renderGrid();updateLiveUI();
 }
 $('#ed-delete-selected').onclick=removeSelected;
 const history=[];
 const fields=['ed-title','ed-artist','ed-difficulty','ed-bpm','ed-preview','ed-chart-start','ed-chart-end'];
 const initialCharts=isOfficial?Object.fromEntries(['HARD','MASTER'].map(d=>[d,officialDifficulty(existing.id,d)])):{};
 const blobIds=new WeakMap();let nextBlobId=0;
 function blobKey(blob){if(!blob)return null;if(!blobIds.has(blob))blobIds.set(blob,++nextBlobId);return blobIds.get(blob)}
 function cloneSong(song){return {...song,notes:song.notes.slice(),timeSignatures:(song.timeSignatures||[]).slice(),tempoChanges:(song.tempoChanges||[]).slice()}}
 function snapshot(){return {song:cloneSong(state.song),fields:Object.fromEntries(fields.map(id=>[id,$('#'+id).value])),drafts:{...chartDrafts}}}
 function updateUndoUI(){$('#ed-undo').disabled=!history.length||state.recording}
 function remember(before=null){history.push(before||snapshot());updateUndoUI()}
 function workingSong(){return {...state.song,title:$('#ed-title').value,artist:$('#ed-artist').value,difficulty:$('#ed-difficulty').value,bpm:bpm(),preview:Math.max(0,Number($('#ed-preview').value)||0),chartStart:Math.max(0,Number($('#ed-chart-start').value)||0),chartEnd:$('#ed-chart-end').value===''?null:Number($('#ed-chart-end').value)}}
 function chartKey(song){return [song.bpm,song.chartStart||0,song.chartEnd??null,signatureEvents(song),tempoEvents(song),song.notes.map(n=>[n.t,[...n.l].sort((a,b)=>a-b).join(','),n.type==='hold'?'hold':'tap',n.type==='hold'?Number(n.duration)||0:0]).sort((a,b)=>a[0]-b[0]||a[1].localeCompare(b[1])||a[2].localeCompare(b[2])||a[3]-b[3])]}
 function workingKey(){const song=workingSong(),shared=[song.title,song.artist,song.preview,song.coverUrl||'',blobKey(song.coverBlob),song.audioUrl||'',blobKey(song.audioBlob)];return JSON.stringify([shared,isOfficial?['HARD','MASTER'].map(d=>chartKey(d===song.difficulty?song:chartDrafts[d]||initialCharts[d])):[song.difficulty,chartKey(song)]])}
 function officialChartKeys(){const song=workingSong();return Object.fromEntries(['HARD','MASTER'].map(d=>[d,JSON.stringify(chartKey(d===song.difficulty?song:chartDrafts[d]||initialCharts[d]))]))}
 let savedFingerprint=workingKey(),savedChartKeys=isOfficial?officialChartKeys():null;
 function undo(){
  if(!history.length||state.recording)return;
  const old=history.pop(),audioChanged=state.song.audioBlob!==old.song.audioBlob||state.song.audioUrl!==old.song.audioUrl,coverChanged=state.song.coverBlob!==old.song.coverBlob||state.song.coverUrl!==old.song.coverUrl;
  loadingCover++;closeBeatEditor();selectedNote=null;selectNotes([]);
  state.song=cloneSong(old.song);for(const d of Object.keys(chartDrafts))delete chartDrafts[d];Object.assign(chartDrafts,old.drafts);
  for(const id of fields)$('#'+id).value=old.fields[id];
  if(audioChanged)syncAudio();if(coverChanged)showCover();
  renderGrid();updateLiveUI();updateUndoUI();status('編集を取り消しました');
 }
 $('#ed-undo').onclick=undo;
 for(const id of fields){
  if(isOfficial&&id==='ed-difficulty')continue;
  const input=$('#'+id);let before=null,value=input.value,recorded=false;
  input.addEventListener('focus',()=>{before=snapshot();value=input.value;recorded=false});
  const recordField=()=>{if(before&&!recorded&&input.value!==value){remember(before);recorded=true}};
  input.addEventListener('input',recordField);input.addEventListener('change',recordField);
 }
 function editorKeys(e){
  if(e.target.closest('input,textarea,select,[contenteditable="true"]')||state.recording)return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!e.shiftKey){e.preventDefault();undo()}
  else if(gridMode==='select'&&selection.size&&(e.key==='Delete'||e.key==='Backspace')){e.preventDefault();removeSelected()}
 }
 document.addEventListener('keydown',editorKeys);

 const noteRadius=(width)=>Math.max(5,Math.min(11,width*.38));
 const widthFor=snap=>snap>=64?13:snap>=32?15:snap>=16?18:snap>=8?24:34;
 function removeLane(source,lane){
  const i=state.song.notes.indexOf(source);if(i<0)return;
  if(source.l.length>1){const lanes=source.l.filter(x=>x!==lane);state.song.notes[i]={...source,l:lanes,type:source.type==='hold'?'hold':lanes.length>1?'double':'tap'}}else state.song.notes.splice(i,1);
 }
 function indexNotes(){
  allNotes=state.song.notes.flatMap(n=>n.l.map(l=>({source:n,l,t:n.t,type:n.type||'tap',duration:Number(n.duration)||0,beat:beatAtTime(layout.map,n.t),endBeat:beatAtTime(layout.map,n.t+(Number(n.duration)||0))})));
  relations=chartLinks(allNotes);
 }
 function focusTimeline(t){if(!layout)return;const x=LABEL+beatAtTime(layout.map,t)*layout.snap*layout.cellWidth;wrap.scrollLeft=Math.max(0,x-wrap.clientWidth*.42);requestPaint()}
 function playbackBeat(){
  if(!layout)return null;
  const t=player.currentTime-(Number($('#ed-chart-start').value)||0);
  return Math.max(0,Math.min(layout.lastBeat,beatAtTime(layout.map,t)));
 }
 function followPlayback(){
  if(!layout||drag||selectedBeat!==null)return;
  const beat=playbackBeat();if(beat===null)return;
  const x=LABEL+beat*layout.snap*layout.cellWidth+layout.cellWidth/2;
  const desired=Math.max(0,x-wrap.clientWidth*.40);
  if(Math.abs(wrap.scrollLeft-desired)>1)wrap.scrollLeft=desired;
 }
 function playbackFrame(){
  playbackRaf=0;if(!cv.isConnected)return;
  if(!player.paused){followPlayback();requestPaint();playbackRaf=requestAnimationFrame(playbackFrame)}
 }
 function startPlaybackTracking(){if(!playbackRaf)playbackRaf=requestAnimationFrame(playbackFrame)}
 player.addEventListener('play',startPlaybackTracking);
 player.addEventListener('seeked',()=>{if(cv.isConnected){followPlayback();requestPaint()}});
 player.addEventListener('pause',()=>{if(playbackRaf)cancelAnimationFrame(playbackRaf);playbackRaf=0;requestPaint()});
 player.addEventListener('ended',()=>{requestPaint()});
 function requestPaint(){if(!paintRaf)paintRaf=requestAnimationFrame(()=>{paintRaf=0;paintTimeline()})}
 function paintTimeline(){
  if(!layout||!cv.isConnected)return;
  const w=Math.max(1,wrap.clientWidth),ratio=Math.min(2,window.devicePixelRatio||1);
  if(cv.width!==Math.round(w*ratio)||cv.height!==Math.round(H*ratio)){cv.width=Math.round(w*ratio);cv.height=Math.round(H*ratio);cv.style.width=w+'px';cv.style.height=H+'px'}
  cx.setTransform(ratio,0,0,ratio,0,0);cx.clearRect(0,0,w,H);
  const {snap,cellWidth,map,steps,measures}=layout,scroll=wrap.scrollLeft,header=MEASURE_H+BEAT_H,xAt=b=>LABEL+b*snap*cellWidth+cellWidth/2-scroll,edgeAt=b=>LABEL+b*snap*cellWidth-scroll,yAt=l=>header+(l+.5)*LANE_H,visible=(x,r=0)=>x+r>=LABEL&&x-r<=w;
  cx.fillStyle='#111728';cx.fillRect(0,0,w,H);cx.fillStyle='#26354e';cx.fillRect(LABEL,0,w,MEASURE_H);cx.fillStyle='#1d3049';cx.fillRect(LABEL,MEASURE_H,w,BEAT_H);
  for(let l=0;l<4;l++){cx.fillStyle=l%2?'#172238':'#1d2a42';cx.fillRect(LABEL,header+l*LANE_H,w,LANE_H)}
  cx.save();cx.beginPath();cx.rect(LABEL,0,w-LABEL,H);cx.clip();
  if(selectedBeat!==null){cx.fillStyle='#77d9ff60';cx.fillRect(edgeAt(selectedBeat),MEASURE_H,cellWidth,BEAT_H)}
  const lo=Math.max(0,Math.floor(scroll/cellWidth)-1),hi=Math.min(steps,Math.ceil((scroll+w-LABEL)/cellWidth)+1),sig=signatureEvents(state.song),tempo=tempoEvents({...state.song,bpm:bpm()});
  for(let k=lo;k<=hi;k++){
   const x=LABEL+k*cellWidth-scroll;const beat=k/snap;
   const beatLine=k%snap===0;
   cx.strokeStyle=beatLine?'#657d9b':'#35455e';cx.lineWidth=beatLine?1.5:.8;cx.beginPath();cx.moveTo(x,MEASURE_H);cx.lineTo(x,H);cx.stroke();
   if(beatLine&&k<steps){
    const mi=measures.findLastIndex(b=>b<=beat+1e-8),number=Math.round(beat-(measures[mi]||0))+1;
    cx.font='bold 12px system-ui';cx.textAlign='center';cx.fillStyle='#d6e5f7';cx.fillText(String(number),x+cellWidth/2,MEASURE_H+15);
    const te=tempo.find(e=>Math.abs(e.beat-beat)<1e-8),se=sig.find(e=>Math.abs(e.beat-beat)<1e-8);
    if(te||se){cx.fillStyle='#ffda84';cx.font='bold 10px system-ui';cx.textAlign='left';cx.fillText([te?String(te.bpm)+' BPM':'',se?String(se.beats)+'/4':''].filter(Boolean).join(' · '),x+3,MEASURE_H+29)}
   }
  }
  for(const e of tempo){if(Number.isInteger(e.beat))continue;const x=edgeAt(e.beat);if(!visible(x,10))continue;cx.strokeStyle='#ffd77b';cx.lineWidth=2;cx.beginPath();cx.moveTo(x,MEASURE_H);cx.lineTo(x,header);cx.stroke();cx.fillStyle='#ffda84';cx.font='bold 10px system-ui';cx.textAlign='left';cx.fillText(String(e.bpm)+' BPM',x+3,MEASURE_H+29)}
  // All lane separators and full-height measure boundaries.
  for(let r=0;r<=4;r++){cx.strokeStyle='#8190a9';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(LABEL,header+r*LANE_H);cx.lineTo(w,header+r*LANE_H);cx.stroke()}
  cx.strokeStyle='#8190a9';cx.lineWidth=1;cx.beginPath();cx.moveTo(LABEL,MEASURE_H);cx.lineTo(w,MEASURE_H);cx.stroke();
  for(let m=0;m<measures.length;m++){const x=edgeAt(measures[m]);if(x<LABEL-2||x>w+2)continue;cx.strokeStyle='#f7d779';cx.lineWidth=3.5;cx.beginPath();cx.moveTo(x,0);cx.lineTo(x,H);cx.stroke();cx.fillStyle='#fff3cf';cx.font='bold 15px system-ui';cx.textAlign='left';cx.fillText(String(m+1),x+7,18)}
  const r=noteRadius(cellWidth);
  // Full-width hold bodies and cyan same-time connections, including hold interiors and ends.
  for(const n of allNotes){if(n.type!=='hold')continue;const x=xAt(n.beat),end=xAt(n.endBeat),y=yAt(n.l);if(end<LABEL||x>w)continue;cx.strokeStyle='#ffd05d99';cx.lineWidth=Math.max(6,r*1.25);cx.lineCap='round';cx.beginPath();cx.moveTo(Math.max(LABEL-r,x),y);cx.lineTo(Math.min(w+r,end),y);cx.stroke()}
  for(const link of relations.groups){const x=xAt(beatAtTime(map,link.time));if(!visible(x,r))continue;const ys=link.lanes.map(yAt);cx.strokeStyle='#50d9ff';cx.lineWidth=2.5;cx.beginPath();cx.moveTo(x,Math.min(...ys));cx.lineTo(x,Math.max(...ys));cx.stroke()}
  function dot(x,y,color,selected=false){if(!visible(x,r+4))return;cx.fillStyle=color;cx.beginPath();cx.arc(x,y,r,0,Math.PI*2);cx.fill();cx.strokeStyle=selected?'#9ef5ff':'#f4fbff';cx.lineWidth=selected?3:.8;cx.stroke();cx.fillStyle='#ffffffa0';cx.beginPath();cx.arc(x-r*.27,y-r*.28,Math.max(1,r*.22),0,Math.PI*2);cx.fill()}
  for(const n of allNotes){
   const color=n.type==='hold'?'#ffda54':relations.blue.has(n)?'#4bd6ff':'#ff78cb',x=xAt(n.beat),y=yAt(n.l),sel=isSelected(n)||(selectedNote?.source===n.source&&selectedNote.l===n.l);
   dot(x,y,color,sel);if(n.type==='hold')dot(xAt(n.endBeat),y,color,sel);
  }
  if(drag?.mode==='note'){
   const x=xAt(drag.startBeat),end=xAt(drag.endBeat),y=yAt(drag.lane),hold=drag.endBeat>drag.startBeat+1e-7;
   if(hold){cx.strokeStyle='#fff19a';cx.lineWidth=9;cx.beginPath();cx.moveTo(x,y);cx.lineTo(end,y);cx.stroke()}
   dot(x,y,hold?'#ffdf58':'#ff78cb',true);if(hold)dot(end,y,'#ffdf58',true);
  }
  if(drag?.mode==='select-box'&&drag.moved){const x1=drag.initialX+drag.initialScroll-scroll,x2=drag.lastX,y1=drag.initialY,y2=drag.lastY;cx.fillStyle='#65cfff33';cx.strokeStyle='#a9e8ff';cx.lineWidth=1.5;cx.fillRect(Math.min(x1,x2),Math.min(y1,y2),Math.abs(x2-x1),Math.abs(y2-y1));cx.strokeRect(Math.min(x1,x2),Math.min(y1,y2),Math.abs(x2-x1),Math.abs(y2-y1))}
  if(drag?.mode==='move-selection'&&drag.moved){cx.save();cx.globalAlpha=.75;for(const n of allNotes.filter(isSelected)){const x=xAt(n.beat+drag.deltaBeat),end=xAt(n.endBeat+drag.deltaBeat),y=yAt(n.l+drag.deltaLane),color=n.type==='hold'?'#ffda54':relations.blue.has(n)?'#4bd6ff':'#ff78cb';if(n.type==='hold'){cx.strokeStyle=color;cx.lineWidth=7;cx.beginPath();cx.moveTo(x,y);cx.lineTo(end,y);cx.stroke();dot(end,y,color,true)}dot(x,y,color,true)}cx.restore()}
  const pb=playbackBeat();if(pb!==null&&Number.isFinite(player.duration)&&player.duration>0){const px=xAt(pb);if(visible(px,2)){cx.strokeStyle='#f0ffff';cx.shadowColor='#53dfff';cx.shadowBlur=5;cx.lineWidth=2;cx.beginPath();cx.moveTo(px,MEASURE_H);cx.lineTo(px,H);cx.stroke();cx.shadowBlur=0}}
  cx.restore();
  cx.fillStyle='#202e43';cx.fillRect(0,0,LABEL,H);cx.strokeStyle='#8190a9';cx.lineWidth=2;cx.beginPath();cx.moveTo(LABEL,0);cx.lineTo(LABEL,H);cx.stroke();
  cx.textAlign='center';cx.font='bold 16px system-ui';cx.fillStyle='#f6f9ff';for(let l=0;l<4;l++){cx.fillText('EFJI'[l],LABEL/2,yAt(l)+6);cx.strokeStyle='#657d9b';cx.lineWidth=1;cx.beginPath();cx.moveTo(0,header+l*LANE_H);cx.lineTo(LABEL,header+l*LANE_H);cx.stroke()}
  positionBeatEditor();const max=wrap.scrollWidth-wrap.clientWidth;scrollBar.value=max>0?String(scroll/max*100):'0';
 }
 function renderGrid(){
  if(!cv.isConnected)return;
  const free=Number($('#ed-snap').value)===0,snap=Math.max(1,Number($('#ed-snap').value)||16),map=editorMap(),end=Number($('#ed-chart-end').value)||player.duration||state.song.duration||120,start=Number($('#ed-chart-start').value)||0;
  const duration=Math.max(.1,end-start),lastBeat=beatAtTime(map,duration),beats=Math.max(32,Math.ceil(lastBeat/4)*4),cellWidth=widthFor(snap),steps=Math.min(Math.floor(8000000/cellWidth),Math.ceil(beats*snap));
  layout={snap,free,map,steps,cellWidth,measures:measureBeats(state.song,steps/snap+1),duration,lastBeat};
  grid.style.width=Math.max(wrap.clientWidth,LABEL+steps*cellWidth+2)+'px';grid.style.height=H+'px';indexNotes();requestPaint()
 }
 function coordinates(event){const r=cv.getBoundingClientRect();return {x:event.clientX-r.left,y:event.clientY-r.top}}
 function beatFromX(x){const {snap,free,cellWidth,lastBeat}=layout;const raw=(x-LABEL+wrap.scrollLeft)/cellWidth;const step=free?Math.max(0,raw-.5):Math.floor(raw);return Math.max(0,Math.min(lastBeat,Math.max(0,step)/snap))}
 function hitTest(lane,beat){
  const tolerance=.55/layout.snap;
  const same=allNotes.filter(n=>n.l===lane);
  const tail=same.find(n=>n.type==='hold'&&Math.abs(n.endBeat-beat)<=tolerance);
  const head=same.find(n=>Math.abs(n.beat-beat)<=tolerance);
  const body=same.find(n=>n.type==='hold'&&beat>n.beat&&beat<n.endBeat);
  return head?{note:head,part:'head'}:tail?{note:tail,part:'tail'}:body?{note:body,part:'body'}:null;
 }
 function updateDrag(x,y=drag?.lastY){
  if(!drag||!['note','select-box','move-selection'].includes(drag.mode))return;
  if(Math.abs(x-drag.initialX)>5||Math.abs(wrap.scrollLeft-drag.initialScroll)>4||(Number.isFinite(y)&&Math.abs(y-drag.initialY)>5))drag.moved=true;
  drag.lastX=x;if(Number.isFinite(y))drag.lastY=y;
  if(drag.moved&&drag.mode==='note')drag.endBeat=Math.max(drag.startBeat,beatFromX(x));
  if(drag.moved&&drag.mode==='select-box'){
   const a=drag.initialX+drag.initialScroll,b=x+wrap.scrollLeft,lo=Math.min(a,b),hi=Math.max(a,b),top=Math.min(drag.initialY,drag.lastY),bottom=Math.max(drag.initialY,drag.lastY),r=noteRadius(layout.cellWidth),header=MEASURE_H+BEAT_H;
   selectNotes(allNotes.filter(n=>{const head=LABEL+n.beat*layout.snap*layout.cellWidth+layout.cellWidth/2,tail=LABEL+n.endBeat*layout.snap*layout.cellWidth+layout.cellWidth/2,cy=header+(n.l+.5)*LANE_H;return Math.max(head,tail)+r>=lo&&Math.min(head,tail)-r<=hi&&cy+r>=top&&cy-r<=bottom}));
  }
  if(drag.moved&&drag.mode==='move-selection'){
   const units=(x-drag.initialX+wrap.scrollLeft-drag.initialScroll)/layout.cellWidth;
   drag.deltaBeat=(layout.free?units:Math.round(units))/layout.snap;drag.deltaLane=Math.round((drag.lastY-drag.initialY)/LANE_H);
  }
  requestPaint();
 }
 function edgeScroll(){
  if(!drag||!['note','select-box','move-selection'].includes(drag.mode)||!drag.moved){dragRaf=0;return}
  const w=wrap.clientWidth,x=drag.lastX;let v=0;
  if(x>w-26)v=Math.min(22,3+(x-w+26)*.5);else if(x<LABEL+12)v=-Math.min(22,3+(LABEL+12-x)*.5);
  if(v){wrap.scrollLeft+=v;updateDrag(x)}dragRaf=requestAnimationFrame(edgeScroll)
 }
 function moveSelection(d){
  if(!d.moved||(!d.deltaBeat&&!d.deltaLane))return;
  const moving=allNotes.filter(isSelected),remaining=allNotes.filter(n=>!isSelected(n)),moved=[];
  for(const n of moving){
   const start=n.beat+d.deltaBeat,end=n.endBeat+d.deltaBeat,l=n.l+d.deltaLane;
   if(start<-.000001||end>layout.lastBeat+.000001||l<0||l>3){status('譜面の範囲外には移動できません');return}
   const t=Math.round(timeAtBeat(layout.map,Math.max(0,start))*1000000)/1000000,finish=Math.round(timeAtBeat(layout.map,Math.max(0,end))*1000000)/1000000,duration=n.type==='hold'?Math.max(0,finish-t):0;
   if([...remaining,...moved].some(p=>(Array.isArray(p.l)?p.l[0]:p.l)===l&&p.t<=t+duration+LINK_EPS&&p.t+(p.duration||0)>=t-LINK_EPS)){status('別のノーツと重なる位置には移動できません');return}
   moved.push({t,l:[l],type:n.type==='hold'?'hold':'tap',duration});
  }
  if(!moved.length)return;remember();
  state.song.notes=state.song.notes.flatMap(n=>{const selected=selection.get(n);if(!selected)return [n];const lanes=n.l.filter(l=>!selected.has(l));return lanes.length?[{...n,l:lanes,type:n.type==='hold'?'hold':lanes.length>1?'double':'tap'}]:[]}).concat(moved);
  selection=new Map(moved.map(n=>[n,new Set(n.l)]));renderGrid();updateSelectionUI();updateLiveUI();
 }
 cv.addEventListener('pointerdown',e=>{
  if(!layout||state.mode!=='manual'||e.button!==0||drag)return;
  const {x,y}=coordinates(e);if(x<LABEL){closeBeatEditor();return}closeBeatEditor();e.preventDefault();cv.setPointerCapture(e.pointerId);
  if(y<MEASURE_H){drag={mode:'pan',id:e.pointerId,initialX:x,initialScroll:wrap.scrollLeft};return}
  if(y<MEASURE_H+BEAT_H){const beat=Math.floor((x-LABEL+wrap.scrollLeft)/layout.cellWidth)/layout.snap;drag={mode:'beat',id:e.pointerId,initialX:x,initialScroll:wrap.scrollLeft,beat:Math.max(0,Math.min(layout.lastBeat,beat))};return}
  const lane=Math.floor((y-MEASURE_H-BEAT_H)/LANE_H);if(lane<0||lane>3)return;
  const b=beatFromX(x),hit=hitTest(lane,b),startBeat=hit?.note.beat??b;
  if(gridMode==='select'){
   const moving=hit&&isSelected(hit.note);
   if(!moving){selectNotes(hit?[hit.note]:[])}
   drag={mode:moving?'move-selection':'select-box',id:e.pointerId,initialX:x,initialY:y,lastX:x,lastY:y,initialScroll:wrap.scrollLeft,moved:false,deltaBeat:0,deltaLane:0};return;
  }
  // Existing actual timing is retained even for unsnapped generated notes.
  selectedNote=hit?.note||null;drag={mode:'note',id:e.pointerId,lane,hit,startBeat,endBeat:hit?.note.endBeat??b,initialX:x,initialY:y,lastX:x,lastY:y,initialScroll:wrap.scrollLeft,moved:false};requestPaint();
 });
 cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const {x,y}=coordinates(e);
  if(drag.mode==='pan'||drag.mode==='beat'){if(Math.abs(x-drag.initialX)>5){drag.moved=true;wrap.scrollLeft=drag.initialScroll+drag.initialX-x}return}
  updateDrag(x,y);if(drag.moved&&!dragRaf)dragRaf=requestAnimationFrame(edgeScroll)
 });
 function finishDrag(e,cancelled=false){
  if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;cancelAnimationFrame(dragRaf);dragRaf=0;
  if(cancelled){requestPaint();return}
  if(d.mode==='beat'){if(!d.moved)openBeatEditor(d.beat);return}
  if(d.mode==='select-box'){requestPaint();return}
  if(d.mode==='move-selection'){moveSelection(d);requestPaint();return}
  if(d.mode!=='note')return;
  const old=d.hit?.note,part=d.hit?.part;
  if(!d.moved&&old){if(part==='head'){remember();removeLane(old.source,d.lane);selectedNote=null;renderGrid();updateLiveUI()}else requestPaint();return}
  if(!d.moved&&d.startBeat>=layout.lastBeat-.000001){requestPaint();return}
  const t=old?old.t:timeAtBeat(layout.map,d.startBeat),end=d.moved?timeAtBeat(layout.map,d.endBeat):t,duration=Math.max(0,end-t);
  if(t+duration>layout.duration+.001){status('譜面終了位置を超えて配置できません');requestPaint();return}
  const conflict=allNotes.some(n=>n.l===d.lane&&n!==old&&(duration>LINK_EPS? n.t<=t+duration+LINK_EPS&&n.t+n.duration>=t-LINK_EPS : n.t<=t+LINK_EPS&&n.t+n.duration>=t-LINK_EPS));
  if(conflict){status('同じレーンのノーツと重なっています');requestPaint();return}
  remember();if(old)removeLane(old.source,d.lane);
  const source={t:Math.round(t*1000000)/1000000,l:[d.lane],type:duration>LINK_EPS?'hold':'tap',duration:Math.round(duration*1000000)/1000000};
  state.song.notes.push(source);selectedNote={source,l:d.lane};renderGrid();updateLiveUI();
 }
 cv.addEventListener('pointerup',e=>finishDrag(e));cv.addEventListener('pointercancel',e=>finishDrag(e,true));cv.addEventListener('lostpointercapture',e=>finishDrag(e,true));cv.addEventListener('contextmenu',e=>e.preventDefault());
 wrap.addEventListener('scroll',requestPaint,{passive:true});
 scrollBar.oninput=()=>{wrap.scrollLeft=(wrap.scrollWidth-wrap.clientWidth)*Number(scrollBar.value)/100};
 function shiftMeasure(direction){if(!layout)return;const now=wrap.scrollLeft/(layout.cellWidth*layout.snap),ms=layout.measures;const target=direction>0?(ms.find(b=>b>now+.02)??layout.lastBeat):([...ms].reverse().find(b=>b<now-.02)??0);wrap.scrollLeft=target*layout.cellWidth*layout.snap}
 $('#ed-prev-bar').onclick=()=>shiftMeasure(-1);$('#ed-next-bar').onclick=()=>shiftMeasure(1);
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(()=>{if(cv.isConnected)renderGrid()}):null;observer?.observe(wrap);
 state.cleanup=()=>{document.removeEventListener('keydown',editorKeys);if(coverObjectURL)URL.revokeObjectURL(coverObjectURL);document.removeEventListener('pointerdown',outsideBeatEditor,true);observer?.disconnect();cancelAnimationFrame(paintRaf);cancelAnimationFrame(dragRaf);cancelAnimationFrame(playbackRaf)};
 $('#ed-bpm').onchange=renderGrid;$('#ed-snap').onchange=renderGrid;$('#ed-chart-start').onchange=renderGrid;$('#ed-chart-end').onchange=renderGrid;
 player.addEventListener('loadedmetadata',()=>{if(cv.isConnected)renderGrid()});
 function updateLiveUI(){const lamp=$('#ed-live-lamp');if(!lamp)return;lamp.textContent=state.recording?'● INPUT ACTIVE':'● STANDBY';lamp.classList.toggle('is-active',state.recording);$('#ed-live-count').textContent=`入力ノーツ ${state.song.notes.length}`;$('#ed-record').disabled=state.recording;$('#ed-stop').disabled=!state.recording;$('#ed-mode-manual').classList.toggle('ed-mode-active',state.mode==='manual');$('#ed-mode-live').classList.toggle('ed-mode-active',state.mode==='live');updateUndoUI()}
 function endLive(message='リアルタイム入力を終了しました。配置したノーツを確認できます。'){for(const l of [...state.recordStarts.keys()])up(l);state.recording=false;state.recordStarts.clear();player.pause();updateLiveUI();status(message)}
 function setMode(mode){if(state.recording)endLive();state.mode=mode;closeBeatEditor();selectNotes([]);$('#ed-live-panel').hidden=mode!=='live';$('#ed-mode-help').textContent=mode==='live'?'音楽を流しながらEFJIで入力。入力中は赤いランプが点灯します。':'タイムラインのマスをクリックしてノーツを配置します。';updateLiveUI()}
 $('#ed-mode-manual').onclick=()=>setMode('manual');$('#ed-mode-live').onclick=()=>setMode('live');
 $('#ed-record').onclick=async()=>{if(!player.src){status('先に音源を読み込んでください');return}try{player.currentTime=Math.max(0,Number($('#ed-chart-start').value)||0);await player.play();state.recording=true;updateLiveUI();status('リアルタイム入力中：EFJIキーまたは入力パッドでノーツを追加できます')}catch{status('音源の再生に失敗しました')}};
 $('#ed-stop').onclick=()=>endLive();

 player.addEventListener('ended',()=>{if(state.recording)endLive('音源の再生が終了したため入力を停止しました')});
 player.addEventListener('pause',()=>{if(state.recording)endLive('音源が一時停止されたため入力を停止しました')});
 player.addEventListener('timeupdate',()=>{const el=$('#ed-live-time');if(!el)return;const t=Math.max(0,player.currentTime);el.textContent=`${String(Math.floor(t/60)).padStart(2,'0')}:${(t%60).toFixed(2).padStart(5,'0')}`;const end=Number($('#ed-chart-end').value);if(state.recording&&$('#ed-chart-end').value!==''&&player.currentTime>=end)endLive('譜面終了位置に達したため入力を停止しました')});
 const touch=document.createElement('div');touch.className='ed-touch';touch.innerHTML=['E','F','J','I'].map((n,i)=>`<button data-edit-lane="${i}" aria-label="${n}レーンに入力">${n}</button>`).join('');$('#ed-live-panel').append(touch);
 function down(l){if(!state.recording||player.paused||state.recordStarts.has(l))return;const t=player.currentTime-(Number($('#ed-chart-start').value)||0);state.recordStarts.set(l,{time:t,noteTime:Math.max(0,quantize(t))});addNote(l,t,0,true);touch.querySelector(`[data-edit-lane="${l}"]`)?.classList.add('ed-pad-pressed')}
 function up(l){if(!state.recordStarts.has(l))return;const entry=state.recordStarts.get(l),duration=player.currentTime-(Number($('#ed-chart-start').value)||0)-entry.time;state.recordStarts.delete(l);touch.querySelector(`[data-edit-lane="${l}"]`)?.classList.remove('ed-pad-pressed');if(duration>.35)addNote(l,entry.noteTime,Math.round(duration*100)/100,true);status(`${'EFJI'[l]}レーンにノーツを追加しました（${state.song.notes.length}個）`)}
 touch.querySelectorAll('button').forEach(btn=>{const l=Number(btn.dataset.editLane);btn.addEventListener('pointerdown',e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);down(l)});btn.addEventListener('pointerup',()=>up(l));btn.addEventListener('pointercancel',()=>up(l))});
 state.down=down;state.up=up;

 function collect(){state.song.title=$('#ed-title').value.trim()||'無題の楽曲';state.song.artist=$('#ed-artist').value.trim();state.song.bpm=bpm();state.song.difficulty=$('#ed-difficulty').value;state.song.preview=Math.max(0,Number($('#ed-preview').value)||0);state.song.chartStart=Math.max(0,Number($('#ed-chart-start').value)||0);state.song.chartEnd=$('#ed-chart-end').value===''?null:Number($('#ed-chart-end').value);state.song.timeSignatures=signatureEvents(state.song);state.song.tempoChanges=tempoEvents(state.song).slice(1);state.song.notes.sort((a,b)=>a.t-b.t);return state.song}
 if(isOfficial)$('#ed-difficulty').onchange=()=>{
  const next=$('#ed-difficulty').value,old=state.song.difficulty;if(next===old)return;
  if(state.recording)endLive();
  $('#ed-difficulty').value=old;const previous=collect();chartDrafts[old]=cloneSong(previous);
  closeBeatEditor();selectedNote=null;selectNotes([]);const nextSong=chartDrafts[next]||officialDifficulty(existing.id,next);state.song={...nextSong,title:previous.title,artist:previous.artist,preview:previous.preview,coverUrl:previous.coverUrl,coverBlob:previous.coverBlob,difficulty:next,notes:nextSong.notes.map(n=>({...n,l:[...n.l]})),tempoChanges:tempoEvents(nextSong).slice(1),timeSignatures:signatureEvents(nextSong)};
  $('#ed-difficulty').value=next;$('#ed-preview').value=state.song.preview||0;$('#ed-bpm').value=normalizeBpm(state.song.bpm);$('#ed-chart-start').value=state.song.chartStart||0;$('#ed-chart-end').value=state.song.chartEnd??'';renderGrid();updateLiveUI();status(next+'譜面を編集中');
 };
 $('#ed-save').onclick=async()=>{if(state.saving)return;if(state.recording){status('リアルタイム入力を終了してから保存してください');return}const song=collect();if(existing?.kind==='user'||isOfficial)song.id=existing.id;const savingChartKeys=isOfficial?officialChartKeys():null,changedDifficulties=isOfficial?new Set(['HARD','MASTER'].filter(d=>savingChartKeys[d]!==savedChartKeys[d])):null,validateChart=!isOfficial||changedDifficulties.has(song.difficulty);if(validateChart&&song.chartEnd!==null&&(!Number.isFinite(song.chartEnd)||song.chartEnd<=song.chartStart)){status('譜面終了位置は開始位置より後に設定してください');return}if(validateChart&&song.notes.some(n=>n.t<0||(song.chartEnd!==null&&n.t+(Number(n.duration)||0)>song.chartEnd-song.chartStart+.0001))){status('譜面範囲外のノーツがあります。範囲またはノーツを修正してください');return}if(!song.audioBlob&&!song.audioUrl){status('保存するには音声ファイルを読み込んでください');return}if(Number.isFinite(player.duration)&&player.duration>0&&song.preview>=player.duration){status('デモ開始位置は音源の終了位置より前に設定してください');return}const savingKey=workingKey(),saveButton=$('#ed-save'),backButton=$('#editor-back');state.saving=true;saveButton.disabled=true;backButton.disabled=true;try{if(isOfficial){const saved=await saveOfficialChart(song,{...initialCharts,...chartDrafts},changedDifficulties,{id:song.id,difficulty:song.difficulty,scroll:wrap.scrollLeft,pageScroll:document.scrollingElement?.scrollTop||0,snap:$('#ed-snap').value,time:player.currentTime,gridMode});savedFingerprint=savingKey;savedChartKeys=savingChartKeys;status(saved?'保存しました。':'公式譜面ファイルをダウンロードしました。assets/official-charts.json に上書きしてください。');if(saved)notify('保存しました。')}else{if(song.kind!=='user'||officialBase(song.id))throw Error('公式曲は編集できません');if(!songLoudness(song)){status('音量を解析して保存しています…');await ensureSongLoudness(song)}await putSong(song);savedFingerprint=savingKey;status('保存しました。');notify('保存しました。')}}catch(e){status(e.name==='AbortError'?'保存をキャンセルしました。':isOfficial?'公式譜面の保存に失敗しました：'+(e.message||'ファイルへの書き込みを確認してください'):'保存できませんでした。端末の空き容量・ブラウザの保存制限を確認してください')}finally{state.saving=false;saveButton.disabled=false;backButton.disabled=false}};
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
   const cancel=document.createElement('button');cancel.type='button';cancel.id='ed-delete-cancel';cancel.className='alt';cancel.textContent='キャンセル';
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
 $('#ed-json').onchange=async e=>{try{const data=JSON.parse(await e.target.files[0].text());if(editorState!==state)return;if(!Array.isArray(data.notes)||!data.notes.every(n=>Number.isFinite(n.t)&&Array.isArray(n.l)&&n.l.every(l=>Number.isInteger(l)&&l>=0&&l<4)))throw Error('invalid');if(isOfficial&&['HARD','MASTER'].includes(data.difficulty)&&data.difficulty!==state.song.difficulty){status('編集している難易度と一致する譜面を読み込んでください');return}remember();if(typeof data.title==='string')$('#ed-title').value=data.title.slice(0,70);if(typeof data.artist==='string')$('#ed-artist').value=data.artist.slice(0,70);if(['HARD','MASTER'].includes(data.difficulty)){if(!isOfficial){$('#ed-difficulty').value=data.difficulty;state.song.difficulty=data.difficulty}}if(Number.isFinite(data.preview)&&data.preview>=0)$('#ed-preview').value=data.preview;if(Number.isFinite(data.chartStart))$('#ed-chart-start').value=data.chartStart;if(data.chartEnd===null||Number.isFinite(data.chartEnd))$('#ed-chart-end').value=data.chartEnd??'';if(Array.isArray(data.timeSignatures)){state.song.timeSignatures=signatureEvents({timeSignatures:data.timeSignatures});renderSignatures()}if(Number.isFinite(data.bpm)&&data.bpm>=1&&data.bpm<=320){$('#ed-bpm').value=normalizeBpm(data.bpm);state.song.bpm=normalizeBpm(data.bpm)}state.song.tempoChanges=tempoEvents({...state.song,tempoChanges:Array.isArray(data.tempoChanges)?data.tempoChanges:[]}).slice(1);renderTempos();selectedNote=null;selectNotes([]);state.song.notes=data.notes.map(n=>({t:n.t,l:n.l,type:n.type==='hold'?'hold':n.l.length>1?'double':'tap',duration:Math.max(0,Number(n.duration)||0)}));renderGrid();status('譜面JSONを読み込みました')}catch{status('対応していない譜面JSONです')}};
 renderSignatures();renderTempos();renderGrid();setMode('manual');
 if(resume){
  if(['0','4','8','16','32','64'].includes(resume.snap))$('#ed-snap').value=resume.snap;
  if(resume.gridMode==='select')setGridMode('select');
  renderGrid();
  const restorePosition=()=>{if(editorState!==state)return;wrap.scrollLeft=Math.max(0,Number(resume.scroll)||0);if(document.scrollingElement)document.scrollingElement.scrollTop=Math.max(0,Number(resume.pageScroll)||0);requestPaint()};
  requestAnimationFrame(restorePosition);
  const seek=()=>{if(editorState!==state)return;if(Number.isFinite(player.duration))player.currentTime=Math.min(player.duration,Math.max(0,Number(resume.time)||0));requestAnimationFrame(restorePosition)};
  if(player.readyState>=1)seek();else player.addEventListener('loadedmetadata',seek,{once:true});
  status('保存しました。');
 }
}
document.addEventListener('keydown',e=>{if(!editorState||!editorState.recording||e.repeat||e.target.closest('input,textarea,select'))return;const l=KEY_TO_LANE[e.key.toLowerCase()];if(l===undefined)return;e.preventDefault();editorState.down(l)});
document.addEventListener('keyup',e=>{if(!editorState||e.target.closest('input,textarea,select'))return;const l=KEY_TO_LANE[e.key.toLowerCase()];if(l===undefined)return;e.preventDefault();editorState.up(l)});



// Shared cancel key: I is exclusively a lane during a running live or live recording.
document.addEventListener('keydown',e=>{
 if(e.key.toLowerCase()!=='i'||e.ctrlKey||e.metaKey||e.altKey||menuTextEntry(e))return;
 if(editorState?.recording)return;
 if(game){
  if(!game.paused||game.countingDown||game.ending||game.preparing)return;
  e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)togglePause();return;
 }
 // Consume the event even on repeat to avoid backing through multiple screens.
 e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
 const dialog=$('#ed-delete-confirm');
 if(dialog){const cancel=dialog.querySelector('#ed-delete-cancel');if(cancel&&!cancel.disabled)cancel.click();return}
 if(editorState&&editorState.cancelBeatEditor?.())return;
 if(songSelectState?.difficultyOpen){songSelectState.cancelDifficulty?.();return}
 const back=screen.querySelector('#idol-list-back,#back,#cancel,#reset-cancel,#back-home,#back-city,#settings-back,#field-back,#editor-back,#city,#result-next');
 if(back){if(!back.disabled)back.click();return}
 if(screen.querySelector('.story-screen')){idolDetail();return}
 if(screen.querySelector('.greeting-screen')){$('#go')?.click();return}
 if(cityState)title();
},true);

restoreOfficialEditorAfterReload().catch(()=>title());

// On phones, keep the selected jacket centered after a physical rotation.
// No view reconstruction, chart restart, or changes to game time.
if(typeof matchMedia==='function'){
 const landscapePhone=matchMedia('(orientation:landscape) and (pointer:coarse) and (max-height:600px)');
 const recenterAfterRotation=()=>{
  if(!matchMedia('(pointer:coarse)').matches)return;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   const tile=document.querySelector('.song-rail .song-tile.selected');
   if(tile&&tile.isConnected)tile.scrollIntoView({behavior:'auto',block:'nearest',inline:'center'});
  }));
 };
 if(landscapePhone.addEventListener)landscapePhone.addEventListener('change',recenterAfterRotation);
 else landscapePhone.addListener?.(recenterAfterRotation);
}
