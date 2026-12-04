/* State and navigation are DOM-independent so saving and game rules can be checked in Node. */
(function (root) {
  'use strict';
  const KEY = 'an-nhien-journey-v1';
  const W = 1500, H = 1050;
  const avatars = [{name:'Áo xanh lá',color:'#7d9270',hair:'#3d302b'}, {name:'Áo nâu đất',color:'#aa7961',hair:'#292b29'}, {name:'Áo vàng nhạt',color:'#cfb873',hair:'#533a2b'}, {name:'Áo xanh trời',color:'#719fa5',hair:'#292c33'}];
  const zones = [
    {id:'gate', name:'Cổng tam quan', sub:'Bắt đầu bằng một lời chào', x:750,y:882, symbol:'gate'},
    {id:'yard', name:'Sân chùa', sub:'Quét lá, để lòng nhẹ hơn',x:475,y:650,symbol:'leaf'},
    {id:'temple',name:'Chính điện',sub:'Gửi gắm những điều trong lòng',x:750,y:416,symbol:'lotus'},
    {id:'pond',name:'Hồ sen',sub:'Gieo một hạt biết ơn',x:1035,y:675,symbol:'water'},
    {id:'bell',name:'Gác chuông',sub:'Lắng nghe một tiếng ngân',x:355,y:380,symbol:'bell'}
  ];
  const obstacles = [
    {x:552,y:144,w:396,h:229}, {x:245,y:190,w:225,h:148},
    {x:1080,y:440,w:320,h:310,ellipse:true},
    {x:590,y:798,w:105,h:83}, {x:805,y:798,w:105,h:83},
    {x:184,y:486,w:84,h:84,ellipse:true}, {x:920,y:196,w:68,h:68,ellipse:true},
    {x:1250,y:210,w:72,h:72,ellipse:true}, {x:255,y:745,w:70,h:70,ellipse:true}
  ];
  const hall={name:'Chính điện',spawn:{x:750,y:825},bounds:{left:140,top:165,right:1360,bottom:970},obstacles:[
    {x:475,y:175,w:550,h:165},{x:690,y:350,w:120,h:55},
    {x:225,y:365,w:145,h:70},{x:1130,y:475,w:155,h:88},
    {x:270,y:615,w:150,h:65},{x:1130,y:725,w:150,h:48},
    ...[390,680].flatMap(y=>[230,1225].map(x=>({x,y,w:44,h:44,ellipse:true})))
  ],stations:[
    {id:'incense',name:'Trước bàn thờ Phật',label:'Thắp hương',sub:'Một nén hương, một thiện ý',symbol:'incense',x:750,y:455},
    {id:'flowers',name:'Bàn dâng hoa',label:'Dâng hoa',sub:'Gửi một chút hương sắc',symbol:'flower',x:425,y:455},
    {id:'wish',name:'Bàn viết lời nguyện',label:'Viết lời nguyện',sub:'Gửi gắm những điều trong lòng',symbol:'pen',x:1060,y:575},
    {id:'reflection',name:'Góc nhìn lại',label:'Sám hối',sub:'Nhìn lại với lòng bao dung',symbol:'heart',x:365,y:730},
    {id:'bow',name:'Chiếu lạy Phật',label:'Lạy Phật',sub:'Chắp tay cùng một tâm ý lành',symbol:'bow',x:750,y:630},
    {id:'quiet',name:'Góc tĩnh tâm',label:'Ngồi tĩnh tâm',sub:'Ở lại cùng ánh nến',symbol:'lotus',x:1070,y:815},
    {id:'exit',name:'Lối ra sân chùa',label:'Ra sân chùa',sub:'Trở về với nắng và cây',symbol:'gate',x:750,y:935}
  ]};
  const activityNames = {welcome:'Lời chào ở cổng',sweep:'Quét lá sân chùa',flowers:'Dâng hoa',incense:'Thắp hương',wish:'Viết lời nguyện',reflection:'Khoảng lặng sửa mình',bow:'Lạy Phật',quiet:'Ngồi tĩnh tâm trong chính điện',lotus:'Trồng sen biết ơn',breath:'Thở chậm',bell:'Lắng nghe tiếng chuông'};
  const cleanText = (v,n=1200)=> typeof v==='string'?Array.from(v.trim()).slice(0,n).join(''):'';
  const cleanName = v=>cleanText(typeof v==='string'?v.replace(/\s+/gu,' '):'',24)||'Khách ghé chùa';
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function fresh(){return {version:1,profile:{name:'Khách ghé chùa',avatar:0,gender:'male'},started:false,visits:[],activities:[],mood:'',wishes:[],lotuses:[],reflections:[],settings:{muted:true,music:.35,effects:.65,reduced:false,sidebar:true},area:null,space:'grounds',player:{x:750,y:938},groundsPlayer:{x:750,y:938},summarySeen:false};}
  function sanitize(raw){
    if(!raw||typeof raw!=='object'||raw.version!==1) throw new Error('invalid-save');
    const s=fresh();
    s.profile={name:cleanName(raw.profile?.name),avatar:clamp(Math.trunc(Number(raw.profile?.avatar)||0),0,3),gender:raw.profile?.gender==='female'?'female':'male'};
    s.started=raw.started===true;
    s.visits=[...new Set(Array.isArray(raw.visits)?raw.visits.filter(v=>zones.some(z=>z.id===v)):[])];
    s.activities=[...new Set(Array.isArray(raw.activities)?raw.activities.filter(v=>Object.hasOwn(activityNames,v)):[])];
    s.mood=cleanText(raw.mood,40);s.summarySeen=raw.summarySeen===true;
    for(const k of ['wishes','reflections']) s[k]=(Array.isArray(raw[k])?raw[k]:[]).filter(v=>v&&typeof v==='object'&&cleanText(v.text)).slice(-100).map((v,i)=>({id:cleanText(v.id,80)||'restored-'+i,text:cleanText(v.text),at:cleanText(v.at,40)}));
    s.lotuses=(Array.isArray(raw.lotuses)?raw.lotuses:[]).filter(v=>v&&Number.isInteger(v.slot)&&v.slot>=0&&v.slot<6).slice(0,6).map(v=>({id:cleanText(v.id,80),slot:v.slot,text:cleanText(v.text),stage:clamp(Number(v.stage)||0,1,2)})).filter((v,i,a)=>a.findIndex(t=>t.slot===v.slot)===i);
    const st=raw.settings||{};s.settings={muted:st.muted!==false,music:clamp(Number.isFinite(st.music)?st.music:.35,0,1),effects:clamp(Number.isFinite(st.effects)?st.effects:.65,0,1),reduced:st.reduced===true,sidebar:st.sidebar!==false};
    s.area=zones.some(z=>z.id===raw.area)?raw.area:null;
    s.space=raw.space==='hall'?'hall':'grounds';
    if(s.space==='hall'){s.player={...hall.spawn};s.groundsPlayer={x:750,y:430};}
    if(Number.isFinite(raw.player?.x)&&Number.isFinite(raw.player?.y)&&walkable(raw.player.x,raw.player.y,14,s.space)) s.player={x:raw.player.x,y:raw.player.y};
    if(Number.isFinite(raw.groundsPlayer?.x)&&Number.isFinite(raw.groundsPlayer?.y)&&walkable(raw.groundsPlayer.x,raw.groundsPlayer.y))s.groundsPlayer={x:raw.groundsPlayer.x,y:raw.groundsPlayer.y};
    return s;
  }
  function load(storage){try{const data=storage.getItem(KEY);return {state:data?sanitize(JSON.parse(data)):fresh(),existing:!!data,warning:''};}catch(e){return {state:fresh(),existing:false,warning:'Không đọc được dữ liệu đã lưu. Đã mở một hành trình mới để bạn tiếp tục chơi.'};}}
  function save(storage,state){try{storage.setItem(KEY,JSON.stringify(state));return true;}catch{return false;}}
  function walkable(x,y,r=14,space='grounds'){
    const b=space==='hall'?hall.bounds:{left:65,top:95,right:W-65,bottom:H-55};
    if(x<b.left+r||x>b.right-r||y<b.top+r||y>b.bottom-r) return false;
    return !(space==='hall'?hall.obstacles:obstacles).some(o=>o.ellipse?Math.pow((x-o.x-o.w/2)/(o.w/2+r),2)+Math.pow((y-o.y-o.h/2)/(o.h/2+r),2)<1:x>o.x-r&&x<o.x+o.w+r&&y>o.y-r&&y<o.y+o.h+r);
  }
  function move(p,dx,dy,space='grounds'){let x=p.x,y=p.y;if(walkable(x+dx,y,14,space))x+=dx;if(walkable(x,y+dy,14,space))y+=dy;return {x,y};}
  // Breadth-first grid navigation, with no diagonal corner-cutting.
  function route(start,goal,space='grounds'){
    const size=25, cols=W/size, rows=H/size;
    const cell=p=>({x:clamp(Math.round(p.x/size),0,cols-1),y:clamp(Math.round(p.y/size),0,rows-1)});
    const a=cell(start), b=cell(goal); if(!walkable(goal.x,goal.y,14,space))return [];
    const key=(x,y)=>y*cols+x, first=key(a.x,a.y), last=key(b.x,b.y), queue=[first], prev=new Map([[first,null]]);
    for(let i=0;i<queue.length;i++){const k=queue[i];if(k===last)break;const x=k%cols,y=Math.floor(k/cols);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,nk=key(nx,ny);if(nx<0||ny<0||nx>=cols||ny>=rows||prev.has(nk)||!walkable(nx*size,ny*size,14,space))continue;prev.set(nk,k);queue.push(nk);}}
    if(!prev.has(last))return [];
    const path=[];let k=last;while(k!==first){path.push({x:k%cols*size,y:Math.floor(k/cols)*size});k=prev.get(k);}path.reverse();path.push({x:goal.x,y:goal.y});return path;
  }
  function complete(s,id){if(!s.activities.includes(id))s.activities.push(id);}
  function visit(s,id){if(!s.visits.includes(id))s.visits.push(id);return s.visits.length===5;}
  function bowSession(target){return {target:clamp(Math.floor(Number(target)||1),1,108),count:0,busy:false,stopped:false};}
  function beginBow(b){if(b.busy||b.stopped||b.count>=b.target)return false;b.busy=true;return true;}
  function finishBow(b){if(!b.busy||b.stopped)return false;b.busy=false;b.count++;return true;}
  function stopBow(b){b.stopped=true;b.busy=false;}
  root.TempleCore={KEY,W,H,avatars,zones,obstacles,hall,activityNames,fresh,sanitize,load,save,cleanName,cleanText,clamp,walkable,move,route,complete,visit,bowSession,beginBow,finishBow,stopBow};
})(typeof window!=='undefined'?window:globalThis);
