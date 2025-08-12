// Ensure the DOM is fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // Get references to the HTML elements where user information will be displayed
    const fullNameSpan = document.getElementById('fullName');
    const phoneNumberSpan = document.getElementById('phoneNumber');
    const addressSpan = document.getElementById('address');
    const emailSpan = document.getElementById('email');
    const logoutButton = document.getElementById('logoutBtn');
    const messageBox = document.getElementById('messageBox'); // Element to display messages

    // Hardcoded user data as requested
    const hardcodedUser = {
        fullName: 'John Doe',
        phoneNumber: '0333334444',
        address: 'Hanoi, Vietnam',
        email: 'abc@gmail.com'
    };

    /**
     * Displays a temporary message in the message box element.
     * @param {string} message - The text message to display.
     * @param {string} type - The type of message ('success' or 'error') for styling.
     */
    function showMessage(message, type) {
        messageBox.textContent = message;
        messageBox.style.display = 'block'; // Make the message box visible

        // Reset and apply appropriate styling based on message type
        messageBox.className = 'message-box mt-4 p-3 rounded-lg text-center'; // Base classes
        if (type === 'success') {
            messageBox.classList.add('bg-green-600', 'text-white');
        } else if (type === 'error') {
            messageBox.classList.add('bg-red-600', 'text-white');
        } else {
            // Default styling for other types
            messageBox.classList.add('bg-gray-600', 'text-white');
        }

        // Hide the message after 3 seconds
        setTimeout(() => {
            messageBox.style.display = 'none';
        }, 3000);
    }

    /**
     * Updates the profile display with the hardcoded user's information.
     * This function is called when the page loads.
     */
    function updateProfileDisplay() {
        fullNameSpan.textContent = hardcodedUser.fullName;
        phoneNumberSpan.textContent = hardcodedUser.phoneNumber;
        addressSpan.textContent = hardcodedUser.address;
        emailSpan.textContent = hardcodedUser.email;
    }

    // Call the function to populate the profile data when the page loads
    updateProfileDisplay();

    /**
     * Handles the logout process when the logout button is clicked.
     * It displays a success message and then redirects the user to the login page.
     */
    logoutButton.addEventListener('click', () => {
        showMessage('Logout successful! Redirecting to login page...', 'success');
        // Redirect to login.html after a short delay
        setTimeout(() => {
            window.location.href = 'login.html'; // Ensure 'login.html' is the correct path to your login page
        }, 1500); // 1.5 seconds delay before redirection
    });
});
