document.querySelectorAll('*').forEach(el => {
  const style = window.getComputedStyle(el);
  if (style.filter && style.filter.includes('blur')) {
    el.style.setProperty('filter', 'none', 'important');
  }
  if (style.backdropFilter && style.backdropFilter.includes('blur')) {
    el.style.setProperty('backdrop-filter', 'none', 'important');
  }
});
