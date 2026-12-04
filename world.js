/* Hand-drawn vector scenery, rendered entirely with Canvas; no remote assets. */
(function(root){
  'use strict';
  const C=root.TempleCore;
  function makeWorld(canvas){
    const ctx=canvas.getContext('2d'), back=document.createElement('canvas'),hallBack=document.createElement('canvas');back.width=hallBack.width=C.W;back.height=hallBack.height=C.H;let g=back.getContext('2d');
    let seed=7;const rand=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
    const scene={width:1,height:1,scale:1,cam:{x:0,y:0},player:{x:750,y:938},space:'grounds',playing:false,reduced:false,avatar:0,gender:'male',pose:'idle',bowPhase:0,leaves:[],path:[],target:null,lotuses:[],activities:[],bellAt:-99999,offering:null};
    function ellipse(x,y,rx,ry,color,stroke){g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=color;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=1.3;g.stroke();}}
    function rect(x,y,w,h,color,r=0){g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();}
    function line(points,color,width=1){g.beginPath();points.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.strokeStyle=color;g.lineWidth=width;g.lineCap='round';g.lineJoin='round';g.stroke();}
    function poly(points,color,stroke){g.beginPath();points.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle=color;g.fill();if(stroke){g.strokeStyle=stroke;g.stroke();}}
    function label(text,x,y){g.font='500 14px "Segoe UI",Arial,sans-serif';const w=g.measureText(text).width+30;rect(x-w/2,y-13,w,28,'#f7f0dce8',5);g.strokeStyle='#b6bd9b';g.lineWidth=1;g.strokeRect(x-w/2+3,y-10,w-6,22);g.fillStyle='#5d6d4c';g.textAlign='center';g.fillText(text,x,y+6);}
    function tree(x,y,s=1,tint=0){
      g.save();g.translate(x,y);g.scale(s,s);ellipse(9,20,52,19,'#536c4530');line([[0,2],[0,-42]],'#897451',12);line([[0,-15],[-17,-41]],'#897451',5);line([[0,-25],[17,-52]],'#897451',5);
      const colors=tint?['#859362','#99a774','#adb783','#9cae7b']:['#709366','#8ba778','#9eb582','#91ac76'];
      for(let i=0;i<16;i++){const a=i*2.4,r=18+rand()*24;ellipse(Math.cos(a)*r,-54+Math.sin(a)*r*.72,22+rand()*13,17+rand()*12,colors[i%4]);}
      for(let i=0;i<15;i++)ellipse((rand()-.5)*80,-47-rand()*50,2,1.4,'#c4ce9866');g.restore();
    }
    function shrub(x,y,s=1){ellipse(x+3,y+6,29*s,12*s,'#71895722');for(let i=0;i<5;i++)ellipse(x+Math.cos(i*2.5)*17*s,y+Math.sin(i*2.5)*7*s,17*s,13*s,['#91ab78','#b0bf8c','#a2b780'][i%3]);}
    function roof(x,y,w,h,color='#a56950'){
      // Upturned eaves with a raised ridge; warm Vietnamese terracotta tiles.
      const points=[[x-15,y+h*.72],[x+10,y+h*.67],[x+w*.17,y+9],[x+w*.5,y-5],[x+w*.83,y+9],[x+w-10,y+h*.67],[x+w+15,y+h*.72],[x+w+1,y+h],[x+w*.5,y+h*.86],[x-1,y+h]];
      poly(points,'#775642');g.save();g.beginPath();points.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.clip();
      rect(x-20,y-10,w+40,h+20,color);for(let i=0;i<20;i++){const xx=x+i*w/19;line([[x+w/2+(xx-x-w/2)*.64,y+6],[xx,y+h+4]],i%2?'#80554066':'#e0ad7b66',2);}
      for(let j=15;j<h;j+=10)line([[x-15,y+j],[x+w/2,y+j-12],[x+w+15,y+j]],'#754e3d38',1);
      g.restore();line([[x-15,y+h*.72],[x-1,y+h],[x+w*.5,y+h*.86],[x+w+1,y+h],[x+w+15,y+h*.72]],'#d6a271',4);
      line([[x+w*.17,y+9],[x+w*.5,y-5],[x+w*.83,y+9]],'#e3bc88',5);line([[x+w*.17,y+9],[x+w*.13,y-1],[x+w*.11,y+4]],'#8f674a',3);line([[x+w*.83,y+9],[x+w*.87,y-1],[x+w*.89,y+4]],'#8f674a',3);
    }
    function temple(){
      ellipse(765,352,240,60,'#6b795129');rect(540,310,420,74,'#c1b895',4);rect(555,300,390,66,'#e4d5ad',3);for(let i=0;i<4;i++)rect(603-i*8,365+i*9,294+i*16,8,['#c4b995','#dbcfaf'][i%2],1);
      rect(573,236,354,101,'#b59063');rect(614,247,272,89,'#493f32');for(let i=0;i<7;i++){rect(580+i*53,252,9,85,'#7c533a');rect(581+i*53,253,3,82,'#b88e5b');}
      rect(712,272,76,55,'#6a5535');ellipse(750,293,18,23,'#c6ad62');ellipse(750,269,8,10,'#d3bd72');poly([[726,319],[750,288],[775,319]],'#ccb66d');ellipse(750,321,34,6,'#a88e4c');
      roof(558,204,384,86);roof(589,147,322,81,'#b67a58');rect(695,232,110,23,'#5c6344',3);g.fillStyle='#dcc68f';g.textAlign='center';g.font='14px Georgia';g.fillText('AN NHIÊN TỰ',750,249);
      for(const x of [595,905]){rect(x-4,317,8,27,'#9d8455');ellipse(x,315,17,7,'#d6c196');ellipse(x,304,15,13,'#b8b37b');for(let i=0;i<5;i++)ellipse(x+(i-2)*7,294-(i%2)*4,6,7,['#e6cf9e','#ddab8d','#ede0b6'][i%3]);}
      for(const x of [652,848]){rect(x-9,333,18,9,'#a3875c',2);line([[x,332],[x,313]],'#a8815e',2);ellipse(x,310,3,6,'#f2d087');}
      label('Chính điện',750,434);
    }
    function bellTower(){
      ellipse(360,330,129,32,'#6a795129');rect(237,298,245,41,'#c6b891',3);rect(250,280,219,43,'#e1d2a9',3);rect(326,327,65,14,'#d1c29c');rect(313,339,92,11,'#d9cba8');
      for(const x of [263,442]){rect(x,221,12,86,'#8d6746');rect(x+1,221,3,84,'#bd9968');}rect(278,222,163,12,'#82623d');
      g.save();g.translate(355,256);bellShape(0,0);g.restore();roof(247,184,221,65,'#9d7051');roof(272,141,170,59,'#ad7f5a');label('Gác chuông',355,393);
    }
    function bellShape(x,y){line([[x,y-27],[x,y-12]],'#675d3c',4);g.beginPath();g.moveTo(x-24,y+30);g.quadraticCurveTo(x-17,y+13,x-17,y);g.quadraticCurveTo(x-17,y-18,x,y-18);g.quadraticCurveTo(x+17,y-18,x+17,y);g.quadraticCurveTo(x+17,y+13,x+24,y+30);g.closePath();g.fillStyle='#9b955a';g.fill();line([[x-22,y+30],[x+22,y+30]],'#6e7044',5);for(let yy=-2;yy<25;yy+=9)line([[x-16,yy+y],[x+16,yy+y]],'#b3ac6d',1.5);}
    function gate(){
      // The central passage remains open for the player's collision path.
      ellipse(750,878,170,30,'#6a795126');for(const x of [610,815]){rect(x,814,77,62,'#d5bd8d',3);rect(x+12,833,53,43,'#8f6b49');rect(x+17,839,43,37,'#5b5c43');roof(x-5,794,87,37,'#a87050');}
      for(const x of [696,790]){rect(x,790,14,88,'#c6ae7b');rect(x+2,790,4,87,'#e2cca0');rect(x-4,872,22,9,'#b4a583',2);}
      roof(680,738,140,66,'#ac7151');roof(701,711,98,43,'#b9825b');rect(717,791,66,19,'#5e6847',2);g.fillStyle='#e8d59c';g.font='11px Georgia';g.textAlign='center';g.fillText('AN NHIÊN',750,805);label('Cổng tam quan',750,928);
    }
    function lotus(x,y,s=1,pink=true){g.save();g.translate(x,y);g.scale(s,s);ellipse(1,8,19,6,'#719d79');line([[-15,8],[14,5]],'#9cbd8a',1);const color=pink?'#dab2a4':'#e9d5aa';for(let i=-2;i<=2;i++){g.save();g.rotate(i*.35);ellipse(i*2,-4,5,12,color);g.restore();}ellipse(0,1,4,3,'#d2b66c');g.restore();}
    function initBackground(){
      rect(0,0,C.W,C.H,'#dce4c4');
      const grd=g.createRadialGradient(750,450,100,750,450,900);grd.addColorStop(0,'#edf0d5');grd.addColorStop(1,'#c2d0a4');g.fillStyle=grd;g.fillRect(0,0,C.W,C.H);
      for(let i=0;i<5000;i++){const x=rand()*C.W,y=rand()*C.H;ellipse(x,y,rand()*2.5+.5,rand()+.5,rand()>.5?'#6e8c4814':'#fffce61e');}
      // Garden walls and tiled walkway.
      line([[95,964],[95,110],[1405,110],[1405,964]],'#abb78e',12);line([[95,957],[95,103],[1405,103],[1405,957]],'#eee9cb',9);
      line([[99,964],[590,964]],'#c8c3a0',11);line([[910,964],[1401,964]],'#c8c3a0',11);
      for(let x=110;x<1405;x+=64){rect(x,96,7,18,'#b6b68d',2);roof(x-4,90,15,9,'#9d8b60');}
      line([[750,1055],[750,409]],'#c8c9a5',142);line([[750,1055],[750,409]],'#e6d8b2',131);
      line([[350,385],[350,546],[525,619],[750,615],[1070,675]],'#c8c9a5',80);line([[350,385],[350,546],[525,619],[750,615],[1070,675]],'#e7dbb7',71);
      // Broad brick courtyard, etched tiles rather than a flat block.
      rect(410,482,570,267,'#c6ba95',26);rect(422,491,546,247,'#d6b496',20);g.save();g.beginPath();g.roundRect(422,491,546,247,20);g.clip();
      for(let y=490;y<745;y+=23){line([[422,y],[975,y]],'#b58f751f',1.2);for(let x=420+(Math.floor(y/23)%2)*19;x<975;x+=38)line([[x,y],[x,y+23]],'#f2d4af66',1);}
      g.restore();label('Sân chùa',481,708);
      // Pond with irregular, softened edges.
      ellipse(1242,599,178,173,'#8aa57533');ellipse(1240,592,166,160,'#c0c8a0');ellipse(1240,589,156,149,'#9dbfa9');ellipse(1250,577,142,131,'#b1cbb4');
      for(let i=0;i<25;i++){const a=i*Math.PI*2/25;ellipse(1240+Math.cos(a)*163,590+Math.sin(a)*156,14+rand()*9,9+rand()*6,['#c7c9a7','#b7bf9b','#d2d0af'][i%3]);}
      for(let i=0;i<18;i++){const x=1145+rand()*190,y=485+rand()*180;ellipse(x,y,12+rand()*10,5+rand()*3,'#83a98899');line([[x,y],[x+8,y-2]],'#b3ca9955',1);}
      for(const [x,y,s] of [[1192,509,.7],[1305,616,.8],[1203,685,.65],[1339,541,.5]])lotus(x,y,s);
      rect(1000,643,115,48,'#a18b60',3);for(let x=1006;x<1114;x+=13)line([[x,646],[x,687]],'#d7bd8f',2);line([[1000,644],[1115,644]],'#8b8059',4);line([[1000,690],[1115,690]],'#8b8059',4);label('Hồ sen',1030,730);
      // Small meditation stone garden and benches.
      for(const [x,y] of [[920,813],[494,409],[1116,360]]){ellipse(x,y,55,34,'#d7dbb9');for(let i=0;i<4;i++){g.beginPath();g.ellipse(x,y,23+i*8,12+i*5,0,.1,Math.PI*1.8);g.strokeStyle='#bfc7a6';g.stroke();}ellipse(x-5,y-2,20,13,'#a8b096');ellipse(x-9,y-6,16,9,'#bbc0a6');}
      for(const [x,y] of [[550,765],[962,452]]){rect(x-31,y,62,14,'#a48c65',3);rect(x-26,y+11,5,10,'#897952');rect(x+21,y+11,5,10,'#897952');line([[x-27,y+4],[x+27,y+4]],'#cdb98b',1);}
      // Trees are clustered at edges, preserving legible paths.
      for(let x=40;x<1500;x+=94)tree(x,105+(x%3)*11,.9+rand()*.25,1);
      for(let y=200;y<990;y+=120){tree(74,y,1+rand()*.25);tree(1430,y+20,1+rand()*.3,1);}
      tree(223,535,1.65);tree(286,785,1.05);tree(953,231,1.08);tree(1287,250,1.45);tree(1123,858,1.18);tree(385,916,.95);tree(987,950,1.2);
      for(const [x,y,s] of [[195,375,1.2],[503,230,.9],[1007,353,1],[1120,777,1],[550,913,.85],[1232,878,1.1],[306,661,.8],[470,840,.9],[1000,536,.8]])shrub(x,y,s);
      // Bodhi leaves and a small seat under the old tree.
      rect(178,561,96,12,'#b2a681',4);rect(185,572,10,8,'#958b69');rect(255,572,10,8,'#958b69');label('Cây bồ đề',224,597);
      temple();bellTower();gate();
      // Little flowering borders.
      for(let i=0;i<45;i++){const x=i%2?500+rand()*70:940+rand()*55,y=435+rand()*45;ellipse(x,y,3,3,['#e6d8a6','#d6ae93','#e8d5b1'][i%3]);}
    }
    initBackground();
    function hallTable(x,y,w,h){ellipse(x+w/2+4,y+h+12,w*.55,12,'#3b30251c');rect(x+12,y+h-5,12,24,'#72533c',3);rect(x+w-24,y+h-5,12,24,'#72533c',3);rect(x,y+6,w,h,'#8b6045',5);rect(x-4,y,w+8,h-5,'#b28b5d',5);rect(x+6,y+5,w-12,h-16,'#c2a375',3);line([[x+5,y+h-6],[x+w-5,y+h-6]],'#e1c591',2);}
    function candle(x,y){ellipse(x,y+4,12,4,'#8f7849');rect(x-4,y-21,8,23,'#ead5a4',2);ellipse(x,y-26,4,8,'#f5d58a');}
    function mat(x,y,w,h){rect(x+4,y+6,w,h,'#6a735922',12);rect(x,y,w,h,'#8b9873',10);rect(x+5,y+5,w-10,h-10,'#b4bb90',7);g.strokeStyle='#d8d5ab';g.lineWidth=1;g.strokeRect(x+10,y+10,w-20,h-20);for(let yy=y+14;yy<y+h-10;yy+=5)line([[x+13,yy],[x+w-13,yy]],'#71835a12',1);}
    function initHall(){
      g=hallBack.getContext('2d');rect(0,0,C.W,C.H,'#d6d0b8');
      const wash=g.createRadialGradient(750,490,160,750,490,900);wash.addColorStop(0,'#f3ead1');wash.addColorStop(1,'#b4b79a');g.fillStyle=wash;g.fillRect(0,0,C.W,C.H);
      ellipse(750,975,665,52,'#53483720');rect(110,105,1280,880,'#6e5240',22);rect(126,119,1248,850,'#b79466',15);rect(141,151,1218,812,'#e3cfaa',9);
      // A broad, walkable tile floor and a warm path to the altar.
      g.save();g.beginPath();g.roundRect(141,151,1218,812,9);g.clip();
      for(let y=154,row=0;y<968;y+=52,row++){for(let x=141-(row%2)*60;x<1365;x+=120){rect(x+1,y+1,118,50,['#e5d3b1','#e8d7b8','#dfcba6','#e9d8b7'][(Math.floor(x/120)+row*3+50)%4]);line([[x,y],[x+120,y]],'#baaa8b44',1);}}
      for(let i=0;i<1300;i++)ellipse(142+rand()*1215,154+rand()*805,rand()*2,.6,'#8d7e5a0b');
      const light=g.createLinearGradient(750,240,750,945);light.addColorStop(0,'#f7eac360');light.addColorStop(1,'#eee1bc00');g.fillStyle=light;g.fillRect(490,320,520,650);
      // Light through the tall wooden windows falls across the side aisles.
      for(const side of [0,1]){const beam=g.createLinearGradient(side?1320:180,450,side?1020:480,760);beam.addColorStop(0,'#fff5cb50');beam.addColorStop(1,'#fff4d100');poly(side?[[1336,330],[1336,600],[1000,830],[940,610]]:[[164,330],[164,600],[500,830],[560,610]],beam);}
      g.restore();
      // Cutaway walls, window lattice, and timber beams.
      rect(125,112,1250,76,'#9d7853',10);rect(142,125,1216,47,'#b69464',5);
      for(const x of [156,1313]){rect(x,217,30,685,'#9c7851',5);for(const y of [240,447,807]){rect(x+3,y,24,116,'#655f45',3);rect(x+6,y+4,18,107,'#b7c09a',2);for(let yy=y+7;yy<y+110;yy+=14)line([[x+5,yy],[x+25,yy]],'#7d7956',2);line([[x+15,y+4],[x+15,y+109]],'#7d7956',2);}}
      for(const x of [314,1140]){rect(x,186,48,135,'#6f5840',3);rect(x+5,192,38,121,'#c2ae7c',2);g.save();g.translate(x+24,215);g.textAlign='center';g.fillStyle='#6c6948';g.font='17px Georgia';['TÂM','AN',x===314?'LÀNH':'NHIÊN'].forEach((s,i)=>g.fillText(s,0,i*33));g.restore();}
      rect(555,117,390,62,'#58654a',7);g.strokeStyle='#ccba80';g.lineWidth=2;g.strokeRect(562,124,376,48);g.textAlign='center';g.fillStyle='#f0deaa';g.font='25px Georgia';g.fillText('CHÍNH ĐIỆN',750,151);g.font='10px "Segoe UI"';g.fillStyle='#cfcca4';g.fillText('AN NHIÊN TỰ',750,166);
      // Raised altar: gold statue, lotus seat, flowers and paired candle stands.
      rect(459,304,582,44,'#af956b',5);rect(475,290,550,45,'#cfb284',4);rect(497,278,506,38,'#9a7550',4);rect(510,270,480,22,'#b69462',4);
      for(let i=0;i<3;i++)rect(540-i*13,337+i*10,420+i*26,9,['#c8b18c','#e1c9a1'][i%2],2);
      const halo=g.createRadialGradient(750,240,13,750,240,93);halo.addColorStop(0,'#d7c481');halo.addColorStop(.8,'#d0bb704f');halo.addColorStop(1,'#d0bb7000');ellipse(750,238,96,94,halo);g.beginPath();g.ellipse(750,239,74,73,0,0,Math.PI*2);g.strokeStyle='#ccb47588';g.lineWidth=2;g.stroke();
      ellipse(750,212,19,23,'#d6b875');ellipse(750,192,18,9,'#82724a');ellipse(750,183,7,8,'#82724a');ellipse(730,214,3,8,'#ccb16e');ellipse(770,214,3,8,'#ccb16e');
      g.beginPath();g.moveTo(734,232);g.bezierCurveTo(706,236,710,266,699,284);g.quadraticCurveTo(750,305,801,284);g.bezierCurveTo(787,265,791,237,766,232);g.closePath();g.fillStyle='#c4a662';g.fill();
      line([[745,237],[731,271],[758,279]],'#e7ce8e',3);line([[765,244],[779,273],[756,276]],'#e0c486',7);ellipse(732,289,35,10,'#d5b976');ellipse(771,289,36,10,'#d5b976');line([[739,215],[744,215]],'#8d794a',1);line([[756,215],[761,215]],'#8d794a',1);line([[747,224],[753,224]],'#b2945a',1);
      for(let i=0;i<11;i++)ellipse(703+i*9.4,302+Math.abs(5-i)*.7,8,5.5,['#c4a360','#dfc88a'][i%2]);rect(698,310,104,8,'#b99b5f',3);
      for(const x of [562,938]){rect(x-7,239,14,40,'#b5985b',3);ellipse(x,238,19,8,'#bea66f');for(let i=0;i<5;i++)lotus(x+(i-2)*7,224-(i%2)*8,.45,i%2===0);}
      for(const x of [620,880])candle(x,280);
      // Incense burner in the central aisle.
      for(const x of [708,792])rect(x-4,383,8,22,'#77714c',2);ellipse(750,379,58,20,'#8d8654');ellipse(750,367,60,15,'#b6aa69');ellipse(750,366,49,10,'#756e48');for(const x of [739,750,761])line([[x,367],[x,335]],'#aa7952',2);
      for(const x of [575,925]){rect(x-6,372,12,31,'#877b4b',3);ellipse(x,369,18,5,'#ad9659');candle(x,367);}
      // Flowers to the left; a writing desk to the right.
      hallTable(225,365,145,70);for(const x of [261,304,341]){ellipse(x,386,11,5,'#8c7960');rect(x-7,355,14,29,'#b29b72',5);for(let i=-1;i<=1;i++)lotus(x+i*7,351-Math.abs(i)*5,.47,x!==304);}
      hallTable(1130,475,155,88);rect(1151,489,46,42,'#f6e8c8',2);rect(1199,489,45,42,'#f6e8c8',2);line([[1198,490],[1198,530]],'#c6b48c',1.5);for(let i=0;i<4;i++){line([[1158,498+i*7],[1187,498+i*7]],'#bcbd9566',1);line([[1207,498+i*7],[1236,498+i*7]],'#bcbd9566',1);}ellipse(1260,497,9,8,'#595c46');line([[1256,517],[1269,478]],'#725a3d',3);
      // A sheltered corner for reflection and a seat for simply being here.
      hallTable(270,615,150,65);rect(288,627,65,32,'#e6dbbb',3);for(let i=0;i<3;i++)line([[295,636+i*6],[343,636+i*6]],'#aca68777',1);candle(390,635);mat(307,695,96,66);
      for(let x=192;x<220;x+=9){line([[x,570],[x,776]],'#8e7652',4);}line([[190,580],[220,580]],'#ab956e',5);line([[190,765],[220,765]],'#ab956e',5);
      hallTable(1130,725,150,42);candle(1160,739);rect(1207,732,46,15,'#dfd4b3',4);mat(1017,780,105,69);
      // The prayer mat is the visual centre of the room; it remains walkable.
      mat(650,558,200,125);for(const [x,y]of [[535,596],[885,596],[535,764],[885,764]])mat(x,y,80,55);
      // Four large columns have matching physical collision shapes.
      for(const y of [390,680])for(const x of [230,1225]){ellipse(x+27,y+40,34,17,'#55453526');ellipse(x+22,y+29,31,20,'#ac966d');rect(x+5,y-65,34,92,'#8f5e45',9);rect(x+10,y-63,6,87,'#c49a65');ellipse(x+22,y+21,18,10,'#9b7450');ellipse(x+22,y-63,23,11,'#bb985e');}
      // Hanging lanterns and plants soften the cutaway room.
      for(const x of [400,1100]){line([[x,168],[x,208]],'#816d46',2);ellipse(x,228,25,30,'#b6885c');ellipse(x,228,18,29,'#d7b575');for(let i=-1;i<=1;i++)line([[x+i*8,203],[x+i*8,254]],'#b38b53',1);rect(x-17,199,34,7,'#8f7951',2);rect(x-17,252,34,6,'#8f7951',2);line([[x,259],[x,277]],'#a58e57',3);}
      for(const x of [300,1200]){ellipse(x,891,34,13,'#7e65481c');rect(x-16,865,32,32,'#a98f67',7);for(let i=0;i<7;i++){g.save();g.translate(x,865);g.rotate((i-3)*.35);ellipse(0,-22,8,24,['#8d9f77','#a5ae82'][i%2]);g.restore();}}
      // Open doorway and entrance carpet.
      rect(661,930,178,64,'#cab68b',3);for(let y=937;y<990;y+=6)line([[670,y],[830,y]],'#e9d4ac55',1);line([[132,967],[650,967]],'#846a4c',15);line([[850,967],[1368,967]],'#846a4c',15);
      for(const x of [645,844]){rect(x,910,11,74,'#7c5d40',3);rect(x-7,905,25,12,'#b79561',3);}
      label('Bàn dâng hoa',419,484);label('Lư hương',750,474);label('Lời nguyện',1060,606);label('Góc nhìn lại',365,770);label('Chiếu lạy Phật',750,712);label('Góc tĩnh tâm',1070,861);label('Sân chùa',750,1018);
      g=back.getContext('2d');
    }
    initHall();
    function renderHall(now,t,moving){
      g=ctx;ctx.drawImage(hallBack,0,0);
      const glow=g.createRadialGradient(750,280,20,750,280,290);glow.addColorStop(0,'#f9e0a518');glow.addColorStop(1,'#f9e0a500');ellipse(750,280,290,240,glow);
      for(const [x,y]of [[575,341],[925,341],[390,609],[1160,713]]){const pulse=scene.reduced?1:1+Math.sin(t*2.4+x)*.1;const light=g.createRadialGradient(x,y,2,x,y,28*pulse);light.addColorStop(0,'#fce4a87a');light.addColorStop(1,'#fce4a800');ellipse(x,y,28*pulse,28*pulse,light);}
      for(let i=0;i<3;i++){g.beginPath();g.moveTo(739+i*11,336);g.bezierCurveTo(723+i*12+Math.sin(t*.7+i)*8,301,767+i*7,279,739+i*9+Math.sin(t*.5)*12,242);g.strokeStyle=scene.activities.includes('incense')?'#f9f3de99':'#f9f3de55';g.lineWidth=2;g.stroke();}
      for(let i=0;i<14;i++){const x=430+(i*83+Math.sin(t*.1+i)*8)%650,y=320+(i*51+t*4)%500;ellipse(x,y,1.3,1.3,'#fff2cd75');}
      for(const s of C.hall.stations){const near=Math.hypot(s.x-scene.player.x,s.y-scene.player.y)<92;g.beginPath();g.ellipse(s.x,s.y,near?27:17,near?11:7,0,0,Math.PI*2);g.strokeStyle=near?'#8c9b64':'#9d9a714b';g.lineWidth=near?2:1;g.stroke();if(scene.activities.includes(s.id)){g.font='13px "Segoe UI"';g.textAlign='center';g.fillStyle='#667c4d';g.fillText('✓',s.x+25,s.y+4);}}
      if(scene.path.length){g.setLineDash([3,10]);line([[scene.player.x,scene.player.y],...scene.path.map(p=>[p.x,p.y])],'#8f966d80',3);g.setLineDash([]);}
      if(scene.target){g.beginPath();g.ellipse(scene.target.x,scene.target.y,29,12,0,0,Math.PI*2);g.strokeStyle='#7b8e5c';g.lineWidth=2;g.stroke();}
      if(scene.offering){for(let i=0;i<3;i++)lotus(562+i*14,230-i%2*5,.55,scene.offering!=='cúc');}
      character(scene.player.x,scene.player.y,t,moving);
    }
    function resize(){const box=canvas.getBoundingClientRect();scene.width=box.width;scene.height=box.height;const dpr=Math.min(root.devicePixelRatio||1,2);canvas.width=Math.round(box.width*dpr);canvas.height=Math.round(box.height*dpr);}
    new ResizeObserver(resize).observe(canvas);resize();
    function character(x,y,t,moving){
      const a=C.avatars[scene.avatar];g.save();g.translate(x,y);const bob=scene.reduced?0:moving?Math.sin(t*12)*2:Math.sin(t*1.5)*.6;
      ellipse(0,5,14,6,'#3b4f352d');g.translate(0,bob);if(scene.space==='hall'&&scene.playing)g.scale(1.2,1.2);const bow=scene.pose==='bow';if(bow){const phase=scene.reduced?.55:Math.sin(Math.min(1,Math.max(0,(t*1000-(scene.poseAt||0))/2200))*Math.PI);g.translate(0,phase*13);g.scale(1,1-phase*.65);g.rotate(-phase*.4);}else if(scene.pose==='sit'){g.scale(1,.65);g.translate(0,8);}
      if(scene.pose==='prayer'&&!scene.reduced){const phase=Math.sin(Math.min(1,(performance.now()-(scene.poseAt||0))/2200)*Math.PI);g.translate(0,phase*4);g.rotate(-phase*.13);}
      const female=scene.gender==='female';if(female){ellipse(0,-33,14,17,a.hair);rect(-13,-35,26,19,a.hair,8);}
      const step=moving&&!scene.reduced?Math.sin(t*12)*3:0;rect(-9,-1+step,7,8,'#625c46',3);rect(2,-1-step,7,8,'#625c46',3);
      rect(-12,-23,24,24,a.color,8);line([[-13,-17],[-15,-6]],'#e3c3a0',5);line([[13,-17],[15,-6]],'#e3c3a0',5);line([[0,-20],[0,-2]],'#f1e4c145',1);
      ellipse(0,-34,12,13,'#e8c7a3');ellipse(0,-40,12,8,a.hair);ellipse(-10,-35,3,6,a.hair);ellipse(10,-35,3,6,a.hair);ellipse(-4,-32,1.2,1.6,'#605140');ellipse(4,-32,1.2,1.6,'#605140');line([[-2,-26],[2,-26]],'#bc997e',1);
      if(female){ellipse(-11,-29,3,10,a.hair);ellipse(11,-29,3,10,a.hair);poly([[11,-35],[15,-32],[11,-29],[8,-32]],'#d8bb7a');}
      if(scene.pose==='prayer'||bow){line([[-12,-15],[0,-19],[12,-15]],'#e9c7a1',4);}
      if(scene.pose==='prayer'&&scene.ritualKind==='flowers'){line([[0,-17],[0,-29]],'#79905e',2);for(let i=-1;i<=1;i++)lotus(i*6,-29-Math.abs(i)*3,.32,true);}
      if(scene.pose==='prayer'&&scene.ritualKind==='incense'){line([[0,-19],[0,-38]],'#9c7150',1.6);ellipse(0,-39,1.5,1.5,'#d6935c');line([[0,-41],[Math.sin(t*3)*4,-49],[0,-55]],'#f9f5dba0',1.3);}
      if(scene.pose==='sweep'){line([[11,-12],[35,10]],'#917548',3);for(let i=0;i<5;i++)line([[30,6],[34+i*3,18-i]],'#c5b17a',2);}
      g.restore();
    }
    function render(now,moving=false){
      const t=scene.reduced?0:now/1000;ctx.setTransform(canvas.width/scene.width,0,0,canvas.height/scene.height,0,0);ctx.clearRect(0,0,scene.width,scene.height);
      const mobile=scene.width<600;
      scene.scale=Math.min(scene.width/C.W,scene.height/C.H);
      const focus={gate:{x:750,y:815,w:670,h:500},yard:{x:690,y:610,w:750,h:490},pond:{x:1170,y:600,w:660,h:550},bell:{x:355,y:285,w:600,h:500},temple:{x:750,y:550,w:1350,h:1000}}[scene.space==='hall'?'temple':scene.area];
      if(scene.playing&&focus)scene.scale=Math.max(scene.width/focus.w,scene.height/focus.h);
      const hallWide=scene.space==='hall'&&scene.width>=760&&!scene.ritual;if(hallWide)scene.scale=Math.min(scene.width/1500,scene.height/1160);
      const vw=scene.width/scene.scale,vh=scene.height/scene.scale;
      scene.cam.x=focus&&scene.playing?C.clamp(scene.player.x-vw/2,0,Math.max(0,C.W-vw)):(C.W-vw)/2;
      scene.cam.y=focus&&scene.playing?C.clamp(scene.player.y-vh*(scene.ritual?.40:.58),0,Math.max(0,C.H-vh)):(C.H-vh)/2;
      if(hallWide){scene.cam.x=(C.W-vw)/2;scene.cam.y=(C.H-vh)/2-35;}
      ctx.fillStyle=scene.space==='hall'?'#d6d0b8':'#dfe5c7';ctx.fillRect(0,0,scene.width,scene.height);ctx.save();ctx.scale(scene.scale,scene.scale);ctx.translate(-scene.cam.x,-scene.cam.y);if(scene.space==='hall'&&scene.playing){renderHall(now,t,moving);ctx.restore();g=back.getContext('2d');return;}ctx.drawImage(back,0,0);g=ctx;
      // Ripples and koi remain inside the lake's water area.
      g.save();g.beginPath();g.ellipse(1240,589,151,144,0,0,Math.PI*2);g.clip();
      for(let i=0;i<4;i++){const x=1237+Math.sin(t*.23+i*2.2)*91,y=588+Math.cos(t*.19+i*2.8)*87;g.save();g.translate(x,y);g.rotate(Math.cos(t*.23+i*2.2)*.8);ellipse(0,0,10,3.5,i%2?'#c7926f99':'#ebd1a6bb');poly([[-8,0],[-16,-4],[-16,4]],'#bf987c88');g.restore();}
      for(let i=0;i<5;i++){const phase=(t*.15+i*.21)%1;g.beginPath();g.ellipse(1165+i*32,545+(i%3)*48,10+phase*22,3+phase*6,0,0,Math.PI*2);g.strokeStyle=`rgba(235,244,213,${(1-phase)*.55})`;g.lineWidth=1;g.stroke();}g.restore();
      const slots=[[1165,541],[1240,528],[1320,552],[1156,622],[1242,605],[1300,665]];
      for(const l of scene.lotuses){const [x,y]=slots[l.slot];if(l.stage===2)lotus(x,y,1.1,true);else{ellipse(x,y,15,6,'#729b6c');line([[x,y],[x+2,y-14]],'#668c5b',2);ellipse(x+3,y-14,4,7,'#8cab79');}}
      for(let i=0;i<10;i++){const x=190+(i*137+(scene.reduced?0:t*(8+i%3)))%1110,y=185+(i*83+(scene.reduced?0:t*15))%690;g.save();g.translate(x,y);g.rotate(i+t*.3);ellipse(0,0,5,2.5,['#b9ae70','#a5b17c','#d2bc7e'][i%3]);g.restore();}
      if(scene.offering){lotus(727,352,.7,scene.offering!=='cúc');lotus(747,350,.7,scene.offering!=='cúc');lotus(766,352,.7,scene.offering!=='cúc');}
      // Thin incense trails in front of the shrine.
      for(let i=0;i<3;i++){g.beginPath();g.moveTo(744+i*5,355);g.bezierCurveTo(738+i*5+Math.sin(t+i)*4,336,756+i*4,321,747+i*5+Math.sin(t*.8)*5,299);g.strokeStyle='#f7f2d675';g.lineWidth=1.8;g.stroke();}
      const bellElapsed=(now-scene.bellAt)/1000;if(bellElapsed>=0&&bellElapsed<3){for(let i=0;i<3;i++){const r=(scene.reduced?80:bellElapsed*55)-i*24;if(r>0){g.beginPath();g.ellipse(355,290,r,r*.45,0,0,Math.PI*2);g.strokeStyle=`rgba(139,153,95,${Math.max(0,.6-r/240)})`;g.lineWidth=2;g.stroke();}}}
      if(scene.path.length>0){g.setLineDash([3,9]);line([[scene.player.x,scene.player.y],...scene.path.map(p=>[p.x,p.y])],'#8e9b7766',3);g.setLineDash([]);}
      if(scene.target){const q=scene.target;g.beginPath();g.ellipse(q.x,q.y,25+(scene.reduced?0:Math.sin(t*3)*2),10,0,0,Math.PI*2);g.strokeStyle='#789264';g.lineWidth=2;g.stroke();}
      for(const l of scene.leaves){const f=l.collected?(now-l.sweptAt)/650:0;if(l.collected&&(scene.reduced||f>=1))continue;g.save();g.translate(l.x+(457-l.x)*f+Math.sin(t+l.x)*2,l.y+(588-l.y)*f-Math.sin(f*Math.PI)*25);if(l.collected)g.scale(1-f*.6,1-f*.6);g.rotate(l.angle+f*3);ellipse(0,0,9,4,l.color);line([[-7,0],[9,0]],'#8e7d4988',1);g.restore();}
      if(scene.leaves.length){rect(437,588,40,30,'#aa8a50',5);for(let i=0;i<5;i++)line([[441+i*7,589],[441+i*7,617]],'#d5ba7c',2);g.beginPath();g.ellipse(457,588,20,6,0,0,Math.PI*2);g.strokeStyle='#947b48';g.lineWidth=3;g.stroke();}
      if(scene.playing)character(scene.player.x,scene.player.y,t,moving);else{character(750,922,t,false);character(903,561,t,false);}
      // The guide waits near the central entrance.
      if(scene.playing){g.save();g.translate(834,919);ellipse(0,4,12,5,'#50623b22');rect(-10,-24,20,27,'#b79863',7);ellipse(0,-35,10,11,'#dcc29d');ellipse(0,-42,10,5,'#8c8065');g.restore();}
      ctx.restore();g=back.getContext('2d');
    }
    function fromScreen(clientX,clientY){const b=canvas.getBoundingClientRect();return {x:(clientX-b.left)/scene.scale+scene.cam.x,y:(clientY-b.top)/scene.scale+scene.cam.y};}
    return {scene,render,fromScreen,resize};
  }
  root.TempleWorld={makeWorld};
})(window);
