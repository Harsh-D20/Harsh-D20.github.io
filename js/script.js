const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
const root = document.documentElement;

navToggle?.addEventListener('click', () => {
  const open = nav?.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(Boolean(open)));
});

// Close the phone menu after a link is used (e.g. #contact, which stays on the page).
nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

const ctaMenuToggle = document.querySelector('.cta-menu-toggle');
const ctaMenu = document.getElementById('cta-menu');

ctaMenuToggle?.addEventListener('click', () => {
  ctaMenu?.classList.toggle('open');
});

ctaMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    ctaMenu?.classList.remove('open');
  });
});

// Star chart (home page): each star opens its entry in .chart-notes, and only one entry is open at a time.
// Without JS the entries are still readable: each is a <details> element.
const chart = document.querySelector('.star-chart');

if (chart) {
  const stars = chart.querySelectorAll('.star');
  const entries = chart.querySelectorAll('.chart-item');
  const phone = window.matchMedia('(max-width: 800px)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const show = (id) => {
    entries.forEach(entry => {
      entry.open = entry.id === id;
    });
    stars.forEach(star => {
      star.setAttribute('aria-pressed', String(star.dataset.target === id));
    });
  };

  stars.forEach(star => {
    star.addEventListener('click', () => {
      show(star.dataset.target);
      // On phones the entry opens in the list below the chart, so bring it into view.
      if (phone.matches) {
        document.getElementById(star.dataset.target)?.scrollIntoView({
          block: 'nearest',
          behavior: reduceMotion.matches ? 'auto' : 'smooth',
        });
      }
    });
  });

  entries.forEach(entry => {
    entry.addEventListener('toggle', () => {
      if (entry.open) {
        show(entry.id);
      } else {
        // Closing the open entry in the phone list leaves no star selected.
        chart.querySelector(`.star[data-target="${entry.id}"]`)?.setAttribute('aria-pressed', 'false');
      }
    });
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

