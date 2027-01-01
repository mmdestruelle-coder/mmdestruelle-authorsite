// More info / Less info: each button opens the panel it names and swaps its label
document.querySelectorAll('.more[aria-controls]').forEach(btn=>{
  const panel=document.getElementById(btn.getAttribute('aria-controls'));
  btn.addEventListener('click',()=>{
    const open=btn.getAttribute('aria-expanded')==='true';
    btn.setAttribute('aria-expanded',String(!open));
    panel.classList.toggle('open',!open);
    btn.textContent=open?'More info':'Less info';
  });
});
// Series dropdown: hover on desktop, tap on touch
document.querySelectorAll('.dd>a').forEach(a=>{a.addEventListener('click',e=>{if(matchMedia('(hover:none)').matches){e.preventDefault();a.parentElement.classList.toggle('open');}});});
// Prologue preview: show only when asked
const pro=document.querySelector('.prologue');
if(pro){pro.classList.add('hidden');document.querySelectorAll('a[href^="#prologue"]').forEach(a=>a.addEventListener('click',()=>{pro.classList.remove('hidden');}));
 document.querySelectorAll('a[href="#top"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();pro.classList.add('hidden');window.scrollTo({top:0,behavior:'smooth'});}));}
