// Page Transition
document.addEventListener('DOMContentLoaded', function() {
    // Handle page transitions
    const pageTransition = document.querySelector('.page-transition');
    const links = document.querySelectorAll('a');
    
    // Show transition when page loads
    setTimeout(() => {
        pageTransition.classList.remove('active');
    }, 500);
    
    // Handle link clicks for smooth transitions
    links.forEach(link => {
        if (link.href && !link.href.includes('javascript') && !link.href.includes('#')) {
            link.addEventListener('click', function(e) {
                if (this.target === '_blank' || this.getAttribute('download')) return;
                
                e.preventDefault();
                const href = this.href;
                
                pageTransition.classList.add('active');
                
                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            });
        }
    });
    
    // Initialize contact functionality
    initContact();
});

// Contact Functionality
function initContact() {
    const contactForm = document.getElementById('contactForm');
    const queryForm = document.getElementById('queryForm');
    
    // Handle contact form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const contactName = document.getElementById('contactName').value;
        const contactEmail = document.getElementById('contactEmail').value;
        const contactSubject = document.getElementById('contactSubject').value;
        const contactMessage = document.getElementById('contactMessage').value;
        
        // Create WhatsApp message
        const message = `Contact Form Submission:\n\nName: ${contactName}\nEmail: ${contactEmail}\nSubject: ${contactSubject}\nMessage: ${contactMessage}`;
        
        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);
        
        // Redirect to WhatsApp
        window.open(`https://wa.me/8801705337646?text=${encodedMessage}`, '_blank');
        
        // Reset form
        contactForm.reset();
        
        // Show success message
        alert('Your message has been sent! You will be redirected to WhatsApp.');
    });
    
    // Handle query form submission
    queryForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const queryName = document.getElementById('queryName').value;
        const queryPhone = document.getElementById('queryPhone').value;
        const queryType = document.getElementById('queryType').value;
        const queryDetails = document.getElementById('queryDetails').value;
        
        // Create WhatsApp message
        const message = `Query Form Submission:\n\nName: ${queryName}\nPhone: ${queryPhone}\nQuery Type: ${queryType}\nDetails: ${queryDetails}`;
        
        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);
        
        // Redirect to WhatsApp
        window.open(`https://wa.me/8801705337646?text=${encodedMessage}`, '_blank');
        
        // Reset form
        queryForm.reset();
        
        // Show success message
        alert('Your query has been submitted! You will be redirected to WhatsApp.');
    });
}