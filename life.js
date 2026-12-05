/* Full-screen slideshow for the photo diary.
   Clicking a page opens it in place instead of a new tab; arrows, space,
   click or swipe keys move through the 13 pages. Esc closes it. */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-diary]'));
  var box = document.getElementById('lightbox');
  if (!box || !links.length) return;

  var picture = box.querySelector('.lightbox-img');
  var counter = box.querySelector('.lightbox-count');
  var prevBtn = box.querySelector('.lightbox-prev');
  var nextBtn = box.querySelector('.lightbox-next');
  var closeBtn = box.querySelector('.lightbox-close');
  var total = links.length;
  var index = 0;
  var lastFocus = null;

  function show(i) {
    index = (i + total) % total;
    var thumb = links[index].querySelector('img');
    picture.src = links[index].getAttribute('href');
    picture.alt = thumb ? thumb.alt : '';
    counter.textContent = index + 1 + ' / ' + total;
  }

  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.hidden = false;
    document.body.classList.add('is-locked');
    window.requestAnimationFrame(function () {
      box.classList.add('is-open');
    });
    closeBtn.focus();
  }

  function close() {
    box.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    window.setTimeout(function () {
      box.hidden = true;
      picture.removeAttribute('src');
    }, 220);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      open(i);
    });
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', function () {
    show(index - 1);
  });
  nextBtn.addEventListener('click', function () {
    show(index + 1);
  });

  box.addEventListener('click', function (event) {
    if (event.target === picture) show(index + 1);
    else if (event.target === box) close();
  });

  document.addEventListener('keydown', function (event) {
    if (box.hidden) return;

    if (event.key === 'Escape') {
      close();
    } else if (event.key === 'ArrowRight' || event.key === ' ' || event.key === 'PageDown') {
      event.preventDefault();
      show(index + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      show(index - 1);
    }
  });
})();
