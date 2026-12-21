/* MBZ portfolio: progressive enhancement, fully bilingual, keyboard-friendly. */
(() => {
  'use strict';
  const root = document.documentElement;
  const nav = document.getElementById('site-nav');
  const menuButton = document.getElementById('menu-toggle');
  const langButton = document.getElementById('language-toggle');
  const langLabel = document.getElementById('language-label');
  const live = document.getElementById('status-message');
  const copyButton = document.getElementById('copy-email');
  const email = 'mbz1372@gmail.com';


  const initialTitle = document.title;
  const theme = document.querySelector('#theme');
  function setTheme(dark) {
    if (!theme) return;
    root.classList.toggle('dark', dark);
    theme.setAttribute('aria-pressed',String(dark));
  }
  let preference;
  try { preference = localStorage.getItem('mbz-theme'); } catch {}
  setTheme(preference ? preference === 'dark' : true);
  theme?.addEventListener('click', () => {
    setTheme(!root.classList.contains('dark'));
    try { localStorage.setItem('mbz-theme', root.classList.contains('dark') ? 'dark' : 'light'); } catch {}
  });
  const getSavedLanguage = () => {
    try { return localStorage.getItem('mbz-language') === 'fa' ? 'fa' : 'en'; }
    catch { return 'en'; }
  };
  const setSavedLanguage = lang => {
    try { localStorage.setItem('mbz-language', lang); } catch {}
  };
  const closeMenu = () => {
    nav?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', root.lang === 'fa' ? 'باز کردن منو' : 'Open navigation');
  };
  const applyLanguage = lang => {
    const current = lang === 'fa' ? 'fa' : 'en';
    root.lang = current;
    root.dir = current === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en][data-fa]').forEach(el => {
      const content = el.getAttribute('data-' + current);
      if (content !== null) el.textContent = content;
    });
    document.title = current === 'fa' ? document.body.dataset.title : initialTitle;
    theme?.setAttribute('aria-label',current === 'fa' ? 'حالت تاریک' : 'Dark mode');
    if (live) live.textContent = '';
    if (langLabel) langLabel.textContent = current === 'fa' ? 'EN' : 'فا';
    if (langButton) langButton.setAttribute('aria-label', current === 'fa' ? 'Switch to English' : 'تغییر زبان به فارسی');
    const pdf = document.getElementById('download');
    if (document.getElementById('word')) document.getElementById('word').href='/api/resume?file=MBZ-'+current+'.docx';
    if (pdf) pdf.href = '/api/resume?file=MBZ-' + current + '.pdf';
    if (rooms) updateCapacity();
    setSavedLanguage(current);
    closeMenu();
  };


  const rooms = document.querySelector('#rooms');
  function updateCapacity() {
    const fa = root.lang === 'fa';
    const number = value => Number(value).toLocaleString(root.lang);
    document.querySelector('#limit').value = number(rooms.value);
    let count = 0;
    for (const row of document.querySelectorAll('[data-rooms]')) {
      const flag = Number(row.dataset.rooms) <= rooms.valueAsNumber;
      if (flag) count++;
      row.classList.toggle('flag', flag);
      row.querySelector('b').textContent = number(row.dataset.rooms);
      row.querySelector('.action').textContent = flag ? (fa ? 'تماس' : 'Call') : (fa ? 'پایش' : 'Monitor');
    }
    document.querySelector('#calls').textContent = fa ? 'تعداد تماس‌ها برای امروز ' + number(count) : 'Calls today · ' + count;
  }
  rooms?.addEventListener('input', updateCapacity);
  const requested = new URLSearchParams(location.search).get('lang');
  applyLanguage(['en','fa'].includes(requested) ? requested : getSavedLanguage());
  langButton?.addEventListener('click', () => {
    applyLanguage(root.lang === 'fa' ? 'en' : 'fa');
    if (location.protocol.startsWith('http')) {
      const current = new URL(location.href);
      current.searchParams.set('lang',root.lang);
      history.replaceState(null,'',current);
    }
  });
  menuButton?.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? (root.lang === 'fa' ? 'بستن منو' : 'Close navigation') : (root.lang === 'fa' ? 'باز کردن منو' : 'Open navigation'));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', event => {
    if (nav && menuButton && !nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
  window.addEventListener('resize', () => { if (innerWidth > 900) closeMenu(); }, { passive: true });


  copyButton?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      live.textContent = root.lang === 'fa' ? 'کپی شد' : 'Copied';
    } catch { window.location.href = 'mailto:' + email; }
  });
})();
