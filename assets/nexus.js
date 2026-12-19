document.addEventListener('DOMContentLoaded', function () {
  // 1. Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.hd-mobile-menu');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      mobileMenu.classList.toggle('menu-open');
    });
  }

  // 2. Live product search filter
  const searchInput = document.getElementById('hd-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const term = this.value.trim().toLowerCase();
      const items = document.querySelectorAll('#product-grid > li');
      let visibleCount = 0;

      items.forEach(function (li) {
        const title = (li.getAttribute('data-product-title') || '').toLowerCase();
        const matches = !term || title.includes(term);
        li.style.display = matches ? '' : 'none';
        if (matches && !li.hasAttribute('hidden')) visibleCount++;
      });

      const emptyMsg = document.getElementById('hd-search-empty');
      if (emptyMsg) {
        emptyMsg.hidden = visibleCount > 0 || items.length === 0;
      }
    });
  }

  // 3. Subtle floating particles (Nexus snow effect)
  let canvas = document.getElementById('hd-snow');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'hd-snow';
    document.body.prepend(canvas);
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  const particles = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const count = 95;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.9 + 0.5,
      vx: (Math.random() - 0.5) * 0.25,
      vy: Math.random() * 0.35 + 0.12,
      a: Math.random() * 0.55 + 0.15
    });
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.y > h) { p.y = -4; p.x = Math.random() * w; }
      if (p.x > w) p.x = 0;
      if (p.x < 0) p.x = w;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,' + p.a + ')';
      ctx.fill();
    }
    requestAnimationFrame(animate);
  }
  animate();
});
