/**
 * Simply Coffie - Premium Client-Side Interactive Engine
 * Orchestrates navigation, scroll reveals, tab switches, 
 * interactive seat selection, and simulated reservation & contact feedbacks.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. STICKY GLASS HEADER ON SCROLL
    // ==========================================================================
    const header = document.querySelector('.main-header');
    const scrollThreshold = 50;

    const handleScroll = () => {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Trigger immediately on load


    // ==========================================================================
    // 2. MOBILE NAVIGATION DRAWER
    // ==========================================================================
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMobileMenu = () => {
        mobileNavToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    };

    mobileNavToggle.addEventListener('click', toggleMobileMenu);

    // Close mobile menu on clicking any navigation link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });


    // ==========================================================================
    // 3. INTERACTIVE MENU TABS SYSTEM
    // ==========================================================================
    const tabButtons = document.querySelectorAll('.menu-tab-btn');
    const panels = document.querySelectorAll('.menu-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Deactivate all tabs & panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            panels.forEach(panel => {
                panel.classList.remove('active');
            });

            // Activate current tab button
            button.classList.add('active');

            // Activate panel
            const activePanel = document.getElementById(targetTab);
            if (activePanel) {
                activePanel.classList.add('active');
            }
        });
    });


    // ==========================================================================
    // 4. SEAT TYPE INTERACTIVE CARD SELECTION
    // ==========================================================================
    const seatCards = document.querySelectorAll('.seat-card');
    const hiddenRadios = document.querySelectorAll('.hidden-radio');

    seatCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Find the associated radio inside this card and check it
            const radio = card.querySelector('.hidden-radio');
            if (radio) {
                radio.checked = true;
                
                // Clear active class from all seat cards
                seatCards.forEach(c => c.classList.remove('active'));
                
                // Add active class to this clicked card
                card.classList.add('active');
            }
        });
    });


    // ==========================================================================
    // 5. INTERSECTION OBSERVER FOR SCROLL REVEALS
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');

    if ('IntersectionObserver' in window) {
        const revealOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -60px 0px'
        };

        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Reveal only once
                }
            });
        };

        const observer = new IntersectionObserver(revealCallback, revealOptions);
        
        revealElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback for older browsers: instantly show elements
        revealElements.forEach(element => {
            element.classList.add('active');
        });
    }


    // ==========================================================================
    // 6. ACTIVE NAV STATE HIGHLIGHT ON SCROLL
    // ==========================================================================
    const sections = document.querySelectorAll('section');

    const updateActiveNav = () => {
        let currentSectionId = 'hero';
        const scrollPosition = window.scrollY + 160; // Offset for header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });


    // ==========================================================================
    // 7. RESERVATION FORM HANDLING WITH SIMULATED FEEDBACK
    // ==========================================================================
    const reservationForm = document.getElementById('reservationForm');
    
    if (reservationForm) {
        const submitBookingBtn = reservationForm.querySelector('.btn-submit-booking');
        const bookingBtnText = submitBookingBtn.querySelector('.btn-text');
        const bookingBtnSpinner = submitBookingBtn.querySelector('.btn-spinner');
        const bookingFeedback = document.getElementById('bookingFeedback');

        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Disable submit to prevent double submit, show loading spinner
            submitBookingBtn.disabled = true;
            bookingBtnText.textContent = 'Securing Your Space...';
            bookingBtnSpinner.classList.remove('hidden');
            bookingFeedback.classList.add('hidden');

            // Simulate an API network request delay
            setTimeout(() => {
                const clientName = document.getElementById('book_name').value.trim();
                const clientEmail = document.getElementById('book_email').value.trim();
                const bookDate = document.getElementById('book_date').value;
                const bookTime = document.getElementById('book_time').value;
                
                // Get checked seat type
                let selectedSeat = 'Quiet Corner';
                document.querySelectorAll('input[name="seat_type"]').forEach(radio => {
                    if (radio.checked) {
                        selectedSeat = radio.value;
                    }
                });

                // Get checked addons
                let addons = [];
                document.querySelectorAll('input[name="addons"]:checked').forEach(cb => {
                    addons.push(cb.value);
                });

                // Format addons string
                let addonsStr = addons.length > 0 ? `<br>🎁 Add-ons: <strong>${addons.join(', ')}</strong>` : '';

                // Revert submit button styling
                submitBookingBtn.disabled = false;
                bookingBtnText.textContent = 'Confirm Seat Reservation';
                bookingBtnSpinner.classList.add('hidden');

                // Clear fields, reset active state on cards, keep "Quiet Corner" as active default
                reservationForm.reset();
                seatCards.forEach(c => c.classList.remove('active'));
                const defaultCard = document.querySelector('label[for="seat_quiet"]');
                if (defaultCard) defaultCard.classList.add('active');

                // Success Output
                bookingFeedback.classList.remove('hidden', 'success', 'error');
                bookingFeedback.classList.add('success');
                bookingFeedback.innerHTML = `
                    <strong>Reservation Confirmed!</strong><br>
                    Thank you, ${clientName}. We've blocked a <strong>${selectedSeat}</strong> slot for you on <strong>${bookDate}</strong> during <strong>${bookTime}</strong>.<br>
                    A verification receipt has been sent to <strong>${clientEmail}</strong>.${addonsStr}
                `;

                // Auto-hide notice after 8 seconds
                setTimeout(() => {
                    bookingFeedback.classList.add('hidden');
                }, 8000);

            }, 1800); // 1.8 second premium loading experience
        });
    }


    // ==========================================================================
    // 8. CONTACT FORM HANDLING WITH SIMULATED FEEDBACK
    // ==========================================================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        const submitBtn = contactForm.querySelector('.btn-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnSpinner = submitBtn.querySelector('.btn-spinner');
        const formFeedback = document.getElementById('formFeedback');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Enter loading state
            submitBtn.disabled = true;
            btnText.textContent = 'Sending Message...';
            btnSpinner.classList.remove('hidden');
            formFeedback.classList.add('hidden');

            // Simulate an API network request delay
            setTimeout(() => {
                const nameValue = document.getElementById('name').value.trim();
                
                // Revert submit button styling
                submitBtn.disabled = false;
                btnText.textContent = 'Send Message';
                btnSpinner.classList.add('hidden');

                // Success Output (simulated)
                formFeedback.classList.remove('hidden', 'success', 'error');
                formFeedback.classList.add('success');
                formFeedback.innerHTML = `
                    <strong>Thank you, ${nameValue}!</strong><br>
                    Your creative or business inquiry has been dispatched. Our container hospitality team will reach out within 24 hours.
                `;

                // Reset the form fields
                contactForm.reset();

                // Auto-hide feedback notice after 6 seconds
                setTimeout(() => {
                    formFeedback.classList.add('hidden');
                }, 6000);

            }, 1400); // 1.4 second loading experience
        });
    }

});
