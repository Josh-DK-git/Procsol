// Mobile Menu Toggle
const menuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Send Contact/Application Form straight to Procsol WhatsApp
const enquiryForm = document.getElementById('procsol-form');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phoneNumber').value.trim();
    const service = document.getElementById('serviceType').value;
    const message = document.getElementById('details').value.trim();

    const text = `Hello Procsol Community Hub,%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Enquiry Type:* ${service}%0A*Details:* ${message}`;
    window.open(`https://wa.me{text}`, '_blank');
  });
}
