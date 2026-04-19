/* =============================================
   PRIMEREALTY — MAIN JAVASCRIPT
   ============================================= */

/* ---- Navbar: scroll behaviour + active link ---- */
const navbar      = document.getElementById('navbar');
const navLinks    = document.querySelectorAll('.nav-link');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navLinksEl  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNavLink();
  handleReveal();
  toggleBackToTop();
});

/* Hamburger toggle */
hamburgerBtn.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
  document.body.style.overflow = navLinksEl.classList.contains('open') ? 'hidden' : '';
});

/* Close mobile menu on link click */
navLinksEl.addEventListener('click', (e) => {
  if (e.target.classList.contains('nav-link')) {
    navLinksEl.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* Active nav link based on scroll position */
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(section => {
    if (window.scrollY + 120 >= section.offsetTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

/* ---- Scroll Reveal Animation ---- */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

function handleReveal() {
  const windowBottom = window.scrollY + window.innerHeight;
  revealEls.forEach(el => {
    const elTop = el.getBoundingClientRect().top + window.scrollY;
    if (windowBottom > elTop + 80) {
      el.classList.add('revealed');
    }
  });
}

/* ---- Counter Animation ---- */
const statNumbers = document.querySelectorAll('.stat-number');
let countersStarted = false;

function startCounters() {
  if (countersStarted) return;
  const heroSection = document.querySelector('.hero');
  if (!heroSection) return;
  const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
  if (window.scrollY + window.innerHeight > heroBottom - 200 ||
      window.scrollY < heroBottom) {
    countersStarted = true;
    statNumbers.forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      const duration = 1800;
      const step = target / (duration / 16);
      let current = 0;
      const interval = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current).toLocaleString();
        if (current >= target) clearInterval(interval);
      }, 16);
    });
  }
}

/* Trigger counters once on load (hero is visible) */
setTimeout(startCounters, 800);
window.addEventListener('scroll', startCounters, { once: true });

/* ---- Back to Top Button ---- */
const backToTopBtn = document.getElementById('backToTop');

function toggleBackToTop() {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---- Contact Form Handling ---- */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn   = document.getElementById('submitBtn');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const fullName = document.getElementById('fullName');
  const email    = document.getElementById('email');
  const message  = document.getElementById('message');
  let valid = true;

  [fullName, email, message].forEach(field => {
    field.classList.remove('error');
    if (!field.value.trim()) {
      field.classList.add('error');
      field.style.animation = 'shake 0.4s ease';
      setTimeout(() => field.style.animation = '', 400);
      valid = false;
    }
  });

  if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    email.classList.add('error');
    valid = false;
  }

  if (!valid) return;

  /* Simulate submission */
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';

  setTimeout(() => {
    contactForm.querySelectorAll('input, textarea, select').forEach(f => f.value = '');
    submitBtn.style.display = 'none';
    formSuccess.classList.add('visible');
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
    setTimeout(() => {
      formSuccess.classList.remove('visible');
      submitBtn.style.display = '';
    }, 5000);
  }, 1500);
});

/* ---- Smooth scroll for all internal links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      window.scrollTo({
        top: target.offsetTop - offset,
        behavior: 'smooth'
      });
    }
  });
});

/* ---- Shake animation for form errors ---- */
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%,60% { transform: translateX(-6px); }
    40%,80% { transform: translateX(6px); }
  }
`;
document.head.appendChild(shakeStyle);

/* ---- Init reveal on load ---- */
window.addEventListener('load', () => {
  handleReveal();
  updateActiveNavLink();
});
