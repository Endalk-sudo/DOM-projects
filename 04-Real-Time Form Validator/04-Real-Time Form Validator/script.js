// Select all key DOM elements at the start for efficient querying.
// Using querySelector is lightweight; avoids repeated DOM traversals.
const submitBtn = document.querySelector("button");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirm-password");
const p = document.querySelector(".message");  // Keep for global messages if needed (e.g., submit errors)

/*
 * Utility function to display centered messages in the global <p>.
 * Used sparingly now (per-field errors are better UX), but handy for submit feedback.
 * Parameters: text (string), color (string, e.g., 'red' or 'green').
 */
function message(text, color) {
    p.textContent = text;
    p.style.color = color;
    p.style.textAlign = "center";
}

/*
 * Core helper for per-field error/success feedback.
 * Dynamically creates <span class="error"> under the input if it doesn't exist.
 * Toggles visibility via 'show' class and input styles (invalid/valid classes for CSS borders).
 * Why? Avoids cluttering HTML; enables real-time DOM manipulation practice.
 * Parameters: input (element), message (string), isError (bool, true for error, false for success/clear).
 */
function showError(input, message, isError = true) {
    const field = input.parentElement;  // Get the .input-field wrapper
    let errorSpan = field.querySelector('.error');
    if (!errorSpan) {
        // Create span on first use: DOM insertion practice
        errorSpan = document.createElement('span');
        errorSpan.classList.add('error');
        field.appendChild(errorSpan);  // Append as last child (under input)
    }
    errorSpan.textContent = message;
    errorSpan.classList.toggle('show', isError);  // Toggle visibility

    input.classList.toggle('invalid', isError);   // Red styling for errors
    input.classList.toggle('valid', !isError);    // Green styling for success
}




// Name validator: Simple length check for basic input.
// Called on 'input' (live typing) and 'blur' (field exit) for responsive feel.
function validateName() {
    const value = nameInput.value.trim();  // Trim whitespace to avoid "  a  " passing
    if (value.length < 2) {
        showError(nameInput, 'Name must be at least 2 characters.', true);
    } else {
        showError(nameInput, 'Looks good!', false);  // Success message clears error
    }
}

// Email validator: Uses regex for format check (e.g., user@domain.com).
// Regex basics: ^start, $end, +one-or-more, [^\s@]non-space/non-@ chars.
// Extend: Add domain-specific rules if needed.
function validateEmail() {
    const value = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;  // Basic valid email pattern
    if (!value || !emailRegex.test(value)) {
        showError(emailInput, 'Enter a valid email.', true);
    } else {
        showError(emailInput, 'Valid email!', false);
    }
}

// Password validator: Checks min length; could add complexity (e.g., uppercase, numbers).
// On success, auto-re-validates confirm to keep sync (chaining validators).
function validatePassword() {
    const value = passwordInput.value.trim();
    if (value.length < 8) {
        showError(passwordInput, 'Password must be at least 8 characters.', true);
    } else {
        showError(passwordInput, 'Strong password!', false);
        // Re-validate confirm if it was already checked (prevents stale errors)
        validateConfirmPassword();
    }
}

// Confirm Password validator: Compares to password field.
// Only errors if password is filled (avoids premature "mismatch" on empty fields).
// Clears on empty confirm for clean UX.
function validateConfirmPassword() {
    const value = confirmPasswordInput.value.trim();
    const passwordValue = passwordInput.value.trim();
    
    // Only validate if password is filled
    if (passwordValue && value !== passwordValue) {
        showError(confirmPasswordInput, 'Passwords must match.', true);
    } else if (value) {  // Confirm filled and matches
        showError(confirmPasswordInput, 'Passwords match!', false);
    } else {
        // Clear if empty (no error for unfilled confirm)
        showError(confirmPasswordInput, '', false);  // Empty message hides span
    }
}

// Event Listeners for Real-Time Validation
// Use 'input' for live feedback (every keystroke) + 'blur' for final check on tab/click away.
// This combo feels snappy without overwhelming (e.g., no validation on first keypress).
// Name: On input (live) and blur (final)
nameInput.addEventListener('input', validateName);
nameInput.addEventListener('blur', validateName);

// Email: Same – regex runs efficiently, so no perf hit
emailInput.addEventListener('input', validateEmail);
emailInput.addEventListener('blur', validateEmail);

// Password: On input and blur – chains to confirm for auto-sync
passwordInput.addEventListener('input', validatePassword);
passwordInput.addEventListener('blur', validatePassword);

// Confirm: On input (to catch typing) and blur – will chain back to password if needed
confirmPasswordInput.addEventListener('input', validateConfirmPassword);
confirmPasswordInput.addEventListener('blur', validateConfirmPassword);

// Submit Handler: Prevents default form submit, runs all validators, checks for errors.
// If clean, shows success alert (in prod, use fetch/AJAX instead).
// DOM Practice: querySelectorAll for global error check.
submitBtn.addEventListener("click", (e) => {
    e.preventDefault();  // Stop page reload
    validateName();
    validateEmail();
    validatePassword();
    validateConfirmPassword();
    
    // Check if any .error.show exists – quick DOM query for overall validity
    if (document.querySelector('.error.show')) {
        message('Please fix errors above.', 'red');  // Global nudge
        return;  // Early exit
    }

    // Success: Show user data (don't echo password for security)
    alert(`
        You are successfully registered!

        Name: ${nameInput.value}
        Email: ${emailInput.value}
    `);
    
});