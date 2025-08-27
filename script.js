// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    const navItems = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('section');
    
    // Mobile menu functionality
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    // Add close button to mobile menu
    const closeBtn = document.createElement('div');
    closeBtn.classList.add('close-menu');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    navMenu.appendChild(closeBtn);
    
    // Toggle mobile menu
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu
    closeBtn.addEventListener('click', function() {
        navMenu.classList.remove('active');
    });
    
    // Close mobile menu when clicking on a menu item
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
    
    // Scroll event for navbar and active menu items
    window.addEventListener('scroll', function() {
        // Navbar scroll effect
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active menu item based on scroll position
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
        
        // Scroll animations
        animateOnScroll();
    });
    
    // Home Slider
    const homeSlides = document.querySelectorAll('.home-slide');
    const homeIndicators = document.querySelectorAll('.home-indicator');
    const prevHomeBtn = document.querySelector('.prev-home-slide');
    const nextHomeBtn = document.querySelector('.next-home-slide');
    let currentHomeSlide = 0;
    
    // Function to show a specific home slide
    function showHomeSlide(index) {
        // Hide all slides
        homeSlides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remove active class from all indicators
        homeIndicators.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show the selected slide and activate its indicator
        homeSlides[index].classList.add('active');
        homeIndicators[index].classList.add('active');
        currentHomeSlide = index;
    }
    
    // Add click event to home slider controls
    if (prevHomeBtn && nextHomeBtn) {
        prevHomeBtn.addEventListener('click', function() {
            currentHomeSlide--;
            if (currentHomeSlide < 0) {
                currentHomeSlide = homeSlides.length - 1;
            }
            showHomeSlide(currentHomeSlide);
        });
        
        nextHomeBtn.addEventListener('click', function() {
            currentHomeSlide++;
            if (currentHomeSlide >= homeSlides.length) {
                currentHomeSlide = 0;
            }
            showHomeSlide(currentHomeSlide);
        });
    }
    
    // Add click event to home indicators
    homeIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            showHomeSlide(index);
        });
    });
    
    // Auto slide for home slider
    setInterval(function() {
        currentHomeSlide++;
        if (currentHomeSlide >= homeSlides.length) {
            currentHomeSlide = 0;
        }
        showHomeSlide(currentHomeSlide);
    }, 6000);
    
    // Testimonial slider
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');
    let currentSlide = 0;
    
    // Function to show a specific slide
    function showSlide(index) {
        // Hide all slides
        testimonialSlides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remove active class from all indicators
        indicators.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show the selected slide and activate its indicator
        testimonialSlides[index].classList.add('active');
        indicators[index].classList.add('active');
        currentSlide = index;
    }
    
    // Add click event to slider controls
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', function() {
            currentSlide--;
            if (currentSlide < 0) {
                currentSlide = testimonialSlides.length - 1;
            }
            showSlide(currentSlide);
        });
        
        nextBtn.addEventListener('click', function() {
            currentSlide++;
            if (currentSlide >= testimonialSlides.length) {
                currentSlide = 0;
            }
            showSlide(currentSlide);
        });
    }
    
    // Add click event to indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            showSlide(index);
        });
    });
    
    // Auto slide for testimonials
    setInterval(function() {
        currentSlide++;
        if (currentSlide >= testimonialSlides.length) {
            currentSlide = 0;
        }
        showSlide(currentSlide);
    }, 5000);
    
    // Form handling
    const form = document.getElementById('teacher-request-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple form validation
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            
            if (!name || !email || !subject) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Show success message (in a real application, you would send data to a server)
            const formContainer = document.querySelector('.contact-form');
            formContainer.innerHTML = `
                <div class="success-message">
                    <i class="fas fa-check-circle"></i>
                    <h3>Request Submitted Successfully!</h3>
                    <p>Thank you for your interest in hiring a teacher. We will get back to you within 24 hours.</p>
                </div>
            `;
        });
    }
    
    // Animate elements on scroll
    function animateOnScroll() {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        
        animatedElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            // If element is in viewport
            if (elementPosition < windowHeight - 100) {
                element.classList.add('appear');
            }
        });
    }
    
    // Initial call to animate elements that are already in viewport on page load
    animateOnScroll();
}); 