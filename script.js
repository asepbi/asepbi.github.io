const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav-links');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Buka menu navigasi');
  nav.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const opening = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(opening));
  menuButton.setAttribute('aria-label', opening ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  nav.classList.toggle('is-open', opening);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
window.matchMedia('(min-width: 801px)').addEventListener('change', closeMenu);

if ('IntersectionObserver' in window) {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!motionPreference.matches) {
    document.documentElement.classList.add('js-motion');
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
    motionPreference.addEventListener('change', event => {
      if (event.matches) document.documentElement.classList.remove('js-motion');
    });
  }
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      nav.querySelectorAll('a').forEach(link => {
        if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));
}

const tabs = [...document.querySelectorAll('[data-filter]')];
function activateTab(tab) {
  tabs.forEach(button => {
    const selected = button === tab;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  document.querySelector('#experience-list').setAttribute('aria-labelledby', tab.id);
  document.querySelectorAll('[data-category]').forEach(row => {
    row.hidden = tab.dataset.filter !== 'all' && row.dataset.category !== tab.dataset.filter;
    if (!row.hidden) row.classList.add('is-visible');
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      tabs[next].focus();
      activateTab(tabs[next]);
    }
  });
});

const copyButton = document.querySelector('#copy-email');
copyButton.addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText('trawan@tutamail.com');
    status.textContent = 'Alamat email berhasil disalin.';
    copyButton.textContent = 'Email tersalin ✓';
    window.setTimeout(() => { copyButton.textContent = 'Salin email'; }, 2500);
  } catch {
    status.textContent = 'Salin email secara manual: trawan@tutamail.com';
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();

const componentContent = {
  hardware: {
    title: 'Hardware Repair',
    copy: 'Praktik rework solder pada komponen, pembersihan korosi, dan perbaikan sistem perangkat.',
    source: 'Pelatihan LKP SK’I Computer · 2025'
  },
  cooling: {
    title: 'Sistem Pendinginan PC',
    copy: 'Praktik memperbaiki sistem pendinginan PC sebagai bagian dari pelatihan teknisi komputer.',
    source: 'Pelatihan LKP SK’I Computer · 2025'
  },
  network: {
    title: 'Network Routing',
    copy: 'Keterampilan network routing melengkapi bekal hardware repair, PC troubleshooting, dan technical support.',
    source: 'Kompetensi IT yang tercantum pada CV'
  }
};
document.querySelectorAll('[data-component]').forEach(button => {
  button.addEventListener('click', () => {
    const content = componentContent[button.dataset.component];
    if (!content) return;
    document.querySelectorAll('[data-component]').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    document.querySelector('#component-title').textContent = content.title;
    document.querySelector('#component-copy').textContent = content.copy;
    document.querySelector('#component-source').textContent = content.source;
  });
});
