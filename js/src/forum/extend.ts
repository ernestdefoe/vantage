import Routes from 'flarum/common/extenders/Routes';

export default [
  // 🚨 The dashboard is its own chunk: nothing in it loads on other pages.
  new Routes().add('user.vantage', '/u/:username/stats', () => import('./components/StatsPage')),
];
