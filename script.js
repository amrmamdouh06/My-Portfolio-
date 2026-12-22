$(function () {

  /* ---- Navbar scroll ---- */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 60) {
      $('#navbar').addClass('scrolled');
    } else {
      $('#navbar').removeClass('scrolled');
    }
    revealOnScroll();
    setActiveNav();
  });

  /* ---- Smooth scroll ---- */
  $('a[href^="#"]').on('click', function (e) {
    var href = $(this).attr('href');
    if (href && href.length > 1) {
      e.preventDefault();
      var target = $(href);
      if (target.length) {
        $('html, body').animate({ scrollTop: target.offset().top - 70 }, 700, 'swing');
      }
    }
  });

  /* ---- Mobile Menu ---- */
  var $toggler     = $('#menuToggler');
  var $overlay     = $('#mobileOverlay');
  var $closeBtn    = $('#menuClose');
  var $mobileLinks = $('.mobile-nav-link');

  function openMenu() {
    $toggler.addClass('open');
    $overlay.addClass('active');
    $('body').css('overflow', 'hidden');
  }

  function closeMenu() {
    $toggler.removeClass('open');
    $overlay.removeClass('active');
    $('body').css('overflow', '');
  }

  $toggler.on('click', openMenu);
  $closeBtn.on('click', closeMenu);

  $overlay.on('click', function (e) {
    if (!$(e.target).closest('#mobilePanel').length) {
      closeMenu();
    }
  });

  $mobileLinks.on('click', function (e) {
    e.preventDefault();
    var target = $($(this).attr('href'));
    closeMenu();
    setTimeout(function () {
      if (target.length) {
        $('html, body').animate({ scrollTop: target.offset().top - 70 }, 700, 'swing');
      }
    }, 300);
  });

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---- Active nav link ---- */
  function setActiveNav() {
    var scrollPos = $(window).scrollTop();
    $('section').each(function () {
      var top = $(this).offset().top - 100;
      var bottom = top + $(this).outerHeight();
      var id = $(this).attr('id');
      if (scrollPos >= top && scrollPos < bottom) {
        $('.nav-link-custom').removeClass('active');
        $('.nav-link-custom[href="#' + id + '"]').addClass('active');
        $('.mobile-nav-link').removeClass('active');
        $('.mobile-nav-link[href="#' + id + '"]').addClass('active');
      }
    });
  }

  /* ---- Reveal on scroll ---- */
  function revealOnScroll() {
    $('.reveal').each(function () {
      var top = $(this).offset().top;
      var windowBottom = $(window).scrollTop() + $(window).height();
      if (windowBottom > top + 60) {
        $(this).addClass('visible');
      }
    });
  }
  revealOnScroll();

  /* ---- Project filters ---- */
  $('#projectFilters .proj-filter-btn').on('click', function () {
    var filter = $(this).data('filter');
    $('#projectFilters .proj-filter-btn').removeClass('active');
    $(this).addClass('active');
    $('.proj-item').each(function () {
      if (filter === 'all' || $(this).data('category') === filter) {
        $(this).removeClass('hidden');
      } else {
        $(this).addClass('hidden');
      }
    });
    setTimeout(revealOnScroll, 50);
  });

  /* ---- Contact form (AJAX via Fetch API) ---- */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();

    var form = this;
    var $btn = $(form).find('button[type="submit"]');
    var $msgWrapper = $('#formMsg');
    var $msgBox = $('#formMsgBox');
    var formData = new FormData(form);

    $btn.html('<i class="fas fa-spinner fa-spin"></i> Sending...');
    $btn.prop('disabled', true);
    $msgWrapper.hide();

    fetch($(form).attr('action'), {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
      .then(function (response) {
        return response.json().then(function (data) {
          return { ok: response.ok, data: data };
        });
      })
      .then(function (result) {
        if (result.ok && result.data.success) {
          $btn.html('<i class="fas fa-check"></i> Sent!');
          $msgBox.css({
            background: 'rgba(0,245,196,0.1)',
            border: '1px solid rgba(0,245,196,0.3)',
            color: 'var(--accent)'
          }).html('<i class="fas fa-check-circle me-2"></i> Message sent successfully! I\'ll get back to you soon.');
          $msgWrapper.slideDown(400);
          form.reset();
        } else {
          throw new Error(result.data.message || 'Failed to send message');
        }
      })
      .catch(function () {
        $btn.html('<i class="fas fa-exclamation-triangle"></i> Try Again');
        $msgBox.css({
          background: 'rgba(255,107,107,0.1)',
          border: '1px solid rgba(255,107,107,0.35)',
          color: 'var(--accent3)'
        }).html('<i class="fas fa-times-circle me-2"></i> Couldn\'t send message. Please check your Access Key or try WhatsApp.');
        $msgWrapper.slideDown(400);
      })
      .finally(function () {
        setTimeout(function () {
          $btn.html('<i class="fas fa-paper-plane"></i> Send Message');
          $btn.prop('disabled', false);
        }, 2500);

        setTimeout(function () {
          $msgWrapper.slideUp();
        }, 6000);
      });
  });

});
document.querySelectorAll('.grid-section').forEach((section) => {
  let rafId = null;
  let targetX = -999;
  let targetY = -999;

  const updatePos = () => {
    section.style.setProperty('--mx', `${targetX}px`);
    section.style.setProperty('--my', `${targetY}px`);
    rafId = null;
  };

  section.addEventListener('mousemove', (e) => {
    const rect = section.getBoundingClientRect();
    targetX = e.clientX - rect.left;
    targetY = e.clientY - rect.top;

    if (!rafId) {
      rafId = requestAnimationFrame(updatePos);
    }
  }, { passive: true });

  section.addEventListener('mouseleave', () => {
    targetX = -999;
    targetY = -999;
    if (!rafId) {
      rafId = requestAnimationFrame(updatePos);
    }
  });
});

(function () {
  const LOADER_DURATION_MS = 3000; // المدة بالمللي ثانية (2000 = ثانيتان)
  const preloader = document.getElementById('portfolioPreloader');

  if (!preloader) return;

  window.addEventListener('load', () => {
    window.setTimeout(() => {
      preloader.classList.add('is-hidden');

      preloader.addEventListener(
        'transitionend',
        () => {
          preloader.remove();
        },
        { once: true }
      );
    }, LOADER_DURATION_MS);
  });
})();
