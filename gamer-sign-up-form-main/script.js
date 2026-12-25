
/* =====================================
   1. SELECT HTML ELEMENTS
===================================== */

// Form
const form = document.getElementById('register-form');

// Input fields
const callsignInput = document.getElementById('callsign');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirm-password');
const termsInput = document.getElementById('terms');

// Status elements
const callsignRow = document.getElementById('callsign-status-row');
const emailStatus = document.getElementById('email-status');
const passwordStatus = document.getElementById('password-status');
const confirmStatus = document.getElementById('confirm-status');
const termsStatus = document.getElementById('terms-status');

// Other elements
const readyCount = document.getElementById('ready-count');
const callsignStatus = document.getElementById('callsign-status');

const passwordStrength = document.getElementById('password-strength');

const submitBtn = document.getElementById('btn');
const loading = document.getElementById('loading');

const brandSection = document.querySelector('.brand-section');
const formSection = document.querySelector('.form-section');
const successSection = document.getElementById('success-section');
const successMessage = document.getElementById('success-message');


// Error elements
const callsignError = document.getElementById('callsign-error');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const confirmError = document.getElementById('confirm-error');
const termsError = document.getElementById('terms-error');


/* =====================================
   2. VALIDATION FUNCTIONS
===================================== */

// Callsign validation

function validateCallsign() {

    const value = callsignInput.value.trim();

    if (value === '') {
        return 'Enter a callsign';
    }

    if (value.length < 3) {
        return 'Use at least 3 characters';
    }

    if (value.length > 20) {
        return 'Use 20 characters or fewer';
    }

    const pattern = /^[a-zA-Z0-9_-]+$/;

    if (!pattern.test(value)) {
        return 'Use letters, numbers, _ or - only';
    }

    return '';
}


// Email validation

function validateEmail() {

    const value = emailInput.value.trim();

    if (value === '') {
        return 'Enter your email';
    }

    if (!emailInput.validity.valid) {
        return 'Enter a valid email, like you@example.com';
    }

    return '';
}


// Password validation

function validatePassword() {

    const value = passwordInput.value;

    if (value === '') {
        return 'Enter a password';
    }

    if (value.length < 8) {
        return 'Use at least 8 characters';
    }

    return '';
}


// Confirm password validation

function validateConfirm() {

    const value = confirmInput.value;

    if (value === '') {
        return 'Confirm your password';
    }

    if (value !== passwordInput.value) {
        return "Passwords don't match";
    }

    return '';
}


// Terms validation

function validateTerms() {

    if (!termsInput.checked) {
        return 'Accept the terms to continue';
    }

    return '';
}


/* =====================================
   3. UPDATE FIELD STATUSES
===================================== */

function updateStatus() {

    let count = 0;

    // Callsign

    if (validateCallsign() === '') {
        callsignRow.textContent = 'OK';
        count++;
    } else {
        callsignRow.textContent = 'Pending';
    }


    // Email

    if (validateEmail() === '') {
        emailStatus.textContent = 'OK';
        count++;
    } else {
        emailStatus.textContent = 'Required';
    }


    // Password

    if (validatePassword() === '') {
        passwordStatus.textContent = 'OK';
        count++;
    } else {
        passwordStatus.textContent = 'Required';
    }


    // Confirm password

    if (validatePassword() === '' &&
        validateConfirm() === '') {

        confirmStatus.textContent = 'OK';
        count++;

    } else {
        confirmStatus.textContent = 'Locked';
    }


    // Terms

    if (validateTerms() === '') {
        termsStatus.textContent = 'OK';
        count++;
    } else {
        termsStatus.textContent = 'Required';
    }


    // Update ready count

    readyCount.textContent = `${count}/5 ready`;


    // Update callsign readout

    if (validateCallsign() === '') {
        callsignStatus.textContent = callsignInput.value.trim();
    } else {
        callsignStatus.textContent = 'Unassigned';
    }

    return count;
}


/* =====================================
   4. PASSWORD STRENGTH
===================================== */

function checkPasswordStrength() {

    const value = passwordInput.value;

    let score = 0;

    if (value.length >= 8) {
        score++;
    }

    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) {
        score++;
    }

    if (/[0-9]/.test(value)) {
        score++;
    }

    if (/[^a-zA-Z0-9]/.test(value)) {
        score++;
    }


    if (value.length === 0) {
        passwordStrength.textContent = 'Weak';
        return;
    }

    if (score <= 1) {
        passwordStrength.textContent = 'Weak';
    }

    else if (score === 2) {
        passwordStrength.textContent = 'Fair';
    }

    else if (score === 3) {
        passwordStrength.textContent = 'Good';
    }

    else {
        passwordStrength.textContent = 'Strong';
    }
}


/* =====================================
   5. DISPLAY ERROR MESSAGES
===================================== */

// Keep track of fields the user has interacted with.

const touched = new Set();

function showErrors() {

    if (touched.has('callsign')) {
        callsignError.textContent = validateCallsign();
    }

    if (touched.has('email')) {
        emailError.textContent = validateEmail();
    }

    if (touched.has('password')) {
        passwordError.textContent = validatePassword();
    }

    if (touched.has('confirm')) {
        confirmError.textContent = validateConfirm();
    }

    if (touched.has('terms')) {
        termsError.textContent = validateTerms();
    }
}


/* =====================================
   6. INPUT EVENT LISTENERS
===================================== */

// Update everything when user types.

form.addEventListener('input', function () {

    updateStatus();

    checkPasswordStrength();

    showErrors();

});


// Callsign

callsignInput.addEventListener('blur', function () {

    touched.add('callsign');

    showErrors();

});


// Email

emailInput.addEventListener('blur', function () {

    touched.add('email');

    showErrors();

});


// Password

passwordInput.addEventListener('blur', function () {

    touched.add('password');

    showErrors();

});


// Confirm password

confirmInput.addEventListener('blur', function () {

    touched.add('confirm');

    showErrors();

});


// Terms

termsInput.addEventListener('change', function () {

    touched.add('terms');

    showErrors();

    updateStatus();

});


/* =====================================
   7. SHOW / HIDE PASSWORD
===================================== */

const toggleButtons = document.querySelectorAll('.toggle-password');

toggleButtons.forEach(function (button) {

    button.addEventListener('click', function () {

        const targetId = button.dataset.target;

        const input = document.getElementById(targetId);

        if (input.type === 'password') {

            input.type = 'text';

            button.textContent = 'Hide';

        } else {

            input.type = 'password';

            button.textContent = 'Show';

        }

    });

});


/* =====================================
   8. SUBMIT FORM
===================================== */

// Use custom validation messages instead
// of the browser's default validation popups.

form.noValidate = true;


// Live announcement for accessibility

const announcement = document.createElement('p');

announcement.setAttribute('role', 'status');
announcement.setAttribute('aria-live', 'polite');

announcement.className = 'error';

form.prepend(announcement);


form.addEventListener('submit', function (e) {

    e.preventDefault();


    // Validate every field

    touched.add('callsign');
    touched.add('email');
    touched.add('password');
    touched.add('confirm');
    touched.add('terms');


    showErrors();


    // Count invalid fields

    const errors = [
        validateCallsign(),
        validateEmail(),
        validatePassword(),
        validateConfirm(),
        validateTerms()
    ];

    const invalidCount = errors.filter(function (error) {
        return error !== '';
    }).length;


    // If there are errors, stop submission

    if (invalidCount > 0) {

        announcement.textContent =
            `${invalidCount} fields need attention.`;

        updateStatus();

        return;

    }


    // All fields are valid

    announcement.textContent = 'All fields are valid.';

    submitBtn.disabled = true;

    submitBtn.textContent = 'Transmitting_';

    loading.hidden = false;


    // Simulate account creation

    setTimeout(function () {

        loading.hidden = true;

        // Hide original sections

        brandSection.hidden = true;
        formSection.hidden = true;

        // Display success screen

        successSection.hidden = false;

        successMessage.textContent =
            `Operator ${callsignInput.value.trim()} provisioned. Your account is ready.`;

    }, 1500);

});


/* =====================================
   9. INITIAL STATE
===================================== */

updateStatus();

checkPasswordStrength();
