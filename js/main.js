/* ==========================================================================
   BEES-HAPPY · Гостевые Дома Афрейм — интерактив
  Vanilla JS: шапка, меню, reveal-анимации, слайдер, лайтбокс
   ========================================================================== */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Иконки (SVG) ---------- */
  var ICONS = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>'
  };

  /* ---------- 1. Шапка при прокрутке ---------- */
  var header = document.querySelector('.header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 30);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- 2. Мобильное меню ---------- */
  var burger = document.querySelector('.burger');
  var mobileNav = document.querySelector('.mobile-nav');

  if (burger && mobileNav) {
    var closeBtn = mobileNav.querySelector('.mobile-nav__close');

    var openMenu = function () {
      mobileNav.classList.add('is-open');
      burger.classList.add('is-open');
      burger.setAttribute('aria-expanded', 'true');
      mobileNav.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
    };

    var closeMenu = function () {
      mobileNav.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
    };

    burger.addEventListener('click', function () {
      if (mobileNav.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeMenu);

    mobileNav.addEventListener('click', function (e) {
      if (e.target === mobileNav) closeMenu();
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        closeMenu();
      }
    });
  }

  /* ---------- 3. Reveal-анимации при скролле ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');

  if (revealEls.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
      );

      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    }
  }

  /* ---------- 4. Герой-слайдер ---------- */
  var hero = document.querySelector('[data-hero]');

  if (hero) {
    var slides = Array.prototype.slice.call(hero.querySelectorAll('.hero__slide'));
    var dotsWrap = hero.querySelector('.hero__dots');
    var prevBtn = hero.querySelector('.hero__arrow--prev');
    var nextBtn = hero.querySelector('.hero__arrow--next');
    var current = 0;
    var timer = null;
    var dots = [];

    var goTo = function (i) {
      slides[current].classList.remove('is-active');
      if (dots[current]) dots[current].classList.remove('is-active');
      current = (i + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      if (dots[current]) dots[current].classList.add('is-active');
    };

    var next = function () { goTo(current + 1); };
    var prev = function () { goTo(current - 1); };

    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var dot = document.createElement('button');
        dot.className = 'hero__dot' + (i === 0 ? ' is-active' : '');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Слайд ' + (i + 1));
        dot.addEventListener('click', function () {
          goTo(i);
          restartAutoplay();
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { prev(); restartAutoplay(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { next(); restartAutoplay(); });

    var startAutoplay = function () {
      if (prefersReducedMotion || slides.length < 2) return;
      timer = window.setInterval(next, 5200);
    };

    var stopAutoplay = function () {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    var restartAutoplay = function () {
      stopAutoplay();
      startAutoplay();
    };

    hero.addEventListener('mouseenter', stopAutoplay);
    hero.addEventListener('mouseleave', startAutoplay);
    hero.addEventListener('focusin', stopAutoplay);
    hero.addEventListener('focusout', startAutoplay);

    /* Свайп на touch-устройствах */
    var touchStartX = 0;
    var touchStartY = 0;

    hero.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });

    hero.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) next(); else prev();
        restartAutoplay();
      }
    }, { passive: true });

    startAutoplay();
  }

  /* ---------- 5. Лайтбокс галереи ---------- */
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.gallery__item'));
  var zoomItems = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));

  /* Единый набор фото для лайтбокса: галерея + фото услуг */
  var lightboxItems = galleryItems.concat(zoomItems);

  if (lightboxItems.length) {
    var lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Просмотр фотографии');
    lightbox.innerHTML =
      '<span class="lightbox__counter"></span>' +
      '<button class="lightbox__close" type="button" aria-label="Закрыть">' + ICONS.close + '</button>' +
      '<button class="lightbox__btn lightbox__btn--prev" type="button" aria-label="Предыдущее фото">' + ICONS.arrow + '</button>' +
      '<img class="lightbox__img" alt="">' +
      '<button class="lightbox__btn lightbox__btn--next" type="button" aria-label="Следующее фото">' + ICONS.arrow + '</button>';

    document.body.appendChild(lightbox);

    var lbImg = lightbox.querySelector('.lightbox__img');
    var lbCounter = lightbox.querySelector('.lightbox__counter');
    var lbIndex = 0;
    var lastFocused = null;

    var renderLb = function () {
      var item = lightboxItems[lbIndex];
      var img = item.querySelector('img');
      var full = item.getAttribute('href') || img.src;
      lbImg.src = full;
      lbImg.alt = img.alt || 'Фотография гостевого дома';
      lbCounter.textContent = (lbIndex + 1) + ' / ' + lightboxItems.length;
    };

    var openLb = function (i) {
      lastFocused = document.activeElement;
      lbIndex = i;
      renderLb();
      lightbox.classList.add('is-open');
      document.body.classList.add('no-scroll');
      lightbox.querySelector('.lightbox__close').focus();
    };

    var closeLb = function () {
      lightbox.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
      if (lastFocused) lastFocused.focus();
    };

    var stepLb = function (dir) {
      lbIndex = (lbIndex + dir + lightboxItems.length) % lightboxItems.length;
      renderLb();
    };

    lightboxItems.forEach(function (item, i) {
      item.addEventListener('click', function (e) {
        e.preventDefault();
        openLb(i);
      });
    });

    lightbox.querySelector('.lightbox__close').addEventListener('click', closeLb);
    lightbox.querySelector('.lightbox__btn--prev').addEventListener('click', function () { stepLb(-1); });
    lightbox.querySelector('.lightbox__btn--next').addEventListener('click', function () { stepLb(1); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLb();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowRight') stepLb(1);
      if (e.key === 'ArrowLeft') stepLb(-1);
    });
  }

  /* ---------- 6. Плавный скролл к якорям с учётом шапки ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });
      if (history.pushState) {
        history.pushState(null, '', id);
      }
    });
  });

  /* ---------- 7. Cookie-уведомление ---------- */
  var COOKIE_KEY = 'beesHappyCookieConsent';

  var getCookieConsent = function () {
    try {
      return window.localStorage.getItem(COOKIE_KEY);
    } catch (err) {
      return null;
    }
  };

  var setCookieConsent = function (value) {
    try {
      window.localStorage.setItem(COOKIE_KEY, value);
    } catch (err) { /* приватный режим */ }
  };

  var banner = document.getElementById('cookie-banner');

  if (banner && !getCookieConsent()) {
    var policyUrl = banner.getAttribute('data-policy-url') || 'docs/privacy-policy.html';
    var acceptBtn = banner.querySelector('.cookie-banner__btn--accept');
    var settingsBtn = banner.querySelector('.cookie-banner__btn--settings');
    var hideTimer = null;

    var showBanner = function () {
      banner.classList.add('is-visible');
    };

    var hideBanner = function () {
      banner.classList.remove('is-visible');
      window.clearTimeout(hideTimer);
    };

    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        setCookieConsent('accepted');
        hideBanner();
      });
    }

    var popup = document.getElementById('cookie-settings');
    var closePopup = function () {
      if (popup) {
        popup.classList.remove('is-open');
        document.body.classList.remove('no-scroll');
      }
    };

    if (settingsBtn && popup) {
      settingsBtn.addEventListener('click', function () {
        popup.classList.add('is-open');
        document.body.classList.add('no-scroll');
      });

      popup.addEventListener('click', function (e) {
        if (e.target === popup || e.target.closest('.cookie-settings__close')) closePopup();
      });

      var popupAccept = popup.querySelector('.cookie-settings__btn--accept');
      var popupConfirm = popup.querySelector('.cookie-settings__btn--confirm');

      if (popupAccept) {
        popupAccept.addEventListener('click', function () {
          setCookieConsent('accepted');
          closePopup();
          hideBanner();
        });
      }

      if (popupConfirm) {
        popupConfirm.addEventListener('click', function () {
          var perf = popup.querySelector('#cookie-perf');
          var func = popup.querySelector('#cookie-functional');
          var parts = ['necessary'];
          if (perf && perf.checked) parts.push('performance');
          if (func && func.checked) parts.push('functional');
          setCookieConsent(parts.join(','));
          closePopup();
          hideBanner();
        });
      }

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && popup.classList.contains('is-open')) closePopup();
      });
    }

    /* Показываем баннер после небольшой задержки, чтобы не мешать первому экрану */
    hideTimer = window.setTimeout(showBanner, 1200);
  }
})();