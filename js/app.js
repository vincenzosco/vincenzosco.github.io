/* =========================================
   Portfolio — Vincenzo Scopacasa
   Lingua, tema, competenze, progetti, avatar, lettura della quota.
   ========================================= */

(() => {
  'use strict';

  const STORAGE_LANG = 'portfolio_lang';
  const STORAGE_THEME = 'portfolio_theme';
  const AVATAR_FALLBACK = 'https://ui-avatars.com/api/?name=Vincenzo+Scopacasa&size=440&background=161616&color=f1efe8&bold=true';

  const htmlEl = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      /* Lo stato resta valido per la sessione anche senza storage. */
    }
  }

  function escapeHtml(value) {
    const div = document.createElement('div');
    div.textContent = value == null ? '' : String(value);
    return div.innerHTML;
  }

  /* ---------- Lingua ---------- */

  let currentLang = readStorage(STORAGE_LANG);
  if (currentLang !== 'it' && currentLang !== 'en') {
    currentLang = (navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en';
  }

  function t(key) {
    const keys = String(key || '').split('.');
    let value = I18N[currentLang];
    for (const part of keys) {
      if (!value || typeof value !== 'object') break;
      value = value[part];
    }
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      value = value[currentLang] || value.it || value.en || key;
    }
    return value == null ? key : String(value);
  }

  const langBtn = document.getElementById('langBtn');
  const themeBtn = document.getElementById('themeBtn');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  function applyTexts() {
    const attr = currentLang === 'it' ? 'data-it' : 'data-en';

    document.querySelectorAll('[data-it][data-en]').forEach((el) => {
      const key = el.getAttribute(attr);
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-label-it][data-label-en]').forEach((el) => {
      el.textContent = el.getAttribute(currentLang === 'it' ? 'data-label-it' : 'data-label-en');
    });

    document.querySelectorAll('[data-aria-it][data-aria-en]').forEach((el) => {
      el.setAttribute('aria-label', el.getAttribute(currentLang === 'it' ? 'data-aria-it' : 'data-aria-en'));
    });
  }

  function updateNavToggleLabel() {
    if (!navToggle || !navLinks) return;
    const open = navLinks.classList.contains('open');
    let label;
    if (currentLang === 'it') label = open ? 'Chiudi menu' : 'Apri menu';
    else label = open ? 'Close menu' : 'Open menu';
    navToggle.setAttribute('aria-label', label);
    navToggle.title = label;
  }

  function updateChromeLabels() {
    const skip = document.querySelector('.skip-link');
    if (skip) skip.textContent = currentLang === 'it' ? 'Vai al contenuto' : 'Skip to content';
    if (langBtn) {
      const current = langBtn.querySelector('.lang-current');
      const other = langBtn.querySelector('.lang-other');
      if (current) current.textContent = currentLang.toUpperCase();
      if (other) other.textContent = currentLang === 'it' ? 'EN' : 'IT';
      const label = currentLang === 'it' ? 'Passa a inglese' : 'Switch to Italian';
      langBtn.setAttribute('aria-label', label);
      langBtn.title = label;
    }
    if (themeBtn) {
      const label = currentLang === 'it' ? 'Cambia tema' : 'Change theme';
      themeBtn.setAttribute('aria-label', label);
      themeBtn.title = label;
    }
    updateNavToggleLabel();
  }

  function setLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'it';
    writeStorage(STORAGE_LANG, currentLang);
    htmlEl.setAttribute('lang', currentLang);

    applyTexts();
    updateChromeLabels();
    aggiornaContatori();
    renderSkills();
    renderProjects(currentFilter, currentLang);
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const next = currentLang === 'it' ? 'en' : 'it';
      setLang(next);
      showToast(next === 'it' ? 'Italiano' : 'English');
    });
  }

  /* ---------- Tema ---------- */

  let dark = readStorage(STORAGE_THEME);
  if (dark === null) dark = 'true';

  function applyTheme() {
    const isDark = dark === 'true';
    htmlEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#0a0a0a' : '#f2f1ec');
    if (themeBtn) {
      const label = currentLang === 'it' ? 'Cambia tema' : 'Change theme';
      themeBtn.setAttribute('aria-label', label);
      themeBtn.title = label;
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      dark = dark === 'true' ? 'false' : 'true';
      writeStorage(STORAGE_THEME, dark);
      applyTheme();
      showToast(t(dark === 'true' ? 'theme.dark' : 'theme.light'));
    });
  }

  /* ---------- Toast ---------- */

  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  /* ---------- Menu mobile ---------- */

  function closeNav() {
    if (!navToggle || !navLinks) return;
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
    updateNavToggleLabel();
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = !navLinks.classList.contains('open');
      navLinks.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-open', open);
      updateNavToggleLabel();
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        closeNav();
        navToggle.focus();
      }
    });

    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', (event) => {
        if (event.matches) closeNav();
      });
    }
  }

  /* ---------- Competenze ---------- */

  function randomizeSkills() {
    const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    ['mobile', 'fullstack'].forEach((group) => {
      SKILLS[group].forEach((skill) => {
        const range = Array.isArray(skill.range) ? skill.range : [skill.pct, skill.pct];
        skill.pct = randomInt(Number(range[0]) || 0, Number(range[1]) || 0);
      });
    });
  }

  function renderSkills() {
    const mobileList = document.getElementById('skillsMobileList');
    const fullstackList = document.getElementById('skillsFullstackList');
    const toolsList = document.getElementById('skillsToolsList');
    if (!mobileList || !fullstackList || !toolsList) return;

    const skillRow = (skill) => {
      const name = escapeHtml(skill.name);
      const pct = Math.max(0, Math.min(100, Number(skill.pct) || 0));
      return `
        <div class="skill-row">
          <div class="skill-meta">
            <span class="skill-name">${name}</span>
            <span class="skill-val">${pct}<span class="skill-unit">%</span></span>
          </div>
          <div class="skill-meter" role="img" aria-label="${name}: ${pct}%">
            <i class="skill-tick" style="left: 25%" aria-hidden="true"></i>
            <i class="skill-tick" style="left: 50%" aria-hidden="true"></i>
            <i class="skill-tick" style="left: 75%" aria-hidden="true"></i>
            <span class="skill-fill" style="width: ${pct}%"></span>
          </div>
        </div>`;
    };

    mobileList.innerHTML = SKILLS.mobile.map(skillRow).join('');
    fullstackList.innerHTML = SKILLS.fullstack.map(skillRow).join('');
    toolsList.innerHTML = SKILLS.tools.map((tool) => (
      `<div class="tool-row"><span>${escapeHtml(tool)}</span></div>`
    )).join('');
  }

  /* ---------- Progetti ---------- */

  const projectsGrid = document.getElementById('projectsGrid');
  const projectCount = document.getElementById('projectCount');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  let currentFilter = 'all';

  function categoryLabel(category) {
    if (category === 'mobile') return t('filter.mobile');
    if (category === 'web') return t('filter.web');
    return t('filter.all');
  }

  function updateProjectCount(count) {
    if (!projectCount) return;
    const shown = String(count).padStart(2, '0');
    const total = String(PROJECTS.length).padStart(2, '0');
    projectCount.textContent = `${shown} / ${total}`;
  }

  function renderProjects(filter = 'all', lang = currentLang) {
    if (!projectsGrid) return;
    currentFilter = filter;
    const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);
    projectsGrid.innerHTML = '';

    if (!filtered.length) {
      projectsGrid.innerHTML = `<p class="projects-empty">${escapeHtml(t('projects.empty'))}</p>`;
      updateProjectCount(0);
      return;
    }

    const rows = filtered.map((project) => {
      const index = PROJECTS.indexOf(project) + 1;
      const num = String(index).padStart(2, '0');
      const title = (project.title && (project.title[lang] || project.title.it || project.title.en)) || '';
      const desc = project.desc ? (project.desc[lang] || project.desc.it || project.desc.en || '') : '';
      const tech = Array.isArray(project.tech) ? project.tech : [];
      const link = typeof project.link === 'string' ? project.link.trim() : '';
      const hasLink = Boolean(link && link !== '#');

      const titleHtml = hasLink
        ? `<a href="${escapeHtml(link)}" target="_blank" rel="noopener">${escapeHtml(title)}</a>`
        : escapeHtml(title);
      const descHtml = desc ? `<p class="project-desc">${escapeHtml(desc)}</p>` : '';
      const techHtml = tech.length
        ? `<div class="project-tech">${tech.map((item) => `<span>${escapeHtml(item)}</span>`).join('')}</div>`
        : '';
      const linkHtml = hasLink
        ? `<a href="${escapeHtml(link)}" class="project-link" target="_blank" rel="noopener"><span>${escapeHtml(t('projects.cta'))}</span><svg viewBox="0 0 20 20" width="13" height="13" aria-hidden="true"><path d="M4 16 16 4M7 4h9v9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/></svg></a>`
        : '';
      const refPrefix = lang === 'it' ? 'rif.' : 'ref.';

      return `
        <article class="project-row">
          <div class="project-meta">
            <span class="project-num">P.${num}</span>
            <span class="project-cat">${escapeHtml(categoryLabel(project.category))}</span>
          </div>
          <div class="project-main">
            <h3 class="project-title">${titleHtml}</h3>
            ${descHtml}
            ${techHtml}
          </div>
          <div class="project-side">
            <span class="project-ref">${refPrefix} ${escapeHtml(project.id)}</span>
            ${linkHtml}
          </div>
        </article>`;
    });

    projectsGrid.innerHTML = rows.join('');
    updateProjectCount(filtered.length);
  }

  function setActiveFilter(selected) {
    filterBtns.forEach((btn) => {
      const active = btn === selected;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  const projectCategories = new Set(PROJECTS.map((project) => project.category));
  filterBtns.forEach((btn) => {
    const category = btn.getAttribute('data-filter') || 'all';
    btn.hidden = category !== 'all' && !projectCategories.has(category);
    btn.addEventListener('click', () => {
      setActiveFilter(btn);
      renderProjects(category, currentLang);
    });
  });

  const initialFilterBtn = filterBtns.find((btn) => !btn.hidden) || filterBtns[0];
  if (initialFilterBtn) {
    setActiveFilter(initialFilterBtn);
    currentFilter = initialFilterBtn.getAttribute('data-filter') || 'all';
  }

  /* ---------- Contatori ---------- */

  function aggiornaContatori() {
    const annoInizio = 2025;
    const anni = Math.max(1, new Date().getFullYear() - annoInizio);
    const elYears = document.getElementById('aboutYears');
    const elApps = document.getElementById('aboutApps');
    const elYearsLabel = document.getElementById('aboutYearsLabel');
    const aboutData = (I18N[currentLang] && I18N[currentLang].about) || {};

    if (elYears) elYears.textContent = String(anni);
    if (elApps) elApps.textContent = String(aboutData.apps || PROJECTS.length);
    if (elYearsLabel) {
      elYearsLabel.textContent = t(anni === 1 ? 'about.yearsLabel' : 'about.yearsLabelPlural');
    }
  }

  /* ---------- Quota, avanzamento e sezione attiva ---------- */

  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navAnchors = Array.from(document.querySelectorAll('.nav-link'));
  const scrollLine = document.getElementById('scrollLine');
  const quotaScale = document.getElementById('quotaScale');
  const quotaMark = document.getElementById('quotaMark');
  const quotaFig = document.getElementById('quotaFig');
  let scrollTicking = false;

  if (quotaScale) {
    const tickCount = 26;
    for (let i = 0; i < tickCount; i += 1) {
      const tick = document.createElement('i');
      if (i % 5 === 0) tick.className = 'is-major';
      tick.style.top = `${((i / (tickCount - 1)) * 100).toFixed(2)}%`;
      quotaScale.appendChild(tick);
    }
  }

  function updateScrollState() {
    scrollTicking = false;
    const doc = document.documentElement;
    const y = window.scrollY || doc.scrollTop || 0;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, y / max));

    if (scrollLine) scrollLine.style.transform = `scaleX(${progress.toFixed(4)})`;
    if (quotaMark) quotaMark.style.top = `${(progress * 100).toFixed(2)}%`;

    const marker = y + window.innerHeight * 0.35;
    let active = sections[0];
    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + y;
      if (top <= marker) active = section;
    });
    if (!active) return;

    const fig = active.getAttribute('data-fig') || '01';
    if (quotaFig && quotaFig.textContent !== fig) quotaFig.textContent = fig;

    navAnchors.forEach((anchor) => {
      const isActive = anchor.getAttribute('href') === `#${active.id}`;
      anchor.classList.toggle('is-active', isActive);
      if (isActive) anchor.setAttribute('aria-current', 'location');
      else anchor.removeAttribute('aria-current');
    });
  }

  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollState);
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);

  /* ---------- Comparsa delle tavole ---------- */

  const sheets = Array.from(document.querySelectorAll('.sheet'));

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    sheets.forEach((sheet) => observer.observe(sheet));
  } else {
    sheets.forEach((sheet) => sheet.classList.add('in-view'));
  }

  /* ---------- Avatar GitHub con fallback ---------- */

  const avatarTargets = Array.from(document.querySelectorAll('#brandLogo, #profilePhoto, #footerLogo'));

  function applyAvatar(src) {
    avatarTargets.forEach((img) => {
      img.dataset.fallbackApplied = '';
      img.src = src;
    });
  }

  avatarTargets.forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied === '1') return;
      img.dataset.fallbackApplied = '1';
      img.src = AVATAR_FALLBACK;
    });
  });

  if (avatarTargets.length && 'fetch' in window) {
    fetch('https://api.github.com/users/vincenzosco', {
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!data || !data.avatar_url) return;
        try {
          const url = new URL(data.avatar_url);
          url.searchParams.set('size', '440');
          applyAvatar(url.toString());
        } catch (error) {
          /* Si mantiene l'URL diretto già presente nel documento. */
        }
      })
      .catch(() => {});
  }

  /* ---------- Avvio ---------- */

  randomizeSkills();
  applyTheme();
  setLang(currentLang);
  requestScrollUpdate();
})();
