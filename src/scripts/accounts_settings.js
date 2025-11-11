let current_sign_in_state = sessionStorage.getItem("save_sign_in_state");
let auth_token = sessionStorage.getItem("auth_token");

// Show/hide sections based on login state
if (current_sign_in_state === "true" && auth_token) {
    document.getElementById("accounts_sign_in").style.display = "none";
    document.getElementById("account_info").style.display = "block";
    loadUserData();
} else {
    document.getElementById("account_info").style.display = "none";
    document.getElementById("accounts_sign_in").style.display = "block";
}

function loadUserData() {
    const username = sessionStorage.getItem("user_name");
    const email = sessionStorage.getItem("user_email");
    const phone = sessionStorage.getItem("user_phone");
    
    // Display username
    if (username) {
        document.getElementById("current_user").textContent = `Username: ${username}`;
    } else {
        document.getElementById("current_user").textContent = "Username: Not set";
    }
    
    // Display email
    if (email) {
        document.getElementById("current_email").textContent = `Email: ${email}`;
        document.getElementById("change_email_btn").innerHTML = "Change your email";
        document.getElementById("change_email_popup_title").innerHTML = "Change Email";
        document.getElementById("confirm_email_change").innerHTML = "Change Email";
    } else {
        document.getElementById("current_email").textContent = "Email: Not set";
        document.getElementById("change_email_btn").innerHTML = "Add your email";
        document.getElementById("change_email_popup_title").innerHTML = "Add Email";
        document.getElementById("confirm_email_change").innerHTML = "Add Email";
    }
    
    // Display phone number
    if (phone && phone !== "") {
        document.getElementById("current_num").textContent = `Phone: ${phone}`;
        document.getElementById("change_num_btn").innerHTML = "Change your phone number";
        document.getElementById("change_num_popup_title").innerHTML = "Change Phone Number";
        document.getElementById("confirm_num_change").innerHTML = "Change Phone";
    } else {
        document.getElementById("current_num").textContent = "Phone: Not set";
        document.getElementById("change_num_btn").innerHTML = "Add your phone number";
        document.getElementById("change_num_popup_title").innerHTML = "Add Phone Number";
        document.getElementById("confirm_num_change").innerHTML = "Add Phone";
    }
}

// change username
async function change_user() {
    const errorElem = document.getElementById("username_error");
    errorElem.innerHTML = '';
    
    const new_username = document.getElementById("change_user_input").value.trim();
    
    if (!new_username) {
        errorElem.innerHTML = "Please enter a username";
        toast.show("Please enter a username", "warning");
        return;
    }
    
    const auth_token = sessionStorage.getItem("auth_token");
    const user_id = sessionStorage.getItem("user_id");
    
    if (!auth_token || !user_id) {
        errorElem.innerHTML = "Not authenticated. Please sign in again.";
        toast.show("Not authenticated. Please sign in again.", "warning");
        return;
    }
    
    try {
        const response = await fetch(`https://dyba2y06fc.execute-api.eu-north-1.amazonaws.com/users/${user_id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${auth_token}`
            },
            body: JSON.stringify({
                username: new_username
            })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Failed to update username');
        }
        
        // Update sessionStorage
        sessionStorage.setItem("user_name", new_username);
        
        // Update display
        document.getElementById("current_user").textContent = `Username: ${new_username}`;
        document.getElementById('change_user_input').value = '';
        
        // Close popup
        document.getElementById('change_user_popup').hidePopover();
        
        toast.show("Username updated successfully!", "success");
        
    } catch (error) {
        console.error("Error updating username:", error);
        errorElem.innerHTML = error.message || "Failed to update username";
        toast.show(error.message || "Failed to update username", "error");
    }
}

//change email
async function change_email() {
    const errorElem = document.getElementById("email_error");
    errorElem.innerHTML = '';
    
    const new_email = document.getElementById("change_email_input").value.trim();
    
    if (!new_email) {
        errorElem.innerHTML = "Please enter an email";
        toast.show("Please enter an email", "warning");
        return;
    }
    
    // email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(new_email)) {
        errorElem.innerHTML = "Please enter a valid email address";
        toast.show("Please enter a valid email address", "warning");
        return;
    }
    
    const auth_token = sessionStorage.getItem("auth_token");
    const user_id = sessionStorage.getItem("user_id");
    
    if (!auth_token || !user_id) {
        errorElem.innerHTML = "Not authenticated. Please sign in again.";
        toast.show("Not authenticated. Please sign in again.", "warning");
        return;
    }
    
    try {
        const response = await fetch(`https://dyba2y06fc.execute-api.eu-north-1.amazonaws.com/users/${user_id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${auth_token}`
            },
            body: JSON.stringify({
                email: new_email
            })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Failed to update email');
        }
        
        // Update sessionStorage
        sessionStorage.setItem("user_email", new_email);
        
        // Update display
        document.getElementById("current_email").textContent = `Email: ${new_email}`;
        document.getElementById('change_email_input').value = '';
        document.getElementById("change_email_btn").innerHTML = "Change your email";
        
        // Close popup
        document.getElementById('change_email_popup').hidePopover();
        
        toast.show("Email updated successfully!", "success");
        
    } catch (error) {
        console.error("Error updating email:", error);
        errorElem.innerHTML = error.message || "Failed to update email";
        toast.show(error.message || "Failed to update email", "error");
    }
}

//change phone number
async function change_num() {
    const errorElem = document.getElementById("phone_error");
    errorElem.innerHTML = '';
    
    var new_phone = document.getElementById("change_num_input").value.trim();
    new_phone = new_phone.replaceAll(" ", "")
    new_phone = new_phone.replaceAll("+", "")
    console.log(new_phone)
    
    if (!new_phone) {
        errorElem.innerHTML = "Please enter a phone number";
        toast.show("Please enter a phone number", "warning");
        return;
    }
    if (new_phone.length != 11 || !/^\d+$/.test(new_phone)) {
        errorElem.innerHTML = "Please enter a valid phone number"
        toast.show("Please enter a valid phone number", "warning");
        return
    }
    
    const auth_token = sessionStorage.getItem("auth_token");
    const user_id = sessionStorage.getItem("user_id");
    
    if (!auth_token || !user_id) {
        errorElem.innerHTML = "Not authenticated. Please sign in again.";
        toast.show("Not authenticated. Please sign in again.", "warning");
        return;
    }
    
    try {
        const response = await fetch(`https://dyba2y06fc.execute-api.eu-north-1.amazonaws.com/users/${user_id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${auth_token}`
            },
            body: JSON.stringify({
                phone_number: new_phone
            })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Failed to update phone number');
        }
        
        // Update sessionStorage
        sessionStorage.setItem("user_phone", new_phone);
        
        // Update display
        document.getElementById("current_num").textContent = `Phone: ${new_phone}`;
        document.getElementById('change_num_input').value = '';
        document.getElementById("change_num_btn").innerHTML = "Change your phone number";
        
        // Close popup
        document.getElementById('change_num_popup').hidePopover();
        
        toast.show("Phone number updated successfully!", "success");
        
    } catch (error) {
        console.error("Error updating phone number:", error);
        errorElem.innerHTML = error.message || "Failed to update phone number";
        toast.show(error.message || "Failed to update phone number", "error");
    }
}

//change password
async function change_pass() {
    const errorElem = document.getElementById("password_error");
    errorElem.innerHTML = '';
    
    const new_password = document.getElementById("new_password").value;
    const confirm_password = document.getElementById("confirm_new_password").value;
    
    if (!new_password || !confirm_password) {
        errorElem.innerHTML = "Please fill in both password fields";
        toast.show("Please fill in both password fields", "warning");
        return;
    }
    
    if (new_password !== confirm_password) {
        errorElem.innerHTML = "Passwords do not match";
        toast.show("Passwords do not match", "warning");
        return;
    }
    
    if (new_password.length < 6) {
        errorElem.innerHTML = "Password must be at least 6 characters";
        toast.show("Password must be at least 6 characters", "warning");
        return;
    }
    
    const auth_token = sessionStorage.getItem("auth_token");
    const user_id = sessionStorage.getItem("user_id");
    
    if (!auth_token || !user_id) {
        errorElem.innerHTML = "Not authenticated. Please sign in again.";
        toast.show("Not authenticated. Please sign in again.", "warning");
        return;
    }
    
    try {
        const response = await fetch(`https://dyba2y06fc.execute-api.eu-north-1.amazonaws.com/users/${user_id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${auth_token}`
            },
            body: JSON.stringify({
                password: new_password
            })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Failed to update password');
        }
        
        // Clear password fields
        document.getElementById('new_password').value = '';
        document.getElementById('confirm_new_password').value = '';
        
        // Close popup
        document.getElementById('change_pass_popup').hidePopover();
        
        toast.show("Password updated successfully!", "success");
        
    } catch (error) {
        console.error("Error updating password:", error);
        errorElem.innerHTML = error.message || "Failed to update password";
        toast.show(error.message || "Failed to update password", "error");
    }
}

// logout function 
async function logout() {
    const auth_token = sessionStorage.getItem("auth_token");
    
    if (!auth_token) {
        // If no token, just clear storage and redirect
        clearSessionAndRedirect();
        return;
    }
    
    try {
        const response = await fetch('https://dyba2y06fc.execute-api.eu-north-1.amazonaws.com/users/logout', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${auth_token}`
            }
        });
        
        const data = await response.json();
        
        if (response.ok) {
            console.log(data.message);
            toast.show("Logged out successfully", "success");
        } else {
            console.error("Logout API error:", data.message);
        }
        
    } catch (error) {
        console.error("Error calling logout API:", error);
    } finally {
        // clear session and redirect, even if API fails
        setTimeout(() => {
            clearSessionAndRedirect();
        }, 1000);
    }
}

function clearSessionAndRedirect() {
    // Clear all stored data
    sessionStorage.removeItem("auth_token");
    sessionStorage.removeItem("token_expires_at");
    sessionStorage.removeItem("user_id");
    sessionStorage.removeItem("user_name");
    sessionStorage.removeItem("user_email");
    sessionStorage.removeItem("user_phone");
    sessionStorage.removeItem("save_sign_in_state");
    
    // Redirect to home page
    window.location.href = "../index.html";
}