// Mobile Navigation
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');
if(navToggle && navList){
  navToggle.addEventListener('click', ()=>{
    const expanded = navToggle.getAttribute('aria-expanded')==='true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('show');
  });
  navList.querySelectorAll('a').forEach(a => a.addEventListener('click',()=>navList.classList.remove('show')));
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener('click', e=>{
    const target = document.querySelector(link.getAttribute('href'));
    if(!target) return;
    e.preventDefault();
    target.scrollIntoView({behavior:'smooth', block:'start'});
    target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
    setTimeout(()=>target.removeAttribute('tabindex'),1000);
  });
});

// Typing Animation
const typedText = document.querySelector(".typed-text");
const roles = ["Database Enthusiast", "Problem Solver", "Quick Learner"];
let index=0, charIndex=0, deleting=false;
function typeEffect(){
  const current = roles[index];
  if(!deleting){
    typedText.textContent = current.substring(0,charIndex++);
    if(charIndex>current.length+5) deleting=true;
  }else{
    typedText.textContent = current.substring(0,charIndex--);
    if(charIndex<0){ deleting=false; index=(index+1)%roles.length; }
  }
  setTimeout(typeEffect, deleting?50:120);
}
typeEffect();

// Animate Skill Bars on scroll
window.addEventListener('scroll', ()=>{
  document.querySelectorAll('.progress').forEach(el=>{
    const w = el.classList.contains('w95') ? '95%' :
              el.classList.contains('w90') ? '90%' :
              el.classList.contains('w85') ? '85%' :
              '80%';
    if(el.getBoundingClientRect().top < window.innerHeight){
      el.style.width = w;
    }
  });
});

// Particles.js configuration
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 70, "density": { "enable": true, "value_area": 900 } },
    "color": { "value": "#00c2cb" },
    "shape": { "type": "circle" },
    "opacity": { "value": 0.5, "random": true },
    "size": { "value": 3, "random": true },
    "line_linked": { "enable": true, "distance": 120, "color": "#00c2cb", "opacity": 0.4, "width": 1 },
    "move": { "enable": true, "speed": 2 }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": { "onhover": { "enable": true, "mode": "repulse" }, "onclick": { "enable": true, "mode": "push" } },
    "modes": { "repulse": { "distance": 100 } }
  },
  "retina_detect": true
});
