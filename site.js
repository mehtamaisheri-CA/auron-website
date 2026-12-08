{
  // Mobile menu
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Dropdown menus
  const dds = [...document.querySelectorAll('.dd')];
  const closeAll = (except) => {
    for (const d of dds) if (d !== except) { d.classList.remove('open'); d.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); }
  };
  for (const d of dds) {
    const b = d.querySelector('.dd-btn');
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !d.classList.contains('open');
      closeAll(d);
      d.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.addEventListener('click', (e) => { if (!e.target.closest('.dd')) closeAll(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });

  // Current year in footer
  for (const el of document.querySelectorAll('[data-year]')) el.textContent = new Date().getFullYear();

  // Contact form (sends through Web3Forms: https://web3forms.com)
  const form = document.getElementById('contact-form');
  if (form) {
    const status = document.getElementById('form-status');
    const send = document.getElementById('cf-send');
    const email = 'hello@auronadvisors.com';
    const say = (text, kind) => { status.textContent = text; status.className = 'status ' + kind; };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const key = form.dataset.key || '';
      if (!key || key.startsWith('YOUR_')) {
        say('The form is not connected yet. Please email ' + email + ' and we will get back to you.', 'warn');
        return;
      }
      const data = Object.fromEntries(new FormData(form));
      if (data.botcheck) return;
      data.access_key = key;
      data.subject = 'New enquiry from auronadvisors.com';
      data.from_name = 'Auron Advisors website';
      send.disabled = true;
      send.textContent = 'Sending...';
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
        const out = await res.json();
        if (!out.success) throw new Error('not sent');
        form.reset();
        say('Thank you. Your message has reached us and we will reply within one business day.', 'ok');
      } catch (err) {
        say('Your message could not be sent. Please email ' + email + ' instead.', 'warn');
      } finally {
        send.disabled = false;
        send.textContent = 'Send message';
      }
    });
  }
}
