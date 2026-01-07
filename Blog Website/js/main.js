// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', function () {
            navLinks.classList.toggle('active');
        });
    }

    // Contact Form Validation
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            let isValid = true;

            // Get form elements
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');

            // Name validation
            if (name.value.trim() === '') {
                document.getElementById('nameGroup').classList.add('invalid');
                isValid = false;
            } else {
                document.getElementById('nameGroup').classList.remove('invalid');
            }

            // Email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email.value.trim())) {
                document.getElementById('emailGroup').classList.add('invalid');
                isValid = false;
            } else {
                document.getElementById('emailGroup').classList.remove('invalid');
            }

            // Message validation
            if (message.value.trim() === '') {
                document.getElementById('messageGroup').classList.add('invalid');
                isValid = false;
            } else {
                document.getElementById('messageGroup').classList.remove('invalid');
            }

            // If valid, show success message
            if (isValid) {
                contactForm.style.display = 'none';
                document.getElementById('successMessage').style.display = 'block';
            }
        });

        // Remove error on input
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(function (input) {
            input.addEventListener('input', function () {
                this.closest('.form-group').classList.remove('invalid');
            });
        });
    }
});
