document.addEventListener('DOMContentLoaded', () => {
    // Select both potential forms
    const signupForm = document.querySelector('.signup-form');
    const signinForm = document.querySelector('.glass-form form');

    // --- SIGNIN LOGIC ---
    if (signinForm) {
        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = signinForm.querySelector('#exampleInputEmail1').value;
            const password = signinForm.querySelector('#exampleInputPassword1').value;

            // Get existing users or initialize empty array
            const users = JSON.parse(localStorage.getItem('users')) || [];

            // Check if user already exists
            if (users.some(user => user.email === email)) {
                alert('This email is already registered. Try signing in!');
                // window.location.href = 'index.html';
                return;
            }

            // Save new user
            users.push({ email, password });
            localStorage.setItem('users', JSON.stringify(users));

            alert('Registration successful! Redirecting to Sign In...');
            window.location.href = 'dashboard.html';
        });
    }

    // --- SIGNUP LOGIC ---
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = signupForm.querySelector('#exampleInputEmail1').value;
            const password = signupForm.querySelector('#exampleInputPassword1').value;

            // Retrieve users from localStorage
            const users = JSON.parse(localStorage.getItem('users')) || [];

            // Find matching user
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                // Set session data
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('currentUser', email);

                alert('Welcome back to TravelVlog!');
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid email or password. Please try again.');
            }
        });
    }
});