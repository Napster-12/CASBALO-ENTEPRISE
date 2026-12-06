(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Reveal on scroll
  var items = document.querySelectorAll('.section h2, .card, .steps li, .why, .vm, .facts, .compliance, .quote-form');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  // Quote form → email or WhatsApp
  var EMAIL = 'xihlobocassy@gmail.com';
  var WHATSAPP = '27826137482';
  var form = document.getElementById('quote-form');
  var errorEl = document.getElementById('form-error');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var via = (e.submitter && e.submitter.dataset.via) || 'email';
    var data = new FormData(form);
    var missing = [];

    ['name', 'phone', 'livestock', 'quantity'].forEach(function (key) {
      var field = form.elements[key];
      var empty = !String(data.get(key) || '').trim();
      field.classList.toggle('invalid', empty);
      if (empty) missing.push(field.closest('label').firstChild.textContent.trim());
    });
    if (missing.length) {
      errorEl.textContent = 'Please fill in: ' + missing.join(', ') + '.';
      return;
    }
    errorEl.textContent = '';

    var lines = [
      'Quote request – Casbalo Enterprise',
      '',
      'Name: ' + data.get('name'),
      'Phone: ' + data.get('phone'),
      'Email: ' + (data.get('email') || '-'),
      'Livestock: ' + data.get('livestock'),
      'Quantity: ' + data.get('quantity'),
      'Delivery date: ' + (data.get('date') || '-'),
      'Details: ' + (data.get('details') || '-')
    ];
    var body = lines.join('\n');

    if (via === 'whatsapp') {
      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(body), '_blank', 'noopener');
    } else {
      var subject = 'Quote request: ' + data.get('livestock') + ' x' + data.get('quantity');
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    }
  });
})();
