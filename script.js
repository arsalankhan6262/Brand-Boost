/**
 * BRAND BOOST - MAIN JAVASCRIPT FILE
 * This file handles all interactions across the entire website.
 */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================================
     1. STICKY HEADER
     Adds a dark background and shadow to the navbar when scrolling
     ========================================================= */
  const header = document.getElementById('siteHeader');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  /* =========================================================
     2. MOBILE MENU TOGGLE
     Opens and closes the hamburger menu on mobile devices
     ========================================================= */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    // Toggle menu on hamburger click
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  /* =========================================================
     3. SCROLL REVEAL ANIMATIONS
     Fades in elements (with the .reveal class) as they scroll into view
     ========================================================= */
  const revealElements = document.querySelectorAll('.reveal');
  
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // Stop observing once visible
        }
      });
    }, { 
      threshold: 0.1, 
      rootMargin: "0px 0px -50px 0px" 
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  /* =========================================================
     4. ANIMATED COUNTERS (Homepage Only)
     Animates numbers from 0 to the target value when scrolled into view
     ========================================================= */
  const counters = document.querySelectorAll('.counter');
  
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = +entry.target.getAttribute('data-target');
          const duration = 2000; // 2 seconds animation
          const increment = target / (duration / 16); // 60 FPS
          let current = 0;

          const updateCounter = () => {
            current += increment;
            if (current < target) {
              entry.target.innerText = Math.ceil(current) + "+";
              requestAnimationFrame(updateCounter);
            } else {
              entry.target.innerText = target + "+";
            }
          };
          
          updateCounter();
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  }

  /* =========================================================
     5. PORTFOLIO FILTERING (Portfolio Page Only)
     Filters project cards based on their category
     ========================================================= */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterBtns.length > 0 && portfolioItems.length > 0) {
    // Inject keyframes for smooth fade-in animation
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        portfolioItems.forEach(item => {
          if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
            item.classList.remove('hide');
            item.style.animation = 'none';
            item.offsetHeight; /* Trigger reflow to restart animation */
            item.style.animation = 'fadeIn 0.5s ease forwards';
          } else {
            item.classList.add('hide');
          }
        });
      });
    });
  }

  /* =========================================================
     6. CONTACT FORM TO WHATSAPP (Contact Page Only)
     Grabs form data and opens WhatsApp with a pre-filled message
     ========================================================= */
  const form = document.getElementById('whatsappForm');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevent page reload

      // Get form values
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const phone = document.getElementById('phone').value;
      const service = document.getElementById('service').value;
      const message = document.getElementById('message').value;

      // Your WhatsApp Number (Country code + number, NO plus sign or spaces)
      const whatsappNumber = "919523361987";
      
      // Format the message using %0A for line breaks
      const text = `*New Inquiry from Brand Boost Website*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Phone:* ${phone}%0A*Interested In:* ${service}%0A%0A*Message:*%0A${message}`;
      
      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${text}`;

      // Open WhatsApp in a new tab
      window.open(whatsappURL, '_blank');

      // Reset form after sending
      form.reset();
    });
  }

  /* =========================================================
     7. DYNAMIC COPYRIGHT YEAR
     Automatically updates the footer year (if the element exists)
     ========================================================= */
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});
