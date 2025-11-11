// Keyboard Shortcuts System
document.addEventListener('DOMContentLoaded', () => {
    // Create modal HTML
    const modal = document.createElement('div');
    modal.className = 'shortcuts-modal';
    modal.id = 'shortcutsModal';
    modal.innerHTML = `
        <div class="shortcuts-content">
            <div class="shortcuts-header">
                <h2 class="shortcuts-title">⌨️ Keyboard Shortcuts</h2>
                <button class="shortcuts-close" id="closeShortcuts" aria-label="Close shortcuts">×</button>
            </div>
            <div class="shortcuts-list">
                <div class="shortcut-item">
                    <span class="shortcut-desc">Show this help</span>
                    <span class="shortcut-key">SHIFT + ?</span>
                </div>
                <div class="shortcut-item">
                    <span class="shortcut-desc">Toggle dark mode</span>
                    <span class="shortcut-key">D</span>
                </div>
                <div class="shortcut-item">
                    <span class="shortcut-desc">Search resources</span>
                    <span class="shortcut-key">/</span>
                </div>
                <div class="shortcut-item">
                    <span class="shortcut-desc">Open chatbot</span>
                    <span class="shortcut-key">C</span>
                </div>
                <div class="shortcut-item">
                    <span class="shortcut-desc">Go to home</span>
                    <span class="shortcut-key">H</span>
                </div>
                <div class="shortcut-item">
                    <span class="shortcut-desc">Go to resources</span>
                    <span class="shortcut-key">R</span>
                </div>
                <div class="shortcut-item">
                    <span class="shortcut-desc">Scroll to top</span>
                    <span class="shortcut-key">Double Tap ↑</span>
                </div>
                <div class="shortcut-item">
                    <span class="shortcut-desc">Close modal/popup</span>
                    <span class="shortcut-key">ESC</span>
                </div>
            </div>
            <div class="shortcuts-footer">
                💡 Press <strong>?</strong> anytime to see shortcuts
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Close modal functions
    const closeModal = () => {
        modal.classList.remove('active');
    };

    document.getElementById('closeShortcuts').addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Keyboard shortcuts handler
    document.addEventListener('keydown', (e) => {
        // Don't trigger if user is typing in input/textarea
        if (e.target.matches('input, textarea')) return;

        switch(e.key) {
            case '?':
                e.preventDefault();
                modal.classList.toggle('active');
                break;
            
            case 'Escape':
                if (modal.classList.contains('active')) {
                    closeModal();
                }
                break;
            
            case 'd':
            case 'D':
                e.preventDefault();
                document.getElementById('theme-toggle')?.click();
                if (window.toast) {
                    toast.show('Dark mode toggled', 'info', 2000);
                }
                break;
            
            case '/':
                e.preventDefault();
                const searchInput = document.getElementById('searchInput');
                if (searchInput) {
                    searchInput.focus();
                    if (window.toast) {
                        toast.show('Search activated', 'info', 2000);
                    }
                } else {
                    if (window.toast) {
                        toast.show('Search not available on this page', 'warning', 2000);
                    }
                }
                break;
            
            case 'c':
            case 'C':
                e.preventDefault();
                const widgetTrigger = document.getElementById('widgetTrigger');
                if (widgetTrigger) {
                    widgetTrigger.click();
                    if (window.toast) {
                        toast.show('Chatbot opened', 'info', 2000);
                    }
                }
                break;
            
            case 'h':
            case 'H':
                e.preventDefault();
                if (!window.location.pathname.includes('index.html') && !window.location.pathname.endsWith('/')) {
                    if (window.toast) {
                        toast.show('Going to home...', 'info', 2000);
                    }
                    setTimeout(() => {
                        window.location.href = window.location.pathname.includes('/pages/') 
                            ? '../index.html' 
                            : 'index.html';
                    }, 500);
                } else {
                    if (window.toast) {
                        toast.show('Already on home page', 'info', 2000);
                    }
                }
                break;
            
            case 'r':
            case 'R':
                e.preventDefault();
                if (!window.location.pathname.includes('resources.html')) {
                    if (window.toast) {
                        toast.show('Going to resources...', 'info', 2000);
                    }
                    setTimeout(() => {
                        window.location.href = window.location.pathname.includes('/pages/') 
                            ? 'resources.html' 
                            : 'pages/resources.html';
                    }, 500);
                } else {
                    if (window.toast) {
                        toast.show('Already on resources page', 'info', 2000);
                    }
                }
                break;
            
            case 'ArrowUp':
                // Double tap up arrow to scroll to top
                if (!e.repeat) {
                    const now = Date.now();
                    if (window.lastUpArrowTime && (now - window.lastUpArrowTime) < 500) {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        if (window.toast) {
                            toast.show('Scrolled to top', 'info', 2000);
                        }
                        window.lastUpArrowTime = 0;
                    } else {
                        window.lastUpArrowTime = now;
                    }
                }
                break;
        }
    });

    // Show hint on first visit
    if (true) {
        setTimeout(() => {
            if (window.toast) {
                toast.show('Tip: Press SHIFT + ? to see keyboard shortcuts', 'info', 5000);
            }
            localStorage.setItem('shortcuts-hint-shown', 'true');
        }, 3000);
    }
});