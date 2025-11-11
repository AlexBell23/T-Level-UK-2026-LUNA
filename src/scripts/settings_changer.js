
theme_toggle.addEventListener("click", function(theme) {
    var theme = localStorage.getItem("theme")
    if (theme == "dark") {
        theme = "light"
    } else {
        theme = "dark"
    }
    localStorage.setItem("theme", theme);
    settings_changer()
    location.reload()
})
      
function settings_changer() { 
    //put into page to enable dark mode, use css with .dark-mode
    var theme = localStorage.getItem("theme");
    if (theme === "dark") {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.add("light-mode");
    }
    // font-size-loader.js
    (function() {
        const storageKey = 'selectedFontSize';
        const defaultSize = 'medium';
        
        function loadSavedFontSize() {
            try {
                const savedSize = localStorage.getItem(storageKey) || defaultSize;
                document.body.classList.remove('font-small', 'font-medium', 'font-large');
                document.body.classList.add(`font-${savedSize}`);
            } catch (error) {
                console.warn('Could not load font size from localStorage:', error);
                document.body.classList.add(`font-${defaultSize}`);
            }
        }
        
        // Load immediately if DOM is ready, otherwise wait
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', loadSavedFontSize);
        } else {
            loadSavedFontSize();
        }
    })();
}

settings_changer()