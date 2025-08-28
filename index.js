 // Page Navigation
        let currentPage = 'home';
        
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update navigation
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            
            // Find and activate the corresponding nav link
            const navLinks = document.querySelectorAll('.nav-links a');
            navLinks.forEach(link => {
                if (link.textContent.toLowerCase() === pageId || 
                    (pageId === 'home' && link.textContent.toLowerCase() === 'home')) {
                    link.classList.add('active');
                }
            });
            
            currentPage = pageId;
            
            // Close mobile menu if open
            document.querySelector('.nav-links').classList.remove('active');
            document.querySelector('.mobile-menu').classList.remove('active');
            
            // Scroll to top
            window.scrollTo(0, 0);
            
            // Initialize animations for the new page
            setTimeout(initAnimations, 100);
            
            // Initialize sliders if on services page
            if (pageId === 'services') {
                setTimeout(initializeSliders, 100);
            }
        }

        // Mobile Menu Toggle
        function toggleMobileMenu() {
            const navLinks = document.querySelector('.nav-links');
            const mobileMenu = document.querySelector('.mobile-menu');
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        }

        // Animation initialization
        function initAnimations() {
            // Animate service categories
            const serviceCategories = document.querySelectorAll('.service-category');
            serviceCategories.forEach((category, index) => {
                category.classList.remove('animate');
                setTimeout(() => {
                    category.classList.add('animate');
                }, index * 200);
            });
            
            // Animate about content
            const aboutContents = document.querySelectorAll('.about-content');
            aboutContents.forEach((content, index) => {
                content.classList.remove('animate');
                setTimeout(() => {
                    content.classList.add('animate');
                }, index * 300);
            });
            
            // Animate stats
            const stats = document.querySelectorAll('.stat');
            stats.forEach((stat, index) => {
                stat.classList.remove('animate');
                setTimeout(() => {
                    stat.classList.add('animate');
                }, index * 200);
            });
        }

        // Slider functionality
        const sliders = {};

        function initializeSliders() {
            const sliderIds = ['wedding-slider', 'family-slider', 'sports-slider', 'event-slider', 'portrait-slider', 'commercial-slider'];
            
            sliderIds.forEach(sliderId => {
                const slider = document.getElementById(sliderId);
                if (slider) {
                    sliders[sliderId] = {
                        currentSlide: 0,
                        totalSlides: slider.querySelectorAll('.slide').length,
                        container: slider.querySelector('.slider-container')
                    };
                    
                    // Create dots
                    createDots(sliderId);
                    
                    // Auto-play slider
                    setInterval(() => changeSlide(sliderId, 1), 5000);
                }
            });
        }

        function createDots(sliderId) {
            const dotsContainer = document.getElementById(sliderId.replace('-slider', '-dots'));
            const totalSlides = sliders[sliderId].totalSlides;
            
            dotsContainer.innerHTML = '';
            for (let i = 0; i < totalSlides; i++) {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (i === 0) dot.classList.add('active');
                dot.onclick = () => goToSlide(sliderId, i);
                dotsContainer.appendChild(dot);
            }
        }

        function changeSlide(sliderId, direction) {
            const slider = sliders[sliderId];
            if (!slider) return;
            
            slider.currentSlide += direction;
            
            if (slider.currentSlide >= slider.totalSlides) {
                slider.currentSlide = 0;
            } else if (slider.currentSlide < 0) {
                slider.currentSlide = slider.totalSlides - 1;
            }
            
            updateSliderPosition(sliderId);
        }

        function goToSlide(sliderId, slideIndex) {
            const slider = sliders[sliderId];
            if (!slider) return;
            
            slider.currentSlide = slideIndex;
            updateSliderPosition(sliderId);
        }

        function updateSliderPosition(sliderId) {
            const slider = sliders[sliderId];
            const translateX = -slider.currentSlide * 100;
            slider.container.style.transform = `translateX(${translateX}%)`;
            
            // Update dots
            const dotsContainer = document.getElementById(sliderId.replace('-slider', '-dots'));
            const dots = dotsContainer.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === slider.currentSlide);
            });
        }

        // Booking Modal Functions
        function openBookingModal(serviceType) {
            const modal = document.getElementById('bookingModal');
            const modalTitle = document.getElementById('modalTitle');
            const serviceTypeInput = document.getElementById('serviceType');
            
            modalTitle.textContent = `Book ${serviceType}`;
            serviceTypeInput.value = serviceType;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            // Set minimum date to today
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('eventDate').min = today;
        }

        function closeBookingModal() {
            const modal = document.getElementById('bookingModal');
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            document.getElementById('bookingForm').reset();
        }

        // Close modal when clicking outside
        window.addEventListener('click', function(event) {
            const modal = document.getElementById('bookingModal');
            if (event.target === modal) {
                closeBookingModal();
            }
        });

        // Submit booking form
        function submitBooking(event) {
            event.preventDefault();
            
            const buttonText = document.getElementById('bookingButtonText');
            const loader = document.getElementById('bookingLoader');
            const submitButton = event.target.querySelector('button[type="submit"]');
            
            // Show loading state
            buttonText.style.display = 'none';
            loader.style.display = 'inline-block';
            submitButton.disabled = true;
            
            // Get form data
            const formData = new FormData(event.target);
            const bookingData = Object.fromEntries(formData.entries());
            
            // Simulate booking submission (replace with actual API call)
            setTimeout(() => {
                alert(`Thank you ${bookingData.clientName}! Your booking request for ${bookingData.serviceType} has been submitted successfully.\n\nBooking Details:\n• Service: ${bookingData.serviceType}\n• Date: ${bookingData.eventDate}\n• Time: ${bookingData.eventTime}\n• Location: ${bookingData.location}\n\nWe'll contact you within 24 hours to confirm your session and discuss further details.`);
                
                // Reset loading state
                buttonText.style.display = 'inline';
                loader.style.display = 'none';
                submitButton.disabled = false;
                
                closeBookingModal();
            }, 2000);
        }

        // Submit contact form
        function submitContactForm(event) {
            event.preventDefault();
            
            const formData = new FormData(event.target);
            const contactData = Object.fromEntries(formData.entries());
            
            // Show success message
            alert(`Thank you ${contactData.name}! Your message has been sent successfully. We'll get back to you within 24 hours.`);
            event.target.reset();
        }

        // Header scroll effect
        window.addEventListener('scroll', function() {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(10, 10, 10, 0.98)';
                header.style.padding = '0.5rem 0';
            } else {
                header.style.background = 'rgba(10, 10, 10, 0.95)';
                header.style.padding = '0.8rem 0';
            }
        });

        // Form validation
        document.querySelectorAll('input[type="email"]').forEach(input => {
            input.addEventListener('blur', function() {
                const email = this.value;
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                
                if (email && !emailRegex.test(email)) {
                    this.style.borderColor = '#ff4444';
                    this.setCustomValidity('Please enter a valid email address');
                } else {
                    this.style.borderColor = 'var(--accent-gold)';
                    this.setCustomValidity('');
                }
            });
        });

        // Phone number validation for Kenya
        document.querySelectorAll('input[type="tel"]').forEach(input => {
            input.addEventListener('input', function() {
                let value = this.value.replace(/\D/g, '');
                if (value.length > 0) {
                    if (value.startsWith('254')) {
                        value = '+' + value;
                    } else if (value.startsWith('0')) {
                        value = '+254' + value.substring(1);
                    } else if (!value.startsWith('+')) {
                        value = '+254' + value;
                    }
                }
                this.value = value;
            });
        });

        // Initialize on page load
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize animations
            initAnimations();
            
            // Initialize sliders for services page
            if (currentPage === 'services') {
                initializeSliders();
            }
            
            // Add smooth animations for elements when they come into view
            const animatedElements = document.querySelectorAll('.service-category, .about-content, .stat');
            
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate');
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            animatedElements.forEach(el => {
                observer.observe(el);
            });
        });

        // Prevent form submission on enter in search fields
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Enter' && event.target.type !== 'submit' && event.target.type !== 'textarea') {
                event.preventDefault();
            }
        });
        