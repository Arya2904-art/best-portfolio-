document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY HEADER TRANSITIONS
       ========================================================================== */
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       2. MOBILE NAVIGATION DRAWER TOGGLE
       ========================================================================== */
    const navToggle = document.getElementById('nav-toggle');
    const navLinksContainer = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    // Toggle menu
    navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinksContainer.classList.toggle('active');
        
        // Rotate burger icon
        const icon = navToggle.querySelector('i');
        if (navLinksContainer.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
            icon.style.transform = 'rotate(90deg)';
        } else {
            icon.className = 'fa-solid fa-bars-staggered';
            icon.style.transform = 'rotate(0deg)';
        }
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinksContainer.classList.contains('active') && !navLinksContainer.contains(e.target) && !navToggle.contains(e.target)) {
            closeMobileMenu();
        }
    });

    function closeMobileMenu() {
        navLinksContainer.classList.remove('active');
        const icon = navToggle.querySelector('i');
        icon.className = 'fa-solid fa-bars-staggered';
        icon.style.transform = 'rotate(0deg)';
    }

    /* ==========================================================================
       3. ACTIVE NAVIGATION SCROLL HOOKS
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    
    const activeNavOptions = {
        root: null,
        threshold: 0.35, // Trigger when 35% of the section is visible
        rootMargin: '-80px 0px 0px 0px' // Compensate for sticky header height
    };

    const activeNavObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, activeNavOptions);

    sections.forEach(section => {
        activeNavObserver.observe(section);
    });

    /* ==========================================================================
       4. SCROLL REVEAL (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal-up');
    
    const revealOptions = {
        root: null,
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve once revealed to optimize scroll performance
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================================
       5. AMBIENT MOUSE PARALLAX ON BACKGROUND BLOBS
       ========================================================================== */
    const blobs = document.querySelectorAll('.blob');
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    
    if (!isMobile) {
        document.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX;
            const mouseY = e.clientY;
            
            // Calculate offset ratios
            const moveX = (mouseX - window.innerWidth / 2) * 0.02;
            const moveY = (mouseY - window.innerHeight / 2) * 0.02;
            
            blobs.forEach((blob, idx) => {
                // Alternate direction for premium multi-plane parallax depth
                const depthFactor = (idx + 1) * 0.5;
                const factorX = (idx % 2 === 0) ? moveX * depthFactor : -moveX * depthFactor;
                const factorY = (idx % 2 === 0) ? -moveY * depthFactor : moveY * depthFactor;
                
                blob.style.transform = `translate(${factorX}px, ${factorY}px)`;
            });
        });
    }

    /* ==========================================================================
       6. INTERACTIVE CONTACT FORM VALIDATIONS & SUCCESS
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const formSubmit = document.getElementById('form-submit');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const message = document.getElementById('form-message').value.trim();
            
            // Basic valid check
            if (!name || !email || !message) {
                showStatus('Please fill in all details before transmitting.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showStatus('Please enter a valid communications link (email).', 'error');
                return;
            }

            // Visual loading state
            formSubmit.disabled = true;
            const originalBtnContent = formSubmit.innerHTML;
            formSubmit.innerHTML = `
                <span>Transmitting...</span>
                <i class="fa-solid fa-circle-notch fa-spin btn-icon"></i>
            `;
            formStatus.style.display = 'none';

            // Simulate server network transmission latency
            setTimeout(() => {
                formSubmit.disabled = false;
                formSubmit.innerHTML = originalBtnContent;
                
                // Clear fields
                document.getElementById('form-name').value = '';
                document.getElementById('form-email').value = '';
                document.getElementById('form-message').value = '';
                
                // Success message
                showStatus(`Thank you, ${name}! Your signal was received successfully. I'll get back to you shortly.`, 'success');
            }, 1500);
        });
    }

    function isValidEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(email);
    }

    function showStatus(msg, type) {
        formStatus.textContent = msg;
        formStatus.className = `form-status ${type}`;
        formStatus.style.display = 'block';
        
        // Auto scroll to status on small displays
        if (window.innerWidth < 768) {
            formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
});
