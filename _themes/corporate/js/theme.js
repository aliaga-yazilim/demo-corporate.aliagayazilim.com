/* Corporate theme 2.0 — progressive enhancement only (every feature works without this file):
   mobile navigation toggle, accessible gallery lightbox (<dialog>), click-to-load video facade. */
(function () {
  'use strict';

  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.hidden = false;
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  // Gallery lightbox
  document.querySelectorAll('[data-lightbox]').forEach(function (gallery) {
    if (typeof HTMLDialogElement !== 'function') return;
    var links = Array.prototype.slice.call(gallery.querySelectorAll('[data-lightbox-item]'));
    if (!links.length) return;
    var dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', gallery.closest('article') && document.querySelector('h1') ? document.querySelector('h1').textContent : 'Gallery');
    var img = document.createElement('img');
    img.alt = '';
    var caption = document.createElement('p');
    caption.setAttribute('aria-live', 'polite');
    function button(cls, label, text) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      b.setAttribute('aria-label', label);
      b.textContent = text;
      return b;
    }
    var close = button('lightbox__close', gallery.dataset.labelClose || 'Close', '×');
    var prev = button('lightbox__prev', gallery.dataset.labelPrev || 'Previous', '‹');
    var next = button('lightbox__next', gallery.dataset.labelNext || 'Next', '›');
    dialog.append(img, caption, close, prev, next);
    document.body.appendChild(dialog);
    var index = 0;
    var opener = null;

    function show(i) {
      index = (i + links.length) % links.length;
      var link = links[index];
      var thumb = link.querySelector('img');
      img.src = link.href;
      img.alt = thumb ? thumb.alt : '';
      caption.textContent = link.dataset.caption || img.alt || '';
      caption.textContent += ' (' + (index + 1) + '/' + links.length + ')';
    }

    links.forEach(function (link, i) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        opener = link;
        show(i);
        dialog.showModal();
        close.focus();
      });
    });
    close.addEventListener('click', function () { dialog.close(); });
    prev.addEventListener('click', function () { show(index - 1); });
    next.addEventListener('click', function () { show(index + 1); });
    prev.hidden = next.hidden = links.length < 2;
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
    dialog.addEventListener('close', function () { if (opener) opener.focus(); });
  });

  // Video facade: load the provider iframe only after a click
  document.querySelectorAll('.video-facade[data-embed]').forEach(function (facade) {
    facade.addEventListener('click', function (e) {
      var src = facade.dataset.embed;
      if (!src) return;
      e.preventDefault();
      var iframe = document.createElement('iframe');
      iframe.src = src + (src.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1';
      iframe.title = facade.dataset.title || 'Video';
      iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.loading = 'lazy';
      facade.replaceWith(iframe);
      iframe.focus();
    });
  });
})();
