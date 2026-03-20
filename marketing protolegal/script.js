/**
 * PROTOLEGAL - Landing Page JavaScript
 * Handles: Exit-intent popup, Multi-step form, Mobile menu, Smooth scroll
 */

document.addEventListener('DOMContentLoaded', () => {
    // === Exit Intent Popup ===
    const popup = document.getElementById('exitPopup');
    const popupClose = popup.querySelector('.popup-close');
    const popupCta = popup.querySelector('.popup-cta');
    let popupShown = false;
    let hasInteracted = false;

    // Show popup on exit intent (desktop)
    document.addEventListener('mouseout', (e) => {
        if (e.clientY < 10 && !popupShown && hasInteracted) {
            showPopup();
        }
    });

    // Track user interaction
    document.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            hasInteracted = true;
        }
    });

    function showPopup() {
        // Check if already shown in this session
        if (sessionStorage.getItem('popupShown')) return;

        popup.classList.add('active');
        popupShown = true;
        sessionStorage.setItem('popupShown', 'true');
    }

    function hidePopup() {
        popup.classList.remove('active');
    }

    popupClose.addEventListener('click', hidePopup);
    popupCta.addEventListener('click', hidePopup);
    popup.addEventListener('click', (e) => {
        if (e.target === popup) hidePopup();
    });

    // === Multi-Step Form ===
    const form = document.getElementById('leadForm');
    const steps = form.querySelectorAll('.form-step');
    const nextBtns = form.querySelectorAll('.btn-next');
    const prevBtns = form.querySelectorAll('.btn-prev');
    let currentStep = 1;

    function showStep(step) {
        steps.forEach((s, index) => {
            s.classList.remove('active');
            if (index + 1 === step) {
                s.classList.add('active');
            }
        });
        currentStep = step;
    }

    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const currentStepEl = form.querySelector(`.form-step[data-step="${currentStep}"]`);
            const radios = currentStepEl.querySelectorAll('input[type="radio"]');

            // Validate radio selection
            if (radios.length > 0) {
                const checked = Array.from(radios).some(r => r.checked);
                if (!checked) {
                    alert('Por favor selecciona una opción.');
                    return;
                }
            }

            showStep(currentStep + 1);
        });
    });

    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            showStep(currentStep - 1);
        });
    });

    // === Form Submission (AJAX for smoother experience) ===
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;

        // Show loading state
        submitBtn.innerText = 'Enviando...';
        submitBtn.disabled = true;

        const formData = new FormData(form);

        try {
            const response = await fetch('https://formspree.io/f/xeelagnk', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Show thank you step
                showStep(4);
                form.reset();
            } else {
                const data = await response.json();
                if (data.errors) {
                    alert(data.errors.map(error => error.message).join(", "));
                } else {
                    alert('Hubo un error al enviar tu información. Por favor contáctanos directamente.');
                }
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Hubo un error de conexión. Por favor intenta de nuevo.');
        } finally {
            // Restore button state
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        }
    });

    // === Mobile Menu ===
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // === Smooth Scroll for Anchor Links ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Close mobile menu if open
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        });
    });

    // === Navbar Background on Scroll ===
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(13, 27, 42, 0.98)';
        } else {
            navbar.style.background = 'rgba(13, 27, 42, 0.95)';
        }
    });

    // === Animate Elements on Scroll ===
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.benefit-card, .testimonial-card, .step').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
