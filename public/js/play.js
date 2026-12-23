const Q=new URLSearchParams(location.search),coach=Q.has('coach');
const STORY=(()=>{const s=Q.get('story');if(!s||typeof STORY_LEVELS=='undefined')return null;const[a,b]=s.split('-').map(Number),lv=STORY_LEVELS[a],g=lv&&lv.games[b];return g?{li:a,gi:b,lv,g,boss:b==lv.games.length-1}:null})();
const TC=STORY?3600:+Q.get('tc')||600;let BOT=STORY?{...STORY.g.bot,n:STORY.lv.name}:BOTS[+(Q.get('bot')??2)]||BOTS[2];
let tool=null,aside='w',last=null,ac=null,muted=localStorage.muted=='1';
function tone(f,d,type='triangle',at=0,v=.2){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f/2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function sound(k){if(muted||!window.AudioContext)return;ac=ac||new AudioContext();ac.resume();
 ({move:()=>tone(320,.09),capture:()=>{tone(180,.12,'square');tone(420,.07)},check:()=>{tone(700,.1);tone(900,.15,'triangle',.1)},
 start:()=>{tone(400,.12);tone(600,.15,'triangle',.12)},end:()=>[520,420,320].forEach((f,i)=>tone(f,.25,'sine',i*.18)),boom:()=>tone(120,.5,'sawtooth',0,.35)})[k]()}
function slide(m){const a=document.querySelector(`[data-s="${m[0]}_${m[1]}"]`),b=document.querySelector(`[data-s="${m[2]}_${m[3]}"]`),x=b&&b.querySelector('img');
 if(a&&x&&x.animate)x.animate([{transform:`translate(${a.offsetLeft-b.offsetLeft}px,${a.offsetTop-b.offsetTop}px)`},{transform:'none'}],{duration:180,easing:'ease-out'})}
const modal=t=>{$('overText').textContent=t;$('over').hidden=false};
let seed=1;const R=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let B,foods,fires,items,turn,ply,sel=null,LG=[],over=false,mode='bot',me=STORY&&STORY.g.side=='b'?'b':'w',room=null,es=null,N=8;
const IN=(r,f)=>r>=0&&r<N&&f>=0&&f<N;

function pseudo(Bb,c){const m=[];
 for(let r=0;r<N;r++)for(let f=0;f<N;f++){const p=Bb[r][f];if(!p||p.c!==c||p.t=='x')continue;
  if(p.t=='p'){const d=c=='w'?-1:1;
   for(const e of[-1,0,1])if(IN(r+d,f+e)&&Bb[r+d][f+e]&&Bb[r+d][f+e].hp)m.push([r,f,r+d,f+e]);
   if(IN(r+d,f)&&!Bb[r+d][f]){m.push([r,f,r+d,f]);if(r==(c=='w'?N-2:1)&&IN(r+2*d,f)&&!Bb[r+2*d][f])m.push([r,f,r+2*d,f])}
   for(const e of[-1,1])if(IN(r+d,f+e)&&Bb[r+d][f+e]&&Bb[r+d][f+e].c&&Bb[r+d][f+e].c!=c)m.push([r,f,r+d,f+e])}
  else for(const[a,b]of DR[p.t]){let Rr=r+a,F=f+b;while(IN(Rr,F)){const q=Bb[Rr][F];
    if(!q)m.push([r,f,Rr,F]);else{if(q.hp||q.c&&q.c!=c)m.push([r,f,Rr,F]);break}
    if('nkgz'.includes(p.t))break;Rr+=a;F+=b}}}
 return m}
function ap(Bb,m){const X=Bb.map(r=>r.slice()),p=X[m[0]][m[1]],t=X[m[2]][m[3]];if(t&&t.hp){X[m[2]][m[3]]=t.hp>1?{...t,hp:t.hp-1}:null;return X}X[m[0]][m[1]]=null;
 X[m[2]][m[3]]=p.t=='p'&&(m[2]==0||m[2]==N-1)?{t:'q',c:p.c}:p;return X}
const kp=(Bb,c)=>{for(let r=0;r<N;r++)for(let f=0;f<N;f++)if(Bb[r][f]&&Bb[r][f].t=='k'&&Bb[r][f].c==c)return[r,f]};
const inCheck=(Bb,c)=>{const k=kp(Bb,c);return k&&pseudo(Bb,opp(c)).some(m=>m[2]==k[0]&&m[3]==k[1])};
const legal=(Bb,c)=>pseudo(Bb,c).filter(m=>!inCheck(ap(Bb,m),c));
const ev=Bb=>{let s=0;for(const r of Bb)for(const p of r)if(p&&p.c)s+=(p.c=='b'?1:-1)*V[p.t];return s};
function ab(Bb,c,d,a,b){if(!d)return ev(Bb)*(c=='b'?1:-1);let best=-1e9;
 for(const m of pseudo(Bb,c)){const t=Bb[m[2]][m[3]],v=t&&t.t=='k'?1e6+d:-ab(ap(Bb,m),opp(c),d-1,-b,-a);if(v>best)best=v;if(best>a)a=best;if(a>=b)break}
 return best==-1e9?0:best}

const emp=()=>{const a=[];for(let r=0;r<N;r++)for(let f=0;f<N;f++)if(!B[r][f]&&!foods.some(x=>x.r==r&&x.f==f)&&!items.some(x=>x.r==r&&x.f==f)&&!fires.some(x=>x.r==r&&x.f==f))a.push([r,f]);return a};
const pcs=()=>{const a=[];for(let r=0;r<N;r++)for(let f=0;f<N;f++){const p=B[r][f];if(p&&p.t!='k'&&p.t!='x')a.push([r,f,p])}return a};
const shake=()=>{const b=$('bwrap');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),550)};
const fly=()=>{const f=$('fly');f.style.top=(5+R()*70)+'%';f.classList.remove('go');void f.offsetWidth;f.classList.add('go')};
function boom(r,f){shake();sound('boom');say('💥 Explosion at '+sq(r,f)+'!');
 const die=(Rr,F)=>{if(!IN(Rr,F))return;const p=B[Rr][F];if(!p)return;
  if(p.t=='x'){if(p.hp){B[Rr][F]=p.hp>1?{...p,hp:p.hp-1}:null;say('🧱 The blast hit a castle wall')}return}
  if(p.t=='k'){say('👑 The king survived the explosion!');return}
  if(p.it=='🛡'){p.it=null;say('🛡 A shield saved the piece!');return}
  B[Rr][F]=null;say('💥 A piece was blown up!')};
 for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]])die(r+a,f+b)}
function dragon(){const P=[];for(let r=0;r<N;r++)for(let f=0;f<N;f++){const p=B[r][f];if(p&&p.t!='x')P.push([r,f,p])}
 if(!P.length)return;const[r,f,p]=rnd(P);fly();shake();
 if(p.it=='🛡'){p.it=null;say('🐉 The dragon attacked, but a shield held!')}
 else if(p.t=='k')say('👑 The king dodged the dragon!')
 else{B[r][f]=null;say('🐉 The dragon ate '+sq(r,f)+'!')}
 for(let i=0;i<3;i++){const o=[];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(IN(r+a,f+b)&&!B[r+a][f+b]&&!fires.some(y=>y.r==r+a&&y.f==f+b))o.push([r+a,f+b]);
  if(o.length){const[Rr,F]=rnd(o);fires.push({r:Rr,f:F,n:3})}}
 say('🔥 Everything caught fire!')}
function swapFx(){const P=pcs();if(P.length<2)return;
 let a=rnd(P),b=rnd(P);if(a[0]==b[0]&&a[1]==b[1])return;
 const t=B[a[0]][a[1]];B[a[0]][a[1]]=B[b[0]][b[1]];B[b[0]][b[1]]=t;say('🎲 Two pieces swapped places!')}
function act(e){const E=emp();switch(e.do){
 case'spawnFood':for(let i=0;i<(e.count||1)&&E.length;i++){const[r,f]=E.splice(R()*E.length|0,1)[0];foods.push({r,f,e:rnd(e.emoji||['🍎','🍕','🍰','🍄'])})}say('🍽 Food appeared');break;
 case'teleport':{const P=pcs();if(P.length&&E.length){const[r,f,p]=rnd(P),[Rr,F]=rnd(E);B[Rr][F]=p;B[r][f]=null;say('🌀 A piece teleported')}break}
 case'transform':{const P=pcs();if(P.length){const[r,f,p]=rnd(P);B[r][f]={t:rnd(e.into||['p','n','b','r','q']),c:p.c,it:p.it};say('🍄 Drink me! A piece transformed')}break}
 case'spawnPiece':if(E.length){const[r,f]=rnd(E);B[r][f]={t:e.type||'p',c:e.side=='w'||e.side=='b'?e.side:rnd(['w','b'])};say('✨ A new piece appeared')}break;
 case'psycho':{const c=[];for(const[r,f,p]of pcs())for(const a of[-1,0,1])for(const b of[-1,0,1]){const Rr=r+a,F=f+b;
   if((a||b)&&IN(Rr,F)&&B[Rr][F]&&B[Rr][F].c&&B[Rr][F].c!=p.c&&B[Rr][F].t!='k')c.push([r,f,Rr,F])}
  if(c.length){const[r,f,Rr,F]=rnd(c),v=B[Rr][F];B[r][f].it=null;
   if(v.it=='🛡'){v.it=null;say('🔪 The psycho struck, but a shield held!')}else{B[Rr][F]=B[r][f];B[r][f]=null;say('🔪 A psycho piece killed its neighbor')}}break}
 case'dragonStrike':dragon();break;
 case'shotgun':{const P=pcs().filter(x=>!x[2].it);if(P.length){const p=rnd(P)[2];p.it='🔫';say('🔫 Someone got a shotgun!')}break}
 case'shake':shake();say('🌋 Earthquake! The board is shaking!');break;
 case'swap':swapFx();break;
 case'randomFX':act(rnd([{do:'shotgun'},{do:'shake'},{do:'swap'},{do:'spawnFood',count:2},{do:'zebra'}]));break;
 case'wall':if(E.length){const[r,f]=rnd(E);B[r][f]={t:'x',c:null};say('🧱 A wall appeared')}break;
 case'zebra':if(E.length){const[r,f]=rnd(E);B[r][f]={t:'z',c:e.side=='w'||e.side=='b'?e.side:rnd(['w','b'])};say('🦓 A zebra galloped onto the board!')}break}}
function worldTurn(){
 if(mods.some(m=>m.foodWalks))for(const x of foods){const o=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[x.r+a,x.f+b]).filter(([Rr,F])=>IN(Rr,F)&&!B[Rr][F]&&!foods.some(y=>y.r==Rr&&y.f==F));if(o.length)[x.r,x.f]=rnd(o)}
 for(let i=fires.length-1;i>=0;i--){const x=fires[i],p=B[x.r][x.f];
  if(p&&p.t!='x'){
   if(p.it=='🛡'){p.it=null;fires.splice(i,1);say('🛡 A shield burned up!');continue}
   if(p.t=='k'){say('🔥 The king barely escaped the fire!');fires.splice(i,1);continue}
   B[x.r][x.f]=null;fires.splice(i,1);say('🔥 A piece burned!');continue}
  x.n--;if(x.n<=0)fires.splice(i,1);
  else if(R()<0.35){const o=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[x.r+a,x.f+b]).filter(([Rr,F])=>IN(Rr,F)&&!B[Rr][F]&&!fires.some(y=>y.r==Rr&&y.f==F));
   if(o.length){const[Rr,F]=rnd(o);fires.push({r:Rr,f:F,n:3})}}}
 for(const m of mods)for(const e of m.events)if(ply%e.every==0&&R()<e.chance)act(e)}

const say=t=>{LG.push(t);$('lg').innerHTML=LG.slice(-40).reverse().join('<br>')};
const sq=(r,f)=>'abcdefghij'[f]+(N-r);
function init(s){seed=s||Math.random()*2**31|0;
 const has=k=>mods.some(m=>(m.setup||[]).includes(k));N=STORY?8:has('items')||has('kingdom')?10:8;
 const bd=$('bd');bd.style.gridTemplate=`repeat(${N},1fr)/repeat(${N},1fr)`;bd.classList.toggle('big',N>8);
 B=Array.from({length:N},()=>Array(N).fill(null));
 const back=N>8?(has('items')?'rnbqkbnrzz':'rnbnqkbnbr'):'rnbqkbnr',off=N-1;
 if(STORY)B=storyBoard(STORY.g);else for(let f=0;f<N;f++){B[0][f]={t:back[f],c:'b'};B[1][f]={t:'p',c:'b'};B[off-1][f]={t:'p',c:'w'};B[off][f]={t:back[f],c:'w'}}
 foods=[];fires=[];items=[];turn='w';ply=0;over=false;sel=null;last=null;$('over').hidden=true;sound('start');time={w:TC,b:TC};setTimeout(clocks);LG=[];$('lg').innerHTML='';
 if(mods.some(m=>(m.setup||[]).includes('goku'))){for(let r=0;r<N;r++)for(let f=0;f<N;f++)if(B[r][f]&&B[r][f].t=='q')B[r][f]={t:'g',c:B[r][f].c};say('👊 Goku replaces the queens!')}
 if(has('items')){const put=(k,n)=>{for(let i=0;i<n;i++){const E=emp();if(!E.length)return;const[r,f]=rnd(E);items.push({r,f,k})}};
  put('o',4);put('h',2);put('t',2);
  for(let i=0;i<8;i++){const E=emp();if(!E.length)break;const[r,f]=rnd(E);B[r][f]={t:'x',c:null}}
  say('📦 10×10 board: walls, bombs, medkits, portals, zebras!')}
 if(mods.some(m=>(m.setup||[]).includes('dragon'))){for(let i=0;i<2;i++){const E=emp();if(!E.length)break;const[r,f]=rnd(E);fires.push({r,f,n:4})}say('🔥 Dragon Mania! The board is on fire…')}
 if(has('kingdom')){for(const r of[3,6])for(let f=0;f<N;f++)if(f!=2&&f!=7){B[r][f]={t:'x',c:null,hp:2};items=items.filter(x=>x.r!=r||x.f!=f);fires=fires.filter(x=>x.r!=r||x.f!=f)}say('🏰 Two kingdoms! Break the walls or march through the gates.')}
 $('msg').textContent=mode=='bot'?(me=='b'?'Bot is thinking…':'Your move'):'White to move';draw();if(STORY)bsay('start');if(STORY&&ALLY_N)dropAllies();if(STORY&&mode=='bot'&&me=='b')setTimeout(bot,500)}
function draw(){const bd=$('bd');bd.innerHTML='';const fl=(mode=='online'||mode=='bot')&&me=='b',tg=sel?legal(B,turn).filter(m=>m[0]==sel[0]&&m[1]==sel[1]):[];
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const r=fl?N-1-i:i,f=fl?N-1-j:j,d=document.createElement('div'),p=B[r][f],fd=foods.find(x=>x.r==r&&x.f==f),fr=fires.find(x=>x.r==r&&x.f==f),it=items.find(x=>x.r==r&&x.f==f);
  d.className='s '+((r+f)%2?'d':'l')+(sel&&sel[0]==r&&sel[1]==f?' sel':'')+(tg.some(m=>m[2]==r&&m[3]==f)?' mv':'');
  const pic=(src,cls)=>{const im=document.createElement('img');im.src=src;im.alt='';if(cls)im.className=cls;d.appendChild(im)};
  if(p){if(p.ic)allyPic(d,p);else pic('pnbrqk'.includes(p.t)?'/pieces/'+p.c+p.t.toUpperCase()+'.svg':'/icons/'+{g:'goku',z:'zebra',x:'wall'}[p.t]+'.svg',p.c&&'gz'.includes(p.t)?'side-'+p.c:'');
   if(p.it)pic('/icons/'+(p.it=='🛡'?'shield':'shotgun')+'.svg','badge')}
  else if(fr)pic('/icons/fire.svg','flame');else if(it)pic('/icons/'+{o:'bomb',h:'medkit',t:'portal'}[it.k]+'.svg');else if(fd)pic('/icons/food.svg');
  if(p&&p.hp==1)d.classList.add('cracked');
  d.dataset.s=r+'_'+f;
  if(last&&((last[0]==r&&last[1]==f)||(last[2]==r&&last[3]==f)))d.classList.add('last');
  if(p&&p.t=='k'&&inCheck(B,p.c))d.classList.add('chk');
  if(j==0)d.dataset.rank=N-r;if(i==N-1)d.dataset.file='abcdefghij'[f];
  d.onclick=()=>click(r,f);bd.appendChild(d)}}
function click(r,f){if(Date.now()<fallUntil)return;
 if(!$('wait').hidden||over||(mode!='local'&&turn!=me)||(mode=='online'&&!room))return;
 const m=sel&&legal(B,turn).find(m=>m[0]==sel[0]&&m[1]==sel[1]&&m[2]==r&&m[3]==f);
 if(m){if(coach){const loss=bestOf(turn,1,0)[1]-score(m,turn,1);say(loss>150?'🎓 Coach: careful, there was a much better move.':'🎓 Coach: good move!')}return play(m)}
 sel=B[r][f]&&B[r][f].c==turn&&!B[r][f].ic?[r,f]:null;draw()}
function play(m,remote){if(mode=='online'&&!remote)api('room/'+room.id+'/move','POST',{t:room.token,m}).catch(x=>say('⚠ '+x.message));
 const wall=B[m[2]][m[3]]&&B[m[2]][m[3]].hp,cap=!!B[m[2]][m[3]],mover=turn,fi=foods.findIndex(x=>x.r==m[2]&&x.f==m[3]);B=ap(B,m);sel=null;last=m;
 if(fi>=0){foods.splice(fi,1);const n=B[m[2]][m[3]],i='pnbrq'.indexOf(n.t);if(i>=0&&i<4){B[m[2]][m[3]]={t:'pnbrq'[i+1],c:n.c,it:n.it};say('😋 A piece ate food and grew')}}
 const ii=items.findIndex(x=>x.r==m[2]&&x.f==m[3]);
 if(ii>=0){const it=items[ii];items.splice(ii,1);
  if(it.k=='o')boom(m[2],m[3]);
  else if(it.k=='h'){const p=B[m[2]][m[3]];if(p){p.it='🛡';say('⛑ A piece got a shield!')}}
  else if(it.k=='t'){const E=emp();if(E.length){const[Rr,F]=rnd(E);B[Rr][F]=B[m[2]][m[3]];B[m[2]][m[3]]=null;say('🌀 Portal! Teleport!')}}}
 const mp=B[m[2]][m[3]];
 if(mp&&mp.it=='🔫'){mp.it=null;
  for(const[a,b]of DR.r){let Rr=m[2]+a,F=m[3]+b,hit=false;
   while(IN(Rr,F)&&!hit){const q=B[Rr][F];
    if(q){if(q.t=='k'){say('👑 The king blocked the shot!');hit=true}
     else if(q.it=='🛡'){q.it=null;say('🛡 A shield blocked the shotgun!');hit=true}
     else if(q.hp){B[Rr][F]=q.hp>1?{...q,hp:q.hp-1}:null;say('🧱 Shotgun hit a castle wall');hit=true}
     else{B[Rr][F]=null;say('💥 Shotgun hit '+sq(Rr,F)+'!');hit=true}}
    Rr+=a;F+=b}}}
 say(`${mover=='w'?'⚪':'⚫'} ${sq(m[0],m[1])}→${sq(m[2],m[3])}`);ply++;turn=opp(turn);worldTurn();
 const L=legal(B,turn);
 if(!kp(B,turn))fin(`${turn=='w'?'Black':'White'} wins (king captured)`);
 else if(!L.length)fin(inCheck(B,turn)?`Checkmate! ${turn=='w'?'Black':'White'} wins`:'Stalemate - draw');
 else $('msg').textContent=mode=='bot'?(turn==me?(inCheck(B,me)?'Check! Your move':'Your move'):'Bot is thinking…'):(turn=='w'?'White':'Black')+' to move'+(inCheck(B,turn)?' - check!':'');
 draw();if(STORY)storyTalk(cap,mover);if(!wall)slide(m);sound(over?'end':inCheck(B,turn)?'check':cap?'capture':'move');if(over)modal($('msg').textContent);if(mode=='bot'&&turn==opp(me)&&!over){if(STORY&&STORY.g.allies&&mover==me&&!allyMv)setTimeout(allyTurn,450);else setTimeout(bot,300)}}
const fin=t=>{over=true;$('msg').textContent=t;const h=JSON.parse(localStorage.hist||'[]');h.unshift({o:mode=='bot'?BOT.n+' ('+BOT.elo+')':mode,r:t,m:ply,d:new Date().toLocaleDateString()});localStorage.hist=JSON.stringify(h.slice(0,10));
 if(mode=='bot'&&!coach){const w=(t.match(/(White|Black) wins/)||[])[1],r=addResult(BOT.elo||800,!w?.5:w==(me=='w'?'White':'Black')?1:0);$('msg').textContent=t+' ('+(r.d>=0?'+':'')+r.d+' Elo → '+r.elo+')'}
 if(STORY)setTimeout(()=>storyEnd(t),30)};
const score=(m,c,d)=>-ab(ap(B,m),opp(c),d,-1e9,1e9)+(B[m[2]][m[3]]&&B[m[2]][m[3]].t=='k'?1e6:0);
const bestOf=(c,d,noise)=>{let best=null,bv=-1e9;for(const m of legal(B,c)){const v=score(m,c,d)+Math.random()*noise;if(v>bv){bv=v;best=m}}return[best,bv]};
function bot(){if(over||mode!='bot')return;const bc=opp(me);if(turn!=bc)return;const L=legal(B,bc),m=storyBook(bc)||(Math.random()<BOT.rnd?rnd0(L):bestOf(bc,N>8?Math.min(BOT.d,2):BOT.d,BOT.noise)[0]);if(m)play(m)}
const rnd0=a=>a[Math.random()*a.length|0];
function refresh(){if(!room)mods=STORY?all.filter(m=>(STORY.g.mods||[]).includes(m.name)):all.filter(m=>on.has(m.name));
 $('amods').innerHTML=mods.length?mods.map(m=>'<span class=chip>'+modIcon(m)+' '+esc(m.name)+'</span>').join(''):'<span class=chip>none</span>'}

$('ng').onclick=()=>{if(mode=='online')alert('Online: create a new room');else init()};
$('md').onchange=()=>{mode=$('md').value;$('ol').hidden=mode!='online';$('wait').hidden=true;room=null;me='w';refresh();init()};
function connect(){me=room.color;mods=room.mods.map(clean);refresh();init(room.seed);
 $('msg').textContent=me=='w'?'Room code: '+room.id+' - waiting for opponent (you are White)':'You are Black, code '+room.id;
 let joined=me=='b';const r=room;$('wait').hidden=joined||!r.quick;const since=Date.now();
 const poll=async()=>{if(room!==r||mode!='online')return;
  try{const d=await api('room/'+r.id+'/events','POST',{t:r.token,n:ply});if(room!==r)return;
   if(d.joined&&!joined){joined=true;$('wait').hidden=true;say('👤 Opponent joined');$('msg').textContent='Opponent found! Your move';sound('start')}
   for(const m of d.moves)play(m,true)}catch(x){$('msg').textContent='Connection problem: '+x.message}
  if(!joined)$('waitTime').textContent=Math.floor((Date.now()-since)/1000)+' s';setTimeout(poll,1000)};
 poll()}
$('cr').onclick=async()=>{try{room=await api('room','POST',{mods:mods.map(m=>({name:m.name,description:m.description,photo:m.photo,photoEmoji:m.photoEmoji,foodWalks:m.foodWalks,setup:m.setup,events:m.events}))});connect()}catch(x){room=null;alert(x.message)}};
$('jn').onclick=async()=>{try{room=await api('room/'+$('rc').value.trim()+'/join','POST',{});connect()}catch(x){room=null;alert(x.message)}};
window.onMods=refresh;
loadAll().then(()=>init());
$('again').onclick=()=>{$('over').hidden=true;$('ng').onclick()};
$('mute').textContent=muted?'🔇':'🔊';
$('mute').onclick=()=>{muted=!muted;localStorage.muted=muted?'1':'0';$('mute').textContent=muted?'🔇':'🔊'};
let time={w:TC,b:TC};
function clocks(){const low=(mode=='online'||mode=='bot')&&me=='b'?'b':'w';for(const[id,c]of[['cb',low],['ct',low=='w'?'b':'w']]){const t=time[c];$(id).textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');$(id).classList.toggle('on',turn==c&&!over)}}
setInterval(()=>{if(!B)return;if(!over&&ply>0&&--time[turn]<=0){time[turn]=0;fin((turn=='w'?'Black':'White')+' wins on time');modal($('msg').textContent);sound('end')}clocks()},1000);
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x==b));document.querySelectorAll('.pane').forEach(x=>x.hidden=x.id!=b.dataset.t)});
const showBot=()=>$('opp').textContent=STORY?STORY.lv.name+(STORY.boss?' ☠ BOSS':''):mode=='bot'?(coach?'Coach Olena · ':'')+BOT.n+' ('+BOT.elo+')':'Opponent';
$('bots').innerHTML=BOTS.map((b,i)=>`<button data-b=${i}>${b.n}<b>${b.elo}</b></button>`).join('');
$('bots').onclick=e=>{const t=e.target.closest('[data-b]');if(!t)return;BOT=BOTS[t.dataset.b];mode='bot';$('md').value='bot';$('md').onchange();showBot()};
$('hint').hidden=!coach;$('hint').onclick=()=>{if(over||(mode!='local'&&turn!=me))return;const m=bestOf(turn,2,0)[0];if(m)for(const[r,f]of[[m[0],m[1]],[m[2],m[3]]])document.querySelector(`[data-s="${r}_${f}"]`).classList.add('hint')};
$('md').addEventListener('change',showBot);
if(Q.get('mode')){$('md').value=Q.get('mode');$('md').onchange()}
showBot();
async function quick(){mode='online';$('md').value=mode;$('md').onchange();$('msg').textContent='Searching for an opponent…';
 try{await loadAll();room={...await api('quick','POST',{mods:mods.map(m=>({...m}))}),quick:true};connect();if(me=='w')$('msg').textContent='Searching for an opponent…';else{$('msg').textContent='Opponent found! You are Black';sound('start')}}
 catch(x){room=null;$('msg').textContent='Quick Match failed: '+x.message}}
$('quick').onclick=quick;
if(Q.has('quick'))quick();
$('cancel').onclick=()=>{room=null;$('wait').hidden=true;$('md').value='bot';$('md').onchange();showBot()};


const BOOK=[[6,4,4,4],[6,3,4,3],[7,1,5,2],[5,2,4,4],[4,4,3,6],[3,6,1,5]];
function storyBook(bc){if(!STORY||!STORY.g.book||bc!='w')return null;const mv=BOOK[ply>>1];return mv&&legal(B,bc).some(x=>x.join()==mv.join())?mv:null}
function f960(){const s=Array(8).fill(null),pick=a=>a.splice(R()*a.length|0,1)[0];
 s[pick([0,2,4,6])]='b';s[pick([1,3,5,7])]='b';const e=[];s.forEach((x,i)=>{if(!x)e.push(i)});
 s[pick(e)]='q';s[pick(e)]='n';s[pick(e)]='n';e.sort((a,b)=>a-b);s[e[0]]='r';s[e[1]]='k';s[e[2]]='r';return s.join('')}
function storyBoard(g){const b=Array.from({length:8},()=>Array(8).fill(null)),top=g.f960?[f960(),'pppppppp']:g.rows,
 put=(r,f,ch)=>{if(!ch||ch=='.')return;if(ch=='#'){b[r][f]={t:'x',c:null};return}const t=ch.toLowerCase();b[r][f]={t,c:ch==t?'b':'w'}};
 top.forEach((s,i)=>{for(let f=0;f<8;f++){put(i,f,s[f]);put(7-i,f,s[f].toUpperCase())}});
 for(const r in g.mid||{})for(let f=0;f<8;f++)put(+r,f,g.mid[r][f]);
 const bc=g.side=='b'?'w':'b';
 for(const[r,f,ch]of g.ex||[])b[bc=='b'?r:7-r][f]={t:ch,c:bc};
 if(g.allies){const P=storyDone(),fr=[];STORY_LEVELS.forEach((l,i)=>{if(l.ally&&P.has(i+'-'+(l.games.length-1)))fr.push([l.ally,l.id])});ALLY_N=fr.length;fr.slice(0,8).forEach(([t,id],i)=>{b[4][i]={t,c:'w',ic:id}})}
 return b}
function storyEnd(t){const lv=STORY.lv,n=lv.games.length,win=((t.match(/(White|Black) wins/)||[])[1])==(me=='w'?'White':'Black'),P=storyDone(),o=$('over');o.classList.add('story-over');o.hidden=false;
 const here='/play?story='+STORY.li+'-'+STORY.gi;let h='';
 if(win&&STORY.boss)bossFinale(STORY.li==STORY_LEVELS.length-1);
 if(win){P.add(STORY.li+'-'+STORY.gi);localStorage.story=JSON.stringify([...P]);
  const nx=!STORY.boss?'/play?story='+STORY.li+'-'+(STORY.gi+1):STORY.li+1<STORY_LEVELS.length?'/play?story='+(STORY.li+1)+'-0':null;
  h=storyIcon(lv.id,'bi',STORY.boss)+`<h2>${STORY.boss?'☠ '+esc(lv.name)+' defeated!':'Game '+(STORY.gi+1)+'/'+n+' cleared!'}</h2>`+
   (STORY.boss?`<p class=bl>“${esc(lv.bossLine)}”</p><p>— ${esc(lv.name)}</p>`:`<p>“${esc(lv.quip)}”</p>`)+
   (STORY.boss&&!nx?'<p>🏆 Story complete! Everyone is free.</p>':'')+(nx?`<a class=btn href="${nx}">${STORY.boss?'Next level ▶':'Next game ▶'}</a>`:'')}
 else h=storyIcon(lv.id,'bi')+`<h2>${/Stalemate/.test(t)?'Draw':'You lost'}</h2><p>${esc(t)}</p><a class=btn href="${here}">Try again</a>`;
 o.innerHTML=h+'<a class=btn href="/story">Map</a>'}
if(STORY){const t1=$('t1');[...t1.children].forEach(c=>c.hidden=true);
 const d=document.createElement('div');d.className='spanel';
 d.innerHTML=storyIcon(STORY.lv.id)+`<b>${esc(STORY.lv.name)}</b><br><small>Game ${STORY.gi+1}/${STORY.lv.games.length}${STORY.boss?' · ☠ BOSS':''}</small><div style="clear:both;margin-top:10px"><b>${esc(STORY.g.n)}</b><br><small>${esc(STORY.g.d)}</small>${STORY.g.side=='b'?'<br><small>You play Black.</small>':''}</div><p><button id=srs>↻ Restart game</button> <a class=btn href="/story">Map</a></p>`;
 t1.prepend(d);$('srs').onclick=()=>init();
 const av=document.querySelector('.player .av');if(av)av.innerHTML=storyIcon(STORY.lv.id,'');document.querySelector('.player .av img').style.width='100%'}

function bsay(k){const b=document.getElementById('bub'),L=STORY&&STORY.lv.say&&STORY.lv.say[k];if(!b||!L)return;b.textContent=L[Math.random()*L.length|0];b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}
function storyTalk(cap,mover){if(over)return;
 if(inCheck(B,turn)&&turn==me){if(Math.random()<.8)bsay('check')}
 else if(cap&&Math.random()<.6)bsay(mover==me?'hurt':'hit')}
if(STORY){const av=document.querySelector('.player .av'),b=document.createElement('span');b.id='bub';b.className='bub';b.textContent='';av.after(b)}

let ALLY_N=0,fallUntil=0;
function allyPic(d,p){const im=document.createElement('img');im.className='ally';im.alt='';im.dataset.id=p.ic;im.dataset.f='1';im.dataset.i='0';let fb=0;im.onload=()=>im.classList.toggle('pc',im.src.includes('_piece'));im.src='/story/'+p.ic+'_piece.png';im.onerror=()=>{if(!fb){fb=1;im.src='/story/'+icoList(p.ic,true)[0]}else icoNext(im)};d.appendChild(im);
 const b=document.createElement('span');b.className='ab';b.textContent=GLYPH[p.t]||'';d.appendChild(b)}
function dropAllies(){const n=Math.min(ALLY_N,8),bd=$('bd');fallUntil=Date.now()+n*170+1500;bd.style.overflow='visible';
 for(let i=0;i<n;i++){const sq=document.querySelector(`[data-s="4_${i}"]`),im=sq&&sq.querySelector('img.ally');if(!im||!im.animate)continue;sq.style.zIndex=30;
  im.animate([{transform:`translateY(-${sq.offsetTop+700}px) rotate(${(i%2?1:-1)*220}deg)`,opacity:0},{opacity:1,offset:.15},{transform:'translateY(0) rotate(0)',opacity:1}],{duration:1000,delay:i*170,easing:'cubic-bezier(.5,0,.9,.6)',fill:'backwards'});
  setTimeout(shake,i*170+1000)}
 setTimeout(()=>sound('boom'),(n-1)*170+1000);say('🌠 Everyone you saved fell from the sky to fight beside you!');
 setTimeout(()=>{bd.style.overflow='';document.querySelectorAll('.s').forEach(s=>s.style.zIndex='')},n*170+1100);setTimeout(()=>bsay('allies'),900)}

let allyMv=false;
function allyTurn(){if(over||mode!='bot'||turn!=opp(me))return;
 const mv=legal(B,me).filter(m=>B[m[0]][m[1]]&&B[m[0]][m[1]].ic);
 if(!mv.length)return bot();
 let best=null,bv=-1e9;for(const m of mv){const v=score(m,me,2);if(v>bv){bv=v;best=m}}
 turn=me;allyMv=true;try{play(best)}finally{allyMv=false}}
function bossFinale(final){const lv=STORY.lv,L=final?'IT CAN BE NO NO NOOOO':lv.bossLine,d=document.createElement('div');d.className='fv';
 const conf=Array.from({length:final?70:36},()=>`<i style="left:${Math.random()*100}%;animation-delay:${(2+Math.random()*2).toFixed(2)}s;animation-duration:${(2+Math.random()*2).toFixed(2)}s">${['🎉','✨','⭐','🎊','♟'][Math.random()*5|0]}</i>`).join('');
 const txt=final?[...L].map((c,i)=>`<b style="animation-delay:${(i*.05).toFixed(2)}s,${(.3+i*.05).toFixed(2)}s">${c==' '?'&nbsp;':esc(c)}</b>`).join(''):esc('“'+L+'”');
 const al=final?STORY_LEVELS.slice(0,-1).map((l,i)=>storyIcon(l.id,'fa',true).replace('<img','<img style="animation-delay:'+(2.6+i*.12).toFixed(2)+'s,'+(3+i*.12).toFixed(2)+'s"')).join(''):'';
 d.innerHTML=`<div class=fbox>${storyIcon(lv.id,'fb')}${final?'':storyIcon(lv.id,'ff',true)}<h1 class="ft${final?' big':''}">${txt}</h1><p class=fn>— ${esc(lv.name)}</p>${final?'<div class=fal>'+al+'</div><p class=fe>🏆 Everyone is free!</p>':''}<button class=fc>Continue ▶</button></div>${conf}`;
 document.body.appendChild(d);d.querySelector('.fc').onclick=()=>d.remove();sound('end');setTimeout(()=>{shake();sound('boom')},1100)}
