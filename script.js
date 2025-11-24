document.addEventListener('DOMContentLoaded', function() {
    // Booking functionality
    const applyFiltersButton = document.querySelector('.filter-section button');
    if (applyFiltersButton) {
        applyFiltersButton.addEventListener('click', function() {
            alert('Filters applied! (This is a placeholder for actual filtering logic)');
            // Here you would add the actual filtering logic, e.g., fetching data based on selected filters
        });
    }
    // Initialize booking buttons
    const bookButtons = document.querySelectorAll('[data-book-room]');
    
    bookButtons.forEach(button => {
        button.addEventListener('click', function() {
            const roomId = this.getAttribute('data-room-id');
            const roomName = this.getAttribute('data-room-name');
            alert(`Booking initiated for ${roomName}. Room ID: ${roomId}`);
        });
    });

    // Form validation for contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            // In a real app, you would send this data to your server
            console.log('Form submitted:', { name, email, subject, message });
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});