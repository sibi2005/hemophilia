// Animation Management System

const AnimationManager = {
    // Initialize animations
    init() {
        this.setupScrollAnimations();
        this.setupHoverAnimations();
        this.setupButtonEffects();
        this.setupPageTransitions();
        
        console.log('Animation Manager Initialized');
    },
    
    // Setup scroll-triggered animations
    setupScrollAnimations() {
        // Use Intersection Observer for scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add animation class when element is in view
                    entry.target.classList.add('animate-in-view');
                    
                    // Handle specific animation types
                    if (entry.target.classList.contains('counter-animation')) {
                        this.animateCounter(entry.target);
                    }
                    
                    if (entry.target.classList.contains('progress-animation')) {
                        this.animateProgressBar(entry.target);
                    }
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observe all elements with animation classes
        document.querySelectorAll('[data-animate]').forEach(el => {
            observer.observe(el);
        });
        
        // Add CSS class for initial page load animations
        document.body.classList.add('page-loaded');
    },
    
    // Setup hover animations
    setupHoverAnimations() {
        // Add hover effects to cards
        document.querySelectorAll('.card, .service-card, .quick-link-card').forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                e.currentTarget.classList.add('hover-active');
            });
            
            card.addEventListener('mouseleave', (e) => {
                e.currentTarget.classList.remove('hover-active');
            });
        });
        
        // Add ripple effect to buttons
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', function(e) {
                // Create ripple element
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.7);
                    transform: scale(0);
                    animation: ripple-animation 0.6s linear;
                    width: ${size}px;
                    height: ${size}px;
                    top: ${y}px;
                    left: ${x}px;
                `;
                
                this.appendChild(ripple);
                
                // Remove ripple after animation
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    },
    
    // Setup button effects
    setupButtonEffects() {
        // Add loading state to form buttons
        document.querySelectorAll('form').forEach(form => {
            form.addEventListener('submit', (e) => {
                const submitBtn = form.querySelector('button[type="submit"]');
                if (submitBtn) {
                    const originalText = submitBtn.innerHTML;
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                    submitBtn.disabled = true;
                    
                    // Reset button after 3 seconds (for demo)
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    }, 3000);
                }
            });
        });
    },
    
    // Setup page transitions
    setupPageTransitions() {
        // Add transition class to body
        document.body.classList.add('page-transition');
        
        // Smooth page transitions for navigation
        document.querySelectorAll('a').forEach(link => {
            // Skip external links and anchor links
            if (link.hostname === window.location.hostname && 
                !link.hash && 
                link.getAttribute('href') !== '#' &&
                !link.getAttribute('href').endsWith('.pdf')) {
                
                link.addEventListener('click', (e) => {
                    // Only handle internal navigation
                    if (link.target === '' || link.target === '_self') {
                        e.preventDefault();
                        
                        // Add loading state
                        document.body.classList.add('page-loading');
                        
                        // Navigate after short delay for animation
                        setTimeout(() => {
                            window.location.href = link.href;
                        }, 300);
                    }
                });
            }
        });
    },
    
    // Animate counter numbers
    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target') || element.textContent.replace(/,/g, ''));
        const duration = 2000; // 2 seconds
        const start = 0;
        const increment = target / (duration / 16); // 60fps
        
        let current = start;
        const numberElement = element.querySelector('.number') || element;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format number with commas
            numberElement.textContent = Math.floor(current).toLocaleString();
        }, 16);
    },
    
    // Animate progress bars
    animateProgressBar(element) {
        const progress = element.getAttribute('data-progress') || 100;
        const bar = element.querySelector('.progress-bar') || element;
        
        // Reset width
        bar.style.width = '0%';
        
        // Animate to target width
        setTimeout(() => {
            bar.style.transition = 'width 1.5s ease-in-out';
            bar.style.width = `${progress}%`;
        }, 100);
    },
    
    // Create floating elements
    createFloatingElements() {
        // Create floating awareness ribbons
        const container = document.querySelector('.hero') || document.body;
        for (let i = 0; i < 5; i++) {
            const ribbon = document.createElement('div');
            ribbon.className = 'floating-ribbon';
            ribbon.innerHTML = '<i class="fas fa-ribbon"></i>';
            ribbon.style.cssText = `
                position: absolute;
                color: var(--ribbon-red);
                opacity: 0.3;
                font-size: ${20 + Math.random() * 30}px;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: float ${6 + Math.random() * 4}s ease-in-out infinite;
                animation-delay: ${Math.random() * 5}s;
                z-index: 1;
            `;
            
            container.appendChild(ribbon);
        }
    },
    
    // Create particle effect
    createParticleEffect(container, count = 30) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: ${2 + Math.random() * 4}px;
                height: ${2 + Math.random() * 4}px;
                background: var(--primary-blue);
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                opacity: ${0.2 + Math.random() * 0.3};
                animation: particle-float ${3 + Math.random() * 7}s linear infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            
            container.appendChild(particle);
        }
    },
    
    // Typewriter effect
    typewriter(element, text, speed = 50) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
};

// Initialize Animation Manager
document.addEventListener('DOMContentLoaded', () => {
    AnimationManager.init();
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes float {
            0%, 100% {
                transform: translateY(0) rotate(0deg);
            }
            50% {
                transform: translateY(-20px) rotate(5deg);
            }
        }
        
        @keyframes particle-float {
            0% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 0.5;
            }
            90% {
                opacity: 0.5;
            }
            100% {
                transform: translateY(-100px) translateX(${Math.random() * 100 - 50}px);
                opacity: 0;
            }
        }
        
        .page-transition {
            animation: pageFadeIn 0.5s ease-out;
        }
        
        .page-loading {
            opacity: 0.7;
            pointer-events: none;
        }
        
        .page-loading:before {
            content: '';
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 50px;
            height: 50px;
            border: 3px solid var(--light-gray);
            border-top: 3px solid var(--primary-blue);
            border-radius: 50%;
            animation: spin 1s linear infinite;
            z-index: 9999;
        }
        
        .btn {
            position: relative;
            overflow: hidden;
        }
        
        .hover-active {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }
        
        .animate-in-view {
            animation: fadeInUp 0.8s ease-out;
        }
    `;
    
    document.head.appendChild(style);
});

// Export AnimationManager
window.AnimationManager = AnimationManager;