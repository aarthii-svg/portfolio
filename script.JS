
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // MOBILE NAVIGATION
    // =========================

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            menuBtn.textContent = isOpen ? "✕" : "☰";

            menuBtn.setAttribute("aria-expanded", String(isOpen));

            menuBtn.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // Close menu after clicking navigation links

        document.querySelectorAll(".nav-links a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                menuBtn.textContent = "☰";

                menuBtn.setAttribute("aria-expanded", "false");

                menuBtn.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });

    }


    // =========================
    // CONTACT FORM
    // =========================

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm && formStatus) {

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();

            const email = document.getElementById("email").value.trim();

            const subject = document.getElementById("subject").value.trim();

            const message = document.getElementById("message").value.trim();


            // Validate fields

            if (!name || !email || !subject || !message) {

                formStatus.textContent = "Please fill in all fields.";

                return;

            }

            // Validate email

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                formStatus.textContent = "Please enter a valid email address.";

                return;

            }

            // Prepare email

            const mailBody = encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
            );

            const mailSubject = encodeURIComponent(subject);

            // Replace with your actual email address

            const yourEmail = "YOUR_EMAIL@gmail.com";

            const mailLink =
                `mailto:${yourEmail}?subject=${mailSubject}&body=${mailBody}`;

            formStatus.textContent = "Opening your email application...";

            // Open email application

            window.location.href = mailLink;

        });

    }


    // =========================
    // SCROLL REVEAL ANIMATION
    // =========================

    const sections = document.querySelectorAll(".section");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.1
        });

        sections.forEach(section => {

            section.classList.add("reveal");

            observer.observe(section);

        });

    } else {

        // Fallback for older browsers

        sections.forEach(section => {

            section.classList.add("show");

        });

    }

});
