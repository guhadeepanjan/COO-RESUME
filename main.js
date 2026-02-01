// Smooth scroll navigation
document.addEventListener('DOMContentLoaded', function() {
  // Set current year in footer
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Smooth scroll for navigation links
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Only handle internal links
      if (href.startsWith('#')) {
        e.preventDefault();
        
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          // Update active state
          navLinks.forEach(l => l.classList.remove('active'));
          this.classList.add('active');
          
          // Smooth scroll to target
          const navHeight = document.querySelector('.navbar').offsetHeight;
          const targetPosition = targetElement.offsetTop - navHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Update active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  
  function updateActiveNavLink() {
    const scrollPosition = window.scrollY;
    const navHeight = document.querySelector('.navbar').offsetHeight;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - navHeight - 100;
      const sectionBottom = sectionTop + section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  
  // Throttle scroll event for performance
  let scrollTimeout;
  window.addEventListener('scroll', function() {
    if (scrollTimeout) {
      window.cancelAnimationFrame(scrollTimeout);
    }
    
    scrollTimeout = window.requestAnimationFrame(function() {
      updateActiveNavLink();
    });
  });

  // Add animation on scroll for cards
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all cards and timeline items
  const animatedElements = document.querySelectorAll('.card, .timeline-item, .domain-card, .achievement-card, .project-item');
  
  animatedElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.animationDelay = `${index * 0.05}s`;
    observer.observe(element);
  });

  // Mobile menu toggle (if needed in future)
  const mobileMenuButton = document.querySelector('.mobile-menu-button');
  const navLinksContainer = document.querySelector('.nav-links');
  
  if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', function() {
      navLinksContainer.classList.toggle('active');
      this.classList.toggle('active');
    });
  }

  // Add hover effect to cards
  const cards = document.querySelectorAll('.card-hover');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });

  // Scroll to top button functionality (optional enhancement)
  const scrollToTopBtn = document.createElement('button');
  scrollToTopBtn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
    </svg>
  `;
  scrollToTopBtn.className = 'scroll-to-top';
  scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
    color: white;
    border: none;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(30, 64, 175, 0.3);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
  `;
  
  scrollToTopBtn.querySelector('svg').style.cssText = `
    width: 24px;
    height: 24px;
  `;
  
  document.body.appendChild(scrollToTopBtn);
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
      scrollToTopBtn.style.opacity = '1';
      scrollToTopBtn.style.visibility = 'visible';
    } else {
      scrollToTopBtn.style.opacity = '0';
      scrollToTopBtn.style.visibility = 'hidden';
    }
  });
  
  scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  scrollToTopBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-4px) scale(1.1)';
  });
  
  scrollToTopBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });

  // Add loading animation
  document.body.style.opacity = '0';
  setTimeout(function() {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  }, 100);

  // Track CTA button clicks (for analytics if needed)
  const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
  
  ctaButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      const buttonText = this.textContent.trim();
      const buttonHref = this.getAttribute('href');
      
      // Log interaction (can be connected to analytics)
      console.log('CTA clicked:', {
        text: buttonText,
        href: buttonHref,
        timestamp: new Date().toISOString()
      });
    });
  });

  // Add print functionality
  const printButton = document.createElement('button');
  printButton.textContent = 'Print Resume';
  printButton.className = 'btn-secondary';
  printButton.style.cssText = `
    position: fixed;
    bottom: 2rem;
    left: 2rem;
    z-index: 999;
    display: none;
  `;
  
  printButton.addEventListener('click', function() {
    window.print();
  });
  
  // Show print button when on detailed resume section
  window.addEventListener('scroll', function() {
    const resumeSection = document.getElementById('detailed-resume');
    if (resumeSection) {
      const rect = resumeSection.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        printButton.style.display = 'inline-block';
      } else {
        printButton.style.display = 'none';
      }
    }
  });
  
  document.body.appendChild(printButton);

  // Form validation if contact form exists
  const contactForms = document.querySelectorAll('form');
  
  contactForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      const inputs = form.querySelectorAll('input[required], textarea[required]');
      let isValid = true;
      
      inputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = 'var(--warning)';
        } else {
          input.style.borderColor = '';
        }
      });
      
      if (!isValid) {
        e.preventDefault();
        alert('Please fill in all required fields.');
      }
    });
  });

  // Lazy load images for better performance
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));

  console.log('Website initialized successfully');
  console.log('Deepanjan Guha - Professional Portfolio');
});
