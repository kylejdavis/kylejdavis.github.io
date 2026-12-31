/* Football membership by season: [school, first season, last season (omit if current)] */
const S=(l,a,b)=>l.split(',').map(s=>b?[s,a,b]:[s,a]);
const M={
'Big Ten':[...S('Illinois,Minnesota,Northwestern,Purdue,Wisconsin',1896),['Chicago',1896,1939],['Michigan',1896,1906],['Indiana',1900],['Iowa',1900],['Ohio State',1913],['Michigan',1917],['Michigan State',1953],['Penn State',1993],['Nebraska',2011],...S('Maryland,Rutgers',2014),...S('Oregon,UCLA,USC,Washington',2024)],
'Southern':[...S('Alabama,Auburn,Georgia,Georgia Tech,Kentucky,Mississippi State,Tennessee',1921,1932),...S('Clemson,Maryland,NC State,North Carolina,Virginia Tech,Washington and Lee',1921,1952),['Virginia',1921,1936],...S('Florida,LSU,Ole Miss,Tulane,Vanderbilt',1922,1932),['Sewanee',1924,1932],['South Carolina',1922,1952],['VMI',1924,1952],['Duke',1928,1952],...S('Davidson,Furman,Richmond,The Citadel,Wake Forest,William & Mary',1936,1952),['George Washington',1941,1952],['West Virginia',1950,1952]],
'SEC':[...S('Alabama,Auburn,Florida,Georgia,Kentucky,LSU,Mississippi State,Ole Miss,Tennessee,Vanderbilt',1933),['Sewanee',1933,1940],['Georgia Tech',1933,1963],['Tulane',1933,1965],...S('Arkansas,South Carolina',1992),...S('Missouri,Texas A&M',2012),...S('Oklahoma,Texas',2024)],
'ACC':[...S('Clemson,Duke,NC State,North Carolina,Wake Forest',1953),['Maryland',1953,2013],['South Carolina',1953,1970],['Virginia',1954],['Georgia Tech',1983],['Florida State',1992],...S('Miami,Virginia Tech',2004),['Boston College',2005],...S('Pittsburgh,Syracuse',2013),['Louisville',2014],...S('California,SMU,Stanford',2024)],
'Big East':[...S('Miami,Virginia Tech',1991,2003),['Boston College',1991,2004],...S('Pittsburgh,Rutgers,Syracuse',1991,2012),['Temple',1991,2004],['West Virginia',1991,2011],['Connecticut',2004,2012],...S('Cincinnati,Louisville,South Florida',2005,2012),['Temple',2012,2012]],
'Big Eight':[...S('Kansas,Missouri',1907,1995),['Nebraska',1907,1918],['Iowa',1907,1908],['Washington (MO)',1907,1927],['Iowa State',1908,1995],['Drake',1908,1927],['Kansas State',1913,1995],['Grinnell',1919,1927],['Oklahoma',1920,1995],['Nebraska',1921,1995],['Oklahoma State',1925,1927],['Colorado',1948,1995],['Oklahoma State',1960,1995]],
'Southwest':[...S('Baylor,Texas,Texas A&M',1915,1995),['Arkansas',1915,1991],['Oklahoma',1915,1919],['Oklahoma State',1915,1924],['Rice',1915,1915],['Southwestern',1915,1916],...S('Rice,SMU',1918,1995),['Phillips',1920,1920],['TCU',1923,1995],['Texas Tech',1960,1995],['Houston',1976,1995]],
'Big 12':[...S('Baylor,Iowa State,Kansas,Kansas State,Oklahoma State,Texas Tech',1996),...S('Oklahoma,Texas',1996,2023),...S('Missouri,Texas A&M',1996,2011),...S('Colorado,Nebraska',1996,2010),...S('TCU,West Virginia',2012),...S('BYU,Cincinnati,Houston,UCF',2023),...S('Arizona,Arizona State,Colorado,Utah',2024)],
'Pac-12':[...S('California,Washington',1916,2023),['Oregon',1916,1958],['Oregon State',1916,1958],['Washington State',1917,1958],['Stanford',1919,2023],['Idaho',1922,1958],['USC',1922,2023],['Montana',1924,1949],['UCLA',1928,2023],['Washington State',1962],['Oregon',1964,2023],['Oregon State',1964],...S('Arizona,Arizona State',1978,2023),...S('Colorado,Utah',2011,2023),...S('Boise State,Colorado State,Fresno State,San Diego State,Texas State,Utah State',2026)]};
const Y0=1896,Y1=2026,L=Object.keys(M),START=Object.fromEntries(L.map(c=>[c,Math.min(...M[c].map(m=>m[1]))]));
const at=(c,y)=>M[c].filter(m=>m[1]<=y&&(m[2]||9999)>=y);
const NAMES={'Big Ten':[[1917,'Western']],'Big Eight':[[1928,'Missouri Valley'],[1948,'Big Six'],[1960,'Big Seven']],'Pac-12':[[1959,'Pacific Coast'],[1968,'AAWU'],[1978,'Pac-8'],[2011,'Pac-10']]};
const nm=(c,y)=>((NAMES[c]||[]).find(n=>y<n[0])||[0,c])[1];
/* every school's path, in order */
const PATH={};L.forEach(c=>M[c].forEach(m=>(PATH[m[0]]=PATH[m[0]]||[]).push([m[1],m[2],c])));
Object.values(PATH).forEach(p=>p.sort((a,b)=>a[0]-b[0]));
const path=n=>PATH[n].map(([a,b,c])=>`${c} ${b?(a===b?'in '+a:a+' to '+b):'since '+a}`).join(', then ');
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+(a.length>2?',':'')+' and '+a[a.length-1];
