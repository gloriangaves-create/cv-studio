/**
 * CV Studio — Modular Vanilla JS Application
 * Live Editor, 3 Print-Engineered A4 Templates, LocalStorage Persistence & JSON I/O
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'cv_studio_state_v1';

  const CV_HEADINGS = {
    ua: {
      summary: 'Професійний профіль',
      experience: 'Досвід роботи',
      projects: 'Вибрані проєкти',
      education: 'Освіта',
      skills: 'Ключові навички',
      languages: 'Мови',
      contact: 'Контакти',
      emailLabel: 'Email',
      phoneLabel: 'Телефон',
      locationLabel: 'Локація',
      linksLabel: 'Посилання',
      emptySheetTitle: 'Аркуш резюме порожній',
      emptySheetHint: 'Заповніть поля у редакторі ліворуч або завантажте готовий приклад (UA / EN).'
    },
    en: {
      summary: 'Executive Summary',
      experience: 'Work Experience',
      projects: 'Selected Projects',
      education: 'Education',
      skills: 'Core Skills',
      languages: 'Languages',
      contact: 'Contact',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      linksLabel: 'Links',
      emptySheetTitle: 'Your CV sheet is empty',
      emptySheetHint: 'Start filling in your details on the left or load a sample profile (UA / EN).'
    }
  };

  function createDemoProfileUA() {
    return {
      settings: {
        template: 'swiss',
        accent: 'navy',
        cvLang: 'ua',
        activeSection: 'personal'
      },
      personal: {
        fullName: 'Олександр Ковальчук',
        jobTitle: 'Senior Full-Stack Software Engineer',
        email: 'o.kovalchuk@proton.me',
        phone: '+380 67 450 28 19',
        location: 'Київ, Україна (Remote / Hybrid)',
        links: 'github.com/okovalchuk, linkedin.com/in/okovalchuk',
        summary: 'Інженер-програміст із понад 6 роками досвіду проєктування високонавантажених вебплатформ, платіжних сервісів та B2B SaaS-рішень. Спеціалізуюся на екосистемі TypeScript, Node.js, React та PostgreSQL. Поєдную системну архітектурну дисципліну з увагою до продуктових метрик, швидкодії інтерфейсів і надійності інфраструктури.'
      },
      experience: [
        {
          id: 'exp-1',
          company: 'FinCraft Systems',
          role: 'Senior Full-Stack Engineer',
          period: 'Березень 2023 — Дотепер',
          city: 'Київ / Дистанційно',
          bullets: 'Спроєктував ядро білінгового мікросервісу на Node.js та PostgreSQL, що обробляє понад 1.4 млн транзакцій щомісяця з доступністю 99.98%.\nОптимізував критичні SQL-запити та стратегію кешування Redis, скоротивши медіанну затримку API (p95) з 410 мс до 95 мс.\nОчолив міграцію клієнтського кабінету на модульну архітектуру React + TypeScript, зменшивши розмір основного бандла на 38%.\nНалаштував автоматизовані пайплайни якості коду, контрактного тестування та нульового простою деплойменту у GitHub Actions.'
        },
        {
          id: 'exp-2',
          company: 'NovaCloud Engineering',
          role: 'Middle / Senior Software Engineer',
          period: 'Червень 2020 — Лютий 2023',
          city: 'Львів / Київ',
          bullets: 'Розробив систему аналітики реального часу для 450+ корпоративних клієнтів із використанням WebSockets, ClickHouse та вебворкерів.\nСтворив внутрішню дизайн-систему з 35 доступних UI-компонентів (WCAG 2.1 AA), що прискорило випуск нових продуктових модулів на 25%.\nПроводив технічні рев’ю архітектурних рішень (RFC) та менторив команду з 4 молодших інженерів.'
        },
        {
          id: 'exp-3',
          company: 'Dnipro Digital Lab',
          role: 'Frontend / Full-Stack Developer',
          period: 'Вересень 2018 — Травень 2020',
          city: 'Київ',
          bullets: 'Розробляв клієнтські застосунки та REST API для логістичних і e-commerce платформ на базі JavaScript (ES6+), Express та MongoDB.\nВпровадив наскрізне E2E-тестування критичних користувацьких сценаріїв оформлення замовлень, знизивши кількість регресій у продакшені на 60%.'
        }
      ],
      education: [
        {
          id: 'edu-1',
          institution: 'НТУУ «КПІ ім. Ігоря Сікорського»',
          degree: 'Магістр з інженерії програмного забезпечення (ІПСА)',
          period: '2018 — 2020',
          details: 'Диплом із відзнакою. Дослідження розподілених обчислень та відмовостійких черг повідомлень.'
        },
        {
          id: 'edu-2',
          institution: 'НТУУ «КПІ ім. Ігоря Сікорського»',
          degree: 'Бакалавр комп’ютерних наук',
          period: '2014 — 2018',
          details: 'Факультет інформатики та обчислювальної техніки.'
        }
      ],
      projects: [
        {
          id: 'proj-1',
          name: 'LedgerPulse — Open-Source Аудит Транзакцій',
          meta: 'TypeScript · PostgreSQL · Docker · github.com/okovalchuk/ledgerpulse',
          description: 'Легковаговий рушій подвійного запису для фінтех-стартапів із підтримкою ідемпотентних вебхуків та криптографічної верифікації журналів (650+ зірок на GitHub).'
        },
        {
          id: 'proj-2',
          name: 'DocuFlow UA — Конструктор Технічної Документації',
          meta: 'Vanilla JS · Web Components · CSS Print Engine',
          description: 'Вебінструмент для швидкого формування специфікацій та звітів у форматі A4 PDF без серверної обробки даних.'
        }
      ],
      skills: [
        'TypeScript',
        'JavaScript (ES2024)',
        'Node.js',
        'React',
        'PostgreSQL',
        'Redis',
        'Docker',
        'REST & GraphQL API',
        'System Design',
        'CI/CD (GitHub Actions)',
        'AWS (ECS, RDS, S3)',
        'Automated Testing'
      ],
      languages: [
        { id: 'lang-1', name: 'Українська', level: 'Рідна' },
        { id: 'lang-2', name: 'Англійська', level: 'C1 (Просунутий)' },
        { id: 'lang-3', name: 'Німецька', level: 'B1 (Середній)' }
      ]
    };
  }

  function createDemoProfileEN() {
    return {
      settings: {
        template: 'swiss',
        accent: 'navy',
        cvLang: 'en',
        activeSection: 'personal'
      },
      personal: {
        fullName: 'Oleksandr Kovalchuk',
        jobTitle: 'Senior Full-Stack Software Engineer',
        email: 'o.kovalchuk@proton.me',
        phone: '+380 67 450 28 19',
        location: 'Kyiv, Ukraine (Remote)',
        links: 'github.com/okovalchuk, linkedin.com/in/okovalchuk',
        summary: 'Product-minded Senior Software Engineer with 6+ years of experience designing resilient web platforms, high-throughput billing services, and B2B SaaS applications. Deep expertise in TypeScript, Node.js, React, and PostgreSQL with a proven track record of improving API latency, system observability, and engineering velocity.'
      },
      experience: [
        {
          id: 'exp-en-1',
          company: 'FinCraft Systems',
          role: 'Senior Full-Stack Engineer',
          period: 'Mar 2023 — Present',
          city: 'Kyiv / Remote',
          bullets: 'Architected an idempotent subscription & billing microservice in Node.js and PostgreSQL processing 1.4M+ monthly transactions at 99.98% uptime.\nReduced p95 API latency from 410ms to 95ms through composite indexing, query plan tuning, and multi-tier Redis caching.\nLed frontend architecture migration to strict TypeScript + React modules, cutting main bundle weight by 38%.\nEstablished contract testing and zero-downtime deployment workflows via GitHub Actions and Docker.'
        },
        {
          id: 'exp-en-2',
          company: 'NovaCloud Engineering',
          role: 'Software Engineer',
          period: 'Jun 2020 — Feb 2023',
          city: 'Lviv / Kyiv',
          bullets: 'Built a real-time telemetry dashboard serving 450+ enterprise accounts using WebSockets, ClickHouse, and Web Workers.\nAuthored an accessible internal UI component library (WCAG 2.1 AA) of 35+ primitives, accelerating feature delivery by 25%.\nLed architectural RFC reviews and mentored 4 junior and mid-level engineers.'
        },
        {
          id: 'exp-en-3',
          company: 'Dnipro Digital Lab',
          role: 'Full-Stack Developer',
          period: 'Sep 2018 — May 2020',
          city: 'Kyiv',
          bullets: 'Delivered responsive web applications and RESTful APIs for logistics and e-commerce clients using JavaScript, Express, and MongoDB.\nIntroduced automated end-to-end checkout tests, reducing production regressions by 60%.'
        }
      ],
      education: [
        {
          id: 'edu-en-1',
          institution: 'Igor Sikorsky Kyiv Polytechnic Institute',
          degree: 'M.Sc. in Software Engineering (IASA)',
          period: '2018 — 2020',
          details: 'Graduated with Honors. Thesis on fault-tolerant distributed event pipelines.'
        },
        {
          id: 'edu-en-2',
          institution: 'Igor Sikorsky Kyiv Polytechnic Institute',
          degree: 'B.Sc. in Computer Science',
          period: '2014 — 2018',
          details: 'Faculty of Informatics and Computer Engineering.'
        }
      ],
      projects: [
        {
          id: 'proj-en-1',
          name: 'LedgerPulse — Double-Entry Accounting Engine',
          meta: 'TypeScript · PostgreSQL · Docker · github.com/okovalchuk/ledgerpulse',
          description: 'Open-source immutable ledger service with idempotent webhooks and cryptographic audit trail verification (650+ GitHub stars).'
        },
        {
          id: 'proj-en-2',
          name: 'DocuFlow — Client-Side Technical Spec Builder',
          meta: 'Vanilla JS · Web Components · Print CSS',
          description: 'Zero-backend A4 specification authoring tool producing crisp vector PDFs directly in the browser.'
        }
      ],
      skills: [
        'TypeScript',
        'JavaScript (ES2024)',
        'Node.js',
        'React',
        'PostgreSQL',
        'Redis',
        'Docker',
        'REST & GraphQL',
        'System Architecture',
        'GitHub Actions CI/CD',
        'AWS (ECS, RDS, S3)',
        'Playwright & Vitest'
      ],
      languages: [
        { id: 'lang-en-1', name: 'Ukrainian', level: 'Native' },
        { id: 'lang-en-2', name: 'English', level: 'C1 (Advanced)' },
        { id: 'lang-en-3', name: 'German', level: 'B1 (Intermediate)' }
      ]
    };
  }

  function createEmptyProfile(currentSettings) {
    return {
      settings: {
        template: (currentSettings && currentSettings.template) || 'swiss',
        accent: (currentSettings && currentSettings.accent) || 'navy',
        cvLang: (currentSettings && currentSettings.cvLang) || 'ua',
        activeSection: (currentSettings && currentSettings.activeSection) || 'personal'
      },
      personal: {
        fullName: '',
        jobTitle: '',
        email: '',
        phone: '',
        location: '',
        links: '',
        summary: ''
      },
      experience: [
        {
          id: generateId('exp'),
          company: '',
          role: '',
          period: '',
          city: '',
          bullets: ''
        }
      ],
      education: [
        {
          id: generateId('edu'),
          institution: '',
          degree: '',
          period: '',
          details: ''
        }
      ],
      projects: [],
      skills: [],
      languages: []
    };
  }

  function generateId(prefix) {
    return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function parseBullets(text) {
    if (!text) return [];
    return String(text)
      .split(/\r?\n/)
      .map(function (line) {
        return line.replace(/^[\s•\-–*]+/, '').trim();
      })
      .filter(Boolean);
  }

  function parseLinks(linksText) {
    if (!linksText) return [];
    return String(linksText)
      .split(/[,|•;]+/)
      .map(function (item) {
        return item.trim();
      })
      .filter(Boolean);
  }

  function formatHref(rawLink) {
    const clean = rawLink.trim();
    if (/^https?:\/\//i.test(clean) || /^mailto:/i.test(clean)) {
      return clean;
    }
    return 'https://' + clean;
  }

  function normalizeLoadedState(raw) {
    const fallback = createDemoProfileUA();
    if (!raw || typeof raw !== 'object') return fallback;

    const validTemplates = ['swiss', 'executive', 'sidebar'];
    const validAccents = ['navy', 'forest', 'charcoal', 'burgundy'];
    const validLangs = ['ua', 'en'];

    const settings = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
    const personal = raw.personal && typeof raw.personal === 'object' ? raw.personal : {};

    return {
      settings: {
        template: validTemplates.includes(settings.template) ? settings.template : 'swiss',
        accent: validAccents.includes(settings.accent) ? settings.accent : 'navy',
        cvLang: validLangs.includes(settings.cvLang) ? settings.cvLang : 'ua',
        activeSection: settings.activeSection || 'personal'
      },
      personal: {
        fullName: typeof personal.fullName === 'string' ? personal.fullName : '',
        jobTitle: typeof personal.jobTitle === 'string' ? personal.jobTitle : '',
        email: typeof personal.email === 'string' ? personal.email : '',
        phone: typeof personal.phone === 'string' ? personal.phone : '',
        location: typeof personal.location === 'string' ? personal.location : '',
        links: typeof personal.links === 'string' ? personal.links : '',
        summary: typeof personal.summary === 'string' ? personal.summary : ''
      },
      experience: Array.isArray(raw.experience)
        ? raw.experience.map(function (item) {
            return {
              id: item.id || generateId('exp'),
              company: String(item.company || ''),
              role: String(item.role || ''),
              period: String(item.period || ''),
              city: String(item.city || ''),
              bullets: String(item.bullets || '')
            };
          })
        : [],
      education: Array.isArray(raw.education)
        ? raw.education.map(function (item) {
            return {
              id: item.id || generateId('edu'),
              institution: String(item.institution || ''),
              degree: String(item.degree || ''),
              period: String(item.period || ''),
              details: String(item.details || '')
            };
          })
        : [],
      projects: Array.isArray(raw.projects)
        ? raw.projects.map(function (item) {
            return {
              id: item.id || generateId('proj'),
              name: String(item.name || ''),
              meta: String(item.meta || ''),
              description: String(item.description || '')
            };
          })
        : [],
      skills: Array.isArray(raw.skills)
        ? raw.skills.map(function (s) { return String(s || '').trim(); }).filter(Boolean)
        : [],
      languages: Array.isArray(raw.languages)
        ? raw.languages
            .map(function (l) {
              return {
                id: l.id || generateId('lang'),
                name: String(l.name || '').trim(),
                level: String(l.level || '').trim()
              };
            })
            .filter(function (l) { return Boolean(l.name); })
        : []
    };
  }

  /* ========================================================================
     DOM References
     ======================================================================== */

  const dom = {
    workspace: document.getElementById('studio-workspace'),
    saveStatusText: document.getElementById('save-status-text'),
    toast: document.getElementById('studio-toast'),

    btnImportJson: document.getElementById('btn-import-json'),
    inputImportJson: document.getElementById('input-import-json'),
    btnExportJson: document.getElementById('btn-export-json'),
    btnPrintPdf: document.getElementById('btn-print-pdf'),

    btnMobileEditor: document.getElementById('btn-mobile-editor'),
    btnMobilePreview: document.getElementById('btn-mobile-preview'),

    btnDemoUa: document.getElementById('btn-demo-ua'),
    btnDemoEn: document.getElementById('btn-demo-en'),
    btnClearForm: document.getElementById('btn-clear-form'),

    navTabs: [
      document.getElementById('nav-tab-personal'),
      document.getElementById('nav-tab-experience'),
      document.getElementById('nav-tab-education'),
      document.getElementById('nav-tab-projects'),
      document.getElementById('nav-tab-skills'),
      document.getElementById('nav-tab-all')
    ],
    sections: [
      document.getElementById('section-personal'),
      document.getElementById('section-experience'),
      document.getElementById('section-education'),
      document.getElementById('section-projects'),
      document.getElementById('section-skills')
    ],

    inputFullName: document.getElementById('input-full-name'),
    inputJobTitle: document.getElementById('input-job-title'),
    inputEmail: document.getElementById('input-email'),
    inputPhone: document.getElementById('input-phone'),
    inputLocation: document.getElementById('input-location'),
    inputLinks: document.getElementById('input-links'),
    inputSummary: document.getElementById('input-summary'),

    btnAddExperience: document.getElementById('btn-add-experience'),
    experienceList: document.getElementById('experience-list'),

    btnAddEducation: document.getElementById('btn-add-education'),
    educationList: document.getElementById('education-list'),

    btnAddProject: document.getElementById('btn-add-project'),
    projectsList: document.getElementById('projects-list'),

    inputNewSkill: document.getElementById('input-new-skill'),
    btnAddSkill: document.getElementById('btn-add-skill'),
    skillsList: document.getElementById('skills-list'),

    inputNewLangName: document.getElementById('input-new-lang-name'),
    selectNewLangLevel: document.getElementById('select-new-lang-level'),
    btnAddLanguage: document.getElementById('btn-add-language'),
    languagesList: document.getElementById('languages-list'),

    tplButtons: [
      document.getElementById('tpl-btn-swiss'),
      document.getElementById('tpl-btn-executive'),
      document.getElementById('tpl-btn-sidebar')
    ],
    swatches: [
      document.getElementById('swatch-navy'),
      document.getElementById('swatch-forest'),
      document.getElementById('swatch-charcoal'),
      document.getElementById('swatch-burgundy')
    ],
    langButtons: [
      document.getElementById('lang-btn-ua'),
      document.getElementById('lang-btn-en')
    ],

    a4Stage: document.getElementById('a4-stage'),
    a4ScaleContainer: document.getElementById('a4-scale-container'),
    cvSheet: document.getElementById('cv-sheet')
  };

  let state = loadInitialState();
  let toastTimer = null;

  function loadInitialState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return normalizeLoadedState(JSON.parse(saved));
      }
    } catch (err) {
      console.warn('Не вдалося прочитати збережений профіль із LocalStorage:', err);
    }
    return createDemoProfileUA();
  }

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      dom.saveStatusText.textContent = 'Збережено о ' + hh + ':' + mm;
    } catch (err) {
      dom.saveStatusText.textContent = 'Помилка автозбереження';
    }
  }

  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      dom.toast.classList.remove('is-visible');
    }, 2800);
  }

  /* ========================================================================
     Editor Form Synchronization
     ======================================================================== */

  function syncPersonalInputsFromState() {
    dom.inputFullName.value = state.personal.fullName;
    dom.inputJobTitle.value = state.personal.jobTitle;
    dom.inputEmail.value = state.personal.email;
    dom.inputPhone.value = state.personal.phone;
    dom.inputLocation.value = state.personal.location;
    dom.inputLinks.value = state.personal.links;
    dom.inputSummary.value = state.personal.summary;
  }

  function syncToolbarControlsFromState() {
    dom.tplButtons.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.template === state.settings.template);
    });
    dom.swatches.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.accent === state.settings.accent);
    });
    dom.langButtons.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.cvLang === state.settings.cvLang);
    });

    const activeKey = state.settings.activeSection || 'personal';
    dom.navTabs.forEach(function (tab) {
      tab.classList.toggle('is-active', tab.dataset.sectionTarget === activeKey);
    });
    dom.sections.forEach(function (sec) {
      const show = activeKey === 'all' || sec.dataset.sectionKey === activeKey;
      sec.classList.toggle('is-active', show);
    });
  }

  function renderEntryControls(listType, index, total) {
    const disableUp = index === 0 ? 'disabled' : '';
    const disableDown = index === total - 1 ? 'disabled' : '';
    return (
      '<div class="entry-controls">' +
        '<button type="button" class="btn btn-icon" data-action="move-up" data-list="' + listType + '" data-index="' + index + '" title="Перемістити вище" aria-label="Перемістити вище" ' + disableUp + '>↑</button>' +
        '<button type="button" class="btn btn-icon" data-action="move-down" data-list="' + listType + '" data-index="' + index + '" title="Перемістити нижче" aria-label="Перемістити нижче" ' + disableDown + '>↓</button>' +
        '<button type="button" class="btn btn-icon btn-danger-ghost" data-action="delete" data-list="' + listType + '" data-index="' + index + '" title="Видалити запис" aria-label="Видалити запис">✕</button>' +
      '</div>'
    );
  }

  function renderExperienceEditor() {
    if (!state.experience.length) {
      dom.experienceList.innerHTML = '<div class="empty-list-note">Ще немає записів про досвід роботи. Натисніть «+ Додати досвід».</div>';
      return;
    }

    dom.experienceList.innerHTML = state.experience
      .map(function (item, idx) {
        return (
          '<div class="entry-block" data-entry-id="' + escapeHtml(item.id) + '">' +
            '<div class="entry-topbar">' +
              '<span class="entry-index-label">Позиція #' + (idx + 1) + '</span>' +
              renderEntryControls('experience', idx, state.experience.length) +
            '</div>' +
            '<div class="field-grid">' +
              '<div class="form-field">' +
                '<label class="field-label">Компанія</label>' +
                '<input type="text" class="text-input" data-list="experience" data-index="' + idx + '" data-field="company" value="' + escapeHtml(item.company) + '" placeholder="Назва компанії">' +
              '</div>' +
              '<div class="form-field">' +
                '<label class="field-label">Посада</label>' +
                '<input type="text" class="text-input" data-list="experience" data-index="' + idx + '" data-field="role" value="' + escapeHtml(item.role) + '" placeholder="Senior Software Engineer">' +
              '</div>' +
              '<div class="form-field">' +
                '<label class="field-label">Період</label>' +
                '<input type="text" class="text-input" data-list="experience" data-index="' + idx + '" data-field="period" value="' + escapeHtml(item.period) + '" placeholder="2023 — Дотепер">' +
              '</div>' +
              '<div class="form-field">' +
                '<label class="field-label">Місто / Формат</label>' +
                '<input type="text" class="text-input" data-list="experience" data-index="' + idx + '" data-field="city" value="' + escapeHtml(item.city) + '" placeholder="Київ / Дистанційно">' +
              '</div>' +
              '<div class="form-field field-full">' +
                '<label class="field-label">Опис досягнень (кожен рядок — окремий пункт)</label>' +
                '<textarea class="textarea-input" rows="4" data-list="experience" data-index="' + idx + '" data-field="bullets" placeholder="Спроєктував сервіс...\nОптимізував продуктивність на 35%...">' + escapeHtml(item.bullets) + '</textarea>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderEducationEditor() {
    if (!state.education.length) {
      dom.educationList.innerHTML = '<div class="empty-list-note">Ще немає записів про освіту. Натисніть «+ Додати освіту».</div>';
      return;
    }

    dom.educationList.innerHTML = state.education
      .map(function (item, idx) {
        return (
          '<div class="entry-block" data-entry-id="' + escapeHtml(item.id) + '">' +
            '<div class="entry-topbar">' +
              '<span class="entry-index-label">Освіта #' + (idx + 1) + '</span>' +
              renderEntryControls('education', idx, state.education.length) +
            '</div>' +
            '<div class="field-grid">' +
              '<div class="form-field">' +
                '<label class="field-label">Навчальний заклад</label>' +
                '<input type="text" class="text-input" data-list="education" data-index="' + idx + '" data-field="institution" value="' + escapeHtml(item.institution) + '" placeholder="КПІ ім. Ігоря Сікорського">' +
              '</div>' +
              '<div class="form-field">' +
                '<label class="field-label">Ступінь / Спеціальність</label>' +
                '<input type="text" class="text-input" data-list="education" data-index="' + idx + '" data-field="degree" value="' + escapeHtml(item.degree) + '" placeholder="Магістр комп’ютерних наук">' +
              '</div>' +
              '<div class="form-field">' +
                '<label class="field-label">Період</label>' +
                '<input type="text" class="text-input" data-list="education" data-index="' + idx + '" data-field="period" value="' + escapeHtml(item.period) + '" placeholder="2018 — 2020">' +
              '</div>' +
              '<div class="form-field">' +
                '<label class="field-label">Деталі (необов’язково)</label>' +
                '<input type="text" class="text-input" data-list="education" data-index="' + idx + '" data-field="details" value="' + escapeHtml(item.details) + '" placeholder="Диплом із відзнакою">' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderProjectsEditor() {
    if (!state.projects.length) {
      dom.projectsList.innerHTML = '<div class="empty-list-note">Ще немає доданих проєктів. Натисніть «+ Додати проєкт».</div>';
      return;
    }

    dom.projectsList.innerHTML = state.projects
      .map(function (item, idx) {
        return (
          '<div class="entry-block" data-entry-id="' + escapeHtml(item.id) + '">' +
            '<div class="entry-topbar">' +
              '<span class="entry-index-label">Проєкт #' + (idx + 1) + '</span>' +
              renderEntryControls('projects', idx, state.projects.length) +
            '</div>' +
            '<div class="field-grid">' +
              '<div class="form-field">' +
                '<label class="field-label">Назва проєкту</label>' +
                '<input type="text" class="text-input" data-list="projects" data-index="' + idx + '" data-field="name" value="' + escapeHtml(item.name) + '" placeholder="LedgerPulse">' +
              '</div>' +
              '<div class="form-field">' +
                '<label class="field-label">Посилання / Стек технологій</label>' +
                '<input type="text" class="text-input" data-list="projects" data-index="' + idx + '" data-field="meta" value="' + escapeHtml(item.meta) + '" placeholder="TypeScript · PostgreSQL · github.com/...">' +
              '</div>' +
              '<div class="form-field field-full">' +
                '<label class="field-label">Опис проєкту</label>' +
                '<textarea class="textarea-input" rows="3" data-list="projects" data-index="' + idx + '" data-field="description" placeholder="Короткий опис архітектури, ролі та результату...">' + escapeHtml(item.description) + '</textarea>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderSkillsAndLanguagesEditor() {
    if (!state.skills.length) {
      dom.skillsList.innerHTML = '<span class="empty-list-note">Додайте ключові технології або навички вище.</span>';
    } else {
      dom.skillsList.innerHTML = state.skills
        .map(function (skill, idx) {
          return (
            '<span class="tag-chip">' +
              '<span>' + escapeHtml(skill) + '</span>' +
              '<button type="button" class="tag-remove-btn" data-remove-skill="' + idx + '" title="Видалити навичку" aria-label="Видалити ' + escapeHtml(skill) + '">×</button>' +
            '</span>'
          );
        })
        .join('');
    }

    if (!state.languages.length) {
      dom.languagesList.innerHTML = '<span class="empty-list-note">Додайте мови та рівень володіння.</span>';
    } else {
      dom.languagesList.innerHTML = state.languages
        .map(function (lang, idx) {
          return (
            '<span class="tag-chip">' +
              '<strong>' + escapeHtml(lang.name) + '</strong>' +
              (lang.level ? '<span class="tag-chip-sub">· ' + escapeHtml(lang.level) + '</span>' : '') +
              '<button type="button" class="tag-remove-btn" data-remove-lang="' + idx + '" title="Видалити мову" aria-label="Видалити ' + escapeHtml(lang.name) + '">×</button>' +
            '</span>'
          );
        })
        .join('');
    }
  }

  function renderFullEditor() {
    syncPersonalInputsFromState();
    syncToolbarControlsFromState();
    renderExperienceEditor();
    renderEducationEditor();
    renderProjectsEditor();
    renderSkillsAndLanguagesEditor();
  }

  /* ========================================================================
     A4 CV Preview Renderer (3 Distinct Print-Engineered Templates)
     ======================================================================== */

  function hasNonEmptyExperience() {
    return state.experience.filter(function (e) {
      return e.company.trim() || e.role.trim() || e.bullets.trim();
    });
  }

  function hasNonEmptyEducation() {
    return state.education.filter(function (e) {
      return e.institution.trim() || e.degree.trim() || e.details.trim();
    });
  }

  function hasNonEmptyProjects() {
    return state.projects.filter(function (p) {
      return p.name.trim() || p.meta.trim() || p.description.trim();
    });
  }

  function isEntireCvBlank() {
    const p = state.personal;
    const hasPersonal = Boolean(
      p.fullName.trim() ||
      p.jobTitle.trim() ||
      p.email.trim() ||
      p.phone.trim() ||
      p.location.trim() ||
      p.links.trim() ||
      p.summary.trim()
    );
    return (
      !hasPersonal &&
      !hasNonEmptyExperience().length &&
      !hasNonEmptyEducation().length &&
      !hasNonEmptyProjects().length &&
      !state.skills.length &&
      !state.languages.length
    );
  }

  function buildInlineContactItems(personal) {
    const items = [];
    if (personal.email.trim()) {
      const email = escapeHtml(personal.email.trim());
      items.push('<li class="cv-contact-item"><a href="mailto:' + email + '">' + email + '</a></li>');
    }
    if (personal.phone.trim()) {
      items.push('<li class="cv-contact-item">' + escapeHtml(personal.phone.trim()) + '</li>');
    }
    if (personal.location.trim()) {
      items.push('<li class="cv-contact-item">' + escapeHtml(personal.location.trim()) + '</li>');
    }
    parseLinks(personal.links).forEach(function (lnk) {
      const safeLabel = escapeHtml(lnk.replace(/^https?:\/\//i, ''));
      const safeHref = escapeHtml(formatHref(lnk));
      items.push('<li class="cv-contact-item"><a href="' + safeHref + '" target="_blank" rel="noopener noreferrer">' + safeLabel + '</a></li>');
    });
    return items.length ? '<ul class="cv-contact-list">' + items.join('') + '</ul>' : '';
  }

  function buildExperienceEntriesHtml(entries) {
    return entries
      .map(function (exp) {
        const bullets = parseBullets(exp.bullets);
        const titleParts = [];
        if (exp.role.trim()) titleParts.push(escapeHtml(exp.role.trim()));
        const subtitleParts = [];
        if (exp.company.trim()) subtitleParts.push('<strong>' + escapeHtml(exp.company.trim()) + '</strong>');
        if (exp.city.trim()) subtitleParts.push(escapeHtml(exp.city.trim()));

        return (
          '<div class="cv-entry">' +
            '<div class="cv-entry-header">' +
              '<div class="cv-entry-title">' + (titleParts.join(' ') || escapeHtml(exp.company.trim())) + '</div>' +
              (exp.period.trim() ? '<div class="cv-entry-meta">' + escapeHtml(exp.period.trim()) + '</div>' : '') +
            '</div>' +
            (titleParts.length && subtitleParts.length
              ? '<div class="cv-entry-subtitle">' + subtitleParts.join(' · ') + '</div>'
              : (!titleParts.length && exp.city.trim() ? '<div class="cv-entry-subtitle">' + escapeHtml(exp.city.trim()) + '</div>' : '')) +
            (bullets.length
              ? '<ul class="cv-bullets">' +
                  bullets.map(function (b) { return '<li>' + escapeHtml(b) + '</li>'; }).join('') +
                '</ul>'
              : '') +
          '</div>'
        );
      })
      .join('');
  }

  function buildProjectsEntriesHtml(projects) {
    return projects
      .map(function (proj) {
        const lines = parseBullets(proj.description);
        let descHtml = '';
        if (lines.length > 1) {
          descHtml =
            '<ul class="cv-bullets">' +
              lines.map(function (l) { return '<li>' + escapeHtml(l) + '</li>'; }).join('') +
            '</ul>';
        } else if (lines.length === 1) {
          descHtml = '<p class="cv-summary" style="margin-top:3pt;">' + escapeHtml(lines[0]) + '</p>';
        }

        return (
          '<div class="cv-entry">' +
            '<div class="cv-entry-header">' +
              '<div class="cv-entry-title">' + escapeHtml(proj.name.trim()) + '</div>' +
            '</div>' +
            (proj.meta.trim() ? '<div class="cv-entry-subtitle">' + escapeHtml(proj.meta.trim()) + '</div>' : '') +
            descHtml +
          '</div>'
        );
      })
      .join('');
  }

  function buildEducationEntriesHtml(education) {
    return education
      .map(function (edu) {
        return (
          '<div class="cv-entry">' +
            '<div class="cv-entry-header">' +
              '<div class="cv-entry-title">' + escapeHtml(edu.degree.trim() || edu.institution.trim()) + '</div>' +
              (edu.period.trim() ? '<div class="cv-entry-meta">' + escapeHtml(edu.period.trim()) + '</div>' : '') +
            '</div>' +
            (edu.degree.trim() && edu.institution.trim()
              ? '<div class="cv-entry-subtitle">' + escapeHtml(edu.institution.trim()) + '</div>'
              : '') +
            (edu.details.trim()
              ? '<p class="cv-summary" style="margin-top:2.5pt;font-size:8.75pt;">' + escapeHtml(edu.details.trim()) + '</p>'
              : '') +
          '</div>'
        );
      })
      .join('');
  }

  function renderSwissTemplate(t) {
    const p = state.personal;
    const exp = hasNonEmptyExperience();
    const edu = hasNonEmptyEducation();
    const proj = hasNonEmptyProjects();

    let html = '';

    html +=
      '<header class="cv-header">' +
        (p.fullName.trim() ? '<h2 class="cv-name">' + escapeHtml(p.fullName.trim()) + '</h2>' : '') +
        (p.jobTitle.trim() ? '<div class="cv-role">' + escapeHtml(p.jobTitle.trim()) + '</div>' : '') +
        buildInlineContactItems(p) +
      '</header>';

    if (p.summary.trim()) {
      html +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.summary) + '</h3>' +
          '<p class="cv-summary">' + escapeHtml(p.summary.trim()) + '</p>' +
        '</section>';
    }

    if (exp.length) {
      html +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.experience) + '</h3>' +
          buildExperienceEntriesHtml(exp) +
        '</section>';
    }

    if (proj.length) {
      html +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.projects) + '</h3>' +
          buildProjectsEntriesHtml(proj) +
        '</section>';
    }

    const hasRightCol = state.skills.length > 0 || state.languages.length > 0;
    if (edu.length && hasRightCol) {
      html += '<div class="cv-bottom-split">';
      html +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.education) + '</h3>' +
          buildEducationEntriesHtml(edu) +
        '</section>';

      html += '<div>';
      if (state.skills.length) {
        html +=
          '<section class="cv-section">' +
            '<h3 class="cv-section-title">' + escapeHtml(t.skills) + '</h3>' +
            '<div class="cv-skills-inline">' +
              state.skills.map(function (s) { return '<span class="cv-skill-pill">' + escapeHtml(s) + '</span>'; }).join('') +
            '</div>' +
          '</section>';
      }
      if (state.languages.length) {
        html +=
          '<section class="cv-section" style="' + (state.skills.length ? 'margin-top:11pt;' : '') + '">' +
            '<h3 class="cv-section-title">' + escapeHtml(t.languages) + '</h3>' +
            '<div class="cv-lang-grid">' +
              state.languages
                .map(function (l) {
                  return '<span><strong>' + escapeHtml(l.name) + '</strong>' + (l.level ? ' — ' + escapeHtml(l.level) : '') + '</span>';
                })
                .join('') +
            '</div>' +
          '</section>';
      }
      html += '</div></div>';
    } else {
      if (edu.length) {
        html +=
          '<section class="cv-section">' +
            '<h3 class="cv-section-title">' + escapeHtml(t.education) + '</h3>' +
            buildEducationEntriesHtml(edu) +
          '</section>';
      }
      if (state.skills.length) {
        html +=
          '<section class="cv-section">' +
            '<h3 class="cv-section-title">' + escapeHtml(t.skills) + '</h3>' +
            '<div class="cv-skills-inline">' +
              state.skills.map(function (s) { return '<span class="cv-skill-pill">' + escapeHtml(s) + '</span>'; }).join('') +
            '</div>' +
          '</section>';
      }
      if (state.languages.length) {
        html +=
          '<section class="cv-section">' +
            '<h3 class="cv-section-title">' + escapeHtml(t.languages) + '</h3>' +
            '<div class="cv-lang-grid">' +
              state.languages
                .map(function (l) {
                  return '<span><strong>' + escapeHtml(l.name) + '</strong>' + (l.level ? ' — ' + escapeHtml(l.level) : '') + '</span>';
                })
                .join('') +
            '</div>' +
          '</section>';
      }
    }

    return html;
  }

  function renderExecutiveTemplate(t) {
    const p = state.personal;
    const exp = hasNonEmptyExperience();
    const edu = hasNonEmptyEducation();
    const proj = hasNonEmptyProjects();

    let html = '';

    html +=
      '<header class="cv-header">' +
        (p.fullName.trim() ? '<h2 class="cv-name">' + escapeHtml(p.fullName.trim()) + '</h2>' : '') +
        (p.jobTitle.trim() ? '<div class="cv-role">' + escapeHtml(p.jobTitle.trim()) + '</div>' : '') +
        buildInlineContactItems(p) +
      '</header>';

    if (p.summary.trim()) {
      html +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.summary) + '</h3>' +
          '<p class="cv-summary">' + escapeHtml(p.summary.trim()) + '</p>' +
        '</section>';
    }

    if (exp.length) {
      html +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.experience) + '</h3>' +
          buildExperienceEntriesHtml(exp) +
        '</section>';
    }

    if (proj.length) {
      html +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.projects) + '</h3>' +
          buildProjectsEntriesHtml(proj) +
        '</section>';
    }

    if (edu.length) {
      html +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.education) + '</h3>' +
          buildEducationEntriesHtml(edu) +
        '</section>';
    }

    if (state.skills.length) {
      html +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.skills) + '</h3>' +
          '<p class="cv-skills-prose">' +
            state.skills.map(escapeHtml).join(' · ') +
          '</p>' +
        '</section>';
    }

    if (state.languages.length) {
      html +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.languages) + '</h3>' +
          '<p class="cv-lang-prose">' +
            state.languages
              .map(function (l) {
                return '<strong>' + escapeHtml(l.name) + '</strong>' + (l.level ? ' (' + escapeHtml(l.level) + ')' : '');
              })
              .join(' &nbsp;·&nbsp; ') +
          '</p>' +
        '</section>';
    }

    return html;
  }

  function renderSidebarTemplate(t) {
    const p = state.personal;
    const exp = hasNonEmptyExperience();
    const edu = hasNonEmptyEducation();
    const proj = hasNonEmptyProjects();
    const links = parseLinks(p.links);

    const contactRows = [];
    if (p.email.trim()) {
      const email = escapeHtml(p.email.trim());
      contactRows.push('<li><span class="cv-contact-label">' + escapeHtml(t.emailLabel) + '</span><a href="mailto:' + email + '">' + email + '</a></li>');
    }
    if (p.phone.trim()) {
      contactRows.push('<li><span class="cv-contact-label">' + escapeHtml(t.phoneLabel) + '</span>' + escapeHtml(p.phone.trim()) + '</li>');
    }
    if (p.location.trim()) {
      contactRows.push('<li><span class="cv-contact-label">' + escapeHtml(t.locationLabel) + '</span>' + escapeHtml(p.location.trim()) + '</li>');
    }
    if (links.length) {
      const renderedLinks = links
        .map(function (lnk) {
          const safeLabel = escapeHtml(lnk.replace(/^https?:\/\//i, ''));
          const safeHref = escapeHtml(formatHref(lnk));
          return '<div><a href="' + safeHref + '" target="_blank" rel="noopener noreferrer">' + safeLabel + '</a></div>';
        })
        .join('');
      contactRows.push('<li><span class="cv-contact-label">' + escapeHtml(t.linksLabel) + '</span>' + renderedLinks + '</li>');
    }

    let sidebarHtml = '<div class="cv-sidebar">';
    sidebarHtml +=
      '<div>' +
        (p.fullName.trim() ? '<h2 class="cv-name">' + escapeHtml(p.fullName.trim()) + '</h2>' : '') +
        (p.jobTitle.trim() ? '<div class="cv-role">' + escapeHtml(p.jobTitle.trim()) + '</div>' : '') +
      '</div>';

    if (contactRows.length) {
      sidebarHtml +=
        '<div>' +
          '<h3 class="cv-sidebar-section-title">' + escapeHtml(t.contact) + '</h3>' +
          '<ul class="cv-contact-stack">' + contactRows.join('') + '</ul>' +
        '</div>';
    }

    if (state.skills.length) {
      sidebarHtml +=
        '<div>' +
          '<h3 class="cv-sidebar-section-title">' + escapeHtml(t.skills) + '</h3>' +
          '<div class="cv-sidebar-tags">' +
            state.skills.map(function (s) { return '<span class="cv-sidebar-tag">' + escapeHtml(s) + '</span>'; }).join('') +
          '</div>' +
        '</div>';
    }

    if (state.languages.length) {
      sidebarHtml +=
        '<div>' +
          '<h3 class="cv-sidebar-section-title">' + escapeHtml(t.languages) + '</h3>' +
          '<ul class="cv-sidebar-langs">' +
            state.languages
              .map(function (l) {
                return (
                  '<li class="cv-sidebar-lang-item">' +
                    '<strong>' + escapeHtml(l.name) + '</strong>' +
                    (l.level ? '<span class="cv-sidebar-lang-level">' + escapeHtml(l.level) + '</span>' : '') +
                  '</li>'
                );
              })
              .join('') +
          '</ul>' +
        '</div>';
    }

    sidebarHtml += '</div>';

    let mainHtml = '<div class="cv-main-col">';
    if (p.summary.trim()) {
      mainHtml +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.summary) + '</h3>' +
          '<p class="cv-summary">' + escapeHtml(p.summary.trim()) + '</p>' +
        '</section>';
    }
    if (exp.length) {
      mainHtml +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.experience) + '</h3>' +
          buildExperienceEntriesHtml(exp) +
        '</section>';
    }
    if (proj.length) {
      mainHtml +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.projects) + '</h3>' +
          buildProjectsEntriesHtml(proj) +
        '</section>';
    }
    if (edu.length) {
      mainHtml +=
        '<section class="cv-section">' +
          '<h3 class="cv-section-title">' + escapeHtml(t.education) + '</h3>' +
          buildEducationEntriesHtml(edu) +
        '</section>';
    }
    mainHtml += '</div>';

    return sidebarHtml + mainHtml;
  }

  function renderCvSheet() {
    const tpl = state.settings.template;
    const accent = state.settings.accent;
    const lang = state.settings.cvLang;
    const t = CV_HEADINGS[lang] || CV_HEADINGS.ua;

    dom.cvSheet.dataset.template = tpl;
    dom.cvSheet.dataset.accent = accent;

    if (isEntireCvBlank()) {
      dom.cvSheet.innerHTML =
        '<div style="padding:36mm 24mm;text-align:center;color:#767A82;">' +
          '<h2 style="font-family:var(--font-serif);font-size:16pt;color:#18191C;margin:0 0 8pt 0;">' + escapeHtml(t.emptySheetTitle) + '</h2>' +
          '<p style="font-size:10pt;">' + escapeHtml(t.emptySheetHint) + '</p>' +
        '</div>';
      fitA4Preview();
      return;
    }

    if (tpl === 'executive') {
      dom.cvSheet.innerHTML = renderExecutiveTemplate(t);
    } else if (tpl === 'sidebar') {
      dom.cvSheet.innerHTML = renderSidebarTemplate(t);
    } else {
      dom.cvSheet.innerHTML = renderSwissTemplate(t);
    }

    fitA4Preview();
  }

  function fitA4Preview() {
    if (!dom.a4Stage || !dom.a4ScaleContainer || !dom.cvSheet) return;

    const stageStyle = window.getComputedStyle(dom.a4Stage);
    const padLeft = parseFloat(stageStyle.paddingLeft) || 0;
    const padRight = parseFloat(stageStyle.paddingRight) || 0;
    const availableWidth = dom.a4Stage.clientWidth - padLeft - padRight;
    const sheetWidth = dom.cvSheet.offsetWidth || 794;

    if (availableWidth > 0 && availableWidth < sheetWidth) {
      const scale = Math.max(0.38, availableWidth / sheetWidth);
      dom.a4ScaleContainer.style.transform = 'scale(' + scale.toFixed(4) + ')';
      dom.a4ScaleContainer.style.height = Math.ceil(dom.cvSheet.offsetHeight * scale) + 'px';
    } else {
      dom.a4ScaleContainer.style.transform = 'none';
      dom.a4ScaleContainer.style.height = 'auto';
    }
  }

  /* ========================================================================
     Event Listeners & User Interactions
     ======================================================================== */

  function bindPersonalInputs() {
    const map = [
      [dom.inputFullName, 'fullName'],
      [dom.inputJobTitle, 'jobTitle'],
      [dom.inputEmail, 'email'],
      [dom.inputPhone, 'phone'],
      [dom.inputLocation, 'location'],
      [dom.inputLinks, 'links'],
      [dom.inputSummary, 'summary']
    ];

    map.forEach(function (pair) {
      const el = pair[0];
      const key = pair[1];
      el.addEventListener('input', function () {
        state.personal[key] = el.value;
        renderCvSheet();
        persistState();
      });
    });
  }

  function bindDynamicListEvents(containerEl) {
    containerEl.addEventListener('input', function (e) {
      const target = e.target;
      const listName = target.dataset.list;
      const idx = parseInt(target.dataset.index, 10);
      const field = target.dataset.field;

      if (!listName || Number.isNaN(idx) || !field) return;
      if (!state[listName] || !state[listName][idx]) return;

      state[listName][idx][field] = target.value;
      renderCvSheet();
      persistState();
    });

    containerEl.addEventListener('click', function (e) {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;

      const action = btn.dataset.action;
      const listName = btn.dataset.list;
      const idx = parseInt(btn.dataset.index, 10);
      const arr = state[listName];
      if (!Array.isArray(arr) || Number.isNaN(idx)) return;

      if (action === 'delete') {
        arr.splice(idx, 1);
      } else if (action === 'move-up' && idx > 0) {
        const tmp = arr[idx - 1];
        arr[idx - 1] = arr[idx];
        arr[idx] = tmp;
      } else if (action === 'move-down' && idx < arr.length - 1) {
        const tmp = arr[idx + 1];
        arr[idx + 1] = arr[idx];
        arr[idx] = tmp;
      }

      if (listName === 'experience') renderExperienceEditor();
      if (listName === 'education') renderEducationEditor();
      if (listName === 'projects') renderProjectsEditor();

      renderCvSheet();
      persistState();
    });
  }

  function addSkillsFromInput() {
    const raw = dom.inputNewSkill.value.trim();
    if (!raw) return;

    const candidates = raw
      .split(',')
      .map(function (s) { return s.trim(); })
      .filter(Boolean);

    let added = 0;
    candidates.forEach(function (skill) {
      const exists = state.skills.some(function (existing) {
        return existing.toLowerCase() === skill.toLowerCase();
      });
      if (!exists) {
        state.skills.push(skill);
        added += 1;
      }
    });

    dom.inputNewSkill.value = '';
    if (added > 0) {
      renderSkillsAndLanguagesEditor();
      renderCvSheet();
      persistState();
    }
  }

  function addLanguageFromInput() {
    const name = dom.inputNewLangName.value.trim();
    const level = dom.selectNewLangLevel.value.trim();
    if (!name) return;

    state.languages.push({
      id: generateId('lang'),
      name: name,
      level: level
    });

    dom.inputNewLangName.value = '';
    renderSkillsAndLanguagesEditor();
    renderCvSheet();
    persistState();
  }

  function exportJsonProfile() {
    const slug = (state.personal.fullName || 'cv-studio-profile')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9а-яіїєґ\-_]/gi, '');
    const fileName = (slug || 'cv-profile') + '.json';

    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Профіль експортовано у ' + fileName);
  }

  function importJsonProfile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      try {
        const parsed = JSON.parse(String(ev.target.result));
        state = normalizeLoadedState(parsed);
        renderFullEditor();
        renderCvSheet();
        persistState();
        showToast('Профіль успішно імпортовано');
      } catch (err) {
        showToast('Помилка: некоректний формат JSON-файлу');
      }
    };
    reader.readAsText(file);
  }

  function triggerVectorPdfPrint() {
    const originalTitle = document.title;
    const candidateName = state.personal.fullName.trim();
    if (candidateName) {
      document.title = candidateName.replace(/\s+/g, '_') + '_CV';
    }

    dom.a4ScaleContainer.style.transform = 'none';
    dom.a4ScaleContainer.style.height = 'auto';

    window.print();

    setTimeout(function () {
      document.title = originalTitle;
      fitA4Preview();
    }, 350);
  }

  function bindAllControls() {
    bindPersonalInputs();
    bindDynamicListEvents(dom.experienceList);
    bindDynamicListEvents(dom.educationList);
    bindDynamicListEvents(dom.projectsList);

    /* Add Dynamic Entries */
    dom.btnAddExperience.addEventListener('click', function () {
      state.experience.unshift({
        id: generateId('exp'),
        company: '',
        role: '',
        period: '',
        city: '',
        bullets: ''
      });
      renderExperienceEditor();
      renderCvSheet();
      persistState();
    });

    dom.btnAddEducation.addEventListener('click', function () {
      state.education.push({
        id: generateId('edu'),
        institution: '',
        degree: '',
        period: '',
        details: ''
      });
      renderEducationEditor();
      renderCvSheet();
      persistState();
    });

    dom.btnAddProject.addEventListener('click', function () {
      state.projects.push({
        id: generateId('proj'),
        name: '',
        meta: '',
        description: ''
      });
      renderProjectsEditor();
      renderCvSheet();
      persistState();
    });

    /* Skills & Languages */
    dom.btnAddSkill.addEventListener('click', addSkillsFromInput);
    dom.inputNewSkill.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        addSkillsFromInput();
      }
    });

    dom.skillsList.addEventListener('click', function (e) {
      const btn = e.target.closest('button[data-remove-skill]');
      if (!btn) return;
      const idx = parseInt(btn.dataset.removeSkill, 10);
      if (!Number.isNaN(idx)) {
        state.skills.splice(idx, 1);
        renderSkillsAndLanguagesEditor();
        renderCvSheet();
        persistState();
      }
    });

    dom.btnAddLanguage.addEventListener('click', addLanguageFromInput);
    dom.inputNewLangName.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        addLanguageFromInput();
      }
    });

    dom.languagesList.addEventListener('click', function (e) {
      const btn = e.target.closest('button[data-remove-lang]');
      if (!btn) return;
      const idx = parseInt(btn.dataset.removeLang, 10);
      if (!Number.isNaN(idx)) {
        state.languages.splice(idx, 1);
        renderSkillsAndLanguagesEditor();
        renderCvSheet();
        persistState();
      }
    });

    /* Section Tabs */
    dom.navTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        state.settings.activeSection = tab.dataset.sectionTarget;
        syncToolbarControlsFromState();
        persistState();
      });
    });

    /* Template, Accent & CV Language */
    dom.tplButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.settings.template = btn.dataset.template;
        syncToolbarControlsFromState();
        renderCvSheet();
        persistState();
      });
    });

    dom.swatches.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.settings.accent = btn.dataset.accent;
        syncToolbarControlsFromState();
        renderCvSheet();
        persistState();
      });
    });

    dom.langButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.settings.cvLang = btn.dataset.cvLang;
        syncToolbarControlsFromState();
        renderCvSheet();
        persistState();
      });
    });

    /* Demo & Reset Profiles */
    dom.btnDemoUa.addEventListener('click', function () {
      const keepTemplate = state.settings.template;
      const keepAccent = state.settings.accent;
      const keepSection = state.settings.activeSection;
      state = createDemoProfileUA();
      state.settings.template = keepTemplate;
      state.settings.accent = keepAccent;
      state.settings.activeSection = keepSection;
      state.settings.cvLang = 'ua';
      renderFullEditor();
      renderCvSheet();
      persistState();
      showToast('Завантажено демонстраційний профіль (Українська)');
    });

    dom.btnDemoEn.addEventListener('click', function () {
      const keepTemplate = state.settings.template;
      const keepAccent = state.settings.accent;
      const keepSection = state.settings.activeSection;
      state = createDemoProfileEN();
      state.settings.template = keepTemplate;
      state.settings.accent = keepAccent;
      state.settings.activeSection = keepSection;
      state.settings.cvLang = 'en';
      renderFullEditor();
      renderCvSheet();
      persistState();
      showToast('Loaded sample profile (English)');
    });

    dom.btnClearForm.addEventListener('click', function () {
      if (!window.confirm('Очистити всі поля резюме? Незбережені у JSON дані буде замінено порожньою формою.')) {
        return;
      }
      state = createEmptyProfile(state.settings);
      renderFullEditor();
      renderCvSheet();
      persistState();
      showToast('Форму очищено');
    });

    /* JSON Import / Export & Print PDF */
    dom.btnExportJson.addEventListener('click', exportJsonProfile);
    dom.btnImportJson.addEventListener('click', function () {
      dom.inputImportJson.value = '';
      dom.inputImportJson.click();
    });
    dom.inputImportJson.addEventListener('change', function (e) {
      const file = e.target.files && e.target.files[0];
      if (file) importJsonProfile(file);
    });

    dom.btnPrintPdf.addEventListener('click', triggerVectorPdfPrint);

    /* Mobile Editor / Preview Switcher */
    dom.btnMobileEditor.addEventListener('click', function () {
      dom.workspace.dataset.mobileView = 'editor';
      dom.btnMobileEditor.classList.add('is-active');
      dom.btnMobilePreview.classList.remove('is-active');
    });

    dom.btnMobilePreview.addEventListener('click', function () {
      dom.workspace.dataset.mobileView = 'preview';
      dom.btnMobilePreview.classList.add('is-active');
      dom.btnMobileEditor.classList.remove('is-active');
      requestAnimationFrame(fitA4Preview);
    });

    window.addEventListener('resize', fitA4Preview);
    window.addEventListener('beforeprint', function () {
      dom.a4ScaleContainer.style.transform = 'none';
      dom.a4ScaleContainer.style.height = 'auto';
    });
    window.addEventListener('afterprint', fitA4Preview);
  }

  /* Initialize Application */
  renderFullEditor();
  renderCvSheet();
  bindAllControls();
})();
