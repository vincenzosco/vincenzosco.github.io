/* =========================================
   Portfolio app — Vincenzo Scopacasa
   i18n, GSAP animations, skill bars, filters
   Bug fixes applied:
     H-001: Kill ScrollTrigger instances before recreating them
     H-002: applyTilt() runs once, not on every renderProjects()
     H-003: Kill skill-bar ScrollTriggers before recreating them
   ========================================= */

(() => {
  'use strict';

  const STORAGE_LANG = 'portfolio_lang';
  const STORAGE_THEME = 'portfolio_theme';

  let currentLang = localStorage.getItem(STORAGE_LANG) || (navigator.language.startsWith('it') ? 'it' : 'en');
  if (!localStorage.getItem(STORAGE_LANG)) {
    currentLang = navigator.language.startsWith('it') ? 'it' : 'en';
    localStorage.setItem(STORAGE_LANG, currentLang);
  }

  const htmlEl = document.documentElement;
  const langBtn = document.getElementById('langBtn');

  function t(key) {
    const keys = key.split('.');
    let val = I18N[currentLang];
    for (const k of keys) {
      val = val && val[k] !== undefined ? val[k] : null;
      if (!val) break;
    }
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      val = val[currentLang] || val.it || val.en || key;
    }
    return val || key;
  }

  function setLang(lang) {
    currentLang = lang;
    localStorage.setItem(STORAGE_LANG, lang);
    htmlEl.setAttribute('lang', lang);

    const sel = currentLang === 'it' ? '[data-it]' : '[data-en]';
    document.querySelectorAll(sel).forEach((el) => {
      const k = el.getAttribute(sel);
      el.textContent = t(k);
    });

    const sub = document.getElementById('heroSub');
    if (sub) {
      const span = sub.querySelector('span');
      if (span) span.textContent = t('hero.sub');
    }

    langBtn.querySelector('span').textContent = currentLang.toUpperCase();
    langBtn.setAttribute('aria-pressed', currentLang === 'it' ? 'false' : 'true');
    showToast(currentLang === 'it' ? 'Italiano' : 'English');

    renderTimeline(currentLang);
    renderSkills(currentLang);
    renderProjects(currentFilter, currentLang);
  }

  function updateText(selector, cb) {
    document.querySelectorAll(selector).forEach(cb);
  }

  langBtn.addEventListener('click', () => setLang(currentLang === 'it' ? 'en' : 'it'));

  /* ---------- Theme ---------- */
  const themeBtn = document.getElementById('themeBtn');
  let dark = localStorage.getItem(STORAGE_THEME);
  if (dark === null) dark = 'true';
  htmlEl.setAttribute('data-theme', dark === 'true' ? 'dark' : 'light');
  updateThemeIcon();

  themeBtn.addEventListener('click', () => {
    dark = dark === 'true' ? 'false' : 'true';
    localStorage.setItem(STORAGE_THEME, dark);
    htmlEl.setAttribute('data-theme', dark === 'true' ? 'dark' : 'light');
    updateThemeIcon();
    showToast(dark === 'true' ? 'Tema scuro' : 'Tema chiaro');
  });

  function updateThemeIcon() {
    const icon = themeBtn.querySelector('i');
    icon.className = dark === 'true' ? 'fas fa-moon' : 'fas fa-sun';
  }

  /* ---------- Toast ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.style.transform = 'translateY(0)';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.style.transform = 'translateY(120px)'; }, 2200);
  }

  /* ---------- Navbar scroll ---------- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  /* ---------- Skills ---------- */
  function renderSkills(lang) {
    const mobileList = document.getElementById('skillsMobileList');
    const fsList = document.getElementById('skillsFullstackList');
    const toolsList = document.getElementById('skillsToolsList');

    mobileList.innerHTML = '';
    SKILLS.mobile.forEach((s) => {
      const el = document.createElement('div');
      el.className = 'skill-bar-wrap';
      el.innerHTML = `
        <div class="skill-bar-label"><span>${escapeHtml(s.name)}</span><span class="text-accent">${s.pct}%</span></div>
        <div class="skill-bar-track"><div class="skill-bar-fill" style="width: 0%" data-pct="${s.pct}%"></div></div>
      `;
      mobileList.appendChild(el);
    });

    fsList.innerHTML = '';
    SKILLS.fullstack.forEach((s) => {
      const el = document.createElement('div');
      el.className = 'skill-bar-wrap';
      el.innerHTML = `
        <div class="skill-bar-label"><span>${escapeHtml(s.name)}</span><span class="text-accent">${s.pct}%</span></div>
        <div class="skill-bar-track"><div class="skill-bar-fill" style="width: 0%" data-pct="${s.pct}%"></div></div>
      `;
      fsList.appendChild(el);
    });

    toolsList.innerHTML = SKILLS.tools.map((tool) =>
      `<span class="tool-pill">${escapeHtml(tool)}</span>`
    ).join('');

    // H-003 FIX: Kill existing ScrollTriggers on .skill-bar-fill before creating new ones
    gsap.utils.toArray('.skill-bar-fill').forEach((bar) => {
      const pct = bar.getAttribute('data-pct');
      const existing = ScrollTrigger.getAll().filter(st => st.trigger === bar);
      existing.forEach(st => st.kill());
      bar.style.width = '0%';
      gsap.to(bar, {
        scrollTrigger: { trigger: bar, start: 'top 85%', toggleActions: 'play none none none' },
        width: pct, duration: 1.2, ease: 'power3.out'
      });
    });
  }

  /* ---------- Projects ---------- */
  const grid = document.getElementById('projectsGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  let currentFilter = 'all';

  function renderProjects(filter = 'all', lang = currentLang) {
    grid.innerHTML = '';
    currentFilter = filter;
    const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    filtered.forEach((p, i) => {
      const card = document.createElement('article');
      card.className = 'project-card reveal group';
      card.style.setProperty('--delay', (i * 80) + 'ms');

      const techHtml = p.tech.map((t) => `<span class="project-card__tag">${escapeHtml(t)}</span>`).join('');

      card.innerHTML = `
        <div class="project-card__thumb">
          <div class="phone-mock">
            <div class="phone-screen">
              <div class="phone-header"><div class="dot active"></div><div class="dot"></div><div class="dot"></div></div>
              <div class="phone-body"><div class="line short"></div><div class="line med"></div><div class="line long"></div></div>
            </div>
          </div>
        </div>
        <div class="project-card__content">
          <h3 class="project-card__title">${escapeHtml(p.title[lang] || p.title.it)}</h3>
          <p class="project-card__desc">${escapeHtml(p.desc[lang] || p.desc.it)}</p>
          <div class="project-card__tags">${techHtml}</div>
          <a href="${escapeHtml(p.link)}" class="project-card__link" target="_blank" rel="noopener">${t('projects.cta')} <i class="fas fa-arrow-up-right-from-square"></i></a>
        </div>
      `;
      grid.appendChild(card);
    });
    // H-001 FIX: Kill existing ScrollTriggers before creating new ones on reveal
    ScrollTrigger.getAll().forEach(st => st.kill());
    initReveals();
  }

  function setActiveFilter(btn) {
    filterBtns.forEach((b) => {
      b.classList.remove('bg-accent', 'text-white', 'shadow-lg', 'shadow-accent/25');
      b.classList.remove('bg-white/5', 'border', 'border-white/10', 'text-slate-300');
    });
    btn.classList.remove('bg-white/5', 'border', 'border-white/10', 'text-slate-300');
    btn.classList.add('bg-accent', 'text-white');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveFilter(btn);
      renderProjects(btn.getAttribute('data-filter'), currentLang);
    });
  });

  setActiveFilter(filterBtns[0]);
  renderProjects('all', currentLang);

  /* ---------- Timeline ---------- */
  function renderTimeline(lang = currentLang) {
    const tl = document.getElementById('timeline');
    tl.innerHTML = '';
    TIMELINE.forEach((item, i) => {
      const el = document.createElement('div');
      el.className = 'timeline-item reveal';
      el.style.setProperty('--delay', (200 + i * 120) + 'ms');
      el.innerHTML = `
        <div class="timeline-content">
          <span class="timeline-date">${item.date}</span>
          <h3 class="timeline-title">${escapeHtml(item.title[lang] || item.title.it)}</h3>
          <p class="text-sm text-slate-400 mb-3">${escapeHtml(item.company[lang] || item.company.it)}</p>
          <p class="timeline-desc">${escapeHtml(item.desc[lang] || item.desc.it)}</p>
          <div class="timeline-tech">${item.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}</div>
        </div>
      `;
      tl.appendChild(el);
    });
    // H-001 FIX: Kill existing ScrollTriggers before creating new ones on reveal
    ScrollTrigger.getAll().forEach(st => st.kill());
    initReveals();
  }
  renderTimeline(currentLang);

  /* ---------- Contact form ---------- */
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  const formBtn = document.getElementById('formBtn');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formBtn.disabled = true;
    formBtn.innerHTML = 'Invio...';
    setTimeout(() => {
      formBtn.disabled = false;
      formBtn.innerHTML = t('form.send');
      formMsg.classList.remove('hidden');
      formMsg.textContent = currentLang === 'it' ? 'Messaggio inviato! (demo)' : 'Message sent! (demo)';
      form.reset();
      setTimeout(() => formMsg.classList.add('hidden'), 4000);
    }, 1400);
  });

  /* ---------- GSAP ---------- */
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(navbar, { y: -60, opacity: 0, duration: 0.8, ease: 'power3.out' });
  gsap.from('.hero-badge', { y: 30, opacity: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' });
  gsap.from('h1', { y: 40, opacity: 0, duration: 1, delay: 0.4, ease: 'power3.out' });
  gsap.from('#heroSub', { y: 30, opacity: 0, duration: 0.8, delay: 0.7, ease: 'power3.out' });
  gsap.from('.hero-cta', { y: 30, opacity: 0, duration: 0.8, delay: 1, ease: 'power3.out', stagger: 0.15 });
  gsap.from('.profile-frame', { scale: 0.95, opacity: 0, duration: 1, delay: 0.6, ease: 'power3.out' });

  function initReveals() {
    gsap.utils.toArray('.reveal').forEach((el) => {
      const delay = parseFloat(el.style.getPropertyValue('--delay') || '0') / 1000;
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
        y: 40, opacity: 0, duration: 0.8, delay, ease: 'power3.out'
      });
    });
  }
  initReveals();

  gsap.utils.toArray('section h2').forEach((h2) => {
    gsap.from(h2, {
      scrollTrigger: { trigger: h2, start: 'top 80%', toggleActions: 'play none none reverse' },
      y: 30, opacity: 0, duration: 0.7, ease: 'power3.out'
    });
  });

  /* ---------- 3D Tilt (light) on project cards ----------
     H-002 FIX: Runs once at initialization, NOT inside renderProjects().
     Uses event delegation so it works on dynamically created cards. ----------
  */
  const gridEl = document.getElementById('projectsGrid');
  gridEl.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.project-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  gridEl.addEventListener('mouseleave', (e) => {
    const card = e.target.closest('.project-card');
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  });

  /* ---------- Counters ---------- */
  function aggiornaContatori() {
    const annoInizio = 2025;
    const anni = Math.max(1, new Date().getFullYear() - annoInizio);
    const elYears = document.getElementById('aboutYears');
    const elApps = document.getElementById('aboutApps');
    if (elYears) elYears.textContent = anni;
    if (elApps) elApps.textContent = '2';
  }

  setLang(currentLang);
  aggiornaContatori();
  renderSkills(currentLang);

  /* ---------- Avatar automatico da GitHub ---------- */
  fetch('https://api.github.com/users/vincenzosco')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data?.avatar_url) {
        const url = data.avatar_url + '?size=400';
        document.querySelectorAll('#navLogo, #profilePhoto, #profilePhotoAbout, #footerLogo').forEach((img) => {
          img.src = url;
        });
      }
    })
    .catch(() => {});
})();

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
