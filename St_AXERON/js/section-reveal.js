/**
 * Sequential reveal animations for stat cards and project steps
 */
(function () {
  'use strict';

  if (typeof gsap === 'undefined') return;

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showAll(selector) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.classList.add('is-visible');
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.querySelectorAll('.stat-card__value, .stat-card__label, .stat-card__desc').forEach(function (child) {
        child.style.opacity = '1';
        child.style.transform = 'none';
      });
    });
  }

  if (reducedMotion) {
    showAll('.stat-card');
    showAll('.step');
    return;
  }

  /* Economic effect — cards pop up one after another */
  var statSection = document.querySelector('.stat-section');
  var statCards = document.querySelectorAll('.stat-card');

  if (statSection && statCards.length) {
    ScrollTrigger.create({
      trigger: statSection,
      start: 'top 72%',
      once: true,
      onEnter: function () {
        statCards.forEach(function (card, index) {
          var value = card.querySelector('.stat-card__value');
          var label = card.querySelector('.stat-card__label');
          var desc = card.querySelector('.stat-card__desc');
          var delay = index * 0.55;

          gsap.fromTo(
            card,
            { opacity: 0, y: 48, scale: 0.94 },
            { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'power3.out', delay: delay }
          );

          gsap.fromTo(
            [value, label, desc],
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out', stagger: 0.08, delay: delay + 0.22 }
          );
        });
      }
    });
  }

  /* Project steps — blue cards, 3 seconds between each */
  var stepsSection = document.querySelector('.steps-section');
  var steps = document.querySelectorAll('.step');

  if (stepsSection && steps.length) {
    ScrollTrigger.create({
      trigger: stepsSection,
      start: 'top 75%',
      once: true,
      onEnter: function () {
        steps.forEach(function (step, index) {
          gsap.fromTo(
            step,
            { opacity: 0, y: 36, scale: 0.95 },
            { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out', delay: index * 0.8 }
          );
        });
      }
    });
  }
})();
