document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent default form submission

    const fullName = document.getElementById('fullName').value.trim();
    const phoneNumber = document.getElementById('phoneNumber').value.trim(); // Get phone number
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Client-side validation
    if (!fullName || !phoneNumber || !password || !confirmPassword) {
        alert("Please fill in all fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match. Please re-enter.");
        return;
    }

    if (password.length < 2) { // Keeping minlength 2 as per your HTML
        alert("Password must be at least 2 characters long.");
        return;
    }

    // Phone number validation: allows only 3 to 5 digits
    const phoneRegex = /^[0-9]{3,5}$/; // Allows only 3-5 digits
    if (!phoneRegex.test(phoneNumber)) {
        alert("Please enter a valid phone number (3-5 digits only).");
        return;
    }

    // Store registered credentials in sessionStorage for the current session
    // In a real application, this would be sent to a server for secure storage.
    sessionStorage.setItem('registeredPhoneNumber', phoneNumber);
    sessionStorage.setItem('registeredPassword', password);

    alert("Registration successful! You will now be redirected to the login page.");
    window.location.href = "login.html"; // Redirect to login page
});
