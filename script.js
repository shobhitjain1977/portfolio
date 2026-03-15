// =============================
// 1. DARK MODE TOGGLE
// =============================
const darkToggle = document.getElementById('darkToggle');

// Load saved theme from localStorage
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}

if (darkToggle) {
  darkToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

// =============================
// 2. HAMBURGER MENU (MOBILE)
// =============================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

// =============================
// 3. PROJECT FILTER (Projects page)
// =============================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    // Show/hide cards
    projectCards.forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// =============================
// 4. CONTACT FORM (simple version)
// =============================
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (!name || !email || !subject || !message) {
      showStatus('Please fill in all fields.', 'error');
      return;
    }

    // Simple email format check
    if (!email.includes('@') || !email.includes('.')) {
      showStatus('Please enter a valid email address.', 'error');
      return;
    }

    // --- Option A: Show success message (no backend) ---
    // Replace this with EmailJS later if you want real sending
    showStatus('Thank you, ' + name + '! Your message has been received.', 'success');
    contactForm.reset();

    // --- Option B: Use EmailJS (uncomment after setting up EmailJS) ---
    // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
    //   .then(() => {
    //     showStatus('Message sent successfully!', 'success');
    //     contactForm.reset();
    //   })
    //   .catch(() => {
    //     showStatus('Failed to send. Please try again.', 'error');
    //   });
  });
}

function showStatus(msg, type) {
  if (!formStatus) return;
  formStatus.textContent = msg;
  formStatus.className = 'form-status ' + type;
  setTimeout(() => {
    formStatus.textContent = '';
    formStatus.className = 'form-status';
  }, 5000);
}

// =============================
// 5. SMOOTH SCROLL (anchor links)
// =============================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// =============================
// 6. SCROLL FADE-IN ANIMATION
// =============================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card, .skill-card, .contact-form-box').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
