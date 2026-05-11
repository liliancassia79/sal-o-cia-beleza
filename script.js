document.addEventListener('DOMContentLoaded', () => {
    // Header scroll effect
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            header.style.padding = '0.5rem 0';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
            header.style.padding = '1rem 0';
        }
    });

    // Mobile menu toggle (simple version)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav-list');
    
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            if (nav.style.display === 'flex') {
                nav.style.display = 'none';
            } else {
                nav.style.display = 'flex';
                nav.style.flexDirection = 'column';
                nav.style.position = 'absolute';
                nav.style.top = '100%';
                nav.style.left = '0';
                nav.style.width = '100%';
                nav.style.backgroundColor = '#ffffff';
                nav.style.padding = '1rem';
                nav.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            }
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (window.innerWidth <= 768 && nav.style.display === 'flex') {
                    nav.style.display = 'none';
                }
            }
        });
    });

    // Simple scroll animation for revealing elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    // Apply animation styles to elements
    const animateElements = document.querySelectorAll('.service-card, .about-content, .section-header');
    
    animateElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.6s ease-out";
        observer.observe(el);
    });

    // Modal Service Change Logic (Make time optional for Questions)
    const serviceSelect = document.getElementById('service');
    const timeInput = document.getElementById('time');
    if (serviceSelect && timeInput) {
        serviceSelect.addEventListener('change', function() {
            if (this.value === 'Dúvidas / Informações') {
                timeInput.removeAttribute('required');
            } else {
                timeInput.setAttribute('required', 'required');
            }
        });
    }
});

// Modal Logic
function openBookingModal(e) {
    if (e) e.preventDefault();
    document.getElementById('bookingModal').style.display = 'flex';
}

function closeBookingModal() {
    document.getElementById('bookingModal').style.display = 'none';
}

// Close modal if clicked outside
window.onclick = function(event) {
    const modal = document.getElementById('bookingModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

function submitBooking(e) {
    e.preventDefault();
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const name = document.getElementById('name').value;
    const message = document.getElementById('message').value;
    
    // Format the date if needed, though yyyy-mm-dd is understandable, dd/mm/yyyy is better for BR
    const dateObj = new Date(date + 'T00:00:00'); // Prevent timezone issues
    const formattedDate = dateObj.toLocaleDateString('pt-BR');

    let text = `Olá!`;
    if (service === 'Dúvidas / Informações') {
        text += ` Gostaria de tirar algumas dúvidas.%0A%0A*Assunto:* ${service}%0A*Data preferencial:* ${formattedDate}`;
    } else {
        text += ` Gostaria de agendar um horário.%0A%0A*Serviço:* ${service}%0A*Data:* ${formattedDate}`;
    }

    if (time) {
        text += `%0A*Hora:* ${time}`;
    }
    text += `%0A*Nome:* ${name}`;
    
    if (message.trim() !== '') {
        text += `%0A*Dúvidas:* ${message}`;
    }
    
    const whatsappUrl = `https://wa.me/5591984757953?text=${text}`;
    
    window.open(whatsappUrl, '_blank');
    closeBookingModal();
}
