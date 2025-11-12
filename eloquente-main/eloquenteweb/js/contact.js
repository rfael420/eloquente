// Contact Form Handler
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.createElement('div');
    formMessage.className = 'form-message';
    contactForm.insertBefore(formMessage, contactForm.firstChild);

    // Set minimum date to today for event date
    const eventDateInput = document.getElementById('event-date');
    if (eventDateInput) {
        const today = new Date().toISOString().split('T')[0];
        eventDateInput.setAttribute('min', today);
    }

    // Form submission handler
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Disable submit button
        const submitButton = contactForm.querySelector('.btn-submit');
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';

        // Get form data
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            eventType: formData.get('event-type'),
            eventDate: formData.get('event-date'),
            guests: formData.get('guests'),
            message: formData.get('message')
        };

        // Validate form
        if (!validateForm(data)) {
            showMessage('Please fill in all required fields.', 'error');
            submitButton.disabled = false;
            submitButton.textContent = 'Send Message';
            return;
        }

        // Simulate form submission (replace with actual API call)
        try {
            // Here you would typically send the data to your server
            // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) });
            
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Show success message
            showMessage('Thank you! Your message has been sent successfully. We will get back to you soon.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Scroll to message
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
        } catch (error) {
            showMessage('Sorry, there was an error sending your message. Please try again later.', 'error');
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = 'Send Message';
        }
    });

    // Form validation
    function validateForm(data) {
        if (!data.name || !data.email || !data.eventType || !data.message) {
            return false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            return false;
        }
        
        return true;
    }

    // Show message
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }

    // Add smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe form and info cards
    const formWrapper = document.querySelector('.contact-form-wrapper');
    const infoCards = document.querySelectorAll('.info-card');
    
    if (formWrapper) {
        observer.observe(formWrapper);
    }
    
    infoCards.forEach(card => {
        observer.observe(card);
    });
});

// Map handling - Update map iframe if needed
function updateMapEmbed() {
    const mapIframe = document.getElementById('googleMap');
    if (mapIframe) {
        // If the map fails to load, show the fallback link more prominently
        mapIframe.addEventListener('error', () => {
            console.log('Map iframe failed to load. Please use the Google Maps link button.');
        });
        
        // Try to load the map with the provided location
        // Note: To get the actual embed code, visit:
        // https://maps.app.goo.gl/BRnLkWQwbH3qMGid7
        // Click "Share" → "Embed a map" → Copy the iframe src
    }
}

// Initialize map on page load
updateMapEmbed();

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    .contact-form-wrapper,
    .info-card {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .contact-form-wrapper.animate-in,
    .info-card.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .info-card:nth-child(1).animate-in {
        transition-delay: 0.1s;
    }
    
    .info-card:nth-child(2).animate-in {
        transition-delay: 0.2s;
    }
    
    .info-card:nth-child(3).animate-in {
        transition-delay: 0.3s;
    }
    
    .info-card:nth-child(4).animate-in {
        transition-delay: 0.4s;
    }
    
    .map-container {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    .map-container.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Observe map container for animation
const mapContainer = document.querySelector('.map-container');
if (mapContainer) {
    const mapObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });
    
    mapObserver.observe(mapContainer);
}

