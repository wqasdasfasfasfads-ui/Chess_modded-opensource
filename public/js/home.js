$('botlist').innerHTML=BOTS.map((b,i)=>`<a class=row href="/play?bot=${i}">🤖 ${b.n} <b>${b.elo}</b></a>`).join('');
const H=JSON.parse(localStorage.hist||'[]');$('hist').innerHTML='<tr><th>Opponent<th>Result<th>Moves<th>Date'+(H.length?H.map(h=>`<tr><td>${esc(h.o)}<td>${esc(h.r)}<td>${+h.m}<td>${esc(h.d)}`).join(''):'<tr><td colspan=4>No games yet');
document.querySelector('.tcs').onclick=e=>{const t=e.target.dataset.tc;if(!t)return;document.querySelectorAll('.tcs button').forEach(b=>b.classList.toggle('on',b==e.target));$('start').href='/play?tc='+t};
$('super').onclick=()=>{on.add('Super Mode');localStorage.on=JSON.stringify([...on]);location.href='/play'};
