const navToggle = document.querySelector('.nav-toggle');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
}

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    document.body.classList.remove('nav-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.site-nav a').forEach((link) => {
  const linkPage = link.getAttribute('href')?.split('#')[0];
  if (linkPage === currentPage) {
    link.setAttribute('aria-current', 'page');
  }
});

document.querySelectorAll('[data-contact-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`WayForward enquiry - ${data.get('interest') || 'General'}`);
    const body = encodeURIComponent([
      `Name: ${data.get('name') || ''}`,
      `Contact: ${data.get('contact') || ''}`,
      `Enquiry: ${data.get('interest') || ''}`,
      '',
      data.get('message') || ''
    ].join('\n'));
    window.location.href = `mailto:office@wayforward.co.in?subject=${subject}&body=${body}`;
  });
});
