/* ===================================================================
   PORTFOLYO — main.js
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Yıl ---------- */
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Mobil menü ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const tabbarInner = document.querySelector('.tabbar-inner');
  if (navToggle && tabbarInner) {
    navToggle.addEventListener('click', () => {
      tabbarInner.classList.toggle('menu-open');
      navToggle.setAttribute(
        'aria-expanded',
        tabbarInner.classList.contains('menu-open') ? 'true' : 'false'
      );
    });
  }

  /* ---------- Scroll reveal ---------- */
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => el.classList.add('in'));
  }

  /* ---------- Terminal yazma efekti (yalnız ana sayfa) ---------- */
  const typeTarget = document.querySelector('[data-typewriter]');
  if (typeTarget && !reduceMotion) {
    const lines = JSON.parse(typeTarget.getAttribute('data-typewriter'));
    typeTarget.innerHTML = '';
    let lineIndex = 0;

    const typeLine = () => {
      if (lineIndex >= lines.length) return;
      const { html, delay = 18 } = lines[lineIndex];
      const lineEl = document.createElement('div');
      typeTarget.appendChild(lineEl);

      const plain = html.replace(/<[^>]*>/g, '');
      let charIndex = 0;
      let builtHTML = '';

      // Basit karakter-bazlı yazım — etiketleri atlayarak
      const tagStack = [];
      let rawPos = 0;

      const step = () => {
        if (rawPos >= html.length) {
          lineIndex++;
          setTimeout(typeLine, 260);
          return;
        }
        if (html[rawPos] === '<') {
          const close = html.indexOf('>', rawPos);
          builtHTML += html.slice(rawPos, close + 1);
          rawPos = close + 1;
          step();
          return;
        }
        builtHTML += html[rawPos];
        rawPos++;
        lineEl.innerHTML = builtHTML;
        setTimeout(step, delay);
      };
      step();
    };
    // Küçük gecikmeyle başlat (sayfa yüklenirken doğal dursun)
    setTimeout(typeLine, 400);
  } else if (typeTarget) {
    // Hareket azaltma tercihi varsa direkt göster
    const lines = JSON.parse(typeTarget.getAttribute('data-typewriter'));
    typeTarget.innerHTML = lines.map(l => `<div>${l.html}</div>`).join('');
  }

  /* ---------- İletişim formu (statik demo) ---------- */
  const form = document.querySelector('#contact-form');
  if (form) {
    const status = form.querySelector('.form-status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#name').value.trim();
      if (!name) return;
      status.textContent = '> Mesaj hazırlandı. E-posta uygulaman açılıyor…';
      const email = form.querySelector('#email').value.trim();
      const message = form.querySelector('#message').value.trim();
      const subject = encodeURIComponent(`Portfolyo iletişim — ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:ornek@eposta.com?subject=${subject}&body=${body}`;
    });
  }
});
