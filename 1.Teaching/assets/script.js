(function () {
  const body = document.body;
  const key = 'teaching-theme';

  function applyTheme(theme) {
    if (theme === 'dark') body.classList.add('dark');
    else body.classList.remove('dark');
  }

  const saved = localStorage.getItem(key);
  if (saved) {
    applyTheme(saved);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  }

  const toggle = document.getElementById('themeToggle');
  function updateToggleLabel() {
    if (!toggle) return;
    const dark = body.classList.contains('dark');
    toggle.textContent = dark ? '☀️ Light Mode' : '🌙 Dark Mode';
    toggle.setAttribute('aria-pressed', String(dark));
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      const next = body.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(key, next);
      updateToggleLabel();
    });
  }
  updateToggleLabel();

  // Reveal animation
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((el) => obs.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }
})();