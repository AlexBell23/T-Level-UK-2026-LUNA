//gets the sign in state
let sign_in_state;
try {
    sign_in_state = sessionStorage.getItem("save_sign_in_state");
} catch (error) {
    sign_in_state = false;
}
//shows/hides nav buttons based on sign in state
if (sign_in_state == "true") {
    document.getElementById("sign_in_nav").style.display = "none";
} else {
    document.getElementById("profile_nav").style.display = "none";
}

/*Start AI Code (edited)*/

// Load and inject the sign-in popup HTML
if (window.location.pathname.endsWith('index.html')) {

    console.log("index page detected");

    fetch('pages/sign_in_popup.html')
        .then(response => response.text())
        .then(html => {
            // Only inject the popup div, not the whole HTML file
            const temp = document.createElement('div');
            temp.innerHTML = html;
            const popup = temp.querySelector('#sign_in_popup');
            document.getElementById('sign_in_container').appendChild(popup);
            
            const signInNav = document.getElementById('sign_in_nav');
            if (signInNav) {
                signInNav.addEventListener('click', function() {
                    popup.showPopover();

                    if (!document.querySelector('script[src="scripts/sign_in.js"]')) {
                        let script = document.createElement('script');
                        script.src = 'scripts/sign_in.js';
                        document.body.appendChild(script);
                    }
                });
            }
            
            // new: Attach listener to "Create Account" button after sign-in popup is loaded
            const createAccLink = document.getElementById('create_account_link');
            if (createAccLink) {
                console.log('create_account_link found! Attaching listener...');
                createAccLink.addEventListener('click', function() {
                    console.log('Create account button clicked!');
                    
                    // Check if script already loaded
                    if (!document.querySelector('script[src="scripts/create_account.js"]')) {
                        console.log('Loading create_account.js...');
                        let script = document.createElement('script');
                        script.src = 'scripts/create_account.js';
                        script.onload = () => console.log('create_account.js loaded successfully!');
                        script.onerror = () => console.error('Failed to load create_account.js');
                        document.body.appendChild(script);
                    } else {
                        console.log('create_account.js already loaded');
                    }
                });
            } else {
                console.error('create_account_link not found in sign-in popup');
            }
        });
        
} else {

    console.log("not index page detected");

    fetch('sign_in_popup.html')
        .then(response => response.text())
        .then(html => {
            // Only inject the popup div, not the whole HTML file
            const temp = document.createElement('div');
            temp.innerHTML = html;
            const popup = temp.querySelector('#sign_in_popup');
            document.getElementById('sign_in_container').appendChild(popup);
            
            const signInNav = document.getElementById('sign_in_nav');
            const signInFromAcc = document.getElementById('accounts_sign_in');
            if (signInNav) {
                signInNav.addEventListener('click', function() {
                    popup.showPopover();

                    if (!document.querySelector('script[src="../scripts/sign_in.js"]')) {
                        let script = document.createElement('script');
                        script.src = '../scripts/sign_in.js';
                        document.body.appendChild(script);
                    }
                });
                signInFromAcc.addEventListener('click', function() {
                    popup.showPopover();

                    if (!document.querySelector('script[src="../scripts/sign_in.js"]')) {
                        let script = document.createElement('script');
                        script.src = '../scripts/sign_in.js';
                        document.body.appendChild(script);
                    }
                });
            }
            
            // new: Attach listener to "Create Account" button after sign-in popup is loaded
            const createAccLink = document.getElementById('create_account_link');
            if (createAccLink) {
                console.log('create_account_link found! Attaching listener...');
                createAccLink.addEventListener('click', function() {
                    console.log('Create account button clicked!');
                    
                    // Check if script already loaded
                    if (!document.querySelector('script[src="../scripts/create_account.js"]')) {
                        console.log('Loading create_account.js...');
                        let script = document.createElement('script');
                        script.src = '../scripts/create_account.js';
                        script.onload = () => console.log('create_account.js loaded successfully!');
                        script.onerror = () => console.error('Failed to load create_account.js');
                        document.body.appendChild(script);
                    } else {
                        console.log('create_account.js already loaded');
                    }
                });
            } else {
                console.error('create_account_link not found in sign-in popup');
            }
        });
}

/*End AI Code*/