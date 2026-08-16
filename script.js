// Lightweight interactions — no 3D model.
// The portrait and text use subtle motion so the page still feels alive.
const portrait = document.querySelector('.portrait-wrap');
const hero = document.querySelector('.hero');

window.addEventListener('mousemove', e => {
  if (!portrait) return;
  const x = (e.clientX / innerWidth - .5);
  const y = (e.clientY / innerHeight - .5);
  portrait.style.transform = `translate(${x * 8}px, ${y * 5}px)`;
});

window.addEventListener('scroll', () => {
  const y = Math.min(scrollY, innerHeight);
  if (portrait) portrait.style.opacity = Math.max(.65, 1 - y / (innerHeight * 1.4));
});

const links=[...document.querySelectorAll('.nav nav a')];
const sections=[...document.querySelectorAll('main section[id]')];
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id));
    }
  });
},{threshold:.35});
sections.forEach(s=>observer.observe(s));
