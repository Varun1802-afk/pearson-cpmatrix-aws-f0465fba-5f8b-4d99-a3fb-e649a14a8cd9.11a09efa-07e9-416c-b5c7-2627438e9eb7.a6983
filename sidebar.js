const menu = document.querySelector('#menu');
const mobile = window.matchMedia('(max-width:60rem)');
function showMenu(open) {
  document.body.classList.toggle('closed', !open);
  menu.setAttribute('aria-expanded', String(open));
}
showMenu(!mobile.matches);
mobile.addEventListener('change', () => showMenu(!mobile.matches));
menu.addEventListener('click', () => showMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.querySelector('.shade').addEventListener('click', () => showMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches) {
    showMenu(false);
    menu.focus();
  }
});

const destinations = new Map([...document.querySelectorAll('nav [data-view]')].map(button =>
  [button.dataset.view, button]
));
const extraTitles = new Map(Object.entries({
  'exam-guide': 'Exam guide',
  'id-policy': 'ID policy and requirements',
  'exam-options': 'Exam options',
  'pearson-account': 'Manage my Pearson account',
  'pearson-help': 'Pearson',
  'announcements': 'Announcements'
}));
document.querySelectorAll('.announcement-list article').forEach(article => {
  extraTitles.set(article.querySelector('.more').hash.slice(1),article.querySelector('h3').textContent);
});
const loader = document.querySelector('.page-loader');
const heading = document.getElementById('view-title');
const views = [...document.querySelectorAll('main')];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let swapTimer, finishTimer;

function renderPage(route, title, choice) {
  const records = route === 'exam-history' || route === 'certifications';
  const page = records ? 'exam-history' : route === 'dashboard' ? route : 'unfinished';
  if (records) showRecords(route);
  document.body.classList.toggle('history-open', page === 'exam-history');
  document.body.classList.toggle('unfinished-open', page === 'unfinished');
  views.forEach(view => {
    view.hidden = view.id !== page;
    view.inert = false;
    if (!view.hidden) view.scrollTop = 0;
  });
  heading.textContent = title;
  heading.title = title;
  document.title = title + ' | Certification account preview';
  destinations.forEach(item => item.setAttribute('aria-pressed', String(item === choice)));
  document.querySelectorAll('nav details').forEach(section => {
    if(page === 'dashboard') section.open = !section.querySelector('[data-view="certifications"]');
    else if(page === 'exam-history') section.open = section.contains(choice);
    else if(section.contains(choice)) section.open = true;
  });
  if (page !== 'unfinished') document.querySelector('#sidebar').scrollTop = 0;
  loader.classList.toggle('continuous',page === 'unfinished');
  if (page !== 'unfinished') {
    finishTimer = setTimeout(() => { loader.hidden = true; },reduceMotion.matches ? 0 : 270);
  }
}
function navigate(initial = false) {
  // Discard callbacks from any previous navigation, including browser back/forward.
  clearTimeout(swapTimer);
  clearTimeout(finishTimer);
  let route = location.hash.slice(1);
  if (!destinations.has(route) && !extraTitles.has(route)) route = 'dashboard';
  const choice = destinations.get(route);
  const title = choice ? choice.textContent.trim() : extraTitles.get(route);
  if (mobile.matches) showMenu(false);
  loader.hidden = false;
  loader.classList.remove('continuous');
  views.forEach(view => view.inert = true);
  if (initial || reduceMotion.matches) renderPage(route, title, choice);
  else swapTimer = setTimeout(() => renderPage(route, title, choice), 450);
}
destinations.forEach((button,route) => button.addEventListener('click', () => {
  if (location.hash === '#' + route) navigate();
  else location.hash = route;
}));
window.addEventListener('hashchange', () => navigate());
document.querySelector('.pearson').addEventListener('click', event => {
  event.currentTarget.classList.add('visited');
});
navigate(true);
