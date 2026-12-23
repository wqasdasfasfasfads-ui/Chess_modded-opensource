const $=id=>document.getElementById(id),T='pnbrqk',V={p:100,n:320,b:330,r:500,q:900,k:2e4,g:950,z:400,x:0};
const GLYPH={p:'♟',n:'♞',b:'♝',r:'♜',q:'♛',k:'♚',g:'👊',z:'🦓',x:'🧱'};
const ITG={o:'💣',h:'⛑️',t:'🌀'};
const DR={n:[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],b:[[1,1],[1,-1],[-1,1],[-1,-1]],r:[[1,0],[-1,0],[0,1],[0,-1]]};
DR.q=DR.b.concat(DR.r);DR.k=DR.q;DR.g=DR.q.concat(DR.n);
DR.z=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1],[2,3],[3,2],[-2,3],[-3,2],[2,-3],[3,-2],[-2,-3],[-3,-2]];
const opp=c=>c=='w'?'b':'w',rnd=a=>a[R()*a.length|0],esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),fname=n=>n.replace(/[^\w-]+/g,'_').slice(0,40)||'mod';
let all=[],mods=[];
const on=new Set(JSON.parse(localStorage.on||'[]'));
const ACTS=['spawnFood','teleport','transform','spawnPiece','psycho','dragonStrike','shotgun','shake','swap','randomFX','wall','zebra'];
function clean(m){if(!m||typeof m.name!='string'||!Array.isArray(m.events))throw Error('Not a .modchess file');
 return{name:m.name.slice(0,60),description:String(m.description||'').slice(0,200),foodWalks:!!m.foodWalks,
 photo:typeof m.photo=='string'&&m.photo.startsWith('data:')?m.photo:'',
 photoEmoji:typeof m.photoEmoji=='string'?m.photoEmoji.slice(0,8):'',
 setup:(Array.isArray(m.setup)?m.setup:[]).filter(s=>typeof s=='string').slice(0,10),
 events:m.events.filter(e=>ACTS.includes(e.do)).slice(0,20).map(e=>({...e,every:Math.min(100,Math.max(1,e.every|0||1)),chance:Math.min(1,Math.max(0,+(e.chance??1)))}))}}
const BUILTINS=[
 {"name": "Super Mode", "description": "Two kingdoms on 10×10: castle walls with gates. Attack a wall twice to break it; knights and zebras jump over.", "setup": ["kingdom"], "events": []},
 {name:'Food Party',photoEmoji:'🍕',description:'Food appears and walks around; eat it to grow',foodWalks:true,events:[{every:3,do:'spawnFood',count:1}]},
 {name:'Goku',photoEmoji:'👊',description:'Both sides get Goku instead of a queen (queen + knight)',setup:['goku'],events:[]},
 {name:'Dragon Mania',photoEmoji:'🔥',description:'Fire spreads and burns pieces; a dragon may swoop in',setup:['dragon'],events:[{every:4,do:'dragonStrike',chance:0.5}]},
 {name:'Items And Stuff',photoEmoji:'📦',description:'10×10 board: walls, zebras, bombs, medkits, portals',setup:['items'],events:[{every:5,do:'zebra',chance:0.3}]},
 {name:'Randomizer',photoEmoji:'🎲',description:'Anything can happen: shotgun, shield, quake, swap',events:[{every:3,do:'randomFX'}]},
 {name:'Alice in Wonderland',photoEmoji:'🍄',description:'Pieces transform, teleport and new ones appear',foodWalks:false,events:[{every:4,do:'transform',into:['p','n','b','r','q']},{every:6,do:'teleport'},{every:9,do:'spawnPiece',type:'p'}]},
 {name:'Psychopath',photoEmoji:'🔪',description:'A random piece kills a neighbor (not the king)',foodWalks:false,events:[{every:5,do:'psycho',chance:0.7}]}];
const api=async(p,m='GET',b)=>{const r=await fetch('/api/'+p,{method:m,headers:{'Content-Type':'application/json'},body:b&&JSON.stringify(b)});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.e||r.status);return j};
async function loadAll(){let L=[];
 try{L=(await api('builtin')).map(x=>({...clean(x),src:'built'}))}catch{L=BUILTINS.map(x=>({...clean(x),src:'built'}))}
 L=L.concat(JSON.parse(localStorage.lm||'[]').map(x=>({...clean(x),src:'loc'})));all=L;window.onMods?.()}
const MI={'Super Mode':'castle','Food Party':'food','Goku':'goku','Dragon Mania':'dragon','Items And Stuff':'medkit','Randomizer':'dice','Alice in Wonderland':'mushroom','Psychopath':'knife'};
const modIcon=m=>`<img class=mi src="${m.photo?esc(m.photo):'/icons/'+(MI[m.name]||'puzzle')+'.svg'}" alt="">`;
const BOTS=[{n:'Rookie Rick',elo:250,d:0,rnd:.5,noise:200},{n:'Merry Mia',elo:600,d:0,rnd:.15,noise:90},{n:'Sir Boris',elo:1000,d:1,rnd:0,noise:60},{n:'Lady Vera',elo:1400,d:2,rnd:0,noise:30},{n:'Grand Magnus Jr',elo:1800,d:3,rnd:0,noise:3}];


const THEMES={Green:['#ebecd0','#779556'],Brown:['#f0d9b5','#b58863'],Blue:['#dee3e6','#8ca2ad'],Purple:['#efefef','#8877b7'],Dark:['#9a9a9a','#4a4a4a']};
function applyTheme(){const t=THEMES[localStorage.theme]||THEMES.Green;let s=document.getElementById('bth');if(!s){s=document.createElement('style');s.id='bth';document.head.appendChild(s)}s.textContent=`.l{background:${t[0]}}.d{background:${t[1]}}`}
applyTheme();
const getElo=()=>+localStorage.elo||800;
function addResult(opp,score){const e=getElo(),ex=1/(1+Math.pow(10,(opp-e)/400)),n=Math.max(100,Math.round(e+32*(score-ex))),s=JSON.parse(localStorage.stats||'{"w":0,"l":0,"d":0}');
 s[score==1?'w':score==0?'l':'d']++;localStorage.stats=JSON.stringify(s);localStorage.elo=n;return{d:n-e,elo:n}}
const AVS=['/pieces/wK.svg','/pieces/bK.svg','/pieces/wQ.svg','/pieces/bQ.svg','/pieces/wN.svg','/pieces/bN.svg','/pieces/wR.svg','/pieces/wB.svg','/icons/dragon.svg','/icons/goku.svg','/icons/zebra.svg','/icons/castle.svg','/icons/mushroom.svg','/icons/dice.svg','/icons/knife.svg','/icons/food.svg'];
const avHTML=(v,cls)=>!v?`<img class="${cls||''}" src="/pieces/wP.svg" alt="">`:v.startsWith('story:')?storyIcon(v.slice(6),cls,true):`<img class="${cls||''}" src="${esc(v)}" alt="">`;
function freed(){const P=storyDone();return STORY_LEVELS.filter((l,i)=>P.has(i+'-'+(l.games.length-1)))}
function applyAvatar(){const a=document.querySelectorAll('.player .av');if(a.length>1&&localStorage.avatar){a[a.length-1].innerHTML=avHTML(localStorage.avatar)}}
window.addEventListener('load',applyAvatar);
function openProfile(){let o=document.getElementById('pf');if(o)return o.remove();o=document.createElement('div');o.id='pf';o.className='pf';
 const s=JSON.parse(localStorage.stats||'{"w":0,"l":0,"d":0}'),F=freed(),cur=localStorage.avatar||'',
 opt=(v,h)=>`<button class="pa${cur==v?' on':''}" data-av="${esc(v)}">${h}</button>`;
 o.innerHTML=`<div class=pfc><button class=pfx>✕</button>
 <div class=pfh><span class=pfa>${avHTML(cur,'')}</span><div><h2>Player</h2><div class=elo>⭐ ${getElo()} <small>Elo</small></div><small>${s.w} wins · ${s.l} losses · ${s.d} draws</small></div></div>
 <h4>Icon</h4><div class=pag>${opt('', avHTML('',''))}${AVS.map(v=>opt(v,avHTML(v,''))).join('')}${F.map(l=>opt('story:'+l.id,storyIcon(l.id,'',true))).join('')}</div>${F.length?'':'<small>Beat story bosses to unlock their icons.</small>'}
 <h4>Settings</h4><label class=ps>Board theme <select id=pth>${Object.keys(THEMES).map(k=>`<option${(localStorage.theme||'Green')==k?' selected':''}>${k}</option>`).join('')}</select></label>
 <label class=ps><input type=checkbox id=psn ${localStorage.muted=='1'?'':'checked'}> Sound</label>
 <p><button id=prs class=dim>Reset Elo</button></p></div>`;
 document.body.appendChild(o);
 o.onclick=e=>{if(e.target==o||e.target.className=='pfx')return o.remove();const b=e.target.closest('[data-av]');if(b){localStorage.avatar=b.dataset.av;applyAvatar();o.remove();openProfile()}};
 o.querySelector('#pth').onchange=e=>{localStorage.theme=e.target.value;applyTheme()};
 o.querySelector('#psn').onchange=e=>{localStorage.muted=e.target.checked?'0':'1';const m=document.getElementById('mute');if(m)m.textContent=e.target.checked?'🔊':'🔇';if(typeof muted!='undefined')muted=!e.target.checked};
 o.querySelector('#prs').onclick=()=>{if(confirm('Reset Elo to 800 and stats?')){delete localStorage.elo;delete localStorage.stats;o.remove();openProfile()}}}
$('st').style.cursor='pointer';$('st').onclick=()=>openProfile();
