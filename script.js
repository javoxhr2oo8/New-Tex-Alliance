(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  /* ================= i18n ================= */
  const translations = {
    ru: {
      mainTitle: 'New Tex Alliance',
      heroText: 'Оборудование для пожарной и охранной безопасности',
      subtitle: 'Ваш надёжный поставщик противопожарного оборудования',
      callBtn: 'Узнать цены',
      catalog: 'Каталог',
      searchPh: 'Поиск по каталогу',
      catalogLoading: 'Загружаем каталог…',
      scrollHint: 'Каталог ниже',
      searchEmptyT: 'Ничего не найдено',
      searchEmptyS: 'Попробуйте другой запрос или позвоните нам — подберём нужное оборудование.',
      callNow: 'Позвонить',
      sideCtaTitle: 'Нужна консультация?',
      sideCtaText: 'Подберём оборудование под ваш объект и быстро рассчитаем цену.',
      sideMapTitle: 'Как добраться',
      sideMapRoute: 'Маршрут',
      sideMapBadge: 'Мы здесь',
      brandTag: 'Пожарная безопасность · с 2015',
      navCatalog: 'Каталог',
      navContacts: 'Контакты',
      navPrices: 'Цены',
      callUs: 'Звоните',
      askPrice: 'Узнать цену',
      statSince: 'год основания',
      statProducts: 'товаров в каталоге',
      statCats: 'категорий',

      catExtinguishers: 'Огнетушители',
      catHoses: 'Пожарные рукава',
      catFittings: 'Пожарные краны, гидранты и фитинги',
      sc4Title: 'Пожарные щиты и шкафы',
      sc5Title: 'Системы автоматического пожаротушения',
      sc6Title: 'Пожарная сигнализация',
      sc7Title: 'Рации и радиостанции',
      sc8Title: 'А также у нас есть',

      footerAbout: 'Надёжная защита для вашего дома и бизнеса. Качество, проверенное временем.',
      footerContacts: 'Контакты',
      footerHoursTitle: 'Режим работы',
      workDaysLabel: 'Пн – Пт',
      saturdayLabel: 'Суббота',
      sundayLabel: 'Воскресенье',
      dayOff: 'Выходной',
      footerRights: '© 2026 ООО «New Tex Alliance». Все права защищены.',

      faqTitle: 'Часто задаваемые вопросы',
      faq1q: 'Какой срок службы у огнетушителя?',
      faq1a: 'Срок службы огнетушителя — 10 лет. При этом техническое обслуживание и проверка давления нужны каждые 1–2 года. Следите за показаниями манометра.',
      faq2q: 'Нужна ли перезарядка огнетушителя?',
      faq2a: 'Да. Даже если огнетушитель не использовался, перезаряжать его нужно раз в 5 лет, а после каждого применения — обязательно. Мы перезаряжаем огнетушители на месте.',
      faq3q: 'Какой огнетушитель выбрать для автомобиля?',
      faq3a: 'Для легкового автомобиля подойдёт порошковый огнетушитель массой 1–2 кг: он компактный, тушит пожары классов A, B и C и легко помещается в салоне или багажнике.',
      faq4q: 'Есть ли доставка по Ташкенту?',
      faq4a: 'Да, мы доставляем по всему Ташкенту. Позвоните нам, и мы согласуем удобное время. Если товар есть на складе, доставим в день обращения.'
    },
    uz: {
      mainTitle: 'New Tex Alliance',
      heroText: "Yong'in va qo'riqlash xavfsizligi uskunalari",
      subtitle: "Yong'inga qarshi uskunalarning ishonchli yetkazib beruvchisi",
      callBtn: 'Narxlarni bilish',
      catalog: 'Katalog',
      searchPh: 'Katalogdan qidirish',
      catalogLoading: 'Katalog yuklanmoqda…',
      scrollHint: 'Katalog pastda',
      searchEmptyT: 'Hech narsa topilmadi',
      searchEmptyS: "Boshqa so'rovni sinab ko'ring yoki bizga qo'ng'iroq qiling — kerakli uskunani tanlab beramiz.",
      callNow: "Qo'ng'iroq qilish",
      sideCtaTitle: 'Maslahat kerakmi?',
      sideCtaText: "Obyektingizga mos uskunani tanlab, narxini tez hisoblab beramiz.",
      sideMapTitle: 'Qanday borish mumkin',
      sideMapRoute: 'Yo\'nalish',
      sideMapBadge: 'Biz shu yerda',
      brandTag: "Yong'in xavfsizligi · 2015-yildan",
      navCatalog: 'Katalog',
      navContacts: 'Aloqa',
      navPrices: 'Narxlar',
      callUs: "Qo'ng'iroq qiling",
      askPrice: 'Narxini bilish',
      statSince: 'tashkil topgan yil',
      statProducts: 'katalogdagi mahsulotlar',
      statCats: 'toifalar',

      catExtinguishers: "O't o'chirgichlar",
      catHoses: "Yong'in shlanglari",
      catFittings: "Yong'in kranlari, gidrantlar va fitinglar",
      sc4Title: "Yong'in shitlari va shkaflari",
      sc5Title: "Avtomatik yong'in o'chirish tizimlari",
      sc6Title: "Yong'in signalizatsiyasi",
      sc7Title: 'Ratsiyalar va radiostansiyalar',
      sc8Title: 'Shuningdek, bizda bor',

      footerAbout: "Uyingiz va biznesingiz uchun ishonchli himoya. Vaqt sinovidan o'tgan sifat.",
      footerContacts: 'Aloqa',
      footerHoursTitle: 'Ish vaqti',
      workDaysLabel: 'Du – Ju',
      saturdayLabel: 'Shanba',
      sundayLabel: 'Yakshanba',
      dayOff: 'Dam olish kuni',
      footerRights: '© 2026 «New Tex Alliance» MChJ. Barcha huquqlar himoyalangan.',

      faqTitle: "Ko'p so'raladigan savollar",
      faq1q: "O't o'chirgichning xizmat muddati qancha?",
      faq1a: "O't o'chirgichning xizmat muddati — 10 yil. Biroq har 1–2 yilda texnik xizmat ko'rsatish va bosimni tekshirish kerak. Manometr ko'rsatkichini kuzatib boring.",
      faq2q: "O't o'chirgichni qayta zaryadlash kerakmi?",
      faq2a: "Ha. Ishlatilmagan bo'lsa ham, har 5 yilda qayta zaryadlash kerak, har safar ishlatilgandan keyin esa — albatta. Biz joyida qayta zaryadlaymiz.",
      faq3q: "Avtomobil uchun qanday o't o'chirgich tanlash kerak?",
      faq3a: "Yengil avtomobil uchun 1–2 kg li kukunli o't o'chirgich mos keladi: u ixcham, A, B va C sinfidagi yong'inlarni o'chiradi hamda salon yoki yukxonaga oson joylashadi.",
      faq4q: "Toshkent bo'ylab yetkazib berish bormi?",
      faq4a: "Ha, butun Toshkent bo'ylab yetkazib beramiz. Bizga qo'ng'iroq qiling — qulay vaqtni kelishib olamiz. Tovar omborda bo'lsa, murojaat qilingan kuni yetkazamiz."
    },
    zh: {
      mainTitle: 'New Tex Alliance',
      heroText: '消防与安防设备',
      subtitle: '您值得信赖的消防设备供应商',
      callBtn: '查询价格',
      catalog: '产品目录',
      searchPh: '搜索产品',
      catalogLoading: '正在加载产品目录…',
      scrollHint: '向下查看产品目录',
      searchEmptyT: '未找到相关产品',
      searchEmptyS: '请尝试其他关键词，或致电我们为您选配设备。',
      callNow: '拨打电话',
      sideCtaTitle: '需要咨询吗？',
      sideCtaText: '我们将为您的项目选配设备并快速报价。',
      sideMapTitle: '如何到达',
      sideMapRoute: '路线',
      sideMapBadge: '我们在这里',
      brandTag: '消防安全 · 始于2015年',
      navCatalog: '产品目录',
      navContacts: '联系我们',
      navPrices: '价格',
      callUs: '致电',
      askPrice: '询价',
      statSince: '成立年份',
      statProducts: '款产品',
      statCats: '个品类',

      catExtinguishers: '灭火器',
      catHoses: '消防水带',
      catFittings: '消防阀门、消火栓和接头',
      sc4Title: '消防箱和消防柜',
      sc5Title: '自动灭火系统',
      sc6Title: '火灾报警系统',
      sc7Title: '对讲机和无线电台',
      sc8Title: '我们还提供',

      footerAbout: '为您的家庭和企业提供可靠保护，品质经得起时间考验。',
      footerContacts: '联系方式',
      footerHoursTitle: '营业时间',
      workDaysLabel: '周一至周五',
      saturdayLabel: '周六',
      sundayLabel: '周日',
      dayOff: '休息',
      footerRights: '© 2026 New Tex Alliance 有限责任公司。保留所有权利。',

      faqTitle: '常见问题',
      faq1q: '灭火器的使用寿命是多久？',
      faq1a: '灭火器的使用寿命为10年，但每1–2年需要进行一次维护和压力检查。请注意压力表读数。',
      faq2q: '灭火器需要重新充装吗？',
      faq2a: '需要。即使未使用，也应每5年充装一次；每次使用后必须充装。我们提供上门充装服务。',
      faq3q: '汽车应选择哪种灭火器？',
      faq3a: '建议私家车配备1–2公斤的干粉灭火器：体积小巧，可扑灭A、B、C类火灾，易于放在车内或后备箱。',
      faq4q: '塔什干市内可以送货吗？',
      faq4a: '可以，我们在塔什干全市送货。请致电与我们约定时间。如有现货，可当天送达。'
    },
    en: {
      mainTitle: 'New Tex Alliance',
      heroText: 'Fire and security equipment',
      subtitle: 'Your trusted supplier of fire protection equipment',
      callBtn: 'Get prices',
      catalog: 'Catalogue',
      searchPh: 'Search the catalogue',
      catalogLoading: 'Loading the catalogue…',
      searchEmptyT: 'Nothing found',
      searchEmptyS: "Try another search or give us a call — we'll find the right equipment for you.",
      scrollHint: 'Catalogue below',
      callNow: 'Call us',
      sideCtaTitle: 'Need advice?',
      sideCtaText: "We'll pick the right equipment for your site and quote a price fast.",
      sideMapTitle: 'How to get here',
      sideMapRoute: 'Route',
      sideMapBadge: "We're here",
      brandTag: 'Fire safety · since 2015',
      navCatalog: 'Catalogue',
      navContacts: 'Contacts',
      navPrices: 'Prices',
      callUs: 'Call',
      askPrice: 'Get a price',
      statSince: 'founded',
      statProducts: 'products',
      statCats: 'categories',

      catExtinguishers: 'Fire extinguishers',
      catHoses: 'Fire hoses',
      catFittings: 'Fire valves, hydrants and fittings',
      sc4Title: 'Fire boards and cabinets',
      sc5Title: 'Automatic fire suppression',
      sc6Title: 'Fire alarm systems',
      sc7Title: 'Two-way radios',
      sc8Title: 'We also offer',

      footerAbout: 'Reliable protection for your home and business. Quality proven over time.',
      footerContacts: 'Contacts',
      footerHoursTitle: 'Opening hours',
      workDaysLabel: 'Mon – Fri',
      saturdayLabel: 'Saturday',
      sundayLabel: 'Sunday',
      dayOff: 'Closed',
      footerRights: '© 2026 New Tex Alliance LLC. All rights reserved.',

      faqTitle: 'Frequently asked questions',
      faq1q: 'How long does a fire extinguisher last?',
      faq1a: 'An extinguisher lasts 10 years, but it should be serviced and its pressure checked every 1–2 years. Keep an eye on the gauge.',
      faq2q: 'Do extinguishers need recharging?',
      faq2a: 'Yes. Recharge every 5 years even if unused, and always after use. We offer on-site recharging.',
      faq3q: 'Which extinguisher is best for a car?',
      faq3a: 'For a private car, a 1–2 kg dry powder extinguisher is ideal: compact, covers classes A, B and C, and fits in the cabin or boot.',
      faq4q: 'Do you deliver in Tashkent?',
      faq4a: 'Yes, we deliver all over Tashkent. Call us to agree on a time. Items in stock can be delivered the same day.'
    }
  };


  const LANGS = {
    ru: { flag: 'https://flagcdn.com/w40/ru.png', label: 'RU', price: 'https://t.me/ntauz' },
    uz: { flag: 'https://flagcdn.com/w40/uz.png', label: 'UZ', price: 'https://t.me/ntauz' },
    zh: { flag: 'https://flagcdn.com/w40/cn.png', label: '中文', price: 'https://t.me/ntachina' },
    en: { flag: 'https://flagcdn.com/w40/gb.png', label: 'EN', price: 'https://t.me/ntauz' }
  };

  const dropdowns = document.querySelectorAll('.lang-dropdown');
  let currentLang = 'ru';

  function setLang(lang) {
    if (!LANGS[lang]) lang = 'ru';
    currentLang = lang;
    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const text = dict[el.dataset.i18n];
      if (text !== undefined && el.textContent !== text) el.textContent = text;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const text = dict[el.dataset.i18nPh];
      if (text) { el.placeholder = text; el.setAttribute('aria-label', text); }
    });
    root.lang = lang;
    document.querySelectorAll('.price-link').forEach(a => { a.href = LANGS[lang].price; });
    dropdowns.forEach(dd => {
      dd.querySelector('.current-lang-text').textContent = LANGS[lang].label;
      dd.querySelector('.current-flag').src = LANGS[lang].flag;
      dd.querySelectorAll('[data-lang]').forEach(o =>
        o.setAttribute('aria-selected', String(o.dataset.lang === lang)));
    });
    try { localStorage.setItem('nta-lang', lang); } catch (e) { /* private mode */ }
  }

  function closeDropdowns(except) {
    dropdowns.forEach(dd => {
      if (dd === except) return;
      dd.classList.remove('active');
      dd.querySelector('.lang-toggle').setAttribute('aria-expanded', 'false');
    });
  }

  dropdowns.forEach(dd => {
    const toggle = dd.querySelector('.lang-toggle');
    toggle.addEventListener('click', e => {
      e.stopPropagation();
      closeDropdowns(dd);
      const open = dd.classList.toggle('active');
      toggle.setAttribute('aria-expanded', String(open));
    });
    dd.querySelector('.lang-options').addEventListener('click', e => {
      const opt = e.target.closest('[data-lang]');
      if (!opt) return;
      setLang(opt.dataset.lang);
      closeDropdowns();
    });
  });
  document.addEventListener('click', () => closeDropdowns());
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDropdowns(); });

  let initialLang = 'ru';
  try { initialLang = localStorage.getItem('nta-lang') || 'ru'; } catch (e) { /* ignore */ }
  setLang(initialLang);

  /* ================= Hero stays pinned, catalog sheet slides over it ================= */
  const stickyNav = document.getElementById('stickyNav');
  const hero = document.querySelector('.hero');
  const sentinel = document.querySelector('.sheet-sentinel');
  const heroCoverListeners = [];

  // если hero выше экрана — сначала докручиваем его до низа, потом он «замирает»
  function pinHero() {
    if (hero) hero.style.top = Math.min(0, window.innerHeight - hero.offsetHeight) + 'px';
  }
  pinHero();
  window.addEventListener('resize', pinHero, { passive: true });

  // одна лёгкая проверка за кадр: надёжно работает и при резких прыжках по якорям
  if (sentinel) {
    let navShown = null, heroCovered = null, ticking = false;
    const update = () => {
      ticking = false;
      const top = sentinel.getBoundingClientRect().top;
      const show = top < 120;
      if (show !== navShown) {
        navShown = show;
        if (stickyNav) stickyNav.classList.toggle('visible', show);
        if (!show) closeDropdowns();
      }
      const covered = top <= 0;
      if (covered !== heroCovered) {
        heroCovered = covered;
        heroCoverListeners.forEach(fn => fn(covered));
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    // первый расчёт — после того как подпишутся слушатели анимации hero
    setTimeout(update, 0);
  }

  /* ================= Hero: animated embers (canvas) ================= */
  const canvas = document.getElementById('heroEmbers');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && hero && canvas.getContext && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    const COLORS = ['255,190,90', '255,140,50', '255,90,60', '255,220,140'];
    let w = 0, h = 0, dpr = 1, particles = [], raf = 0, last = 0, heroVisible = true;

    const spawn = (anyY) => ({
      x: Math.random() * w,
      y: anyY ? Math.random() * h : h + 10,
      r: Math.random() * 1.8 + 0.6,
      vy: Math.random() * 38 + 18,           // px per second, upward
      sway: Math.random() * 1.6 + 0.4,
      phase: Math.random() * Math.PI * 2,
      life: Math.random() * 0.5 + 0.5,
      c: COLORS[(Math.random() * COLORS.length) | 0]
    });

    function resize() {
      const rect = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, Math.max(35, w / 14)));
      particles = Array.from({ length: count }, () => spawn(true));
    }

    function frame(t) {
      const dt = Math.min((t - last) / 1000 || 0, 0.05);
      last = t;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.vy * dt;
        p.phase += dt * p.sway;
        const x = p.x + Math.sin(p.phase) * 14;
        const k = p.y / h;                       // 1 at bottom → 0 at top
        if (p.y < -10) { particles[i] = spawn(false); continue; }
        const a = Math.max(0, Math.min(1, k * 1.3)) * p.life;
        ctx.fillStyle = `rgba(${p.c},${a * 0.18})`;
        ctx.beginPath(); ctx.arc(x, p.y, p.r * 4, 0, 6.283); ctx.fill();
        ctx.fillStyle = `rgba(${p.c},${a})`;
        ctx.beginPath(); ctx.arc(x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }

    function sync() {
      const run = heroVisible && !document.hidden;
      if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
    }

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    }, { passive: true });
    document.addEventListener('visibilitychange', sync);
    heroCoverListeners.push(covered => {
      heroVisible = !covered;
      hero.classList.toggle('is-paused', covered);
      sync();
    });
    resize();
    sync();
  }

  /* ================= Catalog: built from products.json ================= */
  const ICON_ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const ICON_PHONE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>';
  const ICON_PHOTOS = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="14" height="14" rx="3"/><path d="M7 3h11a3 3 0 0 1 3 3v11"/></svg>';
  const PHONE = 'tel:+998977517886';
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
  const pad2 = n => String(n).padStart(2, '0');
  let keySeq = 0;

  // текст из JSON: строка (для всех языков) или { ru, uz, zh, en }; нет перевода — русский
  function tr(value) {
    if (value === undefined || value === null || value === '') return null;
    const key = 'cat' + (keySeq++);
    Object.keys(translations).forEach(l => {
      translations[l][key] = typeof value === 'object' ? (value[l] || value.ru || Object.values(value)[0] || '') : String(value);
    });
    return { key, ru: translations.ru[key] };
  }
  const tag = (name, cls, t) => t ? `<${name}${cls ? ` class="${cls}"` : ''} data-i18n="${t.key}">${esc(t.ru)}</${name}>` : '';

  function renderCard(item, i, total) {
    const title = tr(item.title);
    const label = title ? esc(title.ru) : '';
    const image = item.image || item.thumb || '';
    const thumb = item.thumb || image;
    const specs = (item.specs || []).map(s => {
      const l = tr(s.label), v = tr(s.value);
      return l || v ? `<div>${tag('dt', '', l)}${tag('dd', '', v)}</div>` : '';
    }).join('');
    const extra = (item.gallery || []).map(g => typeof g === 'string' ? { image: g, thumb: g } : g)
      .filter(g => g && (g.image || g.thumb));
    const photos = [{ full: image, thumb }].concat(extra.map(g => ({ full: g.image || g.thumb, thumb: g.thumb || g.image })));
    const multi = photos.length > 1;
    return `<article class="card">
          <button class="card-media${multi ? ' card-media--multi' : ''}" type="button" data-full="${esc(image)}"${multi ? ` data-photos="${esc(JSON.stringify(photos))}"` : ''} aria-label="${label}">
            <img src="${esc(thumb)}" alt="${label}" loading="lazy" decoding="async">${multi ? `
            <img class="card-media-alt" src="${esc(photos[1].thumb)}" alt="" loading="lazy" decoding="async">
            <span class="card-photos" aria-hidden="true">${ICON_PHOTOS}${photos.length}</span>` : ''}
            <span class="card-index" aria-hidden="true">${pad2(i + 1)}<small>/${pad2(total)}</small></span>
          </button>
          <div class="card-body">
            ${tag('p', 'card-kicker', tr(item.kicker))}
            ${tag('h3', '', title)}
            ${tag('p', 'card-desc', tr(item.desc))}
            ${specs ? `<dl class="spec-tiles">${specs}</dl>` : ''}
            ${tag('p', 'card-note', tr(item.note))}
            <div class="card-actions">
              <a class="card-cta price-link" href="https://t.me/ntauz" target="_blank" rel="noopener"><span data-i18n="askPrice">${esc(translations.ru.askPrice)}</span>${ICON_ARROW}</a>
              <a class="card-call" href="${PHONE}" aria-label="${esc(translations.ru.callUs)}">${ICON_PHONE}</a>
            </div>
          </div>
        </article>`;
  }

  function renderCatalog(data) {
    const list = (data && data.sections || []).filter(s => s && s.id && (s.items || []).length);
    const holder = document.getElementById('catalogSections');
    const chipsBox = document.getElementById('catChips');
    const linksBox = document.getElementById('catLinks');
    let total = 0;
    const secHtml = [], chipHtml = [], linkHtml = [];
    list.forEach((sec, si) => {
      const id = String(sec.id).replace(/[^\w-]/g, '-');
      const t = tr(sec.title) || { key: '', ru: id };
      const items = sec.items;
      total += items.length;
      const ti = t.key ? ` data-i18n="${t.key}"` : '';
      secHtml.push(`<section class="catalog-section" id="${id}" aria-labelledby="${id}-title">
      <div class="section-head">
        <h2 class="section-title" id="${id}-title"${ti}>${esc(t.ru)}</h2>
        <span class="section-count">${items.length}</span>
      </div>
      <div class="products-grid ${sec.layout === 'poster' ? 'grid--poster' : 'grid--photo'}">
        ${items.map((it, i) => renderCard(it, i, items.length)).join('\n        ')}
      </div>
    </section>`);
      chipHtml.push(`<a class="cat-chip" href="#${id}"${ti}>${esc(t.ru)}</a>`);
      linkHtml.push(`<li><a class="cat-link" href="#${id}"><span class="cat-link-num">${pad2(si + 1)}</span><span class="cat-link-text"${ti}>${esc(t.ru)}</span><b class="cat-link-count">${items.length}</b></a></li>`);
    });
    if (holder) holder.innerHTML = secHtml.join('\n');
    if (chipsBox) chipsBox.innerHTML = chipHtml.join('');
    if (linksBox) linksBox.innerHTML = linkHtml.join('');
    const sp = document.getElementById('statProducts');
    const sc = document.getElementById('statCats');
    if (sp) sp.textContent = total >= 10 ? Math.floor(total / 10) * 10 + '+' : String(total);
    if (sc) sc.textContent = String(list.length);
  }

  function catalogError() {
    const holder = document.getElementById('catalogSections');
    if (!holder) return;
    const local = location.protocol === 'file:';
    holder.innerHTML = `<div class="search-empty catalog-error">
          <p class="search-empty-title">${local ? 'Каталог не загрузился' : esc(translations.ru.searchEmptyT)}</p>
          <p class="search-empty-text">${local
            ? 'Браузер не даёт читать products.json, когда сайт открыт как файл. Откройте его через локальный сервер (например, Live Server в VS Code) или на хостинге.'
            : 'Не удалось загрузить products.json. Проверьте, что файл лежит рядом с index.html и в нём нет ошибки.'}</p>
          <a class="side-cta-btn side-cta-btn--call search-empty-btn" href="${PHONE}"><span data-i18n="callNow">${esc(translations.ru.callNow)}</span></a>
        </div>`;
  }

  /* ================= Mobile: category chips stay pinned under the header ================= */
  const catNav = document.querySelector('.cat-nav');
  const catTrack = catNav && catNav.querySelector('.cat-nav-track');
  let catNavTop = 0;
  function layoutCatNav() {
    if (!catNav || !catTrack) return;
    if (window.innerWidth >= 1100) {
      catNav.classList.remove('is-stuck');
      document.documentElement.style.scrollPaddingTop = '';
      return;
    }
    const navH = stickyNav ? stickyNav.offsetHeight : 0;
    // поиск уезжает под шапку, на экране остаётся только полоска категорий
    catNavTop = navH - catTrack.offsetTop;
    catNav.style.setProperty('--cat-nav-top', catNavTop + 'px');
    document.documentElement.style.scrollPaddingTop = (navH + catTrack.offsetHeight + 12) + 'px';
    checkCatNavStuck();
  }
  function checkCatNavStuck() {
    if (!catNav || window.innerWidth >= 1100) return;
    catNav.classList.toggle('is-stuck', catNav.getBoundingClientRect().top <= catNavTop + 0.5);
  }
  if (catNav) {
    let catTicking = false;
    window.addEventListener('scroll', () => {
      if (catTicking) return;
      catTicking = true;
      requestAnimationFrame(() => { catTicking = false; checkCatNavStuck(); });
    }, { passive: true });
    window.addEventListener('resize', layoutCatNav, { passive: true });
    layoutCatNav();
  }

  function initCatalog() {
    layoutCatNav();
    // русский текст карточек — чтобы поиск по-русски работал на любом языке
    document.querySelectorAll('.card').forEach(c => { c.dataset.ru = c.textContent.toLowerCase(); });

    /* ================= Reveal cards ================= */
    const cards = document.querySelectorAll('.card');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('IntersectionObserver' in window && !reduceMotion) {
      const revealObs = new IntersectionObserver(entries => {
        let i = 0;
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.style.transitionDelay = `${Math.min(i++, 4) * 60}ms`;
          el.classList.add('visible');
          el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
          revealObs.unobserve(el);
        });
      }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
      cards.forEach(c => { c.classList.add('reveal'); revealObs.observe(c); });
    }

    /* ================= Active category (chips on mobile, sidebar on desktop) ================= */
    const chips = document.querySelectorAll('.cat-chip, .cat-link');
    const sections = document.querySelectorAll('.catalog-section');
    if (chips.length && 'IntersectionObserver' in window) {
      const byId = {};
      chips.forEach(c => {
        const id = c.getAttribute('href').slice(1);
        (byId[id] = byId[id] || []).push(c);
      });
      const sectionObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting || !byId[e.target.id]) return;
          chips.forEach(c => c.classList.remove('is-active'));
          byId[e.target.id].forEach(chip => {
            chip.classList.add('is-active');
            const track = chip.closest('.cat-nav-track');
            if (track && track.scrollWidth > track.clientWidth) {
              track.scrollTo({ left: chip.offsetLeft - track.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' });
            }
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach(s => sectionObs.observe(s));
    }

  }

  fetch('products.json', { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => {
      renderCatalog(data);
      setLang(currentLang);
      initCatalog();
      // если открыли ссылку с #разделом — докручиваем к нему после отрисовки
      if (location.hash.length > 1) {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target) target.scrollIntoView();
      }
    })
    .catch(err => { console.warn('products.json:', err); catalogError(); });

  /* ================= Catalog search ================= */
  const searchInputs = document.querySelectorAll('.cat-search-input');
  if (searchInputs.length) {
    const emptyBox = document.querySelector('.search-empty');
    const catalogMain = document.querySelector('.catalog-main') || document.getElementById('catalog');
    const norm = t => t.toLowerCase().replace(/[ʻʼ’‘`]/g, "'").replace(/ё/g, 'е');
    let timer;

    function applySearch(raw) {
      const words = norm(raw.trim()).split(/\s+/).filter(Boolean);
      let total = 0;
      document.querySelectorAll('.catalog-section').forEach(sec => {
        let shown = 0;
        sec.querySelectorAll('.card').forEach(card => {
          const hay = norm(card.textContent + ' ' + (card.dataset.ru || ''));
          const ok = words.every(w => hay.includes(w));
          card.hidden = !ok;
          if (ok) { shown++; card.classList.add('visible'); }
        });
        sec.hidden = shown === 0;
        total += shown;
        const n = String(shown);
        const count = sec.querySelector('.section-count');
        if (count) count.textContent = n;
        document.querySelectorAll(`.cat-link[href="#${sec.id}"], .cat-chip[href="#${sec.id}"]`).forEach(l => {
          l.classList.toggle('is-empty', shown === 0);
          const b = l.querySelector('.cat-link-count');
          if (b) b.textContent = n;
        });
      });
      if (emptyBox) emptyBox.hidden = total !== 0;
      searchInputs.forEach(i => {
        const clear = i.parentElement.querySelector('.cat-search-clear');
        if (clear) clear.hidden = !raw;
      });
      // если каталог уже проскроллен ниже — поднимаем к началу результатов
      if (words.length && catalogMain) {
        const top = catalogMain.getBoundingClientRect().top;
        if (top < 0) window.scrollTo({ top: window.scrollY + top - 100, behavior: 'smooth' });
      }
    }

    searchInputs.forEach(input => {
      input.addEventListener('input', () => {
        searchInputs.forEach(o => { if (o !== input) o.value = input.value; });
        clearTimeout(timer);
        timer = setTimeout(() => applySearch(input.value), 120);
      });
      input.addEventListener('keydown', e => {
        if (e.key === 'Escape') { input.value = ''; input.dispatchEvent(new Event('input')); }
      });
      const clear = input.parentElement.querySelector('.cat-search-clear');
      if (clear) clear.addEventListener('click', () => {
        searchInputs.forEach(o => { o.value = ''; });
        applySearch('');
        input.focus();
      });
    });
  }

  /* ================= Lightbox ================= */
  const lb = document.getElementById('lightbox');
  if (lb && typeof lb.showModal === 'function') {
    const lbImg = lb.querySelector('.lb-img');
    const lbCaption = lb.querySelector('.lb-caption');
    // group: [{ full, preview, alt, title }]
    let group = [];
    let idx = 0;

    const show = i => {
      idx = (i + group.length) % group.length;
      const it = group[idx];
      lbImg.src = it.preview || it.full; // instant preview
      const full = new Image();
      full.onload = () => { if (group[idx] === it) lbImg.src = full.src; };
      full.src = it.full;
      lbImg.alt = it.alt;
      lbCaption.textContent = `${it.title ? it.title + ' · ' : ''}${idx + 1} / ${group.length}`;
      const multi = group.length > 1;
      lb.querySelector('.lb-prev').hidden = !multi;
      lb.querySelector('.lb-next').hidden = !multi;
    };

    const fromButton = btn => {
      const img = btn.querySelector('img');
      const h3 = btn.closest('.card').querySelector('h3');
      return { full: btn.dataset.full, preview: img.currentSrc || img.src, alt: img.alt, title: h3 ? h3.textContent : '' };
    };

    document.querySelector('main').addEventListener('click', e => {
      const btn = e.target.closest('.card-media');
      if (!btn) return;
      if (btn.dataset.photos) {
        // у товара несколько фото — листаем только их
        const base = fromButton(btn);
        group = JSON.parse(btn.dataset.photos).map(p => ({ full: p.full, preview: p.thumb, alt: base.alt, title: base.title }));
        show(0);
      } else {
        const btns = Array.from(btn.closest('.products-grid').querySelectorAll('.card-media')).filter(b => !b.closest('.card').hidden);
        group = btns.map(fromButton);
        show(btns.indexOf(btn));
      }
      lb.showModal();
      // фокус на само окно, а не на крестик — без лишней красной обводки
      lb.focus({ preventScroll: true });
      document.body.style.overflow = 'hidden';
    });

    lb.addEventListener('close', () => {
      document.body.style.overflow = '';
      lbImg.removeAttribute('src');
    });
    lb.querySelector('.lb-close').addEventListener('click', () => lb.close());
    lb.querySelector('.lb-prev').addEventListener('click', () => show(idx - 1));
    lb.querySelector('.lb-next').addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });

    let touchX = null;
    lb.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50 && group.length > 1) show(idx + (dx < 0 ? 1 : -1));
      touchX = null;
    }, { passive: true });
  }

  /* ================= FAQ (если секция включена) ================= */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const q = item.querySelector('.faq-question');
    const a = item.querySelector('.faq-answer');
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      faqItems.forEach(o => {
        o.classList.remove('open');
        const oa = o.querySelector('.faq-answer');
        if (oa) oa.style.maxHeight = '';
      });
      if (!wasOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
})();
