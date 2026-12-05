/* Slideshow modal for the photo diary.
   Clicking a page opens it in place instead of a new tab; arrows, space,
   click or swipe keys move through the 13 pages. Esc closes it.
   On phones and tablets the turn control lays a spread on its side. */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-diary]'));
  var box = document.getElementById('lightbox');
  if (!box || !links.length) return;

  var picture = box.querySelector('.lightbox-img');
  var counter = box.querySelector('.lightbox-count');
  var prevBtn = box.querySelector('.lightbox-prev');
  var nextBtn = box.querySelector('.lightbox-next');
  var closeBtn = box.querySelector('.lightbox-close');
  var dialog = box.querySelector('.lightbox-dialog');
  var turnBtn = box.querySelector('.lightbox-turn');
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

  function setTurn(on) {
    dialog.classList.toggle('is-turned', on);
    if (turnBtn) turnBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  function open(i) {
    setTurn(false);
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

  if (turnBtn) {
    turnBtn.addEventListener('click', function () {
      setTurn(!dialog.classList.contains('is-turned'));
    });
  }

  // A turned page only makes sense upright: drop it when the device
  // goes back to landscape, and re-fit the card as the viewport changes.
  window.addEventListener('resize', function () {
    if (dialog.classList.contains('is-turned') && window.innerWidth > window.innerHeight) {
      setTurn(false);
    }
  });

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
