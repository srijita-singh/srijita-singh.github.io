'use strict';
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const themeButton = document.querySelector('#theme');
let preference;
try { preference = localStorage.getItem('colour-theme'); } catch {}
function applyTheme() {
  const selected = ['light','dark'].includes(preference) ? preference : systemTheme.matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = selected;
  themeButton.textContent = selected === 'dark' ? 'Light theme' : 'Dark theme';
  themeButton.setAttribute('aria-label','Switch to ' + themeButton.textContent.toLowerCase());
  document.querySelector('meta[name="theme-color"]').content = selected === 'dark' ? '#111016' : '#faf8f4';
  document.dispatchEvent(new Event('palettechange'));
}
themeButton.hidden = false;
themeButton.addEventListener('click', () => {
  preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('colour-theme',preference); } catch {}
  applyTheme();
});
systemTheme.addEventListener('change',applyTheme);
applyTheme();
