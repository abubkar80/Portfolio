// ---- Mobile menu toggle ----
const burger = document.getElementById('burgerBtn');
const mobileLinks = document.getElementById('mobileLinks');
burger.addEventListener('click', () => {
  const open = mobileLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});

mobileLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileLinks.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

// ---- Live "last active" timestamp (real, not fabricated) ----
function stamp(){
  const d = new Date();
  document.getElementById('lastActive').textContent = d.toLocaleDateString('en-GB', { day:'2-digit', month:'short' }) + ' · ' + d.toLocaleTimeString('en-GB', { hour:'2-digit', minute:'2-digit' });
}
stamp();
setInterval(stamp, 30000);

// ---- Footer year ----
document.getElementById('footYear').textContent = '© ' + new Date().getFullYear() + ' Abubakar Usman Muhammad. All rights reserved.';

// ---- Scroll reveal ----
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---- Contact form: opens the visitor's mail client (no backend required) ----
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fields = new FormData(form);
  const name = String(fields.get('name') || '').trim();
  const email = String(fields.get('email') || '').trim();
  const message = String(fields.get('message') || '').trim();
  const subject = encodeURIComponent('Portfolio contact from ' + name);
  const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
  window.location.href = `mailto:abubakarusmanmuhammad80@gmail.com?subject=${subject}&body=${body}`;
  formMsg.textContent = '// Opening your mail client...';
});