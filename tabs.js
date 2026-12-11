(()=>{const nav=document.querySelector('.tabs-bar .track-nav');if(!nav)return;const links=[...nav.querySelectorAll('a')],ids=links.map(a=>a.hash.slice(1)),secs=ids.map(i=>document.getElementById(i));
secs.forEach(s=>s.setAttribute('data-tab',''));
function show(id,scroll){if(!ids.includes(id))id=ids[0];secs.forEach(s=>{s.hidden=s.id!==id;s.classList.remove('soft')});links.forEach(a=>a.setAttribute('aria-current',a.hash==='#'+id?'true':'false'));if(scroll)scrollTo(0,0)}
links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'',a.hash);show(a.hash.slice(1),false)}));
show(location.hash.slice(1),false);addEventListener('hashchange',()=>show(location.hash.slice(1),true));
const hb=()=>document.documentElement.style.setProperty('--hb',Math.max(0,document.querySelector('.header').getBoundingClientRect().bottom)/(parseFloat(getComputedStyle(document.querySelector('main')).zoom)||1)+'px');hb();addEventListener('resize',hb);addEventListener('scroll',hb,{passive:true});})();
