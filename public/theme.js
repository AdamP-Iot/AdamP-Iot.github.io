// Runs before the first paint so the page never flashes in the wrong theme or language.
try {
  var root = document.documentElement;
  var saved = localStorage.getItem('ap-theme');
  // The hall starts at night; the switch in the header turns the lights on.
  var theme = saved === 'light' ? 'light' : 'dark';
  if (!/\/projekty\//.test(location.pathname)) root.dataset.inHall = '';
  root.dataset.theme = theme;
  if (theme === 'light') document.querySelector('meta[name="theme-color"]').setAttribute('content', '#f4f4f1');
  if (localStorage.getItem('ap-lang') === 'en') root.dataset.langPending = '';
} catch (e) {}
