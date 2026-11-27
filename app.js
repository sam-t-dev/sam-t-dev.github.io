(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');
  var menuBtn = document.getElementById('menu-btn');
  var menu = document.getElementById('menu');

  function theme() {
    return root.dataset.theme === 'light' ? 'light' : 'dark';
  }

  function setTheme(next) {
    root.dataset.theme = next;
    try { localStorage.setItem('st.theme', next); } catch (e) {}
    if (toggle) {
      toggle.setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setTheme(theme() === 'dark' ? 'light' : 'dark');
    });
    setTheme(theme());
  }

  function setMenu(open) {
    if (!menu || !menuBtn) return;
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      setMenu(!menu.classList.contains('open'));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.top')) setMenu(false);
    });
  }
})();
