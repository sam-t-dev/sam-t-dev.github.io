(function () {
  var d = document.documentElement, t;
  try { t = localStorage.getItem('st.theme'); } catch (e) {}
  if (t !== 'light' && t !== 'dark') t = 'dark';
  d.dataset.theme = t;
})();
