/* ==================================================================
   PORTFOLIO WEBSITE - Main JavaScript
   Features: Particles, Typewriter, Scroll Reveal, Dark Mode,
   3D Tilt, Carousel, Filter, Modal, Counters, Form Validation, etc.
   ================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  'use strict';

  // ==================================================================
  // 1. LOADING SCREEN
  // ==================================================================
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 800);
  });
  // Fallback: hide loader after 4s if load event is slow
  setTimeout(() => {
    if (!loader.classList.contains('hidden')) {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }, 4000);

  // ==================================================================
  // 2. CUSTOM CURSOR
  // ==================================================================
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (cursorDot && cursorRing && window.innerWidth > 768) {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });

    // Smooth ring follow
    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover effect on clickable elements
    const hoverTargets = document.querySelectorAll('a, button, .service-card, .portfolio-item, .skill-card, .timeline-content');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorDot.classList.add('hovered');
        cursorRing.classList.add('hovered');
      });
      el.addEventListener('mouseleave', () => {
        cursorDot.classList.remove('hovered');
        cursorRing.classList.remove('hovered');
      });
    });
  }

  // ==================================================================
  // 3. SCROLL PROGRESS BAR
  // ==================================================================
  const scrollProgress = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = scrollPercent + '%';
  });

  // ==================================================================
  // 4. NAVIGATION
  // ==================================================================
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky header shadow
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Active nav link on scroll
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    // Fallback: mark last nav link active when scrolled to bottom
    if (!current && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10) {
      const lastSection = sections[sections.length - 1];
      if (lastSection) current = lastSection.getAttribute('id');
    }
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', updateActiveNav);

  // ==================================================================
  // 5. THEME TOGGLE (Dark/Light)
  // ==================================================================
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  // Load saved theme
  const savedTheme = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Add rotation animation
    themeToggle.style.transform = 'rotate(360deg)';
    setTimeout(() => { themeToggle.style.transform = ''; }, 300);
  });

  // ==================================================================
  // 6. PARTICLE BACKGROUND (Canvas)
  // ==================================================================
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let particleCount;
    let mouse = { x: null, y: null };
    let animationId;

    function resizeCanvas() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', () => {
      resizeCanvas();
      initParticles();
    });

    // Mouse interaction
    canvas.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    canvas.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    function initParticles() {
      particleCount = Math.min(Math.floor(canvas.width * canvas.height / 8000), 80);
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.5 + 0.2
        });
      }
    }
    initParticles();

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const theme = html.getAttribute('data-theme');
      const particleColor = theme === 'dark' ? '255, 255, 255' : '108, 99, 255';
      const lineColor = theme === 'dark' ? '255, 255, 255' : '108, 99, 255';

      particles.forEach((p, i) => {
        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Mouse repulsion
        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const force = (120 - dist) / 120;
            p.vx += (dx / dist) * force * 0.3;
            p.vy += (dy / dist) * force * 0.3;
          }
        }

        // Damping
        p.vx *= 0.99;
        p.vy *= 0.99;

        // Wrap around
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particleColor}, ${p.opacity})`;
        ctx.fill();

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${lineColor}, ${0.1 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(drawParticles);
    }
    drawParticles();

    // Re-initialize on theme change
    const observer = new MutationObserver(() => {
      // The particles will update colors on next frame
    });
    observer.observe(html, { attributes: true, attributeFilter: ['data-theme'] });
  }

  // ==================================================================
  // 7. TYPEWRITER EFFECT
  // ==================================================================
  const typewriterEl = document.getElementById('typewriterText');
  if (typewriterEl) {
    const words = ['Build CI/CD Pipelines', 'Manage Cloud Infrastructure', 'Process Big Data', 'Automate Deployments', 'Solve Infrastructure Problems'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeEffect() {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        typewriterEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
      } else {
        typewriterEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Pause before next word
      }

      setTimeout(typeEffect, typeSpeed);
    }
    typeEffect();
  }

  // ==================================================================
  // 8. SCROLL REVEAL (Intersection Observer)
  // ==================================================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==================================================================
  // 9. ANIMATED COUNTERS
  // ==================================================================
  const statNumbers = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const maxVal = parseInt(target.getAttribute('data-target'));
        animateCounter(target, maxVal);
        counterObserver.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60;
    const duration = 1500;
    const stepTime = Math.floor(duration / 60);

    function update() {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current);
        setTimeout(update, stepTime);
      } else {
        element.textContent = target;
      }
    }
    update();
  }

  // ==================================================================
  // 10. SKILL TABS
  // ==================================================================
  const skillTabs = document.querySelectorAll('.skill-tab');
  const skillGrids = document.querySelectorAll('.skills-grid');

  skillTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update tabs
      skillTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update grid
      const targetId = tab.getAttribute('data-tab');
      skillGrids.forEach(grid => {
        grid.classList.remove('active');
        if (grid.id === targetId) {
          grid.classList.add('active');
          // Animate skill bars in the active grid
          animateSkillBars(grid);
        }
      });
    });
  });

  // Animate skill bars
  function animateSkillBars(container) {
    const bars = container.querySelectorAll('.skill-progress');
    bars.forEach(bar => {
      const progress = bar.getAttribute('data-progress');
      bar.style.width = '0%';
      setTimeout(() => {
        bar.style.width = progress + '%';
      }, 200);
    });
  }

  // Initial animation for first tab
  const firstGrid = document.querySelector('.skills-grid.active');
  if (firstGrid) {
    // Delay for entrance animation
    setTimeout(() => animateSkillBars(firstGrid), 600);
  }

  // ==================================================================
  // 11. 3D TILT EFFECT ON CARDS
  // ==================================================================
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / centerY * -8;
      const rotateY = (x - centerX) / centerX * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });

  // ==================================================================
  // 12. PORTFOLIO FILTER
  // ==================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach((item, index) => {
        const category = item.getAttribute('data-category');
        if (filterValue === 'all' || filterValue === category) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, index * 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ==================================================================
  // 13. PROJECT MODAL
  // ==================================================================
  const modal = document.getElementById('projectModal');
  const modalBackdrop = modal?.querySelector('.modal-backdrop');
  const modalClose = modal?.querySelector('.modal-close');
  const projectBtns = document.querySelectorAll('[data-project]');

  const projectData = [
    {
      title: 'Automated CI/CD Pipeline with Jenkins & Docker',
      category: 'DevOps',
      description: 'An end-to-end automated CI/CD pipeline to build, test, and deploy containerized applications using Jenkins and Docker. Designed and implemented complete pipeline scripts (Jenkinsfile) to trigger automated builds on every Git commit and pull request. Containerized applications using Docker, managed image versioning, and automated the full deployment workflow. Reduced manual deployment effort significantly and improved overall deployment speed and reliability.',
      tech: ['Jenkins', 'Docker', 'Git', 'Linux', 'Bash'],
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      icon: 'fa-cogs'
    },
    {
      title: 'Movie Recommendation System using Big Data & Cloud',
      category: 'Big Data',
      description: 'A scalable Movie Recommendation System leveraging Big Data and Cloud technologies for personalized recommendations. Utilized Apache Hadoop (HDFS and MapReduce) to process and store large-scale movie ratings datasets efficiently. Implemented collaborative filtering and content-based filtering algorithms using Python to generate personalized recommendations. Deployed the application on AWS (EC2, S3) to ensure high availability and scalability in a cloud environment.',
      tech: ['Hadoop', 'Python', 'AWS (EC2/S3)', 'Git', 'JIRA', 'Linux'],
      color: 'linear-gradient(135deg, #0c3483 0%, #a2b6df 100%)',
      icon: 'fa-film'
    }
  ];

  if (modal && projectBtns.length > 0) {
    projectBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const index = parseInt(btn.getAttribute('data-project'));
        const project = projectData[index];
        if (!project) return;

        const modalImage = modal.querySelector('.modal-image');
        const modalCategory = modal.querySelector('.modal-category');
        const modalTitle = modal.querySelector('.modal-title');
        const modalDesc = modal.querySelector('.modal-description');
        const modalTech = modal.querySelector('.modal-tech');

        modalImage.style.background = project.color;
        modalImage.innerHTML = `<i class="fas ${project.icon}" style="font-size:4rem;color:rgba(255,255,255,0.4)"></i>`;
        modalCategory.textContent = project.category;
        modalTitle.textContent = project.title;
        modalDesc.textContent = project.description;
        modalTech.innerHTML = project.tech.map(t => `<span>${t}</span>`).join('');

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeModal() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }

    modalClose?.addEventListener('click', closeModal);
    modalBackdrop?.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // ==================================================================
  // 14. TESTIMONIAL CAROUSEL
  // ==================================================================
  const track = document.getElementById('testimonialTrack');
  const dotsContainer = document.getElementById('testimonialDots');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');

  if (track && dotsContainer) {
    const cards = track.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    let autoplayInterval;

    // Create dots
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.classList.add('testimonial-dot');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.testimonial-dot');

    function goToSlide(index) {
      currentIndex = index;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
    }

    function nextSlide() {
      goToSlide((currentIndex + 1) % cards.length);
    }

    function prevSlide() {
      goToSlide((currentIndex - 1 + cards.length) % cards.length);
    }

    nextBtn?.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });

    prevBtn?.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { nextSlide(); resetAutoplay(); }
      if (e.key === 'ArrowLeft') { prevSlide(); resetAutoplay(); }
    });

    // Autoplay
    function startAutoplay() {
      autoplayInterval = setInterval(nextSlide, 5000);
    }
    function resetAutoplay() {
      clearInterval(autoplayInterval);
      startAutoplay();
    }
    startAutoplay();

    // Pause on hover
    const slider = document.querySelector('.testimonial-slider');
    slider?.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    slider?.addEventListener('mouseleave', startAutoplay);
  }

  // ==================================================================
  // 15. CONTACT FORM VALIDATION
  // ==================================================================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const nameInput = contactForm.querySelector('#name');
    const emailInput = contactForm.querySelector('#email');
    const subjectInput = contactForm.querySelector('#subject');
    const messageInput = contactForm.querySelector('#message');
    const submitBtn = contactForm.querySelector('.submit-btn');

    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validateField(input) {
      const group = input.closest('.form-group');
      if (!group) return true;

      const value = input.value.trim();
      let isValid = true;

      if (input.hasAttribute('required') && !value) {
        isValid = false;
      } else if (input.type === 'email' && value && !validateEmail(value)) {
        isValid = false;
      }

      group.classList.toggle('error', !isValid);
      group.classList.toggle('success', isValid && value.length > 0);
      return isValid;
    }

    // Real-time validation
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
      input?.addEventListener('blur', () => validateField(input));
      input?.addEventListener('input', () => {
        const group = input.closest('.form-group');
        if (group?.classList.contains('error') || group?.classList.contains('success')) {
          validateField(input);
        }
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateField(nameInput);
      const isEmailValid = validateField(emailInput);
      const isSubjectValid = validateField(subjectInput);
      const isMessageValid = validateField(messageInput);

      if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
        // Success
        submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;

        // Simulate sending
        setTimeout(() => {
          submitBtn.innerHTML = 'Message Sent! <i class="fas fa-check-circle"></i>';
          submitBtn.style.background = 'linear-gradient(135deg, #00bfa6, #00e676)';
          contactForm.reset();

          // Clear success states
          contactForm.querySelectorAll('.form-group').forEach(g => {
            g.classList.remove('success');
          });

          setTimeout(() => {
            submitBtn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
            submitBtn.style.background = '';
            submitBtn.disabled = false;
          }, 3000);
        }, 2000);
      } else {
        // Scroll to first error
        const firstError = contactForm.querySelector('.form-group.error');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
          firstError.querySelector('input, textarea')?.focus();
        }
      }
    });
  }

  // ==================================================================
  // 16. BACK TO TOP BUTTON
  // ==================================================================
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  });
  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ==================================================================
  // 17. NEWSLETTER FORM
  // ==================================================================
  const newsletterForm = document.querySelector('.newsletter-form');
  let newsletterTimeout;
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    const email = input.value.trim();
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      // Clear any previous timeout
      clearTimeout(newsletterTimeout);
      // Success animation
      const btn = newsletterForm.querySelector('button');
      btn.innerHTML = '<i class="fas fa-check"></i>';
      btn.style.background = 'linear-gradient(135deg, #00bfa6, #00e676)';
      input.value = '';
      newsletterTimeout = setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-arrow-right"></i>';
        btn.style.background = '';
      }, 2000);
    }
  });

  // ==================================================================
  // 18. SMOOTH SCROLL FOR ANCHOR LINKS
  // ==================================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerHeight = header?.offsetHeight || 70;
        const targetPos = targetEl.offsetTop - headerHeight;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // ==================================================================
  // 19. SCROLL PARALLAX ON HERO CONTENT
  // ==================================================================
  const heroContent = document.querySelector('.hero-content');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroEl = document.querySelector('.hero');
    if (heroContent && heroEl && scrollY < heroEl.offsetHeight) {
      heroContent.style.transform = `translateY(${scrollY * 0.2}px)`;
      heroContent.style.opacity = 1 - (scrollY / heroEl.offsetHeight) * 1.5;
    }
  });

  // ==================================================================
  // 20. DYNAMIC YEAR IN FOOTER
  // ==================================================================
  const footerYear = document.querySelector('.footer-bottom p');
  if (footerYear) {
    const year = new Date().getFullYear();
    footerYear.textContent = `© ${year} Alex Chen. All rights reserved.`;
  }

  console.log('%c🚀 Soumyadeep Jana - Portfolio Loaded', 'font-size:24px; font-weight:bold; color:#6c63ff;');
  console.log('%cDevOps & Cloud Engineer | Built with ❤️', 'font-size:14px; color:#4a4a6a;');
});
