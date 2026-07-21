/* ==========================================================================
   MAGRI GYM - INTERACTIVE JAVASCRIPT ENGINE & CANVAS PHYSICS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initMouseSpotlight();
  initStickyHeader();
  initActiveNavSpy();
  initMobileDrawer();
  initStatsCounter();
  initGalleryFilter();
  initGalleryLightbox();
  initTestimonialCarousel();
  initPricingToggle();
  initPricingCarousel();
  initFaqAccordion();
  initModalHandlers();
  initScrollReveals();
  initBmiCalculator();
  initScrollToTop();
  initCookieBanner();
});

/* ==========================================================================
   1. CANVAS PARTICLES & AMBIENT GLOW (INTENSE VIVID GOLD & NEON SPARKS)
   ========================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  // Debounced resize event to prevent canvas re-renders and tab resets
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (Math.abs(width - window.innerWidth) > 30 || Math.abs(height - window.innerHeight) > 50) {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }
    }, 200);
  });

  // Subtle Mouse Tracking for Follower Particles
  let mouseX = -1000;
  let mouseY = -1000;
  let isMouseActive = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    isMouseActive = true;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    isMouseActive = false;
  }, { passive: true });

  // Particle count increased by an additional 15% (max 46 on desktop, ~21-25 on mobile) maintaining 120 FPS performance
  const particleCount = Math.min(46, Math.max(21, Math.floor(width / 33)));
  const particles = [];
  // Palette featuring Silver, Pure White, Vibrant Red, Neon Orange, and Metallic Gold
  const colors = [
    '#FFFFFF', // Pure White Sparkle
    '#F8F9FA', // Bright White
    '#C0C0C0', // Silver Metallic
    '#E5E4E2', // Platinum Silver
    '#FF0033', // Intense Ruby Red
    '#FF2400', // Scarlet Red
    '#DC2626', // Crimson Red
    '#EF4444', // Bright Neon Red
    '#FF8C00', // Neon Amber Orange
    '#FF6600', // Intense Orange
    '#FFDF00', // Bright Metallic Yellow
    '#FFD700', // Gold Yellow
    '#FFE57F'  // Light Gold Glow
  ];

  class Particle {
    constructor() {
      this.isFollower = Math.random() < 0.35; // ~35% of particles subtly follow the mouse
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.baseRadius = Math.random() * 2.4 + 0.8;
      this.radius = this.baseRadius;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.baseAlpha = Math.random() * 0.45 + 0.3;
      this.alpha = this.baseAlpha;
      this.twinkleSpeed = Math.random() * 0.015 + 0.005;
      this.twinkleDir = Math.random() > 0.5 ? 1 : -1;
    }
    update() {
      // Subtle Mouse Attraction for Follower Particles
      if (this.isFollower && isMouseActive) {
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 240 && dist > 5) {
          const force = ((240 - dist) / 240) * 0.018;
          this.vx += (dx / dist) * force;
          this.vy += (dy / dist) * force;
          this.vx *= 0.975;
          this.vy *= 0.975;

          // Subtle brightness boost when close to mouse
          if (dist < 140) {
            this.alpha = Math.min(0.9, this.baseAlpha + 0.25);
            this.radius = this.baseRadius * 1.25;
          } else {
            this.radius = this.baseRadius;
          }
        } else {
          this.radius = this.baseRadius;
        }
      }

      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;

      // Sparkling Twinkle Animation
      this.alpha += this.twinkleSpeed * this.twinkleDir;
      if (this.alpha >= 0.8) {
        this.alpha = 0.8;
        this.twinkleDir = -1;
      } else if (this.alpha <= 0.2) {
        this.alpha = 0.2;
        this.twinkleDir = 1;
      }
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   2. MOUSE SPOTLIGHT FOLLOWER (RAF THROTTLED & HARDWARE ACCELERATED)
   ========================================================================== */
function initMouseSpotlight() {
  const spotlight = document.querySelector('.spotlight-glow');
  if (!spotlight) return;

  let mouseX = 0;
  let mouseY = 0;
  let ticking = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!ticking) {
      requestAnimationFrame(() => {
        spotlight.style.transform = `translate3d(${mouseX - 300}px, ${mouseY - 300}px, 0)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ==========================================================================
   3. STICKY HEADER (PASSIVE & RAF THROTTLED)
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector('.header-nav');
  if (!header) return;

  let ticking = false;

  const updateHeader = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });
}

/* ==========================================================================
   3B. DYNAMIC ACTIVE NAV SPY (HIGHLIGHT CURRENT VISIBLE SECTION)
   ========================================================================== */
function initActiveNavSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link, .drawer-menu .nav-link');

  if (!sections.length || !navLinks.length) return;

  const updateActiveNav = () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 220;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        if (href === `#${currentSectionId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  };

  window.addEventListener('scroll', () => {
    requestAnimationFrame(updateActiveNav);
  }, { passive: true });

  updateActiveNav();
}

/* ==========================================================================
   4. MOBILE NAV DRAWER & OVERLAY CLOSE HANDLER
   ========================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const drawerOverlay = document.querySelector('.drawer-overlay');
  const closeBtn = document.querySelector('.drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-menu .nav-link');

  if (!toggleBtn || !drawer) return;

  function openDrawer() {
    drawer.classList.add('active');
    if (drawerOverlay) drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    if (drawerOverlay) drawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openDrawer();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeDrawer);
  }

  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', closeDrawer);
  }

  // Tap/click anywhere outside on the screen to close
  document.addEventListener('click', (e) => {
    if (drawer.classList.contains('active') && !drawer.contains(e.target) && !toggleBtn.contains(e.target)) {
      closeDrawer();
    }
  });

  drawerLinks.forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });
}

/* ==========================================================================
   5. STATISTICS ANIMATED COUNTER
   ========================================================================== */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach((num) => {
          const targetStr = num.getAttribute('data-target');
          const target = parseInt(targetStr.replace(/\D/g, ''));
          const suffix = targetStr.replace(/[0-9]/g, '');
          let current = 0;
          const increment = Math.ceil(target / 40);

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              num.textContent = target + suffix;
              clearInterval(timer);
            } else {
              num.textContent = current + suffix;
            }
          }, 35);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) observer.observe(statsSection);
}

/* ==========================================================================
   6. GALLERY FILTER
   ========================================================================== */
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach((item) => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
          item.classList.add('revealed');
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   7. GALLERY LIGHTBOX MODAL
   ========================================================================== */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  if (!lightbox || !lightboxImg) return;

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
    }
  });
}

/* ==========================================================================
   8. TESTIMONIAL CAROUSEL
   ========================================================================== */
function initTestimonialCarousel() {
  const wrapper = document.querySelector('.testimonials-wrapper');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.carousel-dot');

  if (!wrapper || !slides.length) return;

  let currentIndex = 0;
  let autoPlayTimer = null;
  let isManualScrolling = false;

  function updateDots(activeIdx) {
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === activeIdx);
    });
  }

  function scrollToSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    currentIndex = index;

    const slide = slides[currentIndex];
    if (slide) {
      isManualScrolling = true;
      wrapper.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' });
      setTimeout(() => { isManualScrolling = false; }, 400);
    }
    updateDots(currentIndex);
  }

  // Update dots when passing finger (scroll)
  wrapper.addEventListener('scroll', () => {
    if (isManualScrolling) return;
    const scrollPos = wrapper.scrollLeft + wrapper.offsetWidth / 2;
    slides.forEach((slide, idx) => {
      if (scrollPos >= slide.offsetLeft && scrollPos < slide.offsetLeft + slide.offsetWidth) {
        currentIndex = idx;
        updateDots(idx);
      }
    });
  }, { passive: true });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      scrollToSlide(i);
      resetAutoPlay();
    });
  });

  function startAutoPlay() {
    autoPlayTimer = setInterval(() => {
      scrollToSlide((currentIndex + 1) % slides.length);
    }, 5000);
  }

  function resetAutoPlay() {
    if (autoPlayTimer) clearInterval(autoPlayTimer);
    startAutoPlay();
  }

  startAutoPlay();
}

/* ==========================================================================
   9. PRICING TOGGLE
   ========================================================================== */
function initPricingToggle() {
  const switchTrack = document.querySelector('.switch-track');
  const monthlyLabel = document.getElementById('label-monthly');
  const annualLabel = document.getElementById('label-annual');
  const priceStarter = document.getElementById('price-starter');
  const pricePremium = document.getElementById('price-premium');
  const priceElite = document.getElementById('price-elite');

  if (!switchTrack || !priceStarter) return;

  let isAnnual = false;

  const prices = {
    monthly: { starter: 'R$ 99', premium: 'R$ 149', elite: 'R$ 229' },
    annual: { starter: 'R$ 79', premium: 'R$ 119', elite: 'R$ 179' }
  };

  switchTrack.addEventListener('click', () => {
    isAnnual = !isAnnual;
    switchTrack.classList.toggle('active', isAnnual);
    if (monthlyLabel && annualLabel) {
      monthlyLabel.classList.toggle('active', !isAnnual);
      annualLabel.classList.toggle('active', isAnnual);
    }

    const currentPrices = isAnnual ? prices.annual : prices.monthly;
    priceStarter.textContent = currentPrices.starter;
    pricePremium.textContent = currentPrices.premium;
    priceElite.textContent = currentPrices.elite;
  });
}

/* ==========================================================================
   9B. PRICING CAROUSEL SLIDER & FINGER SWIPE
   ========================================================================== */
function initPricingCarousel() {
  const wrapper = document.querySelector('.pricing-carousel-wrapper');
  const cards = document.querySelectorAll('.pricing-carousel-track .pricing-card');
  const dots = document.querySelectorAll('.pricing-dot');
  const prevBtn = document.querySelector('.pricing-btn-prev');
  const nextBtn = document.querySelector('.pricing-btn-next');

  if (!wrapper || !cards.length) return;

  let currentIndex = 0;
  let isManualScrolling = false;

  function isMobileOrTablet() {
    return window.innerWidth <= 992;
  }

  function updateDots(activeIdx) {
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === activeIdx);
    });
  }

  function scrollToCard(index) {
    if (index < 0) index = cards.length - 1;
    if (index >= cards.length) index = 0;
    currentIndex = index;

    if (isMobileOrTablet()) {
      const card = cards[currentIndex];
      if (card) {
        isManualScrolling = true;
        const targetLeft = card.offsetLeft - (wrapper.offsetWidth - card.offsetWidth) / 2;
        wrapper.scrollTo({ left: targetLeft, behavior: 'smooth' });
        setTimeout(() => { isManualScrolling = false; }, 400);
      }
    }
    updateDots(currentIndex);
  }

  // Detect finger swipe scroll position on mobile
  wrapper.addEventListener('scroll', () => {
    if (!isMobileOrTablet() || isManualScrolling) return;
    const scrollPos = wrapper.scrollLeft + wrapper.offsetWidth / 2;
    cards.forEach((card, idx) => {
      const cardStart = card.offsetLeft;
      const cardEnd = cardStart + card.offsetWidth;
      if (scrollPos >= cardStart && scrollPos < cardEnd) {
        currentIndex = idx;
        updateDots(idx);
      }
    });
  }, { passive: true });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      scrollToCard(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      scrollToCard(currentIndex + 1);
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      scrollToCard(i);
    });
  });
}

/* ==========================================================================
   10. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const header = item.querySelector('.faq-header');
    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach((i) => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   11. MODAL HANDLERS
   ========================================================================== */
function initModalHandlers() {
  const joinBtns = document.querySelectorAll('.trigger-join');
  const tourBtns = document.querySelectorAll('.trigger-tour');
  const programCards = document.querySelectorAll('.program-card');
  const joinModal = document.getElementById('join-modal');
  const tourModal = document.getElementById('tour-modal');
  const programModal = document.getElementById('program-modal');
  const modalCloses = document.querySelectorAll('.modal-close');

  joinBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (joinModal) joinModal.classList.add('active');
    });
  });

  tourBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (tourModal) tourModal.classList.add('active');
    });
  });

  programCards.forEach((card) => {
    card.addEventListener('click', () => {
      const title = card.querySelector('.program-title').textContent;
      const desc = card.querySelector('.program-desc').textContent;
      const modalTitle = document.getElementById('modal-program-title');
      const modalDesc = document.getElementById('modal-program-desc');
      if (modalTitle && modalDesc && programModal) {
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        programModal.classList.add('active');
      }
    });
  });

  modalCloses.forEach((close) => {
    close.addEventListener('click', () => {
      document.querySelectorAll('.modal-overlay').forEach((m) => m.classList.remove('active'));
    });
  });

  document.querySelectorAll('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
      }
    });
  });

  // UX Keyboard handling: Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay').forEach((m) => m.classList.remove('active'));
    }
  });

  // Handle Form Submissions
  const forms = document.querySelectorAll('.modal-form, .newsletter-form, .contact-form');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processando...';
        submitBtn.disabled = true;

        setTimeout(() => {
          submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Vaga Garantida com Sucesso!';
          submitBtn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
          submitBtn.style.borderColor = '#10B981';

          setTimeout(() => {
            document.querySelectorAll('.modal-overlay').forEach((m) => m.classList.remove('active'));
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.style.borderColor = '';
            submitBtn.disabled = false;
            form.reset();
          }, 1800);
        }, 1200);
      }
    });
  });
}

/* ==========================================================================
   12. HIGH PERFORMANCE SCROLL REVEAL OBSERVER
   ========================================================================== */
function initScrollReveals() {
  const reveals = document.querySelectorAll('.glass-card, .stat-card, .program-card, .feature-card, .trainer-card, .gallery-item, .pricing-card, .section-header');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach((el) => {
    el.classList.add('scroll-reveal-item');
    observer.observe(el);
  });
}
