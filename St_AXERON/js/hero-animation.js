/**
 * AXERON — Hero title split-text animation (GSAP)
 * Adapted from SplitText React component for vanilla HTML site
 */
(function () {
  'use strict';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof gsap === 'undefined') return;

  var hero = document.querySelector('.hero');
  var titleEl = document.getElementById('hero-title');
  if (!hero || !titleEl) return;

  hero.classList.add('hero--animated');

  var CONFIG = {
    delay: 0.04,
    duration: 1.3,
    ease: 'power3.out',
    from: { opacity: 0, y: 40 },
    to: { opacity: 1, y: 0 }
  };

  function splitTitle(el) {
    var text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    var words = text.split(/\s+/);

    el.innerHTML = words
      .map(function (word) {
        var chars = word
          .split('')
          .map(function (char) {
            return (
              '<span class="split-char" aria-hidden="true">' +
              '<span class="split-char__inner">' +
              char +
              '</span></span>'
            );
          })
          .join('');
        return '<span class="split-word">' + chars + '</span>';
      })
      .join('<span class="split-space" aria-hidden="true">&nbsp;</span>');

    return el.querySelectorAll('.split-char__inner');
  }

  function animateHero() {
    var chars = splitTitle(titleEl);
    var subtitle = hero.querySelector('.hero__subtitle');
    var actions = hero.querySelector('.hero__actions');

    gsap.fromTo(
      chars,
      CONFIG.from,
      {
        opacity: CONFIG.to.opacity,
        y: CONFIG.to.y,
        duration: CONFIG.duration,
        ease: CONFIG.ease,
        stagger: CONFIG.delay,
        onComplete: function () {
          hero.classList.add('hero--ready');
        }
      }
    );

    if (subtitle) {
      gsap.fromTo(
        subtitle,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.5 }
      );
    }

    if (actions) {
      gsap.fromTo(
        actions,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.75 }
      );
    }
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(animateHero);
  } else {
    animateHero();
  }
})();
