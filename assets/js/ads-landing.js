/* Consultation landing helpers. Phone number lives in the HTML so it stays easy to swap. */
(function () {
  var jump = document.querySelectorAll('[data-lp-jump]');
  jump.forEach(function (el) {
    el.addEventListener('click', function (e) {
      var target = document.getElementById('consult-form');
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var frame = target.querySelector('iframe');
      if (frame) frame.focus();
    });
  });

  // GoHighLevel hides the embed until its script finishes. If that handshake
  // stalls, show the iframe so the consultation form is still usable.
  var form = document.querySelector('.lp-form-frame');
  if (form) {
    window.setTimeout(function () {
      var hidden = form.getAttribute('data-initial-iframe-hidden') === 'true' ||
        (form.style && (form.style.visibility === 'hidden' || form.style.opacity === '0'));
      if (!hidden) return;
      form.style.opacity = '1';
      form.style.visibility = 'visible';
      form.style.pointerEvents = 'auto';
      form.style.position = 'static';
      form.style.left = 'auto';
      form.removeAttribute('data-initial-iframe-hidden');
    }, 4000);
  }
})();
