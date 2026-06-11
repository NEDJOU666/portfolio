const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.main-nav a');
const reveals = document.querySelectorAll('.reveal');
const sections = document.querySelectorAll('main section[id]');
const counters = document.querySelectorAll('[data-counter]');
const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    nav.classList.toggle('show');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('show');
    });
  });

  // Close nav when clicking outside of it
  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
      menuToggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('show');
    }
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

reveals.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('active', isActive);
      });
    });
  },
  {
    threshold: 0.45,
  }
);

sections.forEach((section) => sectionObserver.observe(section));

const animateCounter = (counterElement) => {
  const targetValue = Number(counterElement.dataset.counter);
  const suffix = counterElement.dataset.suffix || '+';
  const duration = 1400;
  const start = performance.now();

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const tick = (now) => {
    const rawProgress = Math.min((now - start) / duration, 1);
    const progress = easeOut(rawProgress);
    const value = Math.floor(progress * targetValue);
    counterElement.textContent = String(value) + (rawProgress < 1 ? '' : suffix);

    if (rawProgress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.8,
  }
);

counters.forEach((counter) => counterObserver.observe(counter));

// ─── TYPING ANIMATION ────────────────────────────────────────
const typedText = document.getElementById('typed-text');
if (typedText) {
  const roles = [
    'Cybersecurity Specialist',
    'Full-Stack Developer',
    'Security Engineer',
    'Mobile App Developer',
    'SOC Analyst & Builder',
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const TYPE_SPEED = 75;
  const DELETE_SPEED = 40;
  const PAUSE_TYPED = 2200;
  const PAUSE_DELETED = 380;

  function typeLoop() {
    const current = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
      typedText.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeLoop, PAUSE_DELETED);
        return;
      }
      setTimeout(typeLoop, DELETE_SPEED);
    } else {
      charIndex++;
      typedText.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(typeLoop, PAUSE_TYPED);
        return;
      }
      setTimeout(typeLoop, TYPE_SPEED);
    }
  }

  typeLoop();
}

// ─── BACK TO TOP ─────────────────────────────────────────────
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
  window.addEventListener('scroll', () => {
    backToTopBtn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
