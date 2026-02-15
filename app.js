// Select toggle buttons
const btnStudent = document.getElementById('btn-student');
const btnAdmin = document.getElementById('btn-admin');

// Function to switch toggle state
function toggleUserType(type) {
    if (type === 'student') {
        btnStudent.classList.add('active');
        btnAdmin.classList.remove('active');
        console.log('Switched to Student');
    } else {
        btnAdmin.classList.add('active');
        btnStudent.classList.remove('active');
        console.log('Switched to Admin');
    }
}

// Add event listeners (Only if elements exist)
if (btnStudent && btnAdmin) {
    btnStudent.addEventListener('click', () => toggleUserType('student'));
    btnAdmin.addEventListener('click', () => toggleUserType('admin'));
}

// Handle Login Form Submission
const loginForm = document.querySelector('form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get input values
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Validation
        if (!email || !password) {
            alert('fill it');
            return;
        }

        // Check which toggle is active
        const isStudent = btnStudent.classList.contains('active');

        if (isStudent) {
            // Redirect to Dashboard Page
            window.location.href = 'dash.html';
        } else {
            // Redirect to Admin Dashboard
            window.location.href = 'admin_dash.html';
        }
    });
}
