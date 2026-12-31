/* Shared by every page: helpers, dark mode, scroll animation */
const R=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const tb=$('.theme');
function theme(t,save){R.dataset.theme=t;tb.textContent=t==='dark'?'Light mode':'Dark mode';if(save)try{localStorage.setItem('theme',t)}catch(e){}}
tb.onclick=()=>theme(R.dataset.theme==='dark'?'light':'dark',true);theme(R.dataset.theme||'light');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
$$('.entry,.home2 section').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('reveal');io.observe(e)}});
