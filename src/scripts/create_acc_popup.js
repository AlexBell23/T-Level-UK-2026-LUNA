//gets the sign in state


/*AI Code  |  Changed to Work for this Script*/

// Load and inject the sign-in popup HTML
if (window.location.pathname.endsWith('index.html')) {

    console.log("index page detected");

    fetch('pages/create_acc_popup.html')
        .then(response => response.text())
        .then(html => {
            // Only inject the popup div, not the whole HTML file
            const temp = document.createElement('div');
            temp.innerHTML = html;
            const popup = temp.querySelector('#create_acc_popup');
            document.getElementById('create_acc_container').appendChild(popup);
            const createAccNav = document.getElementById('create_account_link');
            if (createAccNav) {
            createAccNav.addEventListener('click', function() {
                popup.showPopover();

                let script = document.createElement('script');
                script.src = 'scripts/create_account.js';
                document.body.appendChild(script);
            });
            }
        });
} else {

    console.log("not index page detected");

    fetch('create_acc_popup.html')
        .then(response => response.text())
        .then(html => {
            // Only inject the popup div, not the whole HTML file
            const temp = document.createElement('div');
            temp.innerHTML = html;
            const popup = temp.querySelector('#create_acc_popup');
            document.getElementById('create_acc_container').appendChild(popup);
            const createAccNav = document.getElementById('create_account_link');
            if (createAccNav) {
            createAccNav.addEventListener('click', function() {
                popup.showPopover();

                let script = document.createElement('script');
                script.src = '../scripts/create_account.js';
                document.body.appendChild(script);

                alert("create_acc_popup.js is opened");
            });
            }
        })
}

/*End AI Code*/