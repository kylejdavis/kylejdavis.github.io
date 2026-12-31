/* Trivia bank: [question, right answer, [wrong answers], explanation] */
const SICKO=[
['Georgia Tech beat Cumberland 222-0 in 1916. How many passes did Tech attempt?','Zero',['4','11','22'],'Tech never threw a pass. It led 126-0 at halftime.'],
['Who coached Georgia Tech in its 222-0 win over Cumberland?','John Heisman',['Pop Warner','Bobby Dodd','Knute Rockne'],'Yes, that Heisman. Cumberland had beaten Tech’s baseball team 22-0 earlier in 1916, and he coached that team too.'],
['Georgia Tech’s 222-0 win over Cumberland may have been revenge for a loss in which sport?','Baseball',['Basketball','Track','Wrestling'],'Cumberland beat Tech 22-0 in baseball earlier that year.'],
['TCU beat Cal 10-7 in the 2018 Cheez-It Bowl. How many interceptions did the teams throw?','9',['5','7','11'],'Cal threw five and TCU threw four. People still call it the Cheez-INT Bowl.'],
['What drew a 15-yard penalty on TCU in overtime of the 2018 Cheez-It Bowl?','A staffer tripped onto the field',['The mascot threw a cracker','The band played too early','A player kicked the pylon'],'TCU’s sports information director tripped over a down marker and fell onto the field. TCU won anyway.'],
['Which coach threw his arms up to celebrate a 0-0 score at the end of regulation in 2014?','Frank Beamer',['Dave Clawson','Kirk Ferentz','Will Muschamp'],'Virginia Tech then lost to Wake Forest 6-3 in double overtime.'],
['Before Wake Forest and Virginia Tech in 2014, which game was the last to reach overtime at 0-0?','Arkansas State vs. Florida Atlantic, 2005',['Auburn vs. Mississippi State, 2008','Iowa vs. Penn State, 2004','Oregon vs. Oregon State, 1983'],'Arkansas State won that one 3-0 in overtime.'],
['How many overtimes did Illinois need to beat Penn State 20-18 in 2021?','9',['5','7','8'],'It was the first NCAA football game to reach a ninth overtime. It was 10-10 after regulation.'],
['Which school lost 80 straight games from 1989 to 1998?','Prairie View A&M',['Columbia','Kansas State','Northwestern'],'It is the longest losing streak in Division I history.'],
['Which school holds the FBS record with 34 straight losses?','Northwestern',['Kansas','New Mexico State','Temple'],'The Wildcats lost every game from September 1979 to September 1982.'],
['Virginia lost 28 straight from 1958 to 1960. Which school had also lost 28 in a row?','Kansas State',['Indiana','Rice','Wake Forest'],'Kansas State’s skid ran from 1945 to 1948.'],
['Before Prairie View A&M passed it, which school owned Division I’s longest losing streak at 44 games?','Columbia',['Cornell','Northwestern','Rice'],'Columbia lost 44 straight in the 1980s.'],
['The last 0-0 tie in Division I came in 1983. What do people call that game?','The Toilet Bowl',['The Mud Bowl','The Punt Bowl','The Snooze Bowl'],'Oregon and Oregon State combined for 11 turnovers and four missed field goals in the rain.'],
['How many turnovers did Oregon and Oregon State combine for in their 0-0 tie in 1983?','11',['4','6','8'],'Five interceptions and six lost fumbles. They missed four field goals too.'],
['Colorado beat which team on an accidental fifth down in 1990?','Missouri',['Iowa State','Kansas','Nebraska'],'Colorado won 33-31. The crew lost track of the downs.'],
['Colorado won the 1990 AP title despite the fifth down. Who won the Coaches Poll?','Georgia Tech',['Miami','Notre Dame','Washington'],'Georgia Tech finished 11-0-1. Both schools claim the title.'],
['Which UConn coach invented the Civil ConFLiCT, a rivalry with UCF that UCF never asked for?','Bob Diaco',['Jim Mora','Paul Pasqualoni','Randy Edsall'],'He commissioned a trophy. The capitals stand for Florida and Connecticut.'],
['What did UCF do with the Civil ConFLiCT trophy after it beat UConn in 2016?','Left it on the sideline',['Dropped it in a lake','Mailed it to UConn','Put it in the lobby'],'UCF walked off without it. The trophy later went missing.'],
['Georgia Southern beat Florida 26-20 in 2013. How many passes did it complete?','Zero',['1','3','6'],'Georgia Southern ran for all 429 of its yards.'],
['How did Iowa score its 7 points in a 7-3 win over South Dakota State in 2022?','A field goal and two safeties',['A pick-six and an extra point','A punt return touchdown','A touchdown and an extra point'],'Iowa’s defense outscored its offense, 4-3.'],
['Penn State scored two safeties against Iowa in 2004 and nothing else. What was the final score?','Iowa 6, Penn State 4',['Iowa 7, Penn State 4','Iowa 3, Penn State 4','Iowa 10, Penn State 4'],'Iowa gave up the second safety on purpose.'],
['Auburn beat Mississippi State 3-2 in 2008. How did State do on third down?','0 for 14',['1 for 12','2 for 15','4 for 16'],'Auburn was not much better at 3 for 16.'],
['Which team was the first in major college history to finish 0-13?','Army, 2003',['Akron, 2019','Kansas, 2015','Temple, 2005'],'Army fired its coach midseason, then lost out.'],
['How many points per game did Iowa have to average in 2023 under Brian Ferentz’s amended contract?','25',['17','21','30'],'Defensive and special teams points counted too.'],
['Iowa’s Tory Taylor broke an NCAA record in 2023 that had stood since 1938. Which one?','Punting yards in a season',['Longest punt','Punts blocked in a season','Tackles by a punter'],'He punted 93 times for 4,479 yards.'],
['Michigan beat Rutgers 78-0 in 2016. How many total yards did Rutgers gain?','39',['78','112','156'],'That is exactly half of Michigan’s point total.'],
['How many times did Rutgers punt in its 78-0 loss to Michigan in 2016?','16',['8','11','13'],'The punts covered 603 yards. Michigan’s offense gained 600.'],
['Howard beat UNLV in 2017 as a 45.5-point underdog. What was the score?','43-40',['17-14','24-21','31-30'],'It was the biggest point-spread upset on record at the time.']
];
const CASUAL=[
['Which school won 47 straight games from 1953 to 1957?','Oklahoma',['Alabama','Notre Dame','Ohio State'],'It is still the longest streak in major college football.'],
['Which team ended Oklahoma’s 47-game winning streak in 1957?','Notre Dame',['Nebraska','Oklahoma State','Texas'],'Notre Dame won 7-0 in Norman.'],
['Who coached Oklahoma during its 47-game winning streak?','Bud Wilkinson',['Barry Switzer','Bennie Owen','Bob Stoops'],'His teams won it all in 1955 and 1956.'],
['Which FCS school stunned No. 5 Michigan in 2007?','Appalachian State',['James Madison','Montana','North Dakota State'],'Appalachian State won 34-32 and blocked a field goal on the final play.'],
['Which team returned a missed field goal 109 yards to win the 2013 Iron Bowl?','Auburn',['Alabama','Georgia','LSU'],'Auburn won 34-28 with no time left. You know it as the Kick Six.'],
['Which trick play won the 2007 Fiesta Bowl for Boise State?','The Statue of Liberty',['The Annexation of Puerto Rico','The flea flicker','The fumblerooski'],'It gave Boise State the 2-point conversion and a 43-42 win over Oklahoma. We do not discuss it.'],
['Which team knocked off No. 1 Alabama 40-35 in 2024?','Vanderbilt',['Arkansas','Kentucky','South Carolina'],'Vanderbilt was a 23.5-point underdog.'],
['Which team ate the first edible mascot at the 2023 Pop-Tarts Bowl?','Kansas State',['Iowa State','Miami','NC State'],'The Wildcats beat NC State 28-19, then devoured a giant strawberry Pop-Tart.'],
['In which season did the College Football Playoff first have 12 teams?','2024',['2021','2022','2023'],'It had four teams from 2014 through 2023.'],
['How many teams made the first College Football Playoff in the 2014 season?','4',['2','8','12'],'The field stayed at four until 2024.'],
['Which school won its first national title in January 2026?','Indiana',['Miami','Oregon','Texas Tech'],'Indiana beat Miami in the title game.'],
['Who was the first primarily defensive player to win the Heisman Trophy?','Charles Woodson',['Ed Reed','Manti Te’o','Ndamukong Suh'],'Woodson won it for Michigan in 1997.'],
['Which two-way Colorado star won the 2024 Heisman Trophy?','Travis Hunter',['Ashton Jeanty','Cam Ward','Shedeur Sanders'],'He played cornerback and receiver.'],
['Which Oklahoma quarterback won the 2017 Heisman Trophy?','Baker Mayfield',['Jalen Hurts','Kyler Murray','Sam Bradford'],'Correct in every sense, according to the owner of this site.'],
['Which unranked team beat No. 2 USC 24-23 in 2007?','Stanford',['Arizona','Oregon State','UCLA'],'Stanford was about a 40-point underdog.'],
['Miami’s 34-game winning streak ended in which season?','2002',['1992','1998','2005'],'Ohio State ended it in the national title game.'],
['Which rival did Oklahoma beat to start its 47-game winning streak in 1953?','Texas',['Kansas','Nebraska','Oklahoma State'],'Oklahoma won 19-14 in the Cotton Bowl in Dallas.'],
['Which FCS school beat Virginia Tech 21-16 in 2010?','James Madison',['Delaware','Richmond','William & Mary'],'Virginia Tech had lost to Boise State five days earlier.']
];

/* Trivia: 4 questions from the bank, 1 built from the membership data above */
const rnd=a=>a[Math.random()*a.length|0],shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const inLg=(n,y)=>PATH[n].filter(p=>p[0]<=y&&(p[1]||9999)>=y).map(p=>p[2]);
const four=(right,pool)=>{const w=shuf([...new Set(pool)].filter(x=>x!==right)).slice(0,3);return w.length===3?{right,opts:shuf([right,...w])}:null};
const KIND=[
 (y0,y1)=>{/* where did X play in year Y */const y=y0+(Math.random()*(y1-y0+1)|0),n=rnd(Object.keys(PATH).filter(n=>PATH[n].length>1&&inLg(n,y).length===1)),c=inLg(n,y)[0];
  const q=four(nm(c,y),L.filter(k=>at(k,y).length).map(k=>nm(k,y)));return q&&{...q,id:n,text:`Which league did ${n} play football in during the ${y} season?`,why:`${n}: ${path(n)}.`}},
 (y0,y1)=>{/* who joined league in year */const c=rnd(L),ys=[...new Set(M[c].map(m=>m[1]))].filter(y=>y>START[c]&&y>=y0&&y<=y1);if(!ys.length)return;const y=rnd(ys),i=M[c].filter(m=>m[1]===y).map(m=>m[0]),n=rnd(i);
  const q=four(n,Object.keys(PATH).filter(k=>!i.includes(k)&&(PATH[k].some(p=>p[2]===c)||PATH[k].some(p=>Math.abs(p[0]-y)<8))));return q&&{...q,id:c+y,text:`Which of these schools joined the ${nm(c,y)} for the ${y} football season?`,why:`${n}: ${path(n)}.`}},
 (y0,y1)=>{/* how many */const c=rnd(L),ys=[];for(let y=y0;y<=y1;y++)if(at(c,y).length>3)ys.push(y);if(!ys.length)return;const y=rnd(ys),n=at(c,y).length;
  const q=four(n,[n-3,n-2,n-1,n+1,n+2,n+3].filter(x=>x>0));q.opts.sort((a,b)=>a-b);return {...q,id:'n'+c,text:`How many football members did the ${nm(c,y)} have in ${y}?`,why:`It had ${n}: ${list(at(c,y).map(m=>m[0]).sort())}.`}},
 y0=>{/* odd one out: never in league */const c=rnd(L.filter(c=>!M[c].every(m=>(m[2]||9999)<y0))),ever=[...new Set(M[c].filter(m=>(m[2]||9999)>=y0).map(m=>m[0]))];if(ever.length<3)return;const all=new Set(M[c].map(m=>m[0]));
  const right=rnd(Object.keys(PATH).filter(n=>!all.has(n)&&PATH[n].some(p=>(p[1]||9999)>=y0)));return {right,opts:shuf([right,...shuf(ever).slice(0,3)]),id:'o'+c,text:`Which of these schools was never a football member of the ${c==='Pac-12'?'Pac-12 or its forerunners':c==='Big Eight'?'Big Eight or its forerunners':c}?`,why:`${right}: ${path(right)}.`}}];
const Z={mode:'casual',qs:[],i:0,score:0,seen:{casual:[],sicko:[]}};
function pull(){const bank=Z.mode==='sicko'?SICKO:CASUAL,seen=Z.seen[Z.mode];let free=bank.filter(q=>!seen.includes(q[0]));if(free.length<4){seen.length=0;free=bank}
 const topic=q=>(q[0]+q[3]).match(/222-0|Cheez|Civil|Rutgers|1983|0-0|fifth down|straight|losing streak|47-game|Playoff|Heisman/)?.[0]||q[0],used=new Set(),out=[];
 for(const pass of [0,1])for(const q of shuf(free)){const t=topic(q);if(out.length<4&&!out.includes(q)&&(pass||!used.has(t))){used.add(t);out.push(q)}}
 out.forEach(q=>seen.push(q[0]));return out.map(q=>({text:q[0],right:q[1],opts:shuf([q[1],...q[2]]),why:q[3]}))}
function round(){Z.i=Z.score=0;let g;const span=Z.mode==='sicko'?[1933,1995]:[1990,Y1],kinds=Z.mode==='sicko'?[0,1,2,3]:[0,3];while(!(g=KIND[rnd(kinds)](...span)));Z.qs=shuf([...pull(),g]);ask()}
const box=$('#quiz');
box.innerHTML=`<h2>How well do you know college football?</h2><p>Five questions a round. Sicko mode is for people who love the ugly stuff.</p><div class="modes" role="group" aria-label="Difficulty"><button type="button" data-y="casual">Casual</button><button type="button" data-y="sicko">Sicko</button></div><div class="play"></div>`;
const pl=$('.play',box);
$$('.modes button',box).forEach(b=>b.onclick=()=>{Z.mode=b.dataset.y;round()});
function ask(){$$('.modes button',box).forEach(b=>b.setAttribute('aria-pressed',b.dataset.y===Z.mode));
 const q=Z.qs[Z.i];pl.innerHTML=`<div class="qhead"><span>Question ${Z.i+1} of 5</span><span>Score: ${Z.score}</span></div><p class="q">${q.text}</p><div class="opts">${q.opts.map(o=>`<button type="button">${o}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
 $$('.opts button',pl).forEach((b,i)=>b.onclick=()=>{const ok=q.opts[i]===q.right;if(ok)Z.score++;
  $$('.opts button',pl).forEach((x,j)=>{x.disabled=true;if(q.opts[j]===q.right)x.classList.add('right')});if(!ok)b.classList.add('wrong');
  $('.qhead span:last-child',pl).textContent='Score: '+Z.score;
  $('.fb',pl).innerHTML=`<p><b>${ok?'Correct.':'Not quite. The answer is '+q.right+'.'}</b> ${q.why}</p><button class="next" type="button" style="margin-top:12px">${Z.i<4?'Next question':'See your result'}</button>`;
  $('.next',pl).onclick=()=>{Z.i++;Z.i<5?ask():done()};$('.next',pl).focus({preventScroll:true})})}
function done(){const m=['Rough outing. Blame the refs.','One and done.','Bowl eligible, barely.','A solid nine-win season.','One play short of perfect.',Z.mode==='sicko'?'Undefeated. You are a certified sicko.':'Undefeated. Now try Sicko mode.'][Z.score];
 pl.innerHTML=`<p class="q">You got ${Z.score} of 5. ${m}</p><button class="next" type="button">Play again</button>`;$('.next',pl).onclick=round}
round();

