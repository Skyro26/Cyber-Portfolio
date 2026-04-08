// signed: Preet
/*
    File: main.js
    Purpose: handles boot screen, observers and UI interactions
    Signed by: Preet
*/
// Boot Screen Animation
document.addEventListener('DOMContentLoaded', () => {
    const bootScreen = document.getElementById('bootScreen');

    // Hide boot screen after animation completes
    setTimeout(() => {
        bootScreen.classList.add('fade-out');
        setTimeout(() => {
            bootScreen.style.display = 'none';
        }, 500);
    }, 6000); // 6 seconds total boot time

    // Allow skipping with any key press or click
    const skipBoot = () => {
        bootScreen.classList.add('fade-out');
        setTimeout(() => {
            bootScreen.style.display = 'none';
        }, 500);
    };

    document.addEventListener('keydown', skipBoot, { once: true });
    bootScreen.addEventListener('click', skipBoot, { once: true });
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-category').forEach(category => {
    skillObserver.observe(category);
});

function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

function openCert(event, src) {
    event.preventDefault();

    const modal = document.getElementById("certModal");
    const viewer = document.getElementById("certImage");

    viewer.src = src + "#toolbar=0&navpanes=0&scrollbar=0"; // 🔥 FIX
    modal.style.display = "block";

    // 🔥 disable background scroll
    document.body.style.overflow = "hidden";
}

function closeCert() {
    const modal = document.getElementById("certModal");
    const viewer = document.getElementById("certImage");

    modal.style.display = "none";
    viewer.src = ""; // reset

    // 🔥 enable scroll again
    document.body.style.overflow = "auto";
}

window.addEventListener("click", function(event) {
    const modal = document.getElementById("certModal");
    const viewer = document.getElementById("certImage");

    // if clicked outside iframe → close
    if (event.target === modal) {
        closeCert();
    }
});

function closeMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.remove('active');
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offset = 80;
                    const targetPosition = target.offsetTop - offset;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                lazyObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(section => {
        section.classList.add('lazy-section');
        lazyObserver.observe(section);
    });
});

let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        clearTimeout(scrollTimeout);
    }
    scrollTimeout = setTimeout(() => {
        document.body.style.overflowY = 'auto';
    }, 150);
}, { passive: true });

// Contact Form Submission (Formspree AJAX)
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // stop redirect

        const formData = new FormData(contactForm);

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Clear form fields
                contactForm.reset();

                // Optional success feedback
                // alert('Message sent successfully!');

                // const responseBox = document.getElementById('formResponse');
                // const responseText = document.getElementById('responseText');

                // if (response.ok) {
                //     contactForm.reset();

                //     // Show terminal-style success message
                //     responseBox.classList.remove('hidden');

                //     // Reset typing animation
                //     responseText.classList.remove('typing');
                //     void responseText.offsetWidth;
                //     responseText.classList.add('typing');

                //     responseText.textContent = 'Message sent successfully. Thank you for reaching out — Preet';

                //     // Auto-hide after 6 seconds
                //     setTimeout(() => {
                //         responseBox.classList.add('hidden');
                //     }, 6000);
                // }

                const terminalModal = document.getElementById('terminalModal');
                const modalResponseText = document.getElementById('modalResponseText');

                if (response.ok) {
                    contactForm.reset();

                    terminalModal.classList.remove('hidden');

                    // Restart typing animation
                    modalResponseText.classList.remove('typing');
                    void modalResponseText.offsetWidth;
                    modalResponseText.classList.add('typing');

                    modalResponseText.textContent =
                        'Message sent successfully. I will get back to you soon — Preet';

                    // Auto close modal after 6 seconds
                    setTimeout(() => {
                        terminalModal.classList.add('hidden');
                    }, 5000);
                }


            } else {
                alert('Something went wrong. Please try again.');
            }
        } catch (error) {
            alert('Network error. Please try again later.');
        }
    });
}

// End of file - signed: Preet
