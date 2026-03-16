document.addEventListener('DOMContentLoaded', function() {
  // Navigation handling
  const navLinks = document.querySelectorAll('.nav-link');
  const pages = document.querySelectorAll('.journal-page');
  
  // Show home page by default
  document.querySelector('#home').classList.add('active');
  
  // Handle navigation clicks
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Remove active class from all links and pages
      navLinks.forEach(l => l.classList.remove('active'));
      pages.forEach(p => p.classList.remove('active'));
      
      // Add active class to clicked link
      this.classList.add('active');
      
      // Show corresponding page
      const targetId = this.getAttribute('href');
      document.querySelector(targetId).classList.add('active');
      
      // Smooth scroll to top
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  });
  
  // Make entry images clickable for larger view
  document.querySelectorAll('.entry-image').forEach(img => {
    img.addEventListener('click', function() {
      const modal = document.createElement('div');
      modal.className = 'entry-modal';
      modal.innerHTML = `
        <div class="entry-modal-content">
          <span class="close-modal">&times;</span>
          <img src="${this.src}" alt="${this.alt}">
        </div>
      `;
      
      document.body.appendChild(modal);
      
      // Close modal when clicking the close button or outside the image
      modal.querySelector('.close-modal').addEventListener('click', () => {
        document.body.removeChild(modal);
      });
      
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          document.body.removeChild(modal);
        }
      });
    });
  });
  
  // Add hover effect to social buttons
  document.querySelectorAll('.social-button').forEach(button => {
    button.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-3px)';
      this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    });
    
    button.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '0 3px 10px rgba(0, 0, 0, 0.1)';
    });
  });
});
