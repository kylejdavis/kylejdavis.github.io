function moves(y){const o=[];if(y===Y0)return ['The Western Conference, now the Big Ten, played its first season'];
 L.forEach(c=>{const i=M[c].filter(m=>m[1]===y).map(m=>m[0]),u=M[c].filter(m=>m[2]===y-1).map(m=>m[0]);
  if(START[c]===y)o.push(`The ${nm(c,y)} began with ${list(i)}`);
  else{if(u.length&&!at(c,y).length)o.push(`The ${nm(c,y-1)} ${c==='Southern'?'left the major ranks':c==='Big East'?'stopped sponsoring football':'ended'}`);
   else{if(i.length)o.push(`${nm(c,y)} gained ${list(i)}`);if(u.length)o.push(`${nm(c,y)} lost ${list(u)}`)}}});return o}
const CH=[];for(let y=Y0;y<=Y1;y++)if(moves(y).length)CH.push(y);

const chart=document.createElement('div');chart.className='chart';
chart.innerHTML=`<h2>The SEC and the ACC split from the same league</h2><p>Both grew out of the Southern Conference, which had 23 members by 1928. Drag the slider or step through each change from 1896 to 2026. Hover over or tap a block to see the school.</p>
<div class="ctl"><output for="yr"></output><input id="yr" type="range" min="${Y0}" max="${Y1}" aria-label="Season"><button class="step" type="button" data-d="-1">Last change</button><button class="step" type="button" data-d="1">Next change</button><button class="play" type="button">Play</button></div>
<div class="key"><span><i style="background:var(--block)"></i>In the league's first season</span><span><i style="background:var(--accent)"></i>Joined later</span><label>Follow a school: <select><option value="">Choose</option></select></label></div>
<p class="say" aria-live="polite"></p><div class="rows"></div>
<details><summary>Every change, 1896 to 2026</summary><div class="tbl"><table class="moves">${CH.map(y=>`<tr><th>${y}</th><td>${moves(y).join('. ')}.</td></tr>`).join('')}</table></div></details>
<p class="note">Counts football members only, by season, for the Big Ten, SEC, ACC, Big 12, and Pac-12 and the four leagues that fed them. Members count even in seasons when a school fielded no team, as in wartime. Iowa belonged to two leagues in 1907 and 1908, and its formal exit from the Missouri Valley came in 1911. The Big Six carries on the Missouri Valley line after the 1928 split. The Southern Conference still exists, but it leaves this chart after 1952, when the ACC split off.</p>`;
let year=Y1,timer;const sl=$('input',chart),pb=$('.play',chart),say=$('.say',chart),pick=$('select',chart);
Object.keys(PATH).sort().forEach(n=>pick.add(new Option(n,n)));
const mark=()=>$$('.cells i',chart).forEach(i=>i.classList.toggle('sel',!!pick.value&&i.dataset.s===pick.value));
pick.onchange=()=>{mark();if(pick.value)say.textContent=pick.value+': '+path(pick.value)+'.'};
function draw(y,prev){year=y;sl.value=y;$('output',chart).textContent=y;
 $('.rows',chart).innerHTML=L.filter(c=>at(c,y).length).map(c=>{const m=at(c,y);return `<div class="row"><b>${nm(c,y)}</b><div class="cells">${m.map(s=>`<i class="${s[1]>START[c]?'new':''} ${prev<y&&s[1]>prev?'pop':''}" title="${s[0]}" data-s="${s[0]}"></i>`).join('')}</div><span class="n">${m.length}</span></div>`}).join('');
 mark();const m=moves(y);say.textContent=m.length?m.join('. ')+'.':`No changes in ${y}.`;
 $('[data-d="-1"]',chart).disabled=y<=Y0;$('[data-d="1"]',chart).disabled=y>=CH[CH.length-1]}
const stop=()=>{clearTimeout(timer);timer=0;pb.textContent='Play'};
sl.oninput=()=>{stop();draw(+sl.value,year)};
$$('.step',chart).forEach(b=>b.onclick=()=>{stop();const y=+b.dataset.d>0?CH.find(v=>v>year):[...CH].reverse().find(v=>v<year);if(y)draw(y,year)});
function tick(){if(year>=Y1)return stop();draw(year+1,year);timer=setTimeout(tick,moves(year).length?900:70)}
pb.onclick=()=>{if(timer)return stop();pb.textContent='Pause';if(year>=Y1)draw(Y0);timer=setTimeout(tick,700)};
['mouseover','click'].forEach(e=>chart.addEventListener(e,v=>{const n=v.target.dataset.s;if(n)say.textContent=n+': '+path(n)+'.'}));
draw(Y1);

/* Season simulator. 13 teams, each pair meets once (12 games each), logistic win odds on talent. */
const sim=document.createElement('div');sim.className='chart sim';
sim.innerHTML=`<h2>How balanced is your league?</h2><p>Set the talent gap between the best and worst teams, then play a season. Each of the 13 teams plays a 12-game schedule. Team A has the most talent and Team M the least.</p>
<div class="ctl"><label for="gap">Talent gap</label><input id="gap" type="range" min="0" max="100" value="35"><button type="button">Play a season</button></div>
<div class="score"><strong></strong><p>Long-run Noll-Scully ratio at this talent gap. It equals 1.00 when every game is a coin flip, and it climbs as talent spreads out.</p></div>
<p class="one" aria-live="polite"></p>
<div class="key" style="margin-top:14px"><span><i style="background:var(--accent)"></i>Win</span><span><i style="background:var(--block)"></i>Loss</span></div><div class="rows"></div>
<p class="note">Simulated results. The Noll-Scully ratio divides the actual spread in win percentage by the spread you would expect among equal teams. The long-run figure cannot fall below 1 here. A single season can, because luck sometimes bunches teams closer together than chance predicts.</p>`;
const talent=g=>Array.from({length:13},(_,i)=>g/100*3*(1-2*i/12)),pw=(a,b)=>1/(1+Math.exp(b-a));
function longrun(g){const t=talent(g);let v=0;t.forEach((a,i)=>{let mu=0,va=0;t.forEach((b,j)=>{if(i!==j){const p=pw(a,b);mu+=p;va+=p*(1-p)}});v+=va+(mu-6)**2});return Math.sqrt(v/13)/12/(.5/Math.sqrt(12))}
function season(g){const t=talent(g),w=Array(13).fill(0);for(let i=0;i<13;i++)for(let j=i+1;j<13;j++)Math.random()<pw(t[i],t[j])?w[i]++:w[j]++;return{w,ratio:Math.sqrt(w.reduce((a,x)=>a+(x/12-.5)**2,0)/13)/(.5/Math.sqrt(12))}}
const gp=$('input',sim);
function play(anim){const g=+gp.value,r=season(g),x=r.ratio;
 $('.score strong',sim).textContent=longrun(g).toFixed(2);
 $('.one',sim).textContent=`This season: ${x.toFixed(2)}. `+(x<1?'Luck kept the standings tighter than coin flips would.':x<1.3?'A fairly balanced year.':x<1.6?'A few teams pulled away.':'A lopsided year.');
 $('.rows',sim).innerHTML=r.w.map((x,i)=>[x,i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).map(([x,i])=>`<div class="row"><b>Team ${'ABCDEFGHIJKLM'[i]}</b><div class="cells">${Array.from({length:12},(_,k)=>`<i class="${k<x?'new':''} ${anim&&k<x?'pop':''}" style="animation-delay:${k*35}ms"></i>`).join('')}</div><span class="n">${x}-${12-x}</span></div>`).join('')}
gp.oninput=()=>play(false);$('button',sim).onclick=()=>play(true);play(false);
$('[data-slot=research]').append(chart,sim);

