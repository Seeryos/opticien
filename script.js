/**
 * Maison d'Optique - Interactive Script
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initCollectionTabs();
  initBookingForm();
  initScrollFallback();
});

/**
 * 1. Header Scroll effect
 */
function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;

  const checkScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  // Run on load and scroll
  checkScroll();
  window.addEventListener('scroll', checkScroll);
}

/**
 * 2. Mobile Navigation Menu
 */
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  const navLinks = document.querySelectorAll('nav a, .cta-nav');

  if (!menuToggle || !nav) return;

  const toggleMenu = () => {
    menuToggle.classList.toggle('active');
    nav.classList.toggle('active');
    
    // Toggle body scroll locking for overlay feel
    if (nav.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  menuToggle.addEventListener('click', toggleMenu);

  // Close menu when clicking navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
}

/**
 * 3. Collection Tabs Filter
 */
function initCollectionTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const collectionItems = document.querySelectorAll('.collection-item');

  if (tabButtons.length === 0 || collectionItems.length === 0) return;

  // Set initial state
  const filterCollections = (category) => {
    collectionItems.forEach(item => {
      const itemCategory = item.getAttribute('data-category');
      
      if (category === 'all' || itemCategory === category) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  };

  // Run for initial 'all' tab
  filterCollections('all');

  tabButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      // Remove active class from all buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      
      // Add active class to clicked button
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');
      filterCollections(filterValue);
    });
  });
}

/**
 * 4. Booking Form Submission & Toast
 */
function initBookingForm() {
  const form = document.querySelector('.booking-form');
  const submitBtn = document.querySelector('.form-submit-btn');
  const toast = document.getElementById('success-toast');

  if (!form || !submitBtn) return;

  // Floating label input handlers to ensure labels float when input has content on load (like autofill)
  const inputs = form.querySelectorAll('.form-input');
  inputs.forEach(input => {
    const checkValue = () => {
      if (input.value.trim() !== '') {
        input.setAttribute('placeholder-shown', 'false');
      } else {
        input.removeAttribute('placeholder-shown');
      }
    };
    
    input.addEventListener('input', checkValue);
    input.addEventListener('blur', checkValue);
    // Initial check
    checkValue();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Check validity
    if (!form.checkValidity()) {
      return;
    }

    // Enter loading state
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Envoi en cours...';

    // Simulate API Call
    setTimeout(() => {
      // Reset button
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;

      // Reset form
      form.reset();
      inputs.forEach(input => input.removeAttribute('placeholder-shown'));

      // Show toast
      showToast();
    }, 1500);
  });

  function showToast() {
    if (!toast) return;
    toast.classList.add('show');

    // Hide toast after 4 seconds
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }
}

/**
 * 5. Scroll Fallback for Unsupported Browsers
 */
function initScrollFallback() {
  // Check if native scroll-driven animations are supported
  const supportsScrollAnimations = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  
  if (supportsScrollAnimations) {
    console.log('Scroll-Driven Animations natively supported.');
    return;
  }

  console.log('Scroll-Driven Animations not supported. Activating IntersectionObserver fallback.');

  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(element => {
    observer.observe(element);
  });
}
