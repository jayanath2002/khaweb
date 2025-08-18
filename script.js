// Mobile navigation toggle
const navToggleButton = document.querySelector('.nav-toggle');
const siteNav = document.getElementById('site-nav');
if (navToggleButton && siteNav) {
  navToggleButton.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggleButton.setAttribute('aria-expanded', String(isOpen));
  });
  // Close menu when clicking a link (mobile)
  siteNav.querySelectorAll('a').forEach((link) =>
    link.addEventListener('click', () => {
      if (siteNav.classList.contains('open')) {
        siteNav.classList.remove('open');
        navToggleButton.setAttribute('aria-expanded', 'false');
      }
    })
  );
}

// Smooth scrolling (CSS handles most; this handles older browsers)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href') || '';
    if (targetId.length > 1) {
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// Reveal-on-scroll animations
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    },
    { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
  );
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('in-view'));
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Form handling (basic validation)
const quoteForm = document.getElementById('quote-form');
if (quoteForm) {
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(quoteForm);
    const required = ['name', 'phone', 'email', 'message'];
    const missing = required.filter((f) => !String(formData.get(f) || '').trim());
    if (missing.length) {
      alert('Please fill in all required fields.');
      return;
    }
    // TODO: Replace with real endpoint (fetch POST)
    alert('Thank you! Your request has been submitted.');
    quoteForm.reset();
  });
}

// CTA: Site Visit prefill
const siteVisitBtn = document.getElementById('site-visit-btn');
if (siteVisitBtn) {
  siteVisitBtn.addEventListener('click', () => {
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');
    if (subject) subject.value = 'Site Visit Booking Request';
    if (message) message.focus();
  });
}

/* Minimal Vanilla Lightbox
   How to use:
   - Wrap project <img> in <a href="FULL.jpg" data-lightbox="projects">...</a>
   - This script intercepts clicks and shows the image in an overlay.
*/
(function(){
  const links = Array.from(document.querySelectorAll('a[data-lightbox]'));
  if (!links.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'lb-overlay';
  overlay.innerHTML = `
    <div class="lb-backdrop"></div>
    <figure class="lb-figure">
      <img class="lb-img" alt="">
      <figcaption class="lb-caption"></figcaption>
      <button class="lb-close" aria-label="Close">×</button>
    </figure>
  `;
  document.body.appendChild(overlay);

  const imgEl = overlay.querySelector('.lb-img');
  const capEl = overlay.querySelector('.lb-caption');
  const closeBtn = overlay.querySelector('.lb-close');
  const backdrop = overlay.querySelector('.lb-backdrop');

  function open(src, caption){
    imgEl.src = src;
    capEl.textContent = caption || '';
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close(){
    overlay.classList.remove('open');
    imgEl.src = '';
    capEl.textContent = '';
    document.body.style.overflow = '';
  }

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const img = link.querySelector('img');
      const captionNode = link.closest('figure')?.querySelector('figcaption strong');
      const capText = captionNode ? captionNode.textContent : (img?.alt || '');
      e.preventDefault();
      open(link.href, capText);
    });
  });

  [closeBtn, backdrop].forEach(el => el.addEventListener('click', close));
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') close(); });

  // Lightbox styles injected here to keep it self-contained
  const style = document.createElement('style');
  style.textContent = `
    .lb-overlay{ position:fixed; inset:0; z-index:100; display:none; }
    .lb-overlay.open{ display:block; }
    .lb-backdrop{ position:absolute; inset:0; background:rgba(0,0,0,.75); }
    .lb-figure{
      position:absolute; top:50%; left:50%; transform:translate(-50%, -50%);
      max-width:min(92vw, 1080px); max-height:84vh; margin:0;
      display:grid; gap:10px; justify-items:center;
    }
    .lb-img{ max-width:100%; max-height:72vh; border-radius:12px; box-shadow:0 16px 36px rgba(0,0,0,.35); }
    .lb-caption{ color:#fff; text-align:center; }
    .lb-close{
      position:absolute; top:-10px; right:-10px; width:42px; height:42px; border-radius:50%;
      border:none; background:#ffffff; font-size:24px; line-height:1; cursor:pointer;
      box-shadow:0 10px 24px rgba(0,0,0,.25);
    }
  `;
  document.head.appendChild(style);
})();
