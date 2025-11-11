const errorElem = document.getElementById("error_message");

try {
    document.getElementById("create_account_button").addEventListener('click', async e => {
        // prevents page from auto reloading when form is submitted
        e.preventDefault();

        const createButton = document.getElementById("create_account_button");
        const originalButtonText = createButton.textContent;

        // Clear previous errors
        if (errorElem) {
            errorElem.innerHTML = '';
            errorElem.style.color = 'red';
        }

        const form = document.getElementById('create_acc_form');
        
        // CHECK HTML5 FORM VALIDITY FIRST
        if (!form.checkValidity()) {
            // This will show the browser's built-in validation messages
            form.reportValidity();
            return;
        }

        const formData = new FormData(form);

        const email = formData.get('email');
        const username = formData.get('username');
        const phone = formData.get('phone_number');
        const password = formData.get('password');
        const confirm_password = formData.get('confirm_password');

        // Additional email validation (more strict)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            const errorMessage = 'Please enter a valid email address';
            if (errorElem) errorElem.innerHTML = errorMessage;
            toast.show(errorMessage, "warning");
            document.getElementById('create_acc_email').focus();
            return;
        }

        // Phone number validation (if provided)
        if (phone && phone.trim() !== '') {
            // Basic phone validation - adjust pattern as needed
            const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;
            if (!phoneRegex.test(phone.trim())) {
                const errorMessage = 'Please enter a valid phone number (e.g., +1234567890)';
                if (errorElem) errorElem.innerHTML = errorMessage;
                toast.show(errorMessage, "warning");
                document.getElementById('create_acc_number').focus();
                return;
            }
        }

        // Validate passwords exist
        if (!password || !confirm_password) {
            const errorMessage = 'Please fill in both password fields';
            if (errorElem) errorElem.innerHTML = errorMessage;
            toast.show(errorMessage, "warning");
            console.error(errorMessage);
            return;
        }

        // Check password length
        if (password.length < 8) {
            const errorMessage = 'Password must be at least 8 characters long';
            if (errorElem) errorElem.innerHTML = errorMessage;
            toast.show(errorMessage, "warning");
            document.getElementById('create_acc_pass').focus();
            return;
        }

        // Check passwords match
        if (password !== confirm_password) {
            const errorMessage = 'Passwords do not match';
            if (errorElem) errorElem.innerHTML = errorMessage;
            toast.show(errorMessage, "warning");
            console.error(errorMessage);
            document.getElementById('pass_confirm').focus();
            return;
        }

        // START LOADING STATE
        createButton.disabled = true;
        createButton.classList.add('loading');
        createButton.textContent = 'Creating Account...';

        // Build request body
        const requestBody = {
            email: email,
            password: password
        };

        // Add optional fields only if they have values
        if (username && username.trim() !== '') {
            requestBody.username = username;
        }
        
        if (phone && phone.trim() !== '') {
            requestBody.phone_number = phone;
        }

        console.log('Sending request:', requestBody);

        try {
            const response = await fetch('https://dyba2y06fc.execute-api.eu-north-1.amazonaws.com/users/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });

            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || `Response status: ${response.status}`);
            }

            console.log('Success:', data);
            
            // Show success message
            if (errorElem) {
                errorElem.style.color = 'green';
                errorElem.innerHTML = '✓ Account created successfully!';
            }
            
            // Show success toast
            toast.show("Account created successfully! You can now sign in.", "success", 4000);
            
            // Update button to show success
            createButton.textContent = '✓ Account Created!';
            createButton.classList.remove('loading');
            
            // Clear form after success
            form.reset();
            
            // Close popup after 2 seconds
            setTimeout(() => {
                const popup = document.getElementById('create_acc_popup');
                if (popup) popup.hidePopover();
                
                // Reset button state
                createButton.disabled = false;
                createButton.textContent = originalButtonText;
                
                // Open sign in popup
                const signInPopup = document.getElementById('sign_in_popup');
                if (signInPopup) {
                    signInPopup.showPopover();
                }
            }, 2000);

        } catch(fetchError) {
            console.error('API Error:', fetchError);
            
            // Show error message
            if (errorElem) {
                errorElem.style.color = 'red';
                errorElem.innerHTML = `✗ Error: ${fetchError.message}`;
            }
            
            // Show error toast
            toast.show(fetchError.message, "error");
            
            // Reset button state on error
            createButton.disabled = false;
            createButton.classList.remove('loading');
            createButton.textContent = originalButtonText;
        }
    });
} catch(error) {
    console.error('Setup Error:', error.message);
    toast.show("Setup error occurred", "error");
}