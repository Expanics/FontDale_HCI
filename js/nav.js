/* =====================================================
   FontDale — Navigation Controller
   Handles: active link highlighting, hamburger toggle
   ===================================================== */

document.addEventListener('DOMContentLoaded', function () {
  // ---- Active Link Highlighting ----
  var navLinks = document.querySelectorAll('.header__nav-link');
  var currentPage = window.location.pathname.split('/').pop();

  // Default to index.html if path is empty or root
  if (!currentPage || currentPage === '' || currentPage === '/') {
    currentPage = 'index.html';
  }

  navLinks.forEach(function (link) {
    var linkPage = link.getAttribute('href');
    link.classList.remove('active');

    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });

  // ---- Mobile Hamburger Toggle ----
  var hamburger = document.getElementById('hamburger');
  var nav = document.getElementById('nav');
  var overlay = document.getElementById('navOverlay');

  if (hamburger && nav) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('is-active');
      nav.classList.toggle('is-open');

      if (overlay) {
        overlay.classList.toggle('is-visible');
      }
    });

    // Close nav when clicking overlay
    if (overlay) {
      overlay.addEventListener('click', function () {
        hamburger.classList.remove('is-active');
        nav.classList.remove('is-open');
        overlay.classList.remove('is-visible');
      });
    }

    // Close nav when clicking a link (mobile)
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('is-active');
        nav.classList.remove('is-open');
        if (overlay) {
          overlay.classList.remove('is-visible');
        }
      });
    });
  }

  // ---- Scroll Fade-in Animation ----
  var fadeElements = document.querySelectorAll('.fade-in');

  if (fadeElements.length > 0) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  }
});
