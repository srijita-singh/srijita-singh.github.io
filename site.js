const root = document.documentElement;
const theme = document.querySelector('#theme');
const system = matchMedia('(prefers-color-scheme: dark)');
try {
  const saved = localStorage.getItem('colour-theme');
  if (['dark', 'light'].includes(saved)) root.dataset.theme = saved;
} catch {}
function updateThemeButton() {
  const dark = (root.dataset.theme || (system.matches ? 'dark' : 'light')) === 'dark';
  theme.textContent = dark ? 'Light theme' : 'Dark theme';
  theme.setAttribute('aria-label', 'Switch to ' + theme.textContent.toLowerCase());
}
theme.hidden = false;
updateThemeButton();
system.addEventListener('change', updateThemeButton);
theme.addEventListener('click', () => {
  root.dataset.theme = theme.textContent === 'Light theme' ? 'light' : 'dark';
  try { localStorage.setItem('colour-theme', root.dataset.theme); } catch {}
  updateThemeButton();
});
document.querySelector('.modelControls').hidden = false;
const resistance = document.querySelector('#res');
resistance.addEventListener('input', () => {
  document.querySelector('#r').value = resistance.value + ' kΩ';
  document.querySelector('#delay').value = Math.round(11 * Number(resistance.value));
});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('main section').forEach(section => observer.observe(section));
}
