const exams = new Map([
  ['aif-c01', {
    name: 'AIF-C01: AWS Certified AI Practitioner',
    date: 'Wednesday, December 23, 2026',
    time: '1:00 PM',
    location: 'Positive Solutions',
    order: '••••-••••-1666',
    registration: '•••••9311'
  }],
  ['clf-c02', {
    name: 'CLF-C02: AWS Certified Cloud Practitioner',
    date: 'Monday, December 7, 2026',
    time: '11:30 AM',
    location: 'Matraex Coretech Private Limited',
    order: '••••-••••-8381',
    registration: '•••••6498'
  }]
]);

const title = document.querySelector('h1');
const rail = document.querySelector('.rail');
const expand = document.querySelector('#expand');
const wait = document.querySelector('#processing');
const important = document.querySelector('#important');
const accommodation = document.querySelector('#accommodation');
let timer;
let current;

function toggleRail(open) {
  rail.parentElement.classList.toggle('open', open);
  expand.setAttribute('aria-expanded', String(open));
}
expand.addEventListener('click', () => toggleRail(expand.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!rail.contains(event.target)) toggleRail(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleRail(false);
});
for (const dialog of [important, accommodation]) {
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
}
document.querySelector('#learn').addEventListener('click', () => important.showModal());
document.querySelector('#accommodation-link').addEventListener('click', () => accommodation.showModal());
document.querySelector('#sort-date').addEventListener('click', event => {
  const head = event.currentTarget.parentElement;
  const rows = document.querySelector('tbody');
  rows.append(rows.firstElementChild);
  head.setAttribute('aria-sort', head.getAttribute('aria-sort') === 'descending' ? 'ascending' : 'descending');
});

function render(route) {
  current = route;
  const exam = exams.get(route);
  const screen = exam ? 'detail' : route;
  const heading = { dashboard: 'Dashboard', history: 'Exam history', detail: 'Exam Appointment History' }[screen];
  document.title = 'Pearson VUE preview | ' + heading;
  title.textContent = heading;
  document.querySelectorAll('[data-screen]').forEach(el => el.hidden = el.dataset.screen !== screen);
  document.querySelector('#back-link').hidden = !exam;
  document.querySelector('#language').hidden = screen !== 'dashboard';
  rail.querySelector('[href="#history"]').classList.toggle('current', screen !== 'dashboard');
  if (exam) {
    document.querySelectorAll('[data-field]').forEach(el => el.textContent = exam[el.dataset.field]);
  }
  window.scrollTo(0, 0);
  title.focus({ preventScroll: true });
  if (exam) important.showModal();
}
function routeChanged() {
  clearTimeout(timer);
  document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
  toggleRail(false);
  const requested = location.hash.slice(1);
  const next = exams.has(requested) || requested === 'history' ? requested : 'dashboard';
  if (current === 'dashboard' && next === 'history') {
    wait.showModal();
    timer = setTimeout(() => {
      wait.close();
      render('history');
    }, 1300);
  } else {
    render(next);
  }
}
wait.addEventListener('cancel', () => {
  clearTimeout(timer);
  history.replaceState(null, '', '#dashboard');
  render('dashboard');
});
window.addEventListener('hashchange', routeChanged);
routeChanged();
