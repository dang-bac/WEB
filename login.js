document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent default form submission

    const enteredPhoneNumber = document.getElementById('phoneNumber').value.trim(); // Get entered phone number
    const enteredPassword = document.getElementById('password').value; // Get entered password

    // Client-side validation for empty fields
    if (!enteredPhoneNumber || !enteredPassword) {
        alert("Please enter your phone number and password.");
        return;
    }

    // Phone number validation: allows only 3 to 5 digits, matching registration
    const phoneRegex = /^[0-9]{3,5}$/; // Allows only 3-5 digits
    if (!phoneRegex.test(enteredPhoneNumber)) {
        alert("Please enter a valid phone number (3-5 digits only).");
        return;
    }

    // Retrieve stored credentials from sessionStorage
    // Lấy thông tin đăng ký đã lưu từ sessionStorage
    const registeredPhoneNumber = sessionStorage.getItem('registeredPhoneNumber');
    const registeredPassword = sessionStorage.getItem('registeredPassword');

    // Check if any user has been registered in this session
    // Kiểm tra xem có người dùng nào đã đăng ký trong phiên này chưa
    if (!registeredPhoneNumber || !registeredPassword) {
        alert("No user registered in this session. Please register first.");
        // Optionally redirect to registration page
        // window.location.href = "registration.html";
        return;
    }

    // Authenticate by comparing entered credentials with stored ones
    // Xác thực bằng cách so sánh thông tin nhập vào với thông tin đã lưu
    if (enteredPhoneNumber === registeredPhoneNumber && enteredPassword === registeredPassword) {
        // Redirect directly to home.html after successful login
        // Chuyển hướng trực tiếp đến home.html sau khi đăng nhập thành công
        window.location.href = "home.html";
    } else {
        alert("Invalid phone number or password. Please try again.");
    }
});
