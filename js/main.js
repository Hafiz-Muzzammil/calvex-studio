// ============================================
// CALVEX STUDIO - Main JavaScript
// Clean, minimal, vanilla JS
// ============================================

(function() {
  'use strict';

  // ---- Loading Screen ----
  function initLoadingScreen() {
    const loader = document.getElementById('loading-screen');
    if (!loader) return;
    window.addEventListener('load', function() {
      setTimeout(function() {
        loader.classList.add('hidden');
        initAll();
      }, 500);
    });
  }

  // ---- Navigation Scroll ----
  function initNavScroll() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;
    function update() {
      if (window.scrollY > 80) {
        nav.classList.add('nav-scrolled');
        nav.classList.remove('nav-transparent');
      } else {
        nav.classList.remove('nav-scrolled');
        nav.classList.add('nav-transparent');
      }
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // ---- Mobile Menu ----
  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const overlay = document.getElementById('mobile-overlay');
    if (!btn || !overlay) return;
    btn.addEventListener('click', function() {
      btn.classList.toggle('open');
      overlay.classList.toggle('open');
      document.body.classList.toggle('no-scroll');
    });
    overlay.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        btn.classList.remove('open');
        overlay.classList.remove('open');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  // ---- Scroll Reveal ----
  function initScrollReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function(el) { obs.observe(el); });
  }

  // ---- Count-Up ----
  function initCountUp() {
    var counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;
    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseFloat(el.dataset.count);
          var suffix = el.dataset.suffix || '';
          var prefix = el.dataset.prefix || '';
          var decimals = parseInt(el.dataset.decimals) || 0;
          var duration = 1800;
          var start = performance.now();
          function tick(now) {
            var p = Math.min((now - start) / duration, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = prefix + (eased * target).toFixed(decimals) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function(el) { obs.observe(el); });
  }

  // ---- Accordion ----
  function initAccordion() {
    var headers = document.querySelectorAll('.accordion-header');
    headers.forEach(function(h) {
      h.addEventListener('click', function() {
        var item = this.closest('.accordion-item');
        var parent = item.closest('.accordion');
        if (parent) {
          parent.querySelectorAll('.accordion-item.open').forEach(function(o) {
            if (o !== item) o.classList.remove('open');
          });
        }
        item.classList.toggle('open');
      });
    });
  }

  // ---- Back to Top ----
  function initBackToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', function() {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    btn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Smooth Scroll ----
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(a) {
      a.addEventListener('click', function(e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          window.scrollTo({
            top: target.getBoundingClientRect().top + window.scrollY - 80,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // ---- Portfolio Filter ----
  function initPortfolioFilter() {
    var tabs = document.querySelectorAll('.filter-tab');
    var cards = document.querySelectorAll('.project-card[data-category]');
    if (!tabs.length || !cards.length) return;
    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        var cat = this.dataset.filter;
        tabs.forEach(function(t) { t.classList.remove('active'); });
        this.classList.add('active');
        cards.forEach(function(card) {
          if (cat === 'all' || card.dataset.category === cat) {
            card.style.display = '';
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px)';
            requestAnimationFrame(function() {
              card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ---- Testimonial Slider ----
  function initTestimonialSlider() {
    var slider = document.querySelector('.testimonial-slider');
    var prev = document.getElementById('slider-prev');
    var next = document.getElementById('slider-next');
    if (!slider || !prev || !next) return;
    prev.addEventListener('click', function() { slider.scrollBy({ left: -380, behavior: 'smooth' }); });
    next.addEventListener('click', function() { slider.scrollBy({ left: 380, behavior: 'smooth' }); });
  }

  // ---- Marquee ----
  function initMarquee() {
    var scrollers = document.querySelectorAll('.marquee-scroller');
    scrollers.forEach(function(scroller) {
      var items = scroller.querySelectorAll(':scope > *');
      if (!items.length) return;
      var widths = Array.from(items).map(function(i) { return i.getBoundingClientRect().width; });
      var total = widths.reduce(function(s, w) { return s + w; }, 0);
      scroller.innerHTML += scroller.innerHTML;
      var x = 0;
      function animate() { x -= 0.4; if (Math.abs(x) >= total) x = 0; scroller.style.transform = 'translateX(' + x + 'px)'; requestAnimationFrame(animate); }
      requestAnimationFrame(animate);
    });
  }

  // ---- FAQ Category Tabs ----
  function initFAQCategoryTabs() {
    var tabs = document.querySelectorAll('.faq-category-tab');
    var sections = document.querySelectorAll('.faq-section');
    if (!tabs.length || !sections.length) return;
    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        var cat = this.dataset.category;
        tabs.forEach(function(t) { t.classList.remove('active'); });
        this.classList.add('active');
        sections.forEach(function(s) { s.style.display = (s.dataset.category === cat) ? 'block' : 'none'; });
      });
    });
  }

  // ---- Contact Form ----
  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      window.location.href = 'thank-you.html';
    });
  }

  // ---- Newsletter ----
  function initNewsletterForm() {
    var form = document.getElementById('newsletter-form');
    if (!form) return;
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      if (input && input.value) { alert('Thanks for subscribing!'); input.value = ''; }
    });
  }

  // ---- Hero Canvas - Subtle Particle Network ----
  function initHeroCanvas() {
    var canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dpr = Math.min(window.devicePixelRatio, 2);
    var width, height;
    var particles = [];
    var PARTICLE_COUNT = 60;
    var CONNECTION_DIST = 120;
    var mouse = { x: -1000, y: -1000 };

    function resize() {
      width = canvas.parentElement.offsetWidth;
      height = canvas.parentElement.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createParticles() {
      particles = [];
      for (var i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 1.5 + 0.5,
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var dx = particles[i].x - particles[j].x;
          var dy = particles[i].y - particles[j].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            var alpha = (1 - dist / CONNECTION_DIST) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = 'rgba(99, 102, 241, ' + alpha + ')';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(129, 140, 248, 0.5)';
        ctx.fill();

        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Mouse repulsion
          var mdx = p.x - mouse.x;
          var mdy = p.y - mouse.y;
          var mDist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mDist < 150) {
            var force = (150 - mDist) / 150 * 0.5;
            p.x += (mdx / mDist) * force;
            p.y += (mdy / mDist) * force;
          }
        }
      }

      requestAnimationFrame(draw);
    }

    canvas.parentElement.addEventListener('mousemove', function(e) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener('mouseleave', function() { mouse.x = -1000; mouse.y = -1000; });

    window.addEventListener('resize', function() { resize(); createParticles(); });
    resize();
    createParticles();
    draw();
  }

  // ---- Init All ----
  function initAll() {
    initNavScroll();
    initScrollReveal();
    initCountUp();
    initAccordion();
    initBackToTop();
    initMobileMenu();
    initSmoothScroll();
    initPortfolioFilter();
    initTestimonialSlider();
    initMarquee();
    initFAQCategoryTabs();
    initContactForm();
    initNewsletterForm();
    initHeroCanvas();
  }

  // Start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLoadingScreen);
  } else {
    initLoadingScreen();
  }
})();
