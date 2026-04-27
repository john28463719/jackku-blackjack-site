export const JKRouter = {
  go(page) {
    location.hash = '#/' + page;
  },
  current() {
    const h = location.hash.replace(/^#\/?/, '') || 'home';
    return h.split('/')[0];
  },
  param() {
    const h = location.hash.replace(/^#\/?/, '');
    const parts = h.split('/');
    return parts[1] || null;
  },
  onChange(cb) {
    window.addEventListener('hashchange', cb);
  },
};
