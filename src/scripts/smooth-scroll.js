// Universal Smooth Scroll Navigation
document.addEventListener('DOMContentLoaded', function() {
    
    // Detect if we're on the home page
    const isHomePage = window.location.pathname.endsWith('index.html') || 
                       window.location.pathname.endsWith('/') ||
                       window.location.pathname === '/';
    
    // Select all anchor links
    const anchorLinks = document.querySelectorAll('a[href*="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Check if link contains a hash
            if (!href.includes('#')) return;
            
            const [page, hash] = href.split('#');
            
            // If we're on home page and link is to home page section
            if (isHomePage && (page === '' || page === 'index.html' || page === '../index.html')) {
                e.preventDefault();
                scrollToSection(hash);
            }
            // If we're on another page, let the browser navigate normally
            // The hash will be handled on page load
        });
    });
    
    // Function to scroll to a section
    function scrollToSection(sectionId) {
        if (!sectionId) return;
        
        const targetSection = document.getElementById(sectionId);
        
        if (targetSection) {
            const navbar = document.querySelector('.navbar');
            const navbarHeight = navbar ? navbar.offsetHeight : 0;
            const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Update active state
            updateActiveDropdownLink(sectionId);
        }
    }
    
    // Update active link in dropdown
    function updateActiveDropdownLink(sectionId) {
        document.querySelectorAll('.dropdown-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(`#${sectionId}`)) {
                link.classList.add('active');
            }
        });
    }
    
    // Scroll to section from URL hash on page load
    if (isHomePage && window.location.hash) {
        setTimeout(() => {
            const hash = window.location.hash.substring(1);
            scrollToSection(hash);
        }, 100);
    }
    
    // Highlight current section on scroll (only on home page)
    if (isHomePage) {
        const sections = document.querySelectorAll('section[id]');
        
        function highlightNavOnScroll() {
            const scrollPos = window.scrollY + 150;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    updateActiveDropdownLink(sectionId);
                }
            });
        }
        
        // Throttle scroll event for performance
        let scrollTimeout;
        window.addEventListener('scroll', function() {
            if (scrollTimeout) {
                window.cancelAnimationFrame(scrollTimeout);
            }
            scrollTimeout = window.requestAnimationFrame(highlightNavOnScroll);
        });
        
        // Initial check
        highlightNavOnScroll();
    }
    
    // Mobile dropdown toggle
    const navDropdownLink = document.querySelector('.nav-dropdown > .nav-link');
    if (navDropdownLink) {
        navDropdownLink.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                this.closest('.nav-dropdown').classList.toggle('active');
            }
        });
    }
    
    // Close dropdown when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            const navDropdown = document.querySelector('.nav-dropdown');
            if (navDropdown && !navDropdown.contains(e.target)) {
                navDropdown.classList.remove('active');
            }
        }
    });
    
    // Close dropdown after clicking a link on mobile
    document.querySelectorAll('.dropdown-link').forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                const navDropdown = document.querySelector('.nav-dropdown');
                if (navDropdown) {
                    navDropdown.classList.remove('active');
                }
            }
        });
    });
});