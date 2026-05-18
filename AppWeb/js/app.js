/* ═══════════════════════════════════
   APP.JS — Minimal JavaScript
   Handles: Language toggle, Card filter, Video navigation
═══════════════════════════════════ */

(function () {

  /* LANGUAGE TOGGLE  */
  var btnFR = document.getElementById('btn-fr');
  var btnEN = document.getElementById('btn-en');

  if (btnFR && btnEN) {
    btnFR.addEventListener('click', function () { setLang('fr'); });
    btnEN.addEventListener('click', function () { setLang('en'); });
  }

  function setLang(lang) {
    // Toggle button state
    if (btnFR && btnEN) {
      btnFR.classList.toggle('active', lang === 'fr');
      btnEN.classList.toggle('active', lang === 'en');
    }

    // On home page: update all [data-fr] / [data-en] elements
    document.querySelectorAll('[data-' + lang + ']').forEach(function (el) {
      el.textContent = el.getAttribute('data-' + lang);
    });
  }

  /* ─── CARD FILTER (HOME) ─── */
  var navContainer = document.getElementById('team-nav');
  if (navContainer) {
    navContainer.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (!btn) return;

      // Active button
      navContainer.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');

      // Filter cards
      var filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.member-card').forEach(function (card) {
        if (filter === 'all' || card.getAttribute('data-member') === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  }

  /* ─── CV PAGE: VIDEO UPLOAD (REMOVED) ─── */
  var mainVideo = document.getElementById('mainVideo');

  /* ─── CV PAGE: VIDEO NAV CHIPS ─── */
  document.querySelectorAll('.nav-chip[data-time]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      if (mainVideo && mainVideo.src) {
        mainVideo.currentTime = parseInt(this.getAttribute('data-time'), 10); // parseInt() transforme char en int
        mainVideo.play();
        window.scrollTo({ top: mainVideo.offsetTop - 120, behavior: 'smooth' }); // scroller de maniere fluide sur la video 
      }
    });
  });

  /* ─── CV PAGE: LANGUAGE TOGGLE ─── */
  var cvLangBtns = document.querySelectorAll('.cv-lang-btn');
  if (cvLangBtns.length > 0) {
    cvLangBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = this.getAttribute('data-lang');

        // Toggle active
        cvLangBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');

        // Update all translatable elements
        document.querySelectorAll('[data-' + lang + ']').forEach(function (el) {
          el.textContent = el.getAttribute('data-' + lang);
        });
      });
    });
  }

  /* ─── THEME TOGGLE ─── */
  var themeBtns = document.querySelectorAll('.btn-theme');
  var currentTheme = localStorage.getItem('theme') || 'dark';

  if (currentTheme === 'light') {
    document.body.classList.add('light-mode');
  }

  themeBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.body.classList.toggle('light-mode');
      var newTheme = document.body.classList.contains('light-mode') ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
    });
  });

})();
