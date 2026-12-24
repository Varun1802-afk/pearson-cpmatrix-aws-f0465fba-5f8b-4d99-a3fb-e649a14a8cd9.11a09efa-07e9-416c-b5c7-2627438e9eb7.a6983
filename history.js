// The two copies share their initial values and can be revised separately.
const sample = {
  grade: 'Fail', group: 'Foundational', name: 'AWS Certified Cloud Practitioner',
  code: 'CLF-C02', date: '2026-12-07', registration: '•••••6498',
  pdf: 'assets/exam-history-sample.pdf'
};
const exams = [{
  id: 1, grade: 'Pass', group: 'Foundational', name: 'AWS Certified AI Practitioner',
  code: 'AIF', date: '2026-12-23', expires: '2029-12-23', appointment: 'aif-c01', registration: '555755496', pdf: 'assets/AWS Certified AI Practitioner.pdf'
},
{
  id: 2, grade: 'Pass', group: 'Foundational', name: 'AWS Certified Cloud Practitioner',
  code: 'CLF', date: '2026-07-01', expires: '2029-07-01', appointment: 'clf-c02', registration: '540201997', pdf: 'assets/AWS Certified AI Practitioner.pdf'
}];
const certifications = [
  {
    id: 1, grade: 'Active', group: 'Foundational', name: 'AWS Certified AI Practitioner',
    code: 'AIF', date: '2026-12-23', expires: '2029-12-23', appointment: 'aif-c01'
  },
  {
    id: 2, grade: 'Active', group: 'Foundational', name: 'AWS Certified Cloud Practitioner',
    code: 'CLF', date: '2026-07-01', expires: '2029-07-01', appointment: 'clf-c02'
  }
];
const results = document.querySelector('#exam-results');
const query = document.querySelector('#find-exam');
const group = document.querySelector('#exam-group');
const perPage = document.querySelector('#count');
const examTemplate = document.querySelector('#exam-template');
const certTemplate = document.querySelector('#cert-template');
let showingCerts = false;
const paging = document.querySelectorAll('[data-page]');
const sorting = document.querySelectorAll('[data-key]');
const layouts = document.querySelectorAll('[data-mode]');
let page = 0, lastPage = 0, sortKey = '', direction = 1;

function resultCard(entry) {
  const template = showingCerts ? certTemplate : examTemplate;
  const card = template.content.firstElementChild.cloneNode(true);
  card.querySelectorAll('[data-label]').forEach(el => el.textContent = entry[el.dataset.label]);
  if (showingCerts) {
    const details = card.querySelector('a');
    details.href = 'pearson.html#' + entry.appointment;
    details.setAttribute('aria-label', 'View more about ' + entry.name + ' in a new tab');
    return card;
  }
  card.querySelector('.copy-label').textContent = 'Sample record ' + entry.id;
  const download = card.querySelector('.download-exam');
  download.href = entry.pdf;
  download.download = entry.code + '-sample-' + entry.id + '.pdf';
  download.title = 'Download sample PDF';
  download.setAttribute('aria-label', 'Download sample PDF for ' + entry.code + ', copy ' + entry.id);
  return card;
}
function displayExams() {
  const terms = query.value.trim().toLowerCase().split(/\s+/);
  const matches = (showingCerts ? certifications : exams).filter(entry => {
    const text = [entry.grade, entry.group, entry.name, entry.code, entry.date, entry.registration, entry.expires].join(' ').toLowerCase();
    return (!group.value || entry.group === group.value) && terms.every(t => text.includes(t));
  });
  if (sortKey) matches.sort((a, b) => direction * (a[sortKey].localeCompare(b[sortKey]) || a.id - b.id));
  const size = Number(perPage.value);
  lastPage = Math.max(0, Math.ceil(matches.length / size) - 1);
  page = Math.max(0, Math.min(lastPage, page));
  const first = page * size;
  const end = Math.min(first + size, matches.length);
  document.querySelector('#range').textContent = matches.length ? (first + 1) + '–' + end + ' / ' + matches.length : '0 / 0';
  paging.forEach(btn => btn.disabled = ['first', 'prev'].includes(btn.dataset.page) ? page === 0 : page === lastPage);
  document.querySelector('.no-results').hidden = matches.length > 0;
  results.replaceChildren(...matches.slice(first, end).map(resultCard));
}
function refreshExams() {
  page = 0;
  displayExams();
}
query.addEventListener('input', refreshExams);
group.addEventListener('change', refreshExams);
perPage.addEventListener('change', refreshExams);
document.querySelector('#reset-exams').addEventListener('click', () => {
  group.value = query.value = '';
  refreshExams();
  query.focus();
});
layouts.forEach(btn => btn.addEventListener('click', () => {
  layouts.forEach(el => el.setAttribute('aria-pressed', String(el === btn)));
  results.classList.toggle('list', btn.dataset.mode === 'list');
}));
sorting.forEach(btn => btn.addEventListener('click', () => {
  direction = sortKey === btn.dataset.key ? -direction : 1;
  sortKey = btn.dataset.key;
  sorting.forEach(el => {
    el.removeAttribute('data-direction');
    el.removeAttribute('aria-label');
  });
  btn.dataset.direction = direction === 1 ? 'ascending' : 'descending';
  btn.setAttribute('aria-label', btn.textContent + ', ' + btn.dataset.direction);
  refreshExams();
}));
paging.forEach(btn => btn.addEventListener('click', () => {
  page = { first: 0, prev: page - 1, next: page + 1, last: lastPage }[btn.dataset.page];
  displayExams();
}));

function showRecords(route) {
  showingCerts = route === 'certifications';
  const name = showingCerts ? 'Certification status' : 'Exam history';
  document.querySelector('#exam-history').setAttribute('aria-label', name);
  document.querySelector('#cert-guide').hidden = !showingCerts;
  document.querySelector('#exam-guide').hidden = showingCerts;
  query.setAttribute('aria-label', 'Search ' + name.toLowerCase());
  results.setAttribute('aria-label', showingCerts ? 'Certifications' : 'Exam results');
  const columns = showingCerts
    ? { name: 'Name', code: 'Name Abbreviation', group: 'Group Name', grade: 'Status', date: 'Active Date', expires: 'Expiration Date' }
    : { grade: 'Grade', name: 'Name', code: 'Code', date: 'Exam Date', registration: 'Registration Number', group: 'Group' };
  Object.entries(columns).forEach(([key, label], i) => {
    const button = sorting[i];
    button.dataset.key = key;
    button.textContent = label;
    button.removeAttribute('data-direction');
    button.removeAttribute('aria-label');
  });
  sortKey = query.value = group.value = '';
  refreshExams();
}
