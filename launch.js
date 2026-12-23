// Milliseconds from opening the new tab. The connection is visual only.
const loading = document.querySelector('#loading');
const connection = document.querySelector('#connection');
const processing = document.querySelector('#processing');
const panel = connection.querySelector('.card');

function showDashboard() {
  location.replace('pearson.html');
}
panel.querySelector('a').addEventListener('click', event => {
  event.preventDefault();
  showDashboard();
});

setTimeout(() => {
  document.title = 'Connecting | Certification account preview';
  loading.hidden = true;
  connection.hidden = false;
}, 3200);
setTimeout(() => { panel.hidden = false; }, 3500);
setTimeout(() => { connection.querySelector('.page-loader').hidden = true; }, 4250);
setTimeout(() => {
  document.title = 'Processing. Please wait... | Preview';
  connection.hidden = true;
  processing.hidden = false;
}, 4500);
setTimeout(() => { processing.hidden = true; }, 6150);
setTimeout(showDashboard, 6500);
