// Testimonials Expansion Functionality
document.addEventListener('DOMContentLoaded', function() {
    const testimonialBoxes = document.querySelectorAll('.testimonial-box');
    
    testimonialBoxes.forEach(box => {
        const readMoreBtn = box.querySelector('.read-more-btn');
        const readLessBtn = box.querySelector('.read-less-btn');
        
        // Read More button click
        if (readMoreBtn) {
            readMoreBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                box.classList.add('expanded');
            });
        }
        
        // Read Less button click
        if (readLessBtn) {
            readLessBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                box.classList.remove('expanded');
            });
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // CTA Sign Up button
    const ctaSignUpBtn = document.getElementById('cta-sign-up');
    if (ctaSignUpBtn) {
        ctaSignUpBtn.addEventListener('click', function() {
            const signInNav = document.getElementById('sign_in_nav');
            if (signInNav) {
                signInNav.click();
            }
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// ============================================
// ANIMATED COUNTER FOR STATS SECTION
// ============================================

// Run this immediately, not waiting for DOMContentLoaded
(function() {
    console.log('Stats animation script loaded');
    
    // Wait for DOM to be ready
    const initStatsAnimation = () => {
        console.log('Initializing stats animation...');
        
        const statsSection = document.querySelector('.stats');
        console.log('Stats section found:', statsSection);
        
        if (!statsSection) {
            console.error('Stats section not found!');
            return;
        }
        
        const statNumbers = statsSection.querySelectorAll('.stat-number');
        console.log('Found stat numbers:', statNumbers.length);
        
        if (statNumbers.length === 0) {
            console.error('No stat numbers found!');
            return;
        }

        // Easing function for smooth animation
        const easeOutQuart = (t) => {
            return 1 - Math.pow(1 - t, 4);
        };

        // Animate counter from 0 to target value
        const animateCounter = (element, target, duration = 2000, suffix = '') => {
            console.log(`Animating ${target}${suffix}`);
            const start = 0;
            const startTime = performance.now();
            
            const updateCounter = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = easeOutQuart(progress);
                
                const current = Math.floor(start + (target - start) * easedProgress);
                element.textContent = current + suffix;
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    // Ensure final value is exact
                    element.textContent = target + suffix;
                    console.log(`Animation complete: ${target}${suffix}`);
                    
                    // Add a little bounce effect at the end
                    element.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        element.style.transform = 'scale(1)';
                    }, 200);
                }
            };
            
            requestAnimationFrame(updateCounter);
        };

        // Check if stats section is already in view
        const rect = statsSection.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;
        
        console.log('Stats in view on load:', isInView);
        console.log('Stats position:', rect.top, 'Window height:', window.innerHeight);

        let hasAnimated = false;

        const startAnimation = () => {
            if (hasAnimated) {
                console.log('Already animated, skipping');
                return;
            }
            
            hasAnimated = true;
            console.log('Starting animation!');
            
            statNumbers.forEach((stat, index) => {
                const text = stat.textContent.trim();
                const isPercentage = text.includes('%');
                const value = parseInt(text.replace('%', '').replace(/,/g, ''));
                
                console.log(`Stat ${index}: "${text}" -> ${value}${isPercentage ? '%' : ''}`);
                
                // Set initial value to 0
                stat.textContent = '0' + (isPercentage ? '%' : '');
                
                // Add transition for scale effect
                stat.style.transition = 'transform 0.2s ease';
                
                // Stagger the animations slightly
                setTimeout(() => {
                    animateCounter(stat, value, 2000, isPercentage ? '%' : '');
                }, index * 150);
            });
        };

        // If already in view, animate immediately
        if (isInView) {
            console.log('Stats visible on load, animating now');
            setTimeout(startAnimation, 500); // Small delay to ensure page is settled
        }

        // Intersection Observer to trigger animation when stats come into view
        const statsObserver = new IntersectionObserver((entries) => {
            console.log('IntersectionObserver triggered');
            entries.forEach(entry => {
                console.log('Entry intersecting:', entry.isIntersecting);
                if (entry.isIntersecting) {
                    startAnimation();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { 
            threshold: 0.2,
            rootMargin: '0px'
        });

        statsObserver.observe(statsSection);
        console.log('IntersectionObserver set up');

        // Add subtle hover effect to stat boxes
        const statBoxes = document.querySelectorAll('.stat-box');
        statBoxes.forEach(box => {
            box.addEventListener('mouseenter', function() {
                const statNumber = this.querySelector('.stat-number');
                if (statNumber && hasAnimated) {
                    statNumber.style.transform = 'scale(1.05)';
                }
            });
            
            box.addEventListener('mouseleave', function() {
                const statNumber = this.querySelector('.stat-number');
                if (statNumber && hasAnimated) {
                    statNumber.style.transform = 'scale(1)';
                }
            });
        });
    };

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initStatsAnimation);
    } else {
        // DOM already loaded
        initStatsAnimation();
    }
})();