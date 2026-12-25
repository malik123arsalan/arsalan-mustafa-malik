try {
  if (localStorage.getItem('arsalan-theme') === 'dark') document.documentElement.dataset.theme = 'dark';
} catch { /* A blocked storage API leaves the default theme in place. */ }
document.documentElement.classList.add('js');
