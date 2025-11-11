// Scroll to Top Button
document.addEventListener('DOMContentLoaded', () => {
    // Create button
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '↑';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    scrollBtn.setAttribute('title', 'Back to top');
    document.body.appendChild(scrollBtn);

    // Show/hide on scroll with debounce
    let scrollTimeout;
    let lastScrollY = window.pageYOffset;
    
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        
        const currentScrollY = window.pageYOffset;
        
        // Show button when scrolled down 300px
        if (currentScrollY > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
        
        lastScrollY = currentScrollY;
    }, { passive: true });

    // Smooth scroll to top
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // Show toast feedback
        if (window.toast) {
            toast.show("Scrolled to top", "info", 2000);
        }
    });

    // Watch for chatbot widget state changes
    const chatbotWidget = document.getElementById('chatbotWidget');
    if (chatbotWidget) {
        const observer = new MutationObserver(() => {
            // Re-position button based on chatbot state
            // CSS handles this, but we can add additional logic here if needed
        });
        
        observer.observe(chatbotWidget, {
            attributes: true,
            attributeFilter: ['class']
        });
    }

    // Also support keyboard shortcut (Home key)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Home' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
});