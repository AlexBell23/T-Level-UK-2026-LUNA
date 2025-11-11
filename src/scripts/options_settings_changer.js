
const toggle = document.getElementById('themeToggle');
const body = document.body;

// Load preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    //toggle.checked = true;
}

/*toggle.addEventListener('change', () => {
    if (toggle.checked) {
    body.classList.add('dark-mode');
    body.classList.remove('light-mode');
    localStorage.setItem('theme', 'dark');
    } else {
    body.classList.remove('dark-mode');
    localStorage.setItem('theme', 'light');
    }
});*/

//put into page to enable dark mode, use css with .dark-mode
    //const theme = localStorage.getItem("theme");
    //if (theme === "dark") {
    //document.body.classList.add("dark-mode");
    //}
//});

    
(function() {
    const storageKey = 'selectedFontSize';
    const defaultSize = 'medium';
    
    // Load saved font size immediately
    function loadFontSize() {
        const savedSize = localStorage.getItem(storageKey) || defaultSize;
        document.body.classList.remove('font-small', 'font-medium', 'font-large');
        document.body.classList.add(`font-${savedSize}`);
        return savedSize;
    }
    
// Load immediately
const currentSize = loadFontSize();

    // Font selector functionality
    document.addEventListener('DOMContentLoaded', function() {
        const fontSizeSelector = document.getElementById('fontSizeSelector');
        
        if (fontSizeSelector) {
            // Set current selection
            fontSizeSelector.value = currentSize;
            
            // Handle changes
            fontSizeSelector.addEventListener('change', function() {
                const selectedSize = this.value;
                document.body.classList.remove('font-small', 'font-medium', 'font-large');
                document.body.classList.add(`font-${selectedSize}`);
                localStorage.setItem(storageKey, selectedSize);
            });
        }
    });
})();