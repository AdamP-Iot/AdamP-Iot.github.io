// Runs before the first paint so the page never flashes in the wrong theme or language.
try {
  var root = document.documentElement;
  var saved = localStorage.getItem('ap-theme');
  var theme = saved === 'light' || saved === 'dark' ? saved : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.dataset.theme = theme;
  if (theme === 'dark') document.querySelector('meta[name="theme-color"]').setAttribute('content', '#0e0e0f');
  if (localStorage.getItem('ap-lang') === 'en') root.dataset.langPending = '';
} catch (e) {}
