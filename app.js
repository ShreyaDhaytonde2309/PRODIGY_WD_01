// Purple Dreams Pro - Ultra Advanced Animations JavaScript

class PurpleDreamsPro {
    constructor() {
        this.particles = [];
        this.mouse = { x: 0, y: 0, trail: [] };
        this.isLoaded = false;
        this.scrollProgress = 0;
        this.magneticElements = [];
        this.observers = [];
        
        this.init();
    }
    
    init() {
        document.addEventListener('DOMContentLoaded', () => {
            this.setupLoadingScreen();
            this.setupParticleSystem();
            this.setupNavigation();
            this.setupScrollAnimations();
            this.setupMagneticElements();
            this.setupMorphingElements();
            this.setupCursorTrail();
            this.setupFormAnimations();
            this.setupPerformanceOptimizations();
            this.bindEvents();
        });
    }
    
    // Loading Screen with Advanced Animations
    setupLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        const progressBar = document.querySelector('.progress-bar');
        
        if (!loadingScreen) return;
        
        let progress = 0;
        const duration = 3000; // 3 seconds
        const startTime = Date.now();
        
        const updateProgress = () => {
            const elapsed = Date.now() - startTime;
            progress = Math.min(elapsed / duration, 1);
            
            // Eased progress for smooth animation
            const easedProgress = this.easeOutCubic(progress);
            
            if (progressBar) {
                progressBar.style.width = `${easedProgress * 100}%`;
            }
            
            if (progress < 1) {
                requestAnimationFrame(updateProgress);
            } else {
                setTimeout(() => {
                    loadingScreen.classList.add('hidden');
                    this.startMainAnimations();
                }, 500);
            }
        };
        
        requestAnimationFrame(updateProgress);
    }
    
    startMainAnimations() {
        this.isLoaded = true;
        
        // Trigger hero text animations
        const heroTexts = document.querySelectorAll('.split-text');
        heroTexts.forEach((text, index) => {
            setTimeout(() => {
                text.style.opacity = '1';
                text.style.transform = 'translateY(0) rotateX(0deg)';
            }, index * 300);
        });
        
        // Start particle system
        this.startParticleAnimation();
        
        // Initialize scroll animations
        this.initScrollAnimations();
    }
    
    // Advanced Particle System
    setupParticleSystem() {
        const canvas = document.getElementById('particleCanvas');
        if (!canvas) return;
        
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        
        this.resizeCanvas();
        this.createParticles();
        
        window.addEventListener('resize', () => this.resizeCanvas());
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        const particleCount = Math.min(150, Math.floor(window.innerWidth / 10));
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                size: Math.random() * 3 + 1,
                opacity: Math.random() * 0.8 + 0.2,
                color: this.getRandomPurpleColor(),
                connections: [],
                pulse: Math.random() * Math.PI * 2
            });
        }
    }
    
    getRandomPurpleColor() {
        const colors = [
            'rgba(107, 70, 193, 0.8)',
            'rgba(167, 139, 250, 0.8)',
            'rgba(196, 132, 252, 0.8)',
            'rgba(139, 92, 246, 0.8)',
            'rgba(232, 121, 249, 0.8)'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    startParticleAnimation() {
        if (!this.isLoaded || !this.ctx) return;
        
        const animate = () => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            
            // Update and draw particles
            this.particles.forEach((particle, index) => {
                // Update position with mouse attraction
                const mouseDistance = this.getDistance(particle, this.mouse);
                if (mouseDistance < 150) {
                    const force = (150 - mouseDistance) / 150;
                    const angle = Math.atan2(this.mouse.y - particle.y, this.mouse.x - particle.x);
                    particle.vx += Math.cos(angle) * force * 0.1;
                    particle.vy += Math.sin(angle) * force * 0.1;
                }
                
                // Apply physics
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.vx *= 0.99; // Friction
                particle.vy *= 0.99;
                
                // Boundary collision
                if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -0.8;
                if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -0.8;
                
                // Keep particles in bounds
                particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
                particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
                
                // Pulse animation
                particle.pulse += 0.05;
                const pulseSize = particle.size + Math.sin(particle.pulse) * 0.5;
                
                // Draw particle
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, pulseSize, 0, Math.PI * 2);
                this.ctx.fillStyle = particle.color;
                this.ctx.fill();
                
                // Draw connections
                this.particles.forEach((otherParticle, otherIndex) => {
                    if (index !== otherIndex) {
                        const distance = this.getDistance(particle, otherParticle);
                        if (distance < 100) {
                            const opacity = (100 - distance) / 100 * 0.3;
                            this.ctx.beginPath();
                            this.ctx.moveTo(particle.x, particle.y);
                            this.ctx.lineTo(otherParticle.x, otherParticle.y);
                            this.ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
                            this.ctx.lineWidth = 1;
                            this.ctx.stroke();
                        }
                    }
                });
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    getDistance(p1, p2) {
        return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
    }
    
    // Enhanced Navigation System
    setupNavigation() {
        const navbar = document.getElementById('navbar');
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');
        const navLinks = document.querySelectorAll('.nav-link');
        
        if (!navbar) return;
        
        // Scroll effects
        let lastScrollTop = 0;
        let isScrolled = false;
        
        const handleScroll = () => {
            const scrollTop = window.pageYOffset;
            this.scrollProgress = scrollTop / (document.documentElement.scrollHeight - window.innerHeight);
            
            // Navbar scroll effects
            if (scrollTop > 100 && !isScrolled) {
                navbar.classList.add('scrolled');
                isScrolled = true;
            } else if (scrollTop <= 100 && isScrolled) {
                navbar.classList.remove('scrolled');
                isScrolled = false;
            }
            
            // Auto-hide navbar on scroll down (mobile)
            if (window.innerWidth <= 768) {
                if (scrollTop > lastScrollTop + 5 && scrollTop > 200) {
                    navbar.style.transform = 'translateY(-100%)';
                } else if (scrollTop < lastScrollTop - 5) {
                    navbar.style.transform = 'translateY(0)';
                }
            }
            
            lastScrollTop = scrollTop;
            
            // Update active section
            this.updateActiveSection();
            
            // Parallax effects
            this.updateParallaxEffects();
        };
        
        // Throttled scroll handler
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
        
        // Mobile menu toggle
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
                
                const isExpanded = navMenu.classList.contains('active');
                hamburger.setAttribute('aria-expanded', isExpanded);
                
                // Prevent body scroll on mobile when menu is open
                document.body.style.overflow = isExpanded ? 'hidden' : '';
                
                // Animate menu items
                if (isExpanded) {
                    const menuItems = navMenu.querySelectorAll('.nav-item');
                    menuItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateX(0) scale(1)';
                        }, index * 100);
                    });
                }
            });
        }
        
        // Enhanced nav link interactions
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    // Close mobile menu
                    if (navMenu.classList.contains('active')) {
                        hamburger.classList.remove('active');
                        navMenu.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                    
                    // Smooth scroll with custom easing
                    this.smoothScrollTo(targetSection.offsetTop - 80);
                    
                    // Update active link
                    this.updateActiveLink(link);
                }
            });
        });
    }
    
    updateActiveSection() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        const scrollPos = window.pageYOffset + 120;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    updateActiveLink(activeLink) {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => link.classList.remove('active'));
        if (activeLink) activeLink.classList.add('active');
    }
    
    smoothScrollTo(targetPosition) {
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 1200;
        let start = null;
        
        const animation = (currentTime) => {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const progress = Math.min(timeElapsed / duration, 1);
            const easeProgress = this.easeInOutCubic(progress);
            
            window.scrollTo(0, startPosition + distance * easeProgress);
            
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        };
        
        requestAnimationFrame(animation);
    }
    
    // Magnetic Elements System
    setupMagneticElements() {
        this.magneticElements = document.querySelectorAll('.magnetic-element');
        
        this.magneticElements.forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                this.startMagneticEffect(element);
            });
            
            element.addEventListener('mouseleave', (e) => {
                this.endMagneticEffect(element);
            });
            
            element.addEventListener('mousemove', (e) => {
                this.updateMagneticEffect(element, e);
            });
        });
    }
    
    startMagneticEffect(element) {
        element.style.transition = 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    }
    
    endMagneticEffect(element) {
        element.style.transform = 'translate(0, 0) scale(1)';
        element.style.transition = 'transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    }
    
    updateMagneticEffect(element, event) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = (event.clientX - centerX) * 0.3;
        const deltaY = (event.clientY - centerY) * 0.3;
        
        element.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.05)`;
    }
    
    // Morphing Elements
    setupMorphingElements() {
        const morphingLogo = document.getElementById('morphingLogo');
        
        if (morphingLogo) {
            morphingLogo.addEventListener('mouseenter', () => {
                this.triggerLogoMorph();
            });
            
            // Scroll-based morphing
            window.addEventListener('scroll', () => {
                const scrollPercent = this.scrollProgress;
                this.updateLogoMorph(scrollPercent);
            });
        }
        
        // Service card morphing
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.triggerCardMorph(card);
            });
        });
    }
    
    triggerLogoMorph() {
        const logoShapes = document.querySelectorAll('.logo-shape');
        logoShapes.forEach((shape, index) => {
            setTimeout(() => {
                shape.style.animation = 'elasticBounce 0.6s cubic-bezier(0.68, -0.6, 0.32, 1.6)';
                shape.style.transform = `scale(${1.2 + index * 0.1})`;
            }, index * 100);
        });
        
        setTimeout(() => {
            logoShapes.forEach(shape => {
                shape.style.transform = 'scale(1)';
                shape.style.animation = 'particleFloat 3s ease-in-out infinite';
            });
        }, 1000);
    }
    
    updateLogoMorph(scrollPercent) {
        const logoText = document.querySelector('.logo-text');
        if (logoText) {
            const hueRotation = scrollPercent * 360;
            logoText.style.filter = `hue-rotate(${hueRotation}deg)`;
        }
    }
    
    triggerCardMorph(card) {
        const cardGlow = card.querySelector('.card-glow');
        if (cardGlow) {
            cardGlow.style.opacity = '0.15';
            cardGlow.style.animation = 'cosmicFlow 3s ease-in-out';
        }
    }
    
    // Scroll-triggered Animations
    setupScrollAnimations() {
        const animatedElements = document.querySelectorAll(
            '.reveal-text, .fade-in-up, .fade-in-left, .fade-in-right, .content-item, .service-card, .portfolio-item, .contact-form-wrapper, .contact-info'
        );
        
        // Intersection Observer for reveal animations
        this.scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Special animations for specific elements
                    if (entry.target.classList.contains('reveal-text')) {
                        const sectionLine = entry.target.parentElement.querySelector('.section-line');
                        if (sectionLine) {
                            setTimeout(() => {
                                sectionLine.classList.add('revealed');
                            }, 300);
                        }
                    }
                    
                    // Staggered animations for grids
                    if (entry.target.classList.contains('content-item') || 
                        entry.target.classList.contains('service-card') || 
                        entry.target.classList.contains('portfolio-item')) {
                        
                        const siblings = entry.target.parentElement.children;
                        const index = Array.from(siblings).indexOf(entry.target);
                        entry.target.style.animationDelay = `${index * 200}ms`;
                    }
                }
            });
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(el => {
            this.scrollObserver.observe(el);
        });
    }
    
    initScrollAnimations() {
        // Timeline-based animations for hero section
        const heroElements = document.querySelectorAll('.hero-subtitle, .hero-cta, .scroll-indicator');
        heroElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 1200 + index * 300);
        });
    }
    
    updateParallaxEffects() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        const scrollTop = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            const yPos = -(scrollTop * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        // Background shapes parallax
        const shapes = document.querySelectorAll('.shape');
        shapes.forEach((shape, index) => {
            const speed = 0.2 + index * 0.1;
            const yPos = scrollTop * speed;
            shape.style.transform = `translateY(${yPos}px) rotate(${scrollTop * 0.1}deg)`;
        });
    }
    
    // Cursor Trail System
    setupCursorTrail() {
        if (window.innerWidth <= 768) return; // Disable on mobile
        
        const cursorTrail = document.getElementById('cursorTrail');
        if (!cursorTrail) return;
        
        let mouseX = 0, mouseY = 0;
        let trailX = 0, trailY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            this.mouse.x = mouseX;
            this.mouse.y = mouseY;
            
            // Add to trail history
            this.mouse.trail.push({ x: mouseX, y: mouseY, time: Date.now() });
            if (this.mouse.trail.length > 10) {
                this.mouse.trail.shift();
            }
        });
        
        const animateTrail = () => {
            trailX += (mouseX - trailX) * 0.1;
            trailY += (mouseY - trailY) * 0.1;
            
            cursorTrail.style.transform = `translate(${trailX - 10}px, ${trailY - 10}px)`;
            cursorTrail.style.opacity = '0.8';
            
            requestAnimationFrame(animateTrail);
        };
        
        animateTrail();
        
        // Hide cursor trail when not moving
        let hideTimer;
        document.addEventListener('mousemove', () => {
            clearTimeout(hideTimer);
            cursorTrail.style.opacity = '0.8';
            hideTimer = setTimeout(() => {
                cursorTrail.style.opacity = '0';
            }, 1000);
        });
    }
    
    // Form Animations
    setupFormAnimations() {
        const form = document.getElementById('contactForm');
        const inputs = document.querySelectorAll('.magical-input');
        
        inputs.forEach(input => {
            input.addEventListener('focus', (e) => {
                this.triggerInputAnimation(e.target, true);
            });
            
            input.addEventListener('blur', (e) => {
                this.triggerInputAnimation(e.target, false);
            });
        });
        
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.triggerSubmitAnimation();
            });
        }
    }
    
    triggerInputAnimation(input, isFocus) {
        const glow = input.nextElementSibling;
        
        if (isFocus) {
            input.style.transform = 'scale(1.02)';
            input.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.3)';
            if (glow) glow.style.opacity = '0.15';
        } else {
            input.style.transform = 'scale(1)';
            input.style.boxShadow = 'none';
            if (glow) glow.style.opacity = '0';
        }
    }
    
    triggerSubmitAnimation() {
        const submitBtn = document.querySelector('.submit-btn');
        if (submitBtn) {
            submitBtn.style.animation = 'elasticBounce 0.6s cubic-bezier(0.68, -0.6, 0.32, 1.6)';
            
            // Create ripple effect
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 0;
                height: 0;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                animation: rippleEffect 0.6s ease-out;
                pointer-events: none;
            `;
            
            submitBtn.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
                submitBtn.style.animation = '';
            }, 600);
        }
    }
    
    // Performance Optimizations
    setupPerformanceOptimizations() {
        // Lazy load animations for better performance
        const lazyElements = document.querySelectorAll('[data-lazy-animation]');
        
        const lazyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const animationType = entry.target.dataset.lazyAnimation;
                    this.triggerLazyAnimation(entry.target, animationType);
                    lazyObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        lazyElements.forEach(el => lazyObserver.observe(el));
        
        // Optimize particle count based on device performance
        const performanceMetrics = this.getPerformanceMetrics();
        if (performanceMetrics.isLowEnd) {
            this.particles = this.particles.slice(0, 50); // Reduce particles
        }
        
        // Throttle scroll events
        this.throttle = (func, limit) => {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            }
        };
    }
    
    getPerformanceMetrics() {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        const debugInfo = gl && gl.getExtension('WEBGL_debug_renderer_info');
        const renderer = debugInfo && gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
        
        return {
            isLowEnd: navigator.hardwareConcurrency <= 2 || 
                     (renderer && renderer.toLowerCase().includes('intel')),
            deviceMemory: navigator.deviceMemory || 4,
            connection: navigator.connection?.effectiveType || '4g'
        };
    }
    
    triggerLazyAnimation(element, type) {
        switch (type) {
            case 'fade':
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
                break;
            case 'scale':
                element.style.transform = 'scale(1)';
                break;
            case 'rotate':
                element.style.transform = 'rotate(0deg)';
                break;
        }
    }
    
    // Event Bindings
    bindEvents() {
        // Window resize handler
        window.addEventListener('resize', this.throttle(() => {
            this.resizeCanvas();
            this.updateResponsiveElements();
        }, 250));
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const navMenu = document.getElementById('navMenu');
                const hamburger = document.getElementById('hamburger');
                
                if (navMenu && navMenu.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });
        
        // Touch events for mobile
        if ('ontouchstart' in window) {
            this.setupTouchEvents();
        }
        
        // Page visibility API for performance
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseAnimations();
            } else {
                this.resumeAnimations();
            }
        });
    }
    
    setupTouchEvents() {
        let touchStartY = 0;
        
        document.addEventListener('touchstart', (e) => {
            touchStartY = e.touches[0].clientY;
        }, { passive: true });
        
        document.addEventListener('touchmove', (e) => {
            const touchY = e.touches[0].clientY;
            const diff = touchStartY - touchY;
            
            // Trigger pull-to-refresh-like animations
            if (diff < -100 && window.pageYOffset === 0) {
                this.triggerPullToRefreshAnimation();
            }
        }, { passive: true });
    }
    
    triggerPullToRefreshAnimation() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            navbar.style.animation = 'elasticBounce 0.6s cubic-bezier(0.68, -0.6, 0.32, 1.6)';
            setTimeout(() => {
                navbar.style.animation = '';
            }, 600);
        }
    }
    
    updateResponsiveElements() {
        // Update particle system for new screen size
        if (window.innerWidth <= 768) {
            this.particles = this.particles.slice(0, 50);
        } else if (this.particles.length < 100) {
            this.createParticles();
        }
        
        // Update magnetic effects
        if (window.innerWidth <= 768) {
            this.magneticElements.forEach(el => {
                el.style.transform = 'none';
            });
        }
    }
    
    pauseAnimations() {
        const animatedElements = document.querySelectorAll('[style*="animation"]');
        animatedElements.forEach(el => {
            el.style.animationPlayState = 'paused';
        });
    }
    
    resumeAnimations() {
        const animatedElements = document.querySelectorAll('[style*="animation"]');
        animatedElements.forEach(el => {
            el.style.animationPlayState = 'running';
        });
    }
    
    // Easing Functions
    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    }
    
    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
    
    easeOutElastic(t) {
        const c4 = (2 * Math.PI) / 3;
        return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
    }
}

// Initialize the application
const purpleDreamsPro = new PurpleDreamsPro();

// Additional utility functions
function createRippleEffect(element, event) {
    const ripple = document.createElement('div');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        top: ${y}px;
        left: ${x}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    `;
    
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple effect to buttons
document.addEventListener('click', (e) => {
    if (e.target.matches('.cta-button, .submit-btn, .nav-link')) {
        createRippleEffect(e.target, e);
    }
});

// Enhanced scroll indicator
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
            purpleDreamsPro.smoothScrollTo(aboutSection.offsetTop - 80);
        }
    });
}

// Console welcome message
console.log('%c🟣 Purple Dreams Pro Initialized! 🟣', 'color: #8B5CF6; font-size: 20px; font-weight: bold;');
console.log('%c✨ Advanced animations and particle effects are now active!', 'color: #A78BFA; font-size: 14px;');

// Export for potential external usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PurpleDreamsPro;
}