// Runs before the first paint so the page never flashes in the wrong colour or language.
try {
  var root = document.documentElement;
  if (localStorage.getItem('ap-theme') === 'light') {
    root.dataset.theme = 'light';
    document.querySelector('meta[name="theme-color"]').setAttribute('content', '#ffffff');
  }
  if (localStorage.getItem('ap-lang') === 'en') root.dataset.langPending = '';
} catch (e) {}
