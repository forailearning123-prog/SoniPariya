/* ============================================================
   SONI PARIYA PUBLIC SCHOOL — Animations & Interactivity
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------
     1. NAVBAR — Scroll effect & shrink
     ------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], .stats');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();


  /* ------------------------------------------------
     2. ACTIVE NAV LINK HIGHLIGHTING
     ------------------------------------------------ */
  function highlightActiveLink() {
    const scrollPos = window.scrollY + 150;
    const sectionElements = document.querySelectorAll('section[id]');

    sectionElements.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightActiveLink, { passive: true });


  /* ------------------------------------------------
     3. HAMBURGER MENU (Mobile)
     ------------------------------------------------ */
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  function toggleMenu() {
    hamburger.classList.toggle('active');
    navLinksContainer.classList.toggle('active');
    navOverlay.classList.toggle('active');
    document.body.style.overflow = navLinksContainer.classList.contains('active') ? 'hidden' : '';
    hamburger.setAttribute('aria-expanded', navLinksContainer.classList.contains('active'));
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    navLinksContainer.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', toggleMenu);
  navOverlay.addEventListener('click', closeMenu);

  // Close menu when clicking a nav link
  navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });


  /* ------------------------------------------------
     4. SMOOTH SCROLL for anchor links
     ------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  /* ------------------------------------------------
     5. TYPEWRITER EFFECT for hero subtitle
     ------------------------------------------------ */
  const typewriterEl = document.getElementById('typewriter');
  const typewriterText = '32 Years of Excellence in Education — Nurturing young minds with values, innovation, and modern learning.';
  let charIndex = 0;
  let typewriterStarted = false;

  function typeWriter() {
    if (charIndex < typewriterText.length) {
      // Remove existing cursor
      const existingCursor = typewriterEl.querySelector('.typewriter-cursor');
      if (existingCursor) existingCursor.remove();

      // Add character
      typewriterEl.textContent = typewriterText.substring(0, charIndex + 1);

      // Add cursor
      const cursor = document.createElement('span');
      cursor.className = 'typewriter-cursor';
      cursor.setAttribute('aria-hidden', 'true');
      typewriterEl.appendChild(cursor);

      charIndex++;

      // Variable speed for natural feel
      const char = typewriterText[charIndex - 1];
      let speed = 30;
      if (char === '—' || char === '.') speed = 200;
      else if (char === ',') speed = 120;
      else if (char === ' ') speed = 50;

      setTimeout(typeWriter, speed);
    }
  }

  // Start typewriter after hero title animation completes
  setTimeout(() => {
    if (!typewriterStarted) {
      typewriterStarted = true;
      typeWriter();
    }
  }, 1400);


  /* ------------------------------------------------
     6. COUNTER ANIMATION (Stats section)
     ------------------------------------------------ */
  const counters = document.querySelectorAll('.stat-number[data-target]');
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000; // ms
      const increment = target / (duration / 16); // ~60fps
      let current = 0;

      function updateCounter() {
        current += increment;
        if (current >= target) {
          counter.textContent = target + '+';
          return;
        }
        counter.textContent = Math.floor(current) + '+';
        requestAnimationFrame(updateCounter);
      }

      updateCounter();
    });
  }


  /* ------------------------------------------------
     7. SCROLL REVEAL (Intersection Observer)
     ------------------------------------------------ */
  const revealElements = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Don't unobserve — just add the class once
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* ------------------------------------------------
     8. COUNTER OBSERVER — trigger counters on scroll
     ------------------------------------------------ */
  const statsGrid = document.getElementById('statsGrid');

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  if (statsGrid) {
    statsObserver.observe(statsGrid);
  }


  /* ------------------------------------------------
     9. GALLERY SLIDER
     ------------------------------------------------ */
  const galleryTrack = document.getElementById('galleryTrack');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');
  const galleryDotsContainer = document.getElementById('galleryDots');

  if (galleryTrack) {
    const slides = galleryTrack.querySelectorAll('.gallery-slide');
    const totalSlides = slides.length;
    let currentSlide = 0;
    let autoPlayInterval;
    let isTransitioning = false;

    // Create dots
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      galleryDotsContainer.appendChild(dot);
    });

    const dots = galleryDotsContainer.querySelectorAll('.gallery-dot');

    function goToSlide(index) {
      if (isTransitioning || index === currentSlide) return;
      isTransitioning = true;

      currentSlide = index;
      galleryTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });

      setTimeout(() => { isTransitioning = false; }, 700);
      resetAutoPlay();
    }

    function nextSlide() {
      goToSlide((currentSlide + 1) % totalSlides);
    }

    function prevSlide() {
      goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
    }

    galleryNext.addEventListener('click', nextSlide);
    galleryPrev.addEventListener('click', prevSlide);

    // Auto-play
    function startAutoPlay() {
      autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoPlay() {
      clearInterval(autoPlayInterval);
      startAutoPlay();
    }

    startAutoPlay();

    // Pause on hover
    const gallerySlider = document.getElementById('gallerySlider');
    gallerySlider.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    gallerySlider.addEventListener('mouseleave', startAutoPlay);

    // Keyboard navigation
    gallerySlider.setAttribute('tabindex', '0');
    gallerySlider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    });

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    gallerySlider.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    gallerySlider.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }
    }, { passive: true });
  }


  /* ------------------------------------------------
     10. PARALLAX EFFECT on Hero
     ------------------------------------------------ */
  const heroBg = document.querySelector('.hero-bg');
  const heroContent = document.querySelector('.hero-content');

  function parallaxHero() {
    const scrollY = window.scrollY;
    const heroHeight = window.innerHeight;

    if (scrollY < heroHeight) {
      const parallaxOffset = scrollY * 0.4;
      const contentFade = 1 - (scrollY / heroHeight) * 1.2;

      if (heroBg) {
        heroBg.style.transform = `scale(1.1) translateY(${parallaxOffset * 0.5}px)`;
      }
      if (heroContent) {
        heroContent.style.transform = `translateY(${parallaxOffset * 0.3}px)`;
        heroContent.style.opacity = Math.max(0, contentFade);
      }
    }
  }

  window.addEventListener('scroll', parallaxHero, { passive: true });


  /* ------------------------------------------------
     11. PRELOADER / PAGE LOAD ANIMATION
     ------------------------------------------------ */
  // Force a small delay to let fonts load, then reveal the page
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';

  window.addEventListener('load', () => {
    setTimeout(() => {
      document.body.style.opacity = '1';
    }, 100);
  });

});
