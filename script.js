/* D.T.E.A.M. Inc. — site behavior. No dependencies. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.main-nav');

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeNav();
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 920) closeNav();
    });
  }

  /* ---------- Photos: show a labeled placeholder until the file is added ---------- */
  document.querySelectorAll('.media img').forEach(function (img) {
    function markMissing() {
      var figure = img.closest('.media');
      if (!figure || figure.classList.contains('is-missing')) return;
      figure.classList.add('is-missing');
      if (!figure.querySelector('.media-note')) {
        var note = document.createElement('span');
        note.className = 'media-note';
        note.textContent = img.getAttribute('src');
        figure.appendChild(note);
      }
    }
    img.addEventListener('error', markMissing);
    if (img.complete && img.naturalWidth === 0) markMissing();
  });

  /* ---------- Scroll reveal ----------
     Content must never be left invisible. Anything already on screen shows at once,
     the observer handles the rest, and a load-time sweep catches any stragglers. */
  var revealables = document.querySelectorAll('.reveal');
  function revealAll() {
    revealables.forEach(function (el) { el.classList.add('visible'); });
  }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealAll();
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });

    revealables.forEach(function (el) {
      // Already in view on first paint? Show it now, don't wait for the observer.
      var box = el.getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) {
        el.classList.add('visible');
      } else {
        observer.observe(el);
      }
    });

    // Safety net: whatever happens, nothing stays hidden.
    window.addEventListener('load', function () { setTimeout(revealAll, 1200); });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Forms ----------
     Forms POST to FormSubmit, which emails delisa@nerdzworld.com. We do not block
     submission here — the browser validates, then the form posts for real. */
  document.querySelectorAll('form[action*="formsubmit"]').forEach(function (form) {
    form.addEventListener('submit', function () {
      var btn = form.querySelector('button[type="submit"]');
      if (btn && !btn.disabled) {
        btn.dataset.label = btn.textContent;
        btn.textContent = 'Sending…';
        btn.disabled = true;
        // Re-enable if the user comes back via the back button
        setTimeout(function () {
          btn.disabled = false;
          btn.textContent = btn.dataset.label;
        }, 8000);
      }
    });
  });

})();
