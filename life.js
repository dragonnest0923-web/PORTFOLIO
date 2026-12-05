/* Slideshow modal for the photo diary.
   Clicking a page opens it in place instead of a new tab; arrows, space,
   click or swipe keys move through the 13 pages. Esc closes it.
   On phones and tablets the turn control lays a spread on its side.
   Asking for a page past the last one fades in an end card. */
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
  var endCard = box.querySelector('.lightbox-end');
  var endCount = box.querySelector('.lightbox-end-count');
  var restartBtn = box.querySelector('.lightbox-end-restart');
  var dismissBtn = box.querySelector('.lightbox-end-dismiss');
  var total = links.length;
  var index = 0;
  var lastFocus = null;
  var endTimer = 0;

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

  function endOpen() {
    return !!endCard && !endCard.hidden;
  }

  function showEnd() {
    if (!endCard) return;
    window.clearTimeout(endTimer);
    if (endCount) endCount.textContent = 'The end \u00b7 ' + total + ' of ' + total;
    endCard.hidden = false;
    window.requestAnimationFrame(function () {
      endCard.classList.add('is-open');
    });
  }

  function hideEnd() {
    if (!endOpen()) return;
    endCard.classList.remove('is-open');
    // Long enough for the water to drain and the overlay to fade.
    endTimer = window.setTimeout(function () {
      endCard.hidden = true;
    }, 720);
  }

  // A page past the last one ends the show instead of wrapping round.
  function step(delta) {
    if (delta > 0 && index + delta >= total) {
      showEnd();
      return;
    }
    hideEnd();
    show(index + delta);
  }

  function open(i) {
    setTurn(false);
    hideEnd();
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
    hideEnd();
    box.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    window.setTimeout(function () {
      box.hidden = true;
      picture.removeAttribute('src');
      if (endCard) endCard.hidden = true;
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

  if (restartBtn) {
    restartBtn.addEventListener('click', function () {
      hideEnd();
      show(0);
    });
  }

  if (dismissBtn) dismissBtn.addEventListener('click', close);

  // A turned page only makes sense upright: drop it when the device
  // goes back to landscape, and re-fit the card as the viewport changes.
  window.addEventListener('resize', function () {
    if (dialog.classList.contains('is-turned') && window.innerWidth > window.innerHeight) {
      setTurn(false);
    }
  });

  prevBtn.addEventListener('click', function () {
    step(-1);
  });
  nextBtn.addEventListener('click', function () {
    step(1);
  });

  box.addEventListener('click', function (event) {
    if (event.target === endCard) hideEnd();
    else if (event.target === picture) step(1);
    else if (event.target === box) close();
  });

  document.addEventListener('keydown', function (event) {
    if (box.hidden) return;

    if (endOpen()) {
      if (event.key === 'Escape') close();
      else if (event.key === 'ArrowLeft' || event.key === 'PageUp' || event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        hideEnd();
      }
      return;
    }

    if (event.key === 'Escape') {
      close();
    } else if (event.key === 'ArrowRight' || event.key === ' ' || event.key === 'PageDown') {
      event.preventDefault();
      step(1);
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      step(-1);
    }
  });
})();
