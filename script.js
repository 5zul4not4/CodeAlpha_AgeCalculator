// Responsive Navbar Toggle
document.addEventListener('DOMContentLoaded', function () {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            navLinks.classList.toggle('open');
        });
        // Close nav on link click (mobile)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => navLinks.classList.remove('open'));
        });
    }

    // Age Calculator Logic
    const ageForm = document.getElementById('ageForm');
    if (ageForm) {
        ageForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const day = parseInt(document.getElementById('day').value, 10);
            const month = parseInt(document.getElementById('month').value, 10);
            const year = parseInt(document.getElementById('year').value, 10);
            const errorDiv = document.getElementById('error');
            const resultDiv = document.getElementById('result');
            errorDiv.textContent = '';
            resultDiv.textContent = '';

            // Input Validation
            if (
                isNaN(day) || isNaN(month) || isNaN(year) ||
                day < 1 || day > 31 ||
                month < 1 || month > 12 ||
                year < 1900 || year > 9999
            ) {
                errorDiv.textContent = 'Please enter a valid date.';
                return;
            }
            // Check for valid day in month
            const birthDate = new Date(year, month - 1, day);
            if (
                birthDate.getFullYear() !== year ||
                birthDate.getMonth() !== (month - 1) ||
                birthDate.getDate() !== day
            ) {
                errorDiv.textContent = 'Please enter a valid date.';
                return;
            }
            // No future dates
            const today = new Date();
            if (birthDate > today) {
                errorDiv.textContent = 'Date of birth cannot be in the future.';
                return;
            }

            // Age Calculation
            let years = today.getFullYear() - year;
            let months = today.getMonth() - (month - 1);
            let days = today.getDate() - day;

            if (days < 0) {
                // Borrow days from previous month
                months -= 1;
                const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
                days += prevMonth.getDate();
            }
            if (months < 0) {
                years -= 1;
                months += 12;
            }
            // Prevent negative age
            if (years < 0) {
                errorDiv.textContent = 'Date of birth cannot be in the future.';
                return;
            }

            resultDiv.textContent = `You are ${years} year${years !== 1 ? 's' : ''}, ${months} month${months !== 1 ? 's' : ''}, and ${days} day${days !== 1 ? 's' : ''} old.`;
        });
    }

    // Contact Form (Fake Submission)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const message = document.getElementById('contact-message').value.trim();
            const errorDiv = document.getElementById('contact-error');
            const successDiv = document.getElementById('contact-success');
            errorDiv.textContent = '';
            successDiv.textContent = '';

            if (!name || !email || !message) {
                errorDiv.textContent = 'Please fill in all fields.';
                return;
            }
            // Simple email validation
            if (!/^[\w\.-]+@[\w\.-]+\.\w{2,}$/.test(email)) {
                errorDiv.textContent = 'Please enter a valid email address.';
                return;
            }
            // Simulate success
            successDiv.textContent = 'Thank you for contacting us! We will get back to you soon.';
            contactForm.reset();
        });
    }

    // Settings: Theme Switcher
    const settingsForm = document.getElementById('settingsForm');
    const themeSelect = document.getElementById('theme-select');
    if (settingsForm && themeSelect) {
        // Load saved theme
        const savedTheme = localStorage.getItem('agecalc-theme');
        if (savedTheme) {
            document.body.classList.toggle('dark', savedTheme === 'dark');
            themeSelect.value = savedTheme;
        }
        settingsForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const theme = themeSelect.value;
            document.body.classList.toggle('dark', theme === 'dark');
            localStorage.setItem('agecalc-theme', theme);
            const successDiv = document.getElementById('settings-success');
            successDiv.textContent = 'Theme applied!';
            setTimeout(() => { successDiv.textContent = ''; }, 2000);
        });
    } else {
        // Apply theme on other pages
        const savedTheme = localStorage.getItem('agecalc-theme');
        if (savedTheme) {
            document.body.classList.toggle('dark', savedTheme === 'dark');
        }
    }
});