(function () {
  'use strict';

  function getStoredTheme() {
    return localStorage.getItem('adminuiux-theme') || document.documentElement.getAttribute('data-bs-theme') || 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('adminuiux-theme', theme);
    var icon = document.getElementById('demoThemeIcon');
    if (icon) {
      icon.className = theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars';
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(getStoredTheme());

    var toggleBtn = document.getElementById('demoThemeToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
      });
    }
  });
})();
