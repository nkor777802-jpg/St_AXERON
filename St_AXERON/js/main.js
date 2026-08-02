(function () {
  'use strict';

  var base = window.SITE_BASE || '';

  /* Mobile menu */
  var burger = document.querySelector('.header__burger');
  var mobileMenu = document.querySelector('.mobile-menu');

  if (burger && mobileMenu) {
    burger.addEventListener('click', function () {
      var expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', !expanded);
      mobileMenu.classList.toggle('is-open');
      document.body.style.overflow = expanded ? '' : 'hidden';
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        burger.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* FAQ accordion */
  document.querySelectorAll('.faq-item__question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('is-open');
      item.closest('.faq-list').querySelectorAll('.faq-item').forEach(function (el) {
        el.classList.remove('is-open');
        el.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* Form validation */
  var MAX_FILE_SIZE = 10 * 1024 * 1024;
  var ALLOWED_EXTENSIONS = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'jpg', 'jpeg', 'png', 'webp', 'zip'];

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validatePhone(phone) {
    return phone.replace(/\D/g, '').length >= 10;
  }

  function showError(input, message) {
    input.classList.add('error');
    var errorEl = input.parentElement.querySelector('.form__error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
  }

  function clearError(input) {
    input.classList.remove('error');
    var errorEl = input.parentElement.querySelector('.form__error');
    if (errorEl) {
      errorEl.classList.remove('visible');
    }
  }

  document.querySelectorAll('.form[data-validate]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      form.querySelectorAll('[required]').forEach(function (input) {
        clearError(input);
        if (!input.value.trim()) {
          showError(input, 'Обязательное поле');
          valid = false;
        }
      });

      var emailInput = form.querySelector('[type="email"]');
      if (emailInput && emailInput.value && !validateEmail(emailInput.value)) {
        showError(emailInput, 'Введите корректный email');
        valid = false;
      }

      var phoneInput = form.querySelector('[type="tel"]');
      if (phoneInput && phoneInput.value && !validatePhone(phoneInput.value)) {
        showError(phoneInput, 'Введите корректный номер телефона');
        valid = false;
      }

      var consent = form.querySelector('[name="consent"]');
      if (consent && !consent.checked) {
        valid = false;
        var consentGroup = consent.closest('.form__group');
        var errorEl = consentGroup.querySelector('.form__error');
        if (errorEl) {
          errorEl.textContent = 'Необходимо согласие на обработку данных';
          errorEl.classList.add('visible');
        }
      }

      var fileInput = form.querySelector('[type="file"]');
      if (fileInput && fileInput.files.length > 0) {
        var file = fileInput.files[0];
        var ext = file.name.split('.').pop().toLowerCase();
        if (ALLOWED_EXTENSIONS.indexOf(ext) === -1) {
          showError(fileInput, 'Недопустимый формат файла');
          valid = false;
        } else if (file.size > MAX_FILE_SIZE) {
          showError(fileInput, 'Файл слишком большой (макс. 10 МБ)');
          valid = false;
        }
      }

      if (valid) {
        form.style.display = 'none';
        var success = form.parentElement.querySelector('.form__success');
        if (success) {
          success.classList.add('visible');
        }
        console.log('[AXERON Demo] Заявка получена (демо-режим). Подключите сервер для отправки.');
      }
    });
  });

  /* Gallery / Lightbox */
  var lightbox = document.getElementById('lightbox');
  if (lightbox) {
    var galleryItems = document.querySelectorAll('[data-gallery]');
    var images = [];
    var currentIndex = 0;

    galleryItems.forEach(function (item, index) {
      images.push({
        src: item.dataset.src || item.querySelector('img').src,
        title: item.dataset.title || '',
        description: item.dataset.description || ''
      });

      item.addEventListener('click', function () {
        currentIndex = index;
        openLightbox();
      });
    });

    function openLightbox() {
      updateLightboxImage();
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    function updateLightboxImage() {
      var img = lightbox.querySelector('.lightbox__image');
      var title = lightbox.querySelector('.lightbox__title');
      var desc = lightbox.querySelector('.lightbox__desc');
      var data = images[currentIndex];
      img.src = data.src;
      img.alt = data.title;
      title.textContent = data.title;
      desc.textContent = data.description;
    }

    lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox__prev').addEventListener('click', function () {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      updateLightboxImage();
    });
    lightbox.querySelector('.lightbox__next').addEventListener('click', function () {
      currentIndex = (currentIndex + 1) % images.length;
      updateLightboxImage();
    });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateLightboxImage();
      }
      if (e.key === 'ArrowRight') {
        currentIndex = (currentIndex + 1) % images.length;
        updateLightboxImage();
      }
    });
  }

  /* Filter panel */
  document.querySelectorAll('.filter-panel').forEach(function (panel) {
    var selects = panel.querySelectorAll('select');
    var cards = document.querySelectorAll('[data-filterable]');

    function applyFilters() {
      var filters = {};
      selects.forEach(function (select) {
        if (select.value) filters[select.dataset.filter] = select.value;
      });

      cards.forEach(function (card) {
        var show = true;
        Object.keys(filters).forEach(function (key) {
          var values = (card.dataset[key] || '').split(',');
          if (values.indexOf(filters[key]) === -1) show = false;
        });
        card.style.display = show ? '' : 'none';
      });
    }

    selects.forEach(function (select) {
      select.addEventListener('change', applyFilters);
    });
  });

  /* Active nav link */
  var currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.header__menu a, .mobile-menu__list a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href && (href === currentPath || href.endsWith('/' + currentPath))) {
      link.classList.add('active');
    }
  });
})();
