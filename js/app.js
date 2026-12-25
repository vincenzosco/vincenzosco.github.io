/* =========================================
   Portfolio app — Vincenzo Scopacasa
   Semplice, da zero, stessi dati.
   Vanilla JS: i18n, tema, skill, progetti, timeline, form, reveal.
   ========================================= */

(() => {
  'use strict';

  const STORAGE_LANG = 'portfolio_lang';
  const STORAGE_THEME = 'portfolio_theme';

  /* ---------- Lingua ---------- */
  const htmlEl = document.documentElement;
  let currentLang = localStorage.getItem(STORAGE_LANG);
  if (!currentLang) {
    currentLang = navigator.language.startsWith('it') ? 'it' : 'en';
    localStorage.setItem(STORAGE_LANG, currentLang);
  }
  htmlEl.setAttribute('lang', currentLang);

  const langBtn = document.getElementById('langBtn');

  function t(key) {
    const keys = key.split('.');
    let val = I18N[currentLang];
    for (const k of keys) {
      if (!val || typeof val !== 'object') break;
      val = val[k];
    }
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      val = val[currentLang] || val.it || val.en || key;
    }
    return val == null ? key : String(val);
  }

  function setLang(lang) {
    currentLang = lang;
    localStorage.setItem(STORAGE_LANG, lang);
    htmlEl.setAttribute('lang', lang);

    const attr = lang === 'it' ? 'data-it' : 'data-en';
    document.querySelectorAll('[' + attr + ']').forEach((el) => {
      const k = el.getAttribute(attr);
      el.textContent = t(k);
    });

    const sub = document.getElementById('heroSub');
    if (sub) {
      const span = sub.querySelector('span');
      if (span) span.textContent = t('hero.sub');
    }

    if (langBtn) {
      langBtn.querySelector('span').textContent = currentLang.toUpperCase();
      langBtn.setAttribute('aria-pressed', currentLang === 'it' ? 'false' : 'true');
    }

    aggiornaContatori();
    renderTimeline(currentLang);
    renderSkills(currentLang);
    renderProjects(currentFilter, currentLang);
  }

  if (langBtn) langBtn.addEventListener('click', () => {
    const next = currentLang === 'it' ? 'en' : 'it';
    setLang(next);
    showToast(next === 'it' ? 'Italiano' : 'English');
  });

  /* ---------- Tema ---------- */
  const themeBtn = document.getElementById('themeBtn');
  let dark = localStorage.getItem(STORAGE_THEME);
  if (dark === null) dark = 'true';
  htmlEl.setAttribute('data-theme', dark === 'true' ? 'dark' : 'light');
  updateThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      dark = dark === 'true' ? 'false' : 'true';
      localStorage.setItem(STORAGE_THEME, dark);
      htmlEl.setAttribute('data-theme', dark === 'true' ? 'dark' : 'light');
      updateThemeIcon();
      showToast(t(dark === 'true' ? 'theme.dark' : 'theme.light'));
    });
  }

  function updateThemeIcon() {
    const icon = themeBtn && themeBtn.querySelector('i');
    const moon = themeBtn && themeBtn.querySelector('.theme-icon--moon');
    const sun = themeBtn && themeBtn.querySelector('.theme-icon--sun');
    const isDark = dark === 'true';
    if (moon) moon.style.display = isDark ? 'block' : 'none';
    if (sun) sun.style.display = isDark ? 'none' : 'block';
  }

  /* ---------- Toast ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.classList.remove('show'); }, 2200);
  }

  /* ---------- Navbar scroll ---------- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  /* ---------- Menu mobile ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open);
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => { navLinks.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); });
    });
  }

  /* ---------- Util ---------- */
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /* ---------- Skill ---------- */
  function renderSkills(lang) {
    const mobileList = document.getElementById('skillsMobileList');
    const fsList = document.getElementById('skillsFullstackList');
    const toolsList = document.getElementById('skillsToolsList');
    if (!mobileList || !fsList || !toolsList) return;

    mobileList.innerHTML = '';
    SKILLS.mobile.forEach((s) => {
      mobileList.innerHTML += `
        <div class="skill-item">
          <div class="skill-label"><span>${escapeHtml(s.name)}</span><span class="text-accent">${s.pct}%</span></div>
          <div class="skill-track"><div class="skill-fill" data-pct="${s.pct}%"></div></div>
        </div>`;
    });

    fsList.innerHTML = '';
    SKILLS.fullstack.forEach((s) => {
      fsList.innerHTML += `
        <div class="skill-item">
          <div class="skill-label"><span>${escapeHtml(s.name)}</span><span class="text-accent">${s.pct}%</span></div>
          <div class="skill-track"><div class="skill-fill" data-pct="${s.pct}%"></div></div>
        </div>`;
    });

    toolsList.innerHTML = SKILLS.tools.map((tool) => `<span class="tool-pill">${escapeHtml(tool)}</span>`).join('');

    // Anima le bar al loro ingresso nella viewport
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target.querySelector('.skill-fill');
          if (bar) bar.style.width = bar.getAttribute('data-pct');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    document.querySelectorAll('.skill-track').forEach((track) => observer.observe(track));
  }

  /* ---------- Progetti ---------- */
  const grid = document.getElementById('projectsGrid');
  let currentFilter = 'all';

  function renderProjects(filter = 'all', lang = currentLang) {
    if (!grid) return;
    grid.innerHTML = '';
    currentFilter = filter;
    const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    if (!filtered.length) {
      grid.innerHTML = `<p class="projects-empty">${escapeHtml(t('projects.empty'))}</p>`;
      return;
    }

    filtered.forEach((p) => {
      const card = document.createElement('article');
      card.className = 'project-card reveal';
      const techHtml = p.tech.map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join('');
      card.innerHTML = `
        <div class="project-thumb">
          <div class="project-badge">
            <span class="project-badge-dot" aria-hidden="true"></span>
            <span>${escapeHtml(p.category === 'mobile' ? t('filter.mobile') : t('filter.web'))}</span>
          </div>
        </div>
        <div class="project-content">
          <h3 class="project-title">${escapeHtml(p.title[lang] || p.title.it)}</h3>
          <p class="project-desc">${escapeHtml(p.desc[lang] || p.desc.it)}</p>
          <div class="project-tags">${techHtml}</div>
          <a href="${escapeHtml(p.link)}" class="project-link" target="_blank" rel="noopener">
            ${t('projects.cta')} <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 9-14 9z"/></svg>
          </a>
        </div>`;
      grid.appendChild(card);
    });
    observeReveals();
  }

  const filterBtns = document.querySelectorAll('.filter-btn');
  function setActiveFilter(btn) {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const projectCategories = new Set(PROJECTS.map((p) => p.category));
  filterBtns.forEach((btn) => {
    const cat = btn.getAttribute('data-filter');
    btn.style.display = cat !== 'all' && !projectCategories.has(cat) ? 'none' : '';
    btn.addEventListener('click', () => {
      setActiveFilter(btn);
      renderProjects(cat, currentLang);
    });
  });
  if (filterBtns.length) {
    setActiveFilter(filterBtns[0]);
    renderProjects('all', currentLang);
  }

  /* ---------- Timeline ---------- */
  function renderTimeline(lang = currentLang) {
    const tl = document.getElementById('timeline');
    if (!tl) return;
    tl.innerHTML = '';
    TIMELINE.forEach((item) => {
      const date = typeof item.date === 'object' ? (item.date[lang] || item.date.it) : item.date;
      tl.innerHTML += `
        <div class="timeline-item reveal">
          <div class="timeline-content">
            <span class="timeline-date">${escapeHtml(date)}</span>
            <h3 class="timeline-title">${escapeHtml(item.title[lang] || item.title.it)}</h3>
            <p class="timeline-company">${escapeHtml(item.company[lang] || item.company.it)}</p>
            <p class="timeline-desc">${escapeHtml(item.desc[lang] || item.desc.it)}</p>
            <div class="timeline-tech">${item.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}</div>
          </div>
        </div>`;
    });
    observeReveals();
  }

  /* ---------- Contatti ---------- */
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  const formBtn = document.getElementById('formBtn');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formBtn.disabled = true;
      formBtn.textContent = 'Invio...';
      setTimeout(() => {
        formBtn.disabled = false;
        formBtn.textContent = t('form.send');
        formMsg.textContent = currentLang === 'it' ? 'Messaggio inviato! (demo)' : 'Message sent! (demo)';
        formMsg.style.display = 'block';
        form.reset();
        setTimeout(() => { formMsg.style.display = 'none'; }, 4000);
      }, 1200);
    });
  }

  /* ---------- Counters ---------- */
  function aggiornaContatori() {
    const annoInizio = 2025;
    const anni = Math.max(1, new Date().getFullYear() - annoInizio);
    const elYears = document.getElementById('aboutYears');
    const elApps = document.getElementById('aboutApps');
    if (elYears) elYears.textContent = anni;
    if (elApps) elApps.textContent = '2';
  }

  /* ---------- Reveal allo scroll ---------- */
  function observeReveals() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal:not(.revealed)').forEach((el) => observer.observe(el));
  }

  /* ---------- Avatar GitHub ---------- */
  fetch('https://api.github.com/users/vincenzosco')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data?.avatar_url) {
        const url = new URL(data.avatar_url);
        url.searchParams.set('size', '400');
        document.querySelectorAll('#navLogo, #profilePhoto, #profilePhotoAbout, #footerLogo').forEach((img) => {
          img.src = url.toString();
        });
      }
    })
    .catch(() => {});

  /* ---------- Avvio ---------- */
  setLang(currentLang);
  observeReveals();
})();
