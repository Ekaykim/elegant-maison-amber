const header = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (header && nav) {
  header.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    header.setAttribute('aria-expanded', String(open));
    header.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    header.setAttribute('aria-expanded', 'false');
    header.textContent = '☰';
  }));
}
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  button.classList.add('active');
  document.querySelectorAll('.dish').forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
  });
}));
const dateInput = document.querySelector('#reserveDate');
if (dateInput) {
  const now = new Date();
  dateInput.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().split('T')[0];
}
const form = document.querySelector('#reservationForm');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const note = document.querySelector('#formMessage');
  note.textContent = `Thank you, ${data.get('name')}. Your request for ${data.get('guests')} on ${data.get('date')} at ${data.get('time')} is ready. This demo is not connected to a live booking service.`;
  note.style.color = '#737b58';
});
