//Check if user is already logged in when page loads
sign_in_state = sessionStorage.getItem("save_sign_in_state");
if (sign_in_state === "true") {
    document.getElementById("sign_in_nav").style.display = "none";
    document.getElementById("profile_nav").style.display = "block";
} else {
    document.getElementById("sign_in_nav").style.display = "block";
    document.getElementById("profile_nav").style.display = "none";
}

// Sign In Button Click Handler
document.getElementById('sign_in_button').addEventListener('click', async () => {
    console.log("Sign in button clicked");

    const signInButton = document.getElementById('sign_in_button');
    const originalButtonText = signInButton.textContent;

    // Get form values when button is clicked
    const email = document.getElementById("sign_in_email").value.trim();
    const password = document.getElementById("sign_in_pass").value;

    //Validate inputs
    if (email === "" || password === "") {
        toast.show("Please enter both email and password", "warning");
        return;
    }

    console.log("Attempting to sign in with:", email);

    // START LOADING STATE
    signInButton.disabled = true;
    signInButton.classList.add('loading');
    signInButton.textContent = 'Signing In...';

    try {
        const response = await fetch('https://dyba2y06fc.execute-api.eu-north-1.amazonaws.com/users/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Invalid email or password');
        }

        console.log("Login successful:", data);

        // Update button to show success
        signInButton.textContent = '✓ Success!';
        signInButton.classList.remove('loading');

        // Store the bearer token and user info in sessionStorage
        sessionStorage.setItem("auth_token", data.token);
        sessionStorage.setItem("token_expires_at", data.expiresAt);
        sessionStorage.setItem("user_id", data.user.id);
        sessionStorage.setItem("user_name", data.user.username);
        sessionStorage.setItem("user_email", data.user.email);
        sessionStorage.setItem("user_phone", data.user.phone_number || "");
        sessionStorage.setItem("save_sign_in_state", "true");

        console.log("Token stored:", data.token);

        // Clear form
        document.getElementById('sign_in_email').value = '';
        document.getElementById('sign_in_pass').value = '';

        // Update UI - hide sign in button, show profile button
        document.getElementById("sign_in_nav").style.display = "none";
        document.getElementById("profile_nav").style.display = "block";

        // Show success toast
        toast.show("Welcome back, " + data.user.username + "!", "success");

        // Close popup and reload after short delay
        setTimeout(() => {
            document.getElementById('sign_in_popup').hidePopover();
            location.reload();
        }, 1500);

    } catch (error) {
        console.error("Login error:", error);
        
        // Show error toast
        toast.show(error.message || "Login failed. Please check your credentials.", "error");
        
        const errorMessageElem = document.getElementById('sign_in_error_message');
        if (errorMessageElem) {
            errorMessageElem.textContent = `✗ ${error.message || "Username or Password may be incorrect"}`;
            errorMessageElem.style.color = 'red';
        }
        
        // Clear password field on error
        document.getElementById('sign_in_pass').value = '';

        // Reset button state on error
        signInButton.disabled = false;
        signInButton.classList.remove('loading');
        signInButton.textContent = originalButtonText;
    }
});

//Close sign in popup when create account button is clicked
document.getElementById('create_account_link').addEventListener('click', () => {
    document.getElementById('sign_in_popup').hidePopover();
});