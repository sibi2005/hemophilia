// Main JavaScript for Hemophilia Care Society Website

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initAnnouncements();
    initModals();
    initForms();
    initAnimations();
    initNavigation();
    
    console.log('Hemophilia Care Society Website Loaded');
});

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            this.querySelector('i').classList.toggle('fa-bars');
            this.querySelector('i').classList.toggle('fa-times');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!mobileToggle.contains(event.target) && !mobileMenu.contains(event.target)) {
                mobileMenu.classList.remove('active');
                mobileToggle.querySelector('i').classList.remove('fa-times');
                mobileToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    }
}

// Announcements Scroll
function initAnnouncements() {
    const announcementList = document.querySelector('.announcement-list');
    if (!announcementList) return;
    
    const items = announcementList.querySelectorAll('.announcement-item');
    const itemHeight = items[0]?.offsetHeight || 32;
    let currentIndex = 0;
    
    // Clone first few items for seamless scrolling
    for (let i = 0; i < Math.min(3, items.length); i++) {
        const clone = items[i].cloneNode(true);
        announcementList.appendChild(clone);
    }
    
    // Auto-scroll announcements
    function scrollAnnouncements() {
        currentIndex++;
        const translateY = -currentIndex * itemHeight;
        announcementList.style.transform = `translateY(${translateY}px)`;
        announcementList.style.transition = 'transform 0.5s ease';
        
        // Reset to beginning when we reach the cloned items
        if (currentIndex >= items.length) {
            setTimeout(() => {
                announcementList.style.transition = 'none';
                announcementList.style.transform = 'translateY(0)';
                currentIndex = 0;
            }, 500);
        }
    }
    
    // Start scrolling
    setInterval(scrollAnnouncements, 3000);
    
    // Pause on hover
    const announcementScroll = document.querySelector('.announcement-scroll');
    if (announcementScroll) {
        announcementScroll.addEventListener('mouseenter', () => {
            clearInterval(scrollInterval);
        });
        
        announcementScroll.addEventListener('mouseleave', () => {
            scrollInterval = setInterval(scrollAnnouncements, 3000);
        });
    }
    
    let scrollInterval = setInterval(scrollAnnouncements, 3000);
}

// Modal Management
function initModals() {
    // Emergency Modal
    const emergencyBtn = document.querySelector('.emergency-btn');
    const emergencyModal = document.getElementById('emergencyModal');
    const modalClose = document.querySelector('.modal-close');
    
    if (emergencyBtn && emergencyModal) {
        emergencyBtn.addEventListener('click', () => {
            emergencyModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close modal when clicking close button
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            emergencyModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (emergencyModal && event.target === emergencyModal) {
            emergencyModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && emergencyModal && emergencyModal.style.display === 'block') {
            emergencyModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Form Handling
function initForms() {
    // Emergency Form
    const emergencyForm = document.getElementById('emergencyForm');
    if (emergencyForm) {
        emergencyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // In a real app, you would send this to a backend
            console.log('Emergency Request Submitted:', data);
            
            // Show confirmation
            showConfirmation('Emergency request submitted! Our team will contact you shortly.');
            
            // Close modal
            const emergencyModal = document.getElementById('emergencyModal');
            if (emergencyModal) {
                emergencyModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            
            // Reset form
            this.reset();
        });
    }
    
    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            // In a real app, you would send this to a backend
            console.log('Newsletter Subscription:', email);
            
            // Show confirmation
            showConfirmation('Thank you for subscribing to our newsletter!');
            
            // Reset form
            this.reset();
        });
    }
}

// Animation Initialization
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Handle counter animations
                if (entry.target.classList.contains('animate-counter')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements with animation classes
    document.querySelectorAll('.animate-counter').forEach(el => {
        observer.observe(el);
    });
    
    // Animate counter numbers
    function animateCounter(counterElement) {
        const target = parseInt(counterElement.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            const numberElement = counterElement.querySelector('.stat-number');
            if (numberElement) {
                // Format number with commas
                numberElement.textContent = Math.floor(current).toLocaleString();
            }
        }, 16);
    }
}

// Navigation
function initNavigation() {
    // Highlight current page in navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            (linkHref === 'index.html' && currentPage === '')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Confirmation Message
function showConfirmation(message) {
    // Create confirmation element
    const confirmation = document.createElement('div');
    confirmation.className = 'confirmation-message';
    confirmation.innerHTML = `
        <div style="position: fixed; top: 20px; right: 20px; background: var(--success); color: white; padding: 1rem 1.5rem; border-radius: var(--border-radius); box-shadow: var(--shadow); z-index: 3000; display: flex; align-items: center; gap: 0.8rem; max-width: 400px;">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(confirmation);
    
    // Remove after 5 seconds
    setTimeout(() => {
        confirmation.remove();
    }, 5000);
}

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only process internal page anchors
        if (href.startsWith('#') && href.length > 1) {
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        }
    });
});