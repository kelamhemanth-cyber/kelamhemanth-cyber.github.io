const menu=document.querySelector('.menu-toggle');
const nav=document.getElementById('nav-links');
if(menu&&nav){
  const anchors=[...nav.querySelectorAll('a[href^="#"]')];
  const sections=anchors.map(a=>document.querySelector(a.hash)).filter(Boolean);
  const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')};
  menu.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  const activate=id=>anchors.forEach(a=>{const active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  anchors.forEach(a=>a.addEventListener('click',()=>{activate(a.hash.slice(1));close()}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  let pending=false;
  function update(){
    const sticky=window.innerWidth<=900?85:20;
    const cutoff=sticky+Math.min(window.innerHeight*.23,160);
    let current=sections[0];
    for(const section of sections){if(section.getBoundingClientRect().top<=cutoff)current=section}
    if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-20)current=sections[sections.length-1];
    if(current)activate(current.id);
    pending=false;
  }
  window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update)}},{passive:true});
  window.addEventListener('resize',()=>{if(window.innerWidth>900)close();update()});
  update();
}
const print=document.querySelector('[data-print]');if(print)print.addEventListener('click',()=>window.print());
