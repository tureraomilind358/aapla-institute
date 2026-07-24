/* ============================================================
   JS/validation.js – Contact Form Validation & Submission
   ============================================================ */

'use strict';

// ---------- CONFIG: Your Formspree endpoint ----------
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/maqrppnr';

document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('contactForm');

    if (!form) return;

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const courseSelect = document.getElementById('courseInterest');
    const messageTextarea = document.getElementById('message');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');

    // ---------- Real-time validation on blur ----------
    if (nameInput) {
        nameInput.addEventListener('blur', () => validateName());
        nameInput.addEventListener('input', () => {
            if (nameError.textContent) validateName();
        });
    }

    if (emailInput) {
        emailInput.addEventListener('blur', () => validateEmail());
        emailInput.addEventListener('input', () => {
            if (emailError.textContent) validateEmail();
        });
    }

    if (phoneInput) {
        phoneInput.addEventListener('blur', () => validatePhone());
        phoneInput.addEventListener('input', () => {
            if (phoneError.textContent) validatePhone();
        });
    }

    // ---------- Validation Functions ----------
    function validateName() {
        const value = nameInput.value.trim();
        if (!value) {
            nameError.textContent = 'Full name is required.';
            return false;
        }
        if (value.length < 2) {
            nameError.textContent = 'Name must be at least 2 characters.';
            return false;
        }
        nameError.textContent = '';
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        if (!value) {
            emailError.textContent = 'Email address is required.';
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            emailError.textContent = 'Please enter a valid email address.';
            return false;
        }
        emailError.textContent = '';
        return true;
    }

    function validatePhone() {
        const value = phoneInput.value.trim();
        if (!value) {
            phoneError.textContent = 'Phone number is required.';
            return false;
        }
        const phoneRegex = /^[6-9]\d{9}$/;
        if (!phoneRegex.test(value.replace(/\s/g, ''))) {
            phoneError.textContent = 'Please enter a valid 10-digit Indian mobile number.';
            return false;
        }
        phoneError.textContent = '';
        return true;
    }

    // ---------- Form Submit ----------
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();

        if (!(isNameValid && isEmailValid && isPhoneValid)) {
            if (!isNameValid) nameInput.focus();
            else if (!isEmailValid) emailInput.focus();
            else if (!isPhoneValid) phoneInput.focus();
            return;
        }

        // ---------- Build data manually (fixes empty form issue) ----------
        const data = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim(),
            course: courseSelect ? courseSelect.value : '',
            message: messageTextarea ? messageTextarea.value.trim() : '',
            _subject: `New Contact from Aapla Institute - ${nameInput.value.trim()}`
        };

        // Show sending state
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;

        try {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                alert('✅ Your message has been sent successfully! We will get back to you shortly.');
                form.reset();
                nameError.textContent = '';
                emailError.textContent = '';
                phoneError.textContent = '';
            } else {
                const errorData = await response.json();
                alert(`❌ Something went wrong: ${errorData.error || 'Please try again later.'}`);
            }
        } catch (error) {
            alert('❌ Network error. Please check your connection and try again.');
        } finally {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    });

});