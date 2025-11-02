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
    
    // Initialize collection functionality
    initCollection();
});

// Collection Functionality
function initCollection() {
    const cards = document.querySelectorAll('.card');
    const orderModal = document.getElementById('orderModal');
    const orderForm = document.getElementById('orderForm');
    const closeModal = document.querySelector('.close-modal');
    const productNameInput = document.getElementById('productName');
    
    // Card flip functionality
    cards.forEach(card => {
        const viewDetailsBtn = card.querySelector('.view-details');
        const flipBackBtn = card.querySelector('.flip-back');
        
        viewDetailsBtn.addEventListener('click', () => {
            card.classList.add('flipped');
        });
        
        flipBackBtn.addEventListener('click', () => {
            card.classList.remove('flipped');
        });
    });
    
    // Order now functionality
    cards.forEach(card => {
        const orderNowBtn = card.querySelector('.order-now');
        
        orderNowBtn.addEventListener('click', () => {
            const productName = card.querySelector('h3').textContent;
            productNameInput.value = productName;
            orderModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close modal
    closeModal.addEventListener('click', () => {
        orderModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    orderModal.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            orderModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Handle form submission
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const productName = document.getElementById('productName').value;
        const customerName = document.getElementById('customerName').value;
        const customerPhone = document.getElementById('customerPhone').value;
        const customerEmail = document.getElementById('customerEmail').value;
        const customerSize = document.getElementById('customerSize').value;
        const customerAddress = document.getElementById('customerAddress').value;
        
        // Create WhatsApp message
        const message = `New Order:\n\nProduct: ${productName}\nName: ${customerName}\nPhone: ${customerPhone}\nEmail: ${customerEmail}\nSize: ${customerSize}\nAddress: ${customerAddress}`;
        
        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);
        
        // Redirect to WhatsApp
        window.open(`https://wa.me/8801705337646?text=${encodedMessage}`, '_blank');
        
        // Close modal and reset form
        orderModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        orderForm.reset();
        
        // Show success message
        alert('Your order has been submitted! You will be redirected to WhatsApp.');
    });
}