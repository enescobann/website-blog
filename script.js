document.addEventListener('DOMContentLoaded', function() {
  const faders = document.querySelectorAll('.fade-in');

  const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
  };

  const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, appearOptions);

  faders.forEach(fader => {
    appearOnScroll.observe(fader);
  });

  // Language Toggle Logic
  const langToggle = document.getElementById('lang-toggle');
  let currentLang = localStorage.getItem('preferredLang') || 'tr';

  function updateLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        if (el.tagName === 'TITLE') {
          document.title = translations[lang][key];
        } else {
          el.textContent = translations[lang][key];
        }
      }
    });

    langToggle.textContent = lang === 'tr' ? 'EN' : 'TR';
    localStorage.setItem('preferredLang', lang);
    currentLang = lang;
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const nextLang = currentLang === 'tr' ? 'en' : 'tr';
      updateLanguage(nextLang);
    });

    // Initialize with preferred language
    updateLanguage(currentLang);
  }
});
