function renderShop(){$('shoplist').innerHTML=all.map((m,i)=>{
 const ph=`<div class=ph>${modIcon(m)}</div>`;
 return `<div class=card>${ph}<div class=cb><b>${esc(m.name)}</b><p>${esc(m.description)}</p>
 <label><input type=checkbox data-i=${i} ${on.has(m.name)?'checked':''}> enabled</label>
 <div><button data-dl=${i}>⬇ .modchess</button>${m.src!='built'?`<button data-del=${i}>🗑</button>`:''}</div>
 <small>${m.src=='built'?'built-in':'local'}</small></div></div>`}).join('')}
$('shoplist').onclick=async e=>{const t=e.target;
 if(t.dataset.i!=null){const n=all[t.dataset.i].name;t.checked?on.add(n):on.delete(n);localStorage.on=JSON.stringify([...on]);refresh()}
 if(t.dataset.dl!=null){const m=all[t.dataset.dl];const blob=new Blob([JSON.stringify(m,null,1)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fname(m.name)+'.modchess';a.click()}
 if(t.dataset.del!=null){const m=all[t.dataset.del];localStorage.lm=JSON.stringify(JSON.parse(localStorage.lm||'[]').filter(x=>x.name!=m.name));
  on.delete(m.name);localStorage.on=JSON.stringify([...on]);loadAll()}};
let pphoto='';
$('pf').onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image();
 img.onload=()=>{const c=document.createElement('canvas'),s=160/Math.max(img.width,img.height);
  c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  pphoto=c.toDataURL('image/jpeg',0.8);$('pfn').textContent='✅ '+f.name;URL.revokeObjectURL(img.src)};
 img.src=URL.createObjectURL(f)};
$('pubb').onclick=()=>{try{let ev=[];if($('pj').value.trim())ev=JSON.parse($('pj').value);
  const m=clean({name:$('pn').value,description:$('pd').value,photo:pphoto,events:ev});
  if(!m.name)throw Error('Enter a name');
  const l=JSON.parse(localStorage.lm||'[]').filter(x=>x.name!=m.name);l.push(m);localStorage.lm=JSON.stringify(l);
  on.add(m.name);localStorage.on=JSON.stringify([...on]);pphoto='';$('pn').value=$('pd').value=$('pj').value='';$('pfn').textContent='';
  $('pm').textContent='✅ Published locally!';loadAll()}catch(x){$('pm').textContent='Error: '+x.message}};
$('fi').onchange=async e=>{const f=e.target.files[0];if(!f)return;
 try{const m=clean(JSON.parse(await f.text())),l=JSON.parse(localStorage.lm||'[]').filter(x=>x.name!=m.name);l.push(m);localStorage.lm=JSON.stringify(l);
  on.add(m.name);localStorage.on=JSON.stringify([...on]);loadAll()}catch(x){alert('Mod error: '+x.message)}e.target.value=''};
window.onMods=renderShop;
loadAll();
