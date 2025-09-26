/*
==============================================
Portfolio Website - Subhan
JavaScript for animations and interactivity
==============================================
*/

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Initialize progress bars animation
    const progressBars = document.querySelectorAll('.progress-bar');
    
    if (progressBars.length > 0) {
        // Function to animate progress bars when they come into view
        const animateProgressBars = () => {
            progressBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                const position = bar.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.3;
                
                if (position < screenPosition) {
                    bar.style.width = progress + '%';
                }
            });
        };
        
        // Initial check on page load
        animateProgressBars();
        
        // Check on scroll
        window.addEventListener('scroll', animateProgressBars);
    }

    // Scroll animations for section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    
    if (sectionTitles.length > 0) {
        const fadeInElements = (elements) => {
            elements.forEach(element => {
                const position = element.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.2;
                
                if (position < screenPosition) {
                    element.classList.add('animate-fade-in');
                }
            });
        };
        
        // Initial check on page load
        fadeInElements(sectionTitles);
        
        // Check on scroll
        window.addEventListener('scroll', () => {
            fadeInElements(sectionTitles);
        });
    }

    // Portfolio items animation
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    if (portfolioItems.length > 0) {
        const animatePortfolioItems = () => {
            portfolioItems.forEach((item, index) => {
                const position = item.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.1;
                
                if (position < screenPosition) {
                    // Add staggered animation delay
                    setTimeout(() => {
                        item.classList.add('animate-fade-in');
                    }, index * 100);
                }
            });
        };
        
        // Initial check on page load
        animatePortfolioItems();
        
        // Check on scroll
        window.addEventListener('scroll', animatePortfolioItems);
    }

    // Skill items animation
    const skillItems = document.querySelectorAll('.skill-item');
    
    if (skillItems.length > 0) {
        const animateSkillItems = () => {
            skillItems.forEach((item, index) => {
                const position = item.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.1;
                
                if (position < screenPosition) {
                    // Add staggered animation delay
                    setTimeout(() => {
                        item.classList.add('animate-fade-in');
                    }, index * 100);
                }
            });
        };
        
        // Initial check on page load
        animateSkillItems();
        
        // Check on scroll
        window.addEventListener('scroll', animateSkillItems);
    }

    // Timeline items animation
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    if (timelineItems.length > 0) {
        const animateTimelineItems = () => {
            timelineItems.forEach((item, index) => {
                const position = item.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.1;
                
                if (position < screenPosition) {
                    // Add staggered animation delay
                    setTimeout(() => {
                        item.classList.add('animate-fade-in');
                    }, index * 200);
                }
            });
        };
        
        // Initial check on page load
        animateTimelineItems();
        
        // Check on scroll
        window.addEventListener('scroll', animateTimelineItems);
    }

    // Contact form validation
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Form validation
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            let isValid = true;
            const formElements = contactForm.elements;
            
            // Check each required field
            for (let i = 0; i < formElements.length; i++) {
                if (formElements[i].hasAttribute('required')) {
                    if (!formElements[i].value.trim()) {
                        formElements[i].classList.add('is-invalid');
                        isValid = false;
                    } else {
                        formElements[i].classList.remove('is-invalid');
                        formElements[i].classList.add('is-valid');
                    }
                    
                    // Special validation for email
                    if (formElements[i].type === 'email') {
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailRegex.test(formElements[i].value)) {
                            formElements[i].classList.add('is-invalid');
                            isValid = false;
                        }
                    }
                }
            }
            
            // If form is valid, show success message
            if (isValid) {
                const formSuccess = document.getElementById('formSuccess');
                if (formSuccess) {
                    formSuccess.style.display = 'block';
                    contactForm.reset();
                    
                    // Remove validation classes
                    for (let i = 0; i < formElements.length; i++) {
                        formElements[i].classList.remove('is-valid');
                    }
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        formSuccess.style.display = 'none';
                    }, 5000);
                }
            }
        });
        
        // Real-time validation on input
        const formInputs = contactForm.querySelectorAll('input, textarea');
        
        formInputs.forEach(input => {
            input.addEventListener('input', function() {
                if (this.hasAttribute('required')) {
                    if (!this.value.trim()) {
                        this.classList.add('is-invalid');
                        this.classList.remove('is-valid');
                    } else {
                        this.classList.remove('is-invalid');
                        this.classList.add('is-valid');
                        
                        // Special validation for email
                        if (this.type === 'email') {
                            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                            if (!emailRegex.test(this.value)) {
                                this.classList.add('is-invalid');
                                this.classList.remove('is-valid');
                            }
                        }
                    }
                }
            });
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});