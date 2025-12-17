// Scroll reveal using IntersectionObserver
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');

        // Animate skill bars when skills come into view
        if (e.target.classList.contains('skill-card')) {
          const fill = e.target.querySelector('.fill');
          const bar = e.target.querySelector('.bar');
          const level = bar.getAttribute('data-level');
          requestAnimationFrame(() => { fill.style.width = `${level}%`; });
        }
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Minimal interactive background for hero (floating particles)
const canvas = document.getElementById('hero-bg');
const ctx = canvas.getContext('2d');
let w, h, particles;

function resize() {
  w = canvas.width = canvas.offsetWidth;
  h = canvas.height = canvas.offsetHeight;
  particles = Array.from({ length: Math.floor(w * h / 12000) }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    r: 1 + Math.random() * 1.5
  }));
}
window.addEventListener('resize', resize);
resize();

function loop() {
  ctx.clearRect(0, 0, w, h);
  // gradient backdrop
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, 'rgba(108,92,231,0.12)');
  grad.addColorStop(1, 'rgba(0,212,255,0.10)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // particles
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > w) p.vx *= -1;
    if (p.y < 0 || p.y > h) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,212,255,0.6)';
    ctx.fill();

    // connect nearby particles
    particles.forEach(q => {
      const dx = p.x - q.x, dy = p.y - q.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 80) {
        ctx.strokeStyle = 'rgba(108,92,231,0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    });
  });

  requestAnimationFrame(loop);
}
loop();

// Fake submit to show button ripple and prevent page reload
document.querySelector('.contact-form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Thanks for reaching out! I will reply soon.');
});

// Optional: smooth scroll for nav
document.querySelectorAll('header nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const id = link.getAttribute('href');
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  });
});