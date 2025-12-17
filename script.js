document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Navigation Toggle
    // ============================
    // Handles opening and closing the mobile navigation menu.
    const bar = document.getElementById('bar');
    const close = document.getElementById('close');
    const nav = document.getElementById('navbar');

    if (bar && nav) {
        bar.addEventListener('click', () => {
            nav.classList.add('active');
        });
    }

    if (close && nav) {
        close.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    }


    // 2. Single Product Image Gallery
    // ===============================
    // Replaces the main product image with the clicked thumbnail image.
    // This is more efficient than adding a separate event listener to each thumbnail.
    const mainImg = document.getElementById("MainImg");
    const smallImgs = document.querySelectorAll(".small-img");

    if (mainImg && smallImgs.length > 0) {
        smallImgs.forEach(img => {
            img.addEventListener('click', () => {
                mainImg.src = img.src;
            });
        });
    }


    // 3. "Add to Cart" Functionality (Client-Side Simulation)
    // ========================================================
    // Shows a temporary confirmation message when a user adds an item to the cart.
    const cartButtons = document.querySelectorAll('#product1 .pro .cart');

    const showToast = (message) => {
        // Create a toast message element
        const toast = document.createElement('div');
        toast.textContent = message;
        // Style the toast
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#088178',
            color: 'white',
            padding: '15px 30px',
            borderRadius: '5px',
            zIndex: '1000',
            opacity: '0',
            transition: 'opacity 0.3s ease',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
        });

        document.body.appendChild(toast);

        // Animate the toast in and out
        setTimeout(() => {
            toast.style.opacity = '1';
        }, 10); // Fade in

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300); // Remove after fade out
        }, 2000); // Display for 2 seconds
    };

    if (cartButtons.length > 0) {
        cartButtons.forEach(button => {
            button.addEventListener('click', (event) => {
                event.preventDefault(); // Prevent the link from navigating
                showToast('Item added to cart!');
                // In a real application, you would add logic here to update the cart.
            });
        });
    }


    // 4. Contact Form Validation
    // ==========================
    // Provides real-time feedback on the contact form to ensure data is correct.
    const contactForm = document.querySelector('#form-details form');

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Stop form from submitting by default

            // Clear previous error messages
            const existingErrors = contactForm.querySelectorAll('.error-message');
            existingErrors.forEach(err => err.remove());

            let isValid = true;

            const name = contactForm.querySelector('input[placeholder="Your Name"]');
            const email = contactForm.querySelector('input[placeholder="E-mail"]');
            const subject = contactForm.querySelector('input[placeholder="Subject"]');
            const message = contactForm.querySelector('textarea');

            const createError = (element, text) => {
                const error = document.createElement('span');
                error.className = 'error-message';
                error.textContent = text;
                Object.assign(error.style, {
                    color: '#ef3636',
                    fontSize: '12px',
                    display: 'block',
                    marginTop: '-15px',
                    marginBottom: '10px'
                });
                element.parentNode.insertBefore(error, element.nextSibling);
            };

            // Validate Name
            if (name.value.trim() === '') {
                createError(name, 'Name cannot be empty.');
                isValid = false;
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                createError(email, 'Please enter a valid email address.');
                isValid = false;
            }

            // Validate Subject
            if (subject.value.trim() === '') {
                createError(subject, 'Subject cannot be empty.');
                isValid = false;
            }

            // Validate Message
            if (message.value.trim() === '') {
                createError(message, 'Message cannot be empty.');
                isValid = false;
            }

            if (isValid) {
                showToast('Form submitted successfully!');
                contactForm.reset();
                // In a real application, you would send the form data to a server here.
                // e.g., using fetch() API
            }
        });
    }
});

