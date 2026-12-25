(function () {
  'use strict';
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  const mobile = window.matchMedia('(max-width: 760px)');
  function closeMenu(restoreFocus = false) {
    menuButton.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    if (restoreFocus) menuButton.focus();
  }
  menuButton.hidden = false;
  nav.classList.add('enhanced');
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  mobile.addEventListener('change', () => closeMenu());

  const form = document.querySelector('#enquiry-form');
  if (!form || !window.FarmEnquiry) return;
  const product = document.querySelector('#product');
  const result = document.querySelector('#enquiry-result');
  const message = document.querySelector('#enquiry-message');
  const copy = document.querySelector('#copy-enquiry');
  const status = document.querySelector('#copy-status');
  const requested = new URLSearchParams(window.location.search).get('product');
  if ([...product.options].some(option => option.value === requested)) product.value = requested;
  const details = form.elements.details;
  const defaultPrompt = details.placeholder;
  function updatePrompt() {
    details.placeholder = product.selectedOptions[0].dataset.prompt || defaultPrompt;
  }
  updatePrompt();
  product.addEventListener('change', updatePrompt);

  function currentEnquiry() {
    return window.FarmEnquiry.formatEnquiry({
      product: product.value,
      location: form.elements.location.value,
      details: details.value
    });
  }

  form.addEventListener('input', () => {
    result.hidden = true;
    status.textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    window.location.assign(form.action + '?text=' + encodeURIComponent(currentEnquiry()));
  });
  copy.addEventListener('click', async () => {
    const text = currentEnquiry();
    try {
      await navigator.clipboard.writeText(text);
      if (text === currentEnquiry()) status.textContent = 'Enquiry copied.';
    } catch {
      if (text !== currentEnquiry()) return;
      message.value = text;
      result.hidden = false;
      message.focus();
      message.select();
      status.textContent = 'Please copy the selected text manually.';
    }
  });
  document.querySelector('#enquiry-fallback').hidden = true;
  document.querySelector('#composer-fields').hidden = false;
})();
