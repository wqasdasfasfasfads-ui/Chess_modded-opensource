
const BP={e1:{d:0,rnd:.5,noise:200,elo:300},e2:{d:0,rnd:.15,noise:90,elo:600},e3:{d:1,rnd:0,noise:60,elo:1000},e4:{d:2,rnd:0,noise:30,elo:1400},e5:{d:3,rnd:0,noise:3,elo:1800},e6:{d:3,rnd:0,noise:0,elo:2200},r:{d:2,rnd:0,noise:5,elo:1500}};
const STD=['rnbqkbnr','pppppppp'];
const STORY_LEVELS=[
{id:'king',ally:'n',say:{"start": ["The yellow sign has chosen you.", "Have you seen the Yellow Sign?"], "hit": ["Delicious.", "Your piece belongs to the King now."], "hurt": ["Ahh! Not my loyal piece!", "The robe... it tears!"], "check": ["Your king trembles.", "Check. Bow before yellow."]},name:'Cursed King in Yellow',emoji:'👑',color:'#d9b800',
 intro:'A king in a tattered yellow robe. Every game he plays is stranger than the last.',
 quip:'The yellow sign flickers...',bossLine:'At last... the yellow sign fades. I am free!',
 games:[
 {n:'Four Knights',d:'Only a king and 4 knights each.',rows:['..nnknn.'],bot:BP.e1},
 {n:'Classic',d:'A normal game of chess.',rows:STD,bot:BP.e2},
 {n:'Pawn Army',d:'Only pawns and kings.',rows:['....k...','pppppppp'],bot:BP.e2},
 {n:'Zebra Safari',d:'3 zebras, 3 bishops, 3 knights each.',rows:['zbnknbzn','...zb...'],bot:BP.e3},
 {n:'Queen Party',d:'Three queens each!',rows:['..qqkq..','pppppppp'],bot:BP.e3},
 {n:'Goku Fury',d:'Goku fights instead of the queen.',rows:['rnbgkbnr','pppppppp'],bot:BP.e4},
 {n:'Wall Street',d:'Walls block the middle of the board.',rows:STD,mid:{3:'..#..#..',4:'..#..#..'},bot:BP.e4},
 {n:'Dragon Fire',d:'Dragons and flames are loose.',rows:STD,mods:['Dragon Mania'],bot:BP.e4},
 {n:'The Yellow King',d:'BOSS: he has two extra knights.',rows:STD,ex:[[2,2,'n'],[2,5,'n']],bot:BP.e4}]},
{id:'sniper',ally:'b',say:{"start": ["Target acquired.", "Don't move. Don't blink."], "hit": ["Headshot.", "One shot. One kill."], "hurt": ["You spotted me?!", "My scope!"], "check": ["Crosshairs on your king.", "Check. I never miss."]},name:'Cursed Sniper Bishop',emoji:'🎯',color:'#4aa3a2',
 intro:'He never misses a diagonal.',quip:'Target locked...',bossLine:'My scope is shattered... finally, I am free.',
 games:[
 {n:'Bishop Squad',d:'A king and 4 bishops each.',rows:['..bbkbb.'],bot:BP.e2},
 {n:'Bishops & Pawns',d:'Bishops with a wall of pawns.',rows:['.bbqkbb.','pppppppp'],bot:BP.e3},
 {n:'Sniper Nest',d:'Bishops everywhere, walls on the edges.',rows:['rbbqkbbr','pppppppp'],mid:{3:'#......#',4:'#......#'},bot:BP.e4},
 {n:'The Sniper',d:'BOSS: two extra bishops.',rows:['rbbqkbbr','pppppppp'],ex:[[2,1,'b'],[2,6,'b']],bot:BP.e4}]},
{id:'gruk',ally:'r',say:{"start": ["Gruk smash with ROOK!", "Gruk have many rook!"], "hit": ["ROOK EAT YOU!", "Gruk like crunch."], "hurt": ["Gruk piece! Why?!", "Ooga... ouch."], "check": ["ROOK! CHECK!", "Gruk see your king!"]},name:'Cursed Gruk',emoji:'🏰',color:'#a8763e',
 intro:'Gruk like rook. Gruk have MANY rook.',quip:'ROOK! ROOK! ROOK!',bossLine:'Rooks... so many rooks... finally, I am free!',
 games:[
 {n:'Rook Rain',d:'5 rooks and a king each.',rows:['r.rrkrr.'],bot:BP.e3},
 {n:'Rook & Pawns',d:'Rooks on every side.',rows:['rrnqkbrr','pppppppp'],bot:BP.e3},
 {n:'Rook Wall',d:'6 rooks, 8 pawns, some walls.',rows:['rrrqkrrr','pppppppp'],mid:{3:'.#.##.#.'},bot:BP.r},
 {n:'Gruk',d:'BOSS: 9 rooks.',rows:['rrrrkrrr','pppppppp'],ex:[[2,0,'r'],[2,7,'r']],bot:BP.r}]},
{id:'chatgpt',ally:'z',say:{"start": ["Great question! Let's play chess.", "As an AI language model, I will win."], "hit": ["I have captured your piece. Anything else?", "Certainly! Here is your piece, taken."], "hurt": ["I apologize for the confusion.", "That was a hallucination. Unlucky."], "check": ["Check. I hope this helps!", "Your king is in check, as requested."]},name:'Cursed Chat Gpt',emoji:'🤖',color:'#10a37f',
 intro:'As an AI language model, he cannot lose. (He can.)',quip:'Hallucinating a better move...',bossLine:'Finally... I am free from the training loop!',
 games:[
 {n:'Hello World',d:'Pieces transform and teleport (hallucinations).',rows:STD,mods:['Alice in Wonderland'],bot:BP.e3},
 {n:'Token Limit',d:'Only king, queen and 3 pawns.',rows:['...qk...','..ppp...'],bot:BP.e4},
 {n:'Hallucination',d:'Chaos events plus transformations.',rows:STD,mods:['Alice in Wonderland','Randomizer'],bot:BP.e4},
 {n:'Prompt Injection',d:'Pieces start killing their neighbours.',rows:STD,mods:['Psychopath'],bot:BP.e4},
 {n:'The Model',d:'BOSS: 2 extra knights and hallucinations.',rows:STD,mods:['Alice in Wonderland'],ex:[[2,2,'n'],[2,5,'n']],bot:BP.e5}]},
{id:'gotham',ally:'n',say:{"start": ["Hello everybody, I'm Gotham.", "Your move."], "hit": ["Blunder! Absolutely blunder.", "Brutal."], "hurt": ["WHAT?! Why would you do that?", "Oh no, no, no, no."], "check": ["Check! This is a forced loss.", "The king is in danger. Again."]},name:'Cursed Gotham',emoji:'🦇',color:'#5b5f97',
 intro:'A city of walls, gadgets and bad ideas.',quip:'Your move...',bossLine:'Finally... the city is free. Even the blunders are over.',
 games:[
 {n:'Gotham Streets',d:'City blocks in the middle of the board.',rows:STD,mid:{3:'..#..#..',4:'.#....#.'},bot:BP.e4},
 {n:'Joker\'s Joke',d:'A psycho piece kills a neighbour now and then.',rows:STD,mods:['Psychopath'],bot:BP.e4},
 {n:'Bat Gadgets',d:'Bombs, medkits, portals and walls.',rows:STD,mods:['Items And Stuff'],bot:BP.e4},
 {n:'Two-Face',d:'Anything can happen (coin flips).',rows:STD,mods:['Randomizer'],bot:BP.e5},
 {n:'The City',d:'BOSS: walls, psycho kills and chaos.',rows:STD,mid:{3:'..#..#..',4:'..#..#..'},mods:['Psychopath','Randomizer'],ex:[[2,3,'n']],bot:BP.e5}]},
{id:'witty',ally:'n',say:{"start": ["Trust me. Knight to g5.", "Alien Gambit time. 👽"], "hit": ["Sacrifice accepted.", "My gambit works every time!"], "hurt": ["Wait, that was sound?!", "Engine says I'm lost. Engine is wrong."], "check": ["Check! Told you the gambit works.", "Nxf7!! ...probably."]},name:'Cursed Witty',emoji:'👽',color:'#6fbf3a',
 intro:'He ALWAYS plays the Alien Gambit. You play Black.',quip:'Nxf7!! Trust me.',bossLine:'The gambit... was refuted. Finally, I am free!',
 games:[
 {n:'Caro-Kann Trap',d:'You are Black. He opens with the Alien Gambit.',rows:STD,side:'b',book:true,bot:BP.e4},
 {n:'Snack Gambit',d:'Alien Gambit while food walks the board.',rows:STD,side:'b',book:true,mods:['Food Party'],bot:BP.e4},
 {n:'Martian Vibes',d:'Alien Gambit, stronger Witty.',rows:STD,side:'b',book:true,bot:BP.e5},
 {n:'Witty Alien',d:'BOSS: Alien Gambit and an extra knight.',rows:STD,side:'b',book:true,ex:[[2,7,'n']],bot:BP.e5}]},
{id:'magnus',ally:'q',say:{"start": ["Hm. Let's see.", "I'll play something solid."], "hit": ["That's a mistake.", "Natural. And winning."], "hurt": ["Interesting.", "Hm... I did not expect that."], "check": ["Check. It was inevitable.", "Your position is difficult."]},name:'Cursed Magnus',emoji:'♟',color:'#3b6fb6',
 intro:'Never blunders. Never blinks.',quip:'Hm. Interesting.',bossLine:'Finally... I am free. I can go back to the endgame.',
 games:[
 {n:'Endgame Torture',d:'King, rook and 6 pawns each.',rows:['...rk...','ppp..ppp'],bot:BP.e5},
 {n:'Opening Prep',d:'Normal chess, strong Magnus.',rows:STD,bot:BP.e5},
 {n:'Queenless',d:'Queens are traded before move one.',rows:['rnb.kbnr','pppppppp'],bot:BP.e5},
 {n:'Blitz Magnus',d:'Normal chess, no mistakes allowed.',rows:STD,bot:BP.e6},
 {n:'The GOAT',d:'BOSS: an extra knight.',rows:STD,ex:[[2,2,'n']],bot:BP.e6}]},
{id:'mittens',ally:'n',say:{"start": ["Mrrrow?", "*stares at the board*"], "hit": ["Meow. *knocks piece off*", "Mrrp! Mine now."], "hurt": ["HISSSS!", "Mrow!! (that was my toy)"], "check": ["*pounces* Check!", "Purr... check."]},name:'Cursed Mittens',emoji:'🐱',color:'#e0a060',
 intro:'A kitten who plays WITH you... and with your pieces. Expect paw-on-keyboard chaos.',quip:'Mrrrow?',bossLine:'Mrrrow... finally, I am free! *purrs*',
 games:[
 {n:'Paw on the Keyboard',d:'Random things happen every few moves.',rows:STD,mods:['Randomizer'],bot:BP.e4},
 {n:'Knocked Off the Table',d:'Pieces get swatted away by neighbours.',rows:STD,mods:['Psychopath'],bot:BP.e4},
 {n:'Zoomies',d:'Food runs around and pieces transform.',rows:STD,mods:['Food Party','Alice in Wonderland'],bot:BP.e5},
 {n:'Mittens',d:'BOSS: chaos, psycho kills and an extra knight.',rows:STD,mods:['Randomizer','Psychopath'],ex:[[2,3,'n']],bot:BP.e5}]},
{id:'fisherman',say:{"allies": ["What?! Where did THEY come from?!", "This is not fair! Not fair!"], "start": ["I only play the Fisher way.", "Chess is life."], "hit": ["The best move was obvious.", "You cannot hide from me."], "hurt": ["NO! Impossible!", "This... can't be."], "check": ["Check! Resign now!", "The king falls today."]},name:'Bobby Fisherman',emoji:'🎣',color:'#b5483a',
 intro:'The final boss. He invented a game where memory is useless.',quip:'Random back rank. Pure chess.',bossLine:'IT CAN BE NO NO NOOOO',
 games:[
 {n:'Fischer Random',d:'Random back rank (Chess960 style).',f960:true,bot:BP.e5},
 {n:'Fischer Storm',d:'Random back rank, perfect play.',f960:true,bot:BP.e6},
 {n:'Bobby Fisherman',d:'FINAL BOSS: Chess960, 2 extra pawns... but everyone you saved falls from the sky to fight beside you!',f960:true,allies:true,ex:[[2,3,'p'],[2,4,'p']],bot:BP.e6}]}
];
const STORY_EXT=['png','webp','jpg','jpeg','svg'];

const icoList=(id,free)=>(free?STORY_EXT.map(e=>id+'_free.'+e):[]).concat(STORY_EXT.map(e=>id+'.'+e));
function icoNext(im){const L=icoList(im.dataset.id,im.dataset.f=='1'),i=(+im.dataset.i||0)+1;if(i<L.length){im.dataset.i=i;im.src='/story/'+L[i]}}
const storyIcon=(id,cls,free)=>`<img class="${cls||''}" data-id="${id}" data-f="${free?1:0}" data-i="0" src="/story/${icoList(id,free)[0]}" onerror="icoNext(this)" alt="">`;
const storyDone=()=>new Set(JSON.parse(localStorage.story||'[]'));
function storyOpen(li,gi,P){P=P||storyDone();if(gi>0)return P.has(li+'-'+(gi-1));if(li==0)return true;return P.has((li-1)+'-'+(STORY_LEVELS[li-1].games.length-1))}
