try {sign_in_state = sessionStorage.getItem("save_sign_in_state");}
catch {sign_in_state = "false";}

//hides PDFs by default and sets "is_open" to false
const iframe = document.getElementById("default_pdf");
iframe.style.display = "none";
let is_open = false;
element_list = [];
const searchInput = document.getElementById('searchInput');
const applyFilters = document.getElementById('applyFilters');

let tags_flag = -1;

// Get button store element
const buttonStore = document.getElementById("button_store");

// Show loading skeleton IMMEDIATELY
buttonStore.innerHTML = `
    <div class="skeleton-loader">
        ${Array(6).fill().map((_, index) => `
            <div class="skeleton-item" style="animation-delay: ${index * 0.1}s;">
                <div class="skeleton-header">
                    <div class="skeleton-title"></div>
                    <div class="skeleton-button"></div>
                </div>
                <div class="skeleton-text" style="width: 25%;"></div>
                <div class="skeleton-text" style="width: 20%;"></div>
                <div class="skeleton-tags"></div>
            </div>
        `).join('')}
    </div>
`;

// Helper function for search highlighting
function highlightText(text, searchTerm) {
    if (!searchTerm) return text;
    
    // Escape special regex characters
    const escapedTerm = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedTerm})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

pdf_data = fetch("../data/pdfs.json")
  .then(r => r.json())
  .then(list => {
    // Clear skeleton
    buttonStore.innerHTML = '';
    
    // Show success toast
    if (window.toast) {
        toast.show(`Loaded ${list.length} resources`, 'success', 2000);
    }
    
    // Create PDF buttons
    list.forEach(item => {

        tags_flag=+1;

        let pdf_link = document.createElement("li");
        let pdf_button = document.createElement("button");
        let pdf_title = document.createElement("h3");
        let pdf_exam = document.createElement("p");
        let pdf_type = document.createElement("p");
        let pdf_tags = document.createElement("div");

        pdf_title.textContent = item.title;
        pdf_exam.textContent = item.exam;
        pdf_type.textContent = item.type;
        pdf_button.textContent = "Open";
        pdf_tags.textContent = item.tags;

        pdf_button.addEventListener("click", function() {
            if (item.locked && sign_in_state !== "true") {
                toast.show("🔒 This resource is locked. Please sign in to access it.", "warning", 4000);
                iframe.style.display = "none";
                return;
            } else {
                if (is_open && iframe.src != item.url) {
                    iframe.style.display = "block";
                    pdf_button.textContent = "Close";
                } else if (is_open) {
                    iframe.style.display = "none";
                    is_open = false;
                    pdf_button.textContent = "Open";
                } else {
                    iframe.style.display = "block";
                    is_open = true;
                    pdf_button.textContent = "Close";
                }
                for (const n of element_list) {
                    if (n !== pdf_link) {
                        n.querySelector("button").textContent = "Open";
                    }
                }

                pdf_link.parentNode.insertBefore(iframe, pdf_link.nextSibling);
                iframe.src = item.url;
            }
        });
    
        let titleButtonWrapper = document.createElement("div");
        titleButtonWrapper.style.display = "flex";
        titleButtonWrapper.style.justifyContent = "space-between";
        titleButtonWrapper.style.alignItems = "center";
        titleButtonWrapper.style.width = "100%";
        titleButtonWrapper.style.marginBottom = "0.8rem";

        titleButtonWrapper.appendChild(pdf_title);
        titleButtonWrapper.appendChild(pdf_button);

        pdf_link.appendChild(titleButtonWrapper);
        pdf_link.appendChild(pdf_exam);
        pdf_link.appendChild(pdf_type);
        pdf_link.appendChild(pdf_tags);

        pdf_link.dataset.title = item.title;
        pdf_link.dataset.exam = item.exam;
        pdf_link.dataset.type = item.type;
        pdf_link.dataset.tags = item.tags;
        buttonStore.appendChild(pdf_link);
        element_list.push(pdf_link);

        pdf_button.classList.add('pdf-item');
        pdf_link.classList.add('pdf-item');
    });

    showAllResources();

    // Event listeners for searching
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        
        if (searchTerm == null || searchTerm === '') {
            showAllResources();
        } else {
            filterResources(searchTerm);
        }
    });
    
    // Event listener clearing the search bar
    clearSearch.addEventListener('click', function() {
        searchInput.value = '';
        showAllResources();
        optionFilters();
    });

    // Event listeners for adding filters
    applyFilters.addEventListener('click', function() {
        optionFilters();
    });
    
    // Event listener for clearing filters
    clearFilters.addEventListener('click', function() {
        document.getElementById('tags').value = '';
        document.getElementById('core_paper1').checked = false;
        document.getElementById('core_paper2').checked = false;
        document.getElementById('esp').checked = false;
        document.getElementById('osp').checked = false;
        document.getElementById('project').checked = false;
        document.getElementById('notes').checked = false;
        document.getElementById('mark_scheme').checked = false;
        document.getElementById('placement').checked = false;
        showAllResources();
    });

    // List of search suggestions
    const searchSuggestions = [
        'web development', 'python', 'cybersecurity', 'mobile app', 
        'database', 'html', 'css', 'javascript', 'flutter', 'sql', "data analytics",
        "example", "placement", "schedule", "information", "questions", "practice"
    ];
    
    // Adds the datalist element for search suggestions
    const datalist = document.createElement('datalist');
    datalist.id = 'searchSuggestions';
    searchSuggestions.forEach(suggestion => {
        const option = document.createElement('option');
        option.value = suggestion;
        datalist.appendChild(option);
    });
    document.body.appendChild(datalist);
    searchInput.setAttribute('list', 'searchSuggestions');
    document.getElementById('tags').setAttribute('list', 'searchSuggestions');

    // Hides and shows resources based on search term WITH HIGHLIGHTING
    function filterResources(searchTerm) {
        let visibleCount = 0;
        
        for (const i of element_list) {
            const title = i.dataset.title.toLowerCase();
            
            if (title.includes(searchTerm)) {
                i.style.display = "block";
                visibleCount++;
                
                // Highlight matching text in title
                const h3 = i.querySelector('h3');
                if (h3) {
                    h3.innerHTML = highlightText(i.dataset.title, searchTerm);
                }
            } else {
                i.style.display = 'none';
            }
        }
        
        // Update results count with color
        const resultsCount = document.getElementById('resultsCount');
        if (resultsCount) {
            if (visibleCount === 0) {
                resultsCount.textContent = '❌ No resources found';
                resultsCount.style.color = '#ef4444';
            } else {
                resultsCount.textContent = `✓ Found ${visibleCount} resource${visibleCount !== 1 ? 's' : ''}`;
                resultsCount.style.color = '#10b981';
            }
        }
    }

    // Shows all resources when not searching - REMOVES HIGHLIGHTS
    function showAllResources() {
        for (const i of element_list) {
            i.style.display = "block";
            
            // Remove highlights
            const h3 = i.querySelector('h3');
            if (h3) {
                h3.textContent = i.dataset.title;
            }
        }
        
        const resultsCount = document.getElementById('resultsCount');
        if (resultsCount) {
            resultsCount.textContent = '';
            resultsCount.style.color = '';
        }
    }

    function optionFilters() {
        // Get checkbox values
        let core_paper1 = document.getElementById('core_paper1').checked;
        let core_paper2 = document.getElementById('core_paper2').checked;
        let esp = document.getElementById('esp').checked;
        let osp = document.getElementById('osp').checked;
        let project = document.getElementById('project').checked;
        let notes = document.getElementById('notes').checked;
        let mark_scheme = document.getElementById('mark_scheme').checked;
        let placement = document.getElementById('placement').checked;
        
        // Get tags input value
        let tags_input = document.getElementById('tags').value.toLowerCase().replaceAll(" ", "");
        let tags_array = tags_input.split(',');

        for (const i of element_list) {
            i.style.display = "none";

            // Check and add tag filters
            let index_flag = 0;
            for (const tag of tags_array) {
                item_tags = i.dataset.tags.toLowerCase().replaceAll(" ", "").split(',');
                if (item_tags.includes(tag)) {
                    i.style.display = "block";
                }
                index_flag += 1;
            }
            
            // Check and add checkbox filters
            if (core_paper1) {
                if (i.dataset.exam.includes("Core Paper 1")) {
                    i.style.display = "block";
                }
            }
            if (core_paper2) {
                if (i.dataset.exam.includes("Core Paper 2")) {
                    i.style.display = "block";
                }
            }
            if (esp) {
                if (i.dataset.exam.includes("ESP")) {
                    i.style.display = "block";
                }
            }
            if (osp) {
                if (i.dataset.exam.includes("OSP")) {
                    i.style.display = "block";
                }
            }
            if (project) {
                if (i.dataset.type.includes("Project")) {
                    i.style.display = "block";
                }
            }
            if (notes) {
                if (i.dataset.type.includes("Notes")) {
                    i.style.display = "block";
                }
            }
            if (mark_scheme) {
                if (i.dataset.type.includes("Mark Scheme")) {
                    i.style.display = "block";
                }
            }
            if (placement) {
                if (i.dataset.type.includes("Placement")) {
                    i.style.display = "block";
                }
            }
            if (!core_paper1 && !core_paper2 && !esp && !osp && !project && !notes && !mark_scheme && !placement && tags_input === '') {
                showAllResources();
            }
        }
    }
})
.catch(error => {
    // Show error toast
    if (window.toast) {
        toast.show('Failed to load resources', 'error', 3000);
    }
    
    // Show error message
    buttonStore.innerHTML = `
        <div style="text-align: center; padding: 3rem; color: #ef4444;">
            <p style="font-size: 1.2rem; margin-bottom: 1rem;">⚠️ Failed to load resources</p>
            <p style="color: #6B7280;">Please refresh the page or try again later.</p>
            <button onclick="location.reload()" style="margin-top: 1rem; padding: 0.75rem 1.5rem; background: #146EB4; color: white; border: none; border-radius: 6px; cursor: pointer;">
                Retry
            </button>
        </div>
    `;
    console.error('Error loading PDFs:', error);
});