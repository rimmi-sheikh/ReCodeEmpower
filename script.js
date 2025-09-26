// Global variables
let currentTestimonialIndex = 0;
let testimonials;
let indicators;

// Make functions globally accessible
window.nextTestimonial = function() {
    if (!testimonials || testimonials.length === 0) return;
    const nextIndex = (currentTestimonialIndex + 1) % testimonials.length;
    showTestimonial(nextIndex);
};

window.previousTestimonial = function() {
    if (!testimonials || testimonials.length === 0) return;
    const prevIndex = currentTestimonialIndex === 0 ? testimonials.length - 1 : currentTestimonialIndex - 1;
    showTestimonial(prevIndex);
};

window.currentTestimonial = function(index) {
    if (!testimonials || testimonials.length === 0) return;
    showTestimonial(index - 1);
};

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize testimonials carousel
    testimonials = document.querySelectorAll('.testimonial');
    indicators = document.querySelectorAll('.indicator');
    
    console.log('Testimonials found:', testimonials.length);
    console.log('Indicators found:', indicators.length);
    
    if (testimonials.length > 0) {
        showTestimonial(0);
        setInterval(nextTestimonial, 5000);
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Mobile navigation toggle
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Handle contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const role = this.querySelector('select').value;
            const message = this.querySelector('textarea').value;
            
            const whatsappMessage = `Hello! I'm ${name} and I'd like to volunteer with ReCode.

Email: ${email}
Role: ${role}
Message: ${message}

Looking forward to helping with your mission!`;
            
            const whatsappUrl = `https://wa.me/923001234567?text=${encodeURIComponent(whatsappMessage)}`;
            window.open(whatsappUrl, '_blank');
            
            showSuccessMessage();
        });
    }
    
    // Handle resource button clicks
    const resourceBtns = document.querySelectorAll('.resource-btn');
    resourceBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const resourceName = this.textContent;
            showResourceMessage(resourceName);
        });
    });
    
    // Add button hover effects
    const buttons = document.querySelectorAll('.btn, .resource-btn, .whatsapp-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Scroll animations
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
    
    const animatedElements = document.querySelectorAll('.curriculum-card, .stat, .testimonial, .resource-category');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Active navbar highlighting on scroll
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Parallax effect for grid background
    window.addEventListener('scroll', updateGridPosition);
});

// Show specific testimonial
function showTestimonial(index) {
    if (!testimonials || !indicators) return;
    
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove('active');
        if (indicators[i]) {
            indicators[i].classList.remove('active');
        }
    });
    
    if (testimonials[index] && indicators[index]) {
        testimonials[index].classList.add('active');
        indicators[index].classList.add('active');
        currentTestimonialIndex = index;
        console.log('Showing testimonial:', index);
    }
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Add subtle parallax effect to grid background
function updateGridPosition() {
    const gridBackground = document.querySelector('.grid-background');
    if (gridBackground) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        gridBackground.style.transform = `translate3d(0, ${rate}px, 0)`;
    }
}

// Show success message for form submission
function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-notification';
    successDiv.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <p>Thank you for your interest! We'll redirect you to WhatsApp to continue the conversation.</p>
        </div>
    `;
    
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #00a2ff, #0080cc);
        color: white;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 162, 255, 0.3);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        successDiv.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (document.body.contains(successDiv)) {
                document.body.removeChild(successDiv);
            }
        }, 300);
    }, 4000);
}

// Show resource download message
function showResourceMessage(resourceName) {
    const resourceDiv = document.createElement('div');
    resourceDiv.className = 'resource-notification';
    resourceDiv.innerHTML = `
        <div class="resource-content">
            <i class="fas fa-info-circle"></i>
            <p><strong>${resourceName}</strong> will be available soon! Join our WhatsApp group for updates.</p>
            <button onclick="window.open('https://wa.me/923001234567?text=${encodeURIComponent('Hi! I\'m interested in accessing ' + resourceName + '. Please add me to the resource updates group.')}', '_blank')" class="mini-btn">Get Updates</button>
        </div>
    `;
    
    resourceDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 20, 40, 0.95);
        border: 1px solid #00a2ff;
        color: white;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 162, 255, 0.3);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 320px;
    `;
    
    const miniBtn = resourceDiv.querySelector('.mini-btn');
    if (miniBtn) {
        miniBtn.style.cssText = `
            background: #00a2ff;
            border: none;
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            margin-top: 10px;
            cursor: pointer;
            font-size: 0.9rem;
            transition: all 0.3s ease;
        `;
        
        miniBtn.addEventListener('mouseover', () => {
            miniBtn.style.background = '#0080cc';
            miniBtn.style.transform = 'scale(1.05)';
        });
        
        miniBtn.addEventListener('mouseout', () => {
            miniBtn.style.background = '#00a2ff';
            miniBtn.style.transform = 'scale(1)';
        });
    }
    
    document.body.appendChild(resourceDiv);
    
    setTimeout(() => {
        resourceDiv.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        resourceDiv.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (document.body.contains(resourceDiv)) {
                document.body.removeChild(resourceDiv);
            }
        }, 300);
    }, 6000);
}