const P=storyDone();let sel=null;
const MAP=[
 {n:'Yellow Palace',x:7,y:74,deco:'🏯'},{n:'Sniper Tower',x:19,y:32,deco:'🗼'},{n:'Rook Fortress',x:31,y:72,deco:'🏰'},{n:'Server Farm',x:42,y:30,deco:'🖥'},{n:'Gotham City',x:53,y:70,deco:'🌃'},{n:'Alien Spaceship',x:64,y:28,deco:'🛸'},{n:'Grandmaster Arena',x:75,y:68,deco:'🏟'},{n:'Cat Café',x:85,y:30,deco:'🐱'},{n:'Fisherman\'s Pier',x:93,y:72,deco:'⚓'}];
const DECO=[['🌲',3,40],['🌲',6,52],['⛰',16,60],['🌊',30,52],['🌲',44,52],['⛰',56,50],['🌊',70,50],['🌲',82,48],['⛰',96,45],['🌲',16,14],['🌊',3,14],['🌲',58,10],['⛰',70,12],['🌲',44,90],['🌊',72,90],['🌲',20,90],['⛰',96,90]];
const isOpen=(li,gi)=>storyOpen(li,gi,P);
const cleared=li=>STORY_LEVELS[li].games.filter((g,gi)=>P.has(li+'-'+gi)).length;
const current=()=>{for(let i=0;i<STORY_LEVELS.length;i++)if(cleared(i)<STORY_LEVELS[i].games.length&&storyOpen(i,0,P))return i;return STORY_LEVELS.length-1};
function render(){const cur=current();if(sel===null)sel=cur;
 let all=0,done=0;STORY_LEVELS.forEach((l,i)=>{all+=l.games.length;done+=cleared(i)});document.getElementById('tot').textContent='· '+done+'/'+all+' games cleared';
 let svg='<svg viewBox="0 0 100 100" preserveAspectRatio="none">';
 for(let i=0;i<MAP.length-1;i++){const a=MAP[i],b=MAP[i+1],g=isOpen(i+1,0)&&cleared(i)==STORY_LEVELS[i].games.length;
  svg+=`<path d="M${a.x} ${a.y} Q${(a.x+b.x)/2} ${(a.y+b.y)/2+(i%2?-14:14)} ${b.x} ${b.y}" class="${g?'pg':'pl'}" vector-effect="non-scaling-stroke"/>`}
 svg+='</svg>';
 const deco=DECO.map(([e,x,y])=>`<span class=dc style="left:${x}%;top:${y}%">${e}</span>`).join('');
 const nodes=STORY_LEVELS.map((lv,li)=>{const m=MAP[li],op=isOpen(li,0),n=lv.games.length,c=cleared(li);
  return `<button class="nd${op?'':' lk'}${c==n?' fin':''}${li==cur?' cur':''}${li==sel?' sel':''}" data-l="${li}" style="left:${m.x}%;top:${m.y}%;--c:${lv.color}">
  ${storyIcon(lv.id,'ni',c==n)}<span class=nb>${op?c+'/'+n:'🔒'}</span><span class=nl>${lv.emoji} ${esc(lv.name)}</span></button>`}).join('');
 document.getElementById('map').innerHTML=svg+deco+nodes;
 const lv=STORY_LEVELS[sel],n=lv.games.length;
 document.getElementById('det').style.setProperty('--c',lv.color);
 document.getElementById('det').innerHTML=`<div class=lh>${storyIcon(lv.id,'lic',cleared(sel)==n)}<div><h3>${sel+1}. ${esc(lv.name)}</h3><small>${esc(lv.intro)}</small></div></div>`+
  (isOpen(sel,0)?'<div class=gl>'+lv.games.map((g,gi)=>{const ok=isOpen(sel,gi),d=P.has(sel+'-'+gi),boss=gi==n-1;
   return ok?`<a class="gm${d?' done':''}${boss?' boss':''}" href="/play?story=${sel}-${gi}"><b>${gi+1}. ${boss?'☠ ':''}${esc(g.n)}</b>${d?' ✓':''}<small>${esc(g.d)}</small></a>`:`<span class="gm lk"><b>${gi+1}. 🔒</b></span>`}).join('')+'</div>':'<p class=sm>🔒 Defeat the previous cursed one to unlock this.</p>')}
document.getElementById('map').onclick=e=>{const b=e.target.closest('.nd');if(!b)return;sel=+b.dataset.l;render()};
document.getElementById('rst').onclick=()=>{if(confirm('Reset all story progress?')){delete localStorage.story;location.reload()}};
const save=()=>{localStorage.story=JSON.stringify([...P]);location.reload()};
render();
