
// IntersectionObserver for fade-in effects
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach(el=>io.observe(el));

// Countdown demo (27:15)
let remaining = 27*60 + 15; // seconds
const timerEl = document.getElementById('deal-timer');
if (timerEl) {
  setInterval(()=>{
    if(remaining<=0) return;
    remaining--;
    const m=Math.floor(remaining/60);
    const s=remaining%60;
    const h=Math.floor(m/60);
    const mm=m%60;
    timerEl.textContent = `${String(h).padStart(2,'0')}:${String(mm).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  },1000);
}

// Dynamic year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile menu
const menuBtn = document.getElementById('menu-btn');
const mnav = document.getElementById('mnav');
if (menuBtn && mnav) menuBtn.addEventListener('click', ()=> mnav.classList.toggle('hidden'));

// Simple mailto forms (no backend required)
function encodeBody(fields) {
  return encodeURIComponent(Object.entries(fields).map(([k,v])=>`${k}: ${v}`).join('\n'));
}

function attachMailto(formId, subject) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    const fields = {};
    fd.forEach((v,k)=>fields[k]=v);
    const body = encodeBody(fields);
    const url = `mailto:hello@nearnow.app?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = url;
  });
}

attachMailto('early-access-form', 'NearNow — Early access');
attachMailto('business-form', 'NearNow — Business inquiry');
