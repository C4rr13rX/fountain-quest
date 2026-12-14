'use strict';
const saved = localStorage.getItem('fountain_ext_theme') || 'dark';
document.body.setAttribute('data-theme', saved);
document.querySelectorAll('.tbtn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const t = btn.getAttribute('data-t') || 'dark';
    document.body.setAttribute('data-theme', t);
    localStorage.setItem('fountain_ext_theme', t);
  });
});
document.getElementById('searchForm').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const q = document.getElementById('q').value.trim();
  const url = q ? 'https://fountain.quest/search?q=' + encodeURIComponent(q) : 'https://fountain.quest/home';
  chrome.tabs.create({ url });
});
