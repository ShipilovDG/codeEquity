// Mobile menu toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const nav = document.querySelector('.nav');

if (mobileMenuToggle && nav) {
    mobileMenuToggle.addEventListener('click', () => {
        nav.classList.toggle('nav--active');
        mobileMenuToggle.classList.toggle('mobile-menu-toggle--active');
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// FAQ accordion functionality
document.querySelectorAll('.faq__item').forEach(item => {
    const question = item.querySelector('.faq__question');
    const toggle = item.querySelector('.faq__toggle');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('faq__item--active');
        
        // Close all other FAQ items
        document.querySelectorAll('.faq__item').forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('faq__item--active');
            }
        });
        
        // Toggle current item
        if (isActive) {
            item.classList.remove('faq__item--active');
        } else {
            item.classList.add('faq__item--active');
        }
    });
});


// Form validation and submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const idea = formData.get('idea');
        const clients = formData.get('clients');
        
        // Basic validation
        if (!name || !phone || !idea) {
            alert('Пожалуйста, заполните все обязательные поля');
            return;
        }
        
        // Phone validation (basic)
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        if (!phoneRegex.test(phone)) {
            alert('Пожалуйста, введите корректный номер телефона');
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('.contact-form__submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Отправляем...';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual AJAX call)
        setTimeout(() => {
            // Reset form
            this.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Show success message
            alert('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в течение 24 часов.');
        }, 2000);
    });
}

// Header scroll effect
const header = document.querySelector('.header');
if (header) {
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.style.background = 'rgba(15, 26, 43, 0.98)';
        } else {
            header.style.background = 'rgba(15, 26, 43, 0.95)';
        }
        
        lastScrollY = currentScrollY;
    });
}

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .process-step, .about__item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Phone input formatting
const phoneInput = document.querySelector('input[name="phone"]');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.startsWith('7')) {
            value = '+' + value;
        } else if (value.startsWith('8')) {
            value = '+7' + value.slice(1);
        } else if (value && !value.startsWith('+')) {
            value = '+7' + value;
        }
        
        // Format as +7 999 999 99 99
        if (value.length > 2) {
            value = value.replace(/(\+\d{1})(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/, '$1 $2 $3 $4 $5').trim();
        }
        
        e.target.value = value;
    });
}

// Add click handlers for CTA buttons
document.querySelectorAll('.btn--primary').forEach(btn => {
    if (btn.textContent.includes('Обсудить проект')) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelector('#contacts').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
});
