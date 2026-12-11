document.addEventListener('DOMContentLoaded', () => {
    
    // --- Contact Form Handling with Formspree ---
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('form-message');

    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault(); // Prevent page reload
            
            const formData = new FormData(contactForm);
            
            try {
                // Send data to Formspree
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    // Success
                    formMessage.textContent = `Merci ${formData.get('name')}, votre message a bien été envoyé !`;
                    formMessage.style.color = "#4ade80"; // Green
                    formMessage.style.display = 'block';
                    contactForm.reset(); // Clear the form
                } else {
                    // Error from Formspree
                    formMessage.textContent = "Oups! Il y a eu un problème lors de l'envoi. Vérifiez vos informations.";
                    formMessage.style.color = "#f87171"; // Red
                    formMessage.style.display = 'block';
                }
            } catch (error) {
                // Network error
                formMessage.textContent = "Erreur réseau. Veuillez réessayer plus tard.";
                formMessage.style.color = "#f87171"; // Red
                formMessage.style.display = 'block';
            }
            
            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        });
    }

    // --- Active Navigation Link on Scroll ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // --- Theme Toggle (Visual only) ---
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const sun = themeToggle.querySelector('.fa-sun');
            const moon = themeToggle.querySelector('.fa-moon');
            
            if (sun.style.color === 'var(--accent-light)') {
                sun.style.color = '';
                moon.style.color = 'var(--accent-light)';
                moon.style.background = 'rgba(139, 92, 246, 0.2)';
                sun.style.background = 'transparent';
            } else {
                moon.style.color = '';
                sun.style.color = 'var(--accent-light)';
                sun.style.background = 'rgba(139, 92, 246, 0.2)';
                moon.style.background = 'transparent';
            }
        });
    }
});