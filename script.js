const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            if (mobileMenu) mobileMenu.classList.add('hidden');
        }
    });
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});


function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16); 
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toLocaleString('id-ID');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toLocaleString('id-ID');
        }
    }, 16);
}

const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const studentEl = document.getElementById('student-counter');
            const profitEl = document.getElementById('profit-counter');
            const expEl = document.getElementById('experience-counter');

            if (studentEl) animateCounter(studentEl, 5247);
            if (profitEl) animateCounter(profitEl, 187);
            if (expEl) animateCounter(expEl, 15);
            heroObserver.unobserve(entry.target); 
        }
    });
}, { threshold: 0.5 });

const heroSection = document.querySelector('section');
if (heroSection) {
    heroObserver.observe(heroSection);
}

const courseFilters = document.querySelectorAll('.course-filter');
const courseCards = document.querySelectorAll('.course-card');

courseFilters.forEach(filter => {
    filter.addEventListener('click', () => {
        courseFilters.forEach(f => {
            f.classList.remove('active', 'bg-primary', 'text-slate-900');
            f.classList.add('bg-surface-light', 'text-text-secondary');
        });

        filter.classList.add('active', 'bg-primary', 'text-slate-900');
        filter.classList.remove('bg-surface-light', 'text-text-secondary');

        const filterValue = filter.getAttribute('data-filter');

        courseCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-level') === filterValue) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});


let currentTestimonial = 0;
const testimonialTrack = document.getElementById('testimonial-track');
const testimonialIndicators = document.querySelectorAll('.testimonial-indicator');
const totalTestimonials = testimonialIndicators.length; 

function showTestimonial(index) {
    if (testimonialTrack) {
        testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
    }
    
    testimonialIndicators.forEach((indicator, i) => {
        if (i === index) {
            indicator.classList.add('active', 'bg-primary');
            indicator.classList.remove('bg-surface-light');
        } else {
            indicator.classList.remove('active', 'bg-primary');
            indicator.classList.add('bg-surface-light');
        }
    });
}

const nextTestimonialBtn = document.getElementById('next-testimonial');
const prevTestimonialBtn = document.getElementById('prev-testimonial');

if (nextTestimonialBtn) {
    nextTestimonialBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial + 1) % Math.max(1, totalTestimonials);
        showTestimonial(currentTestimonial);
    });
}

if (prevTestimonialBtn) {
    prevTestimonialBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial - 1 + Math.max(1, totalTestimonials)) % Math.max(1, totalTestimonials);
        showTestimonial(currentTestimonial);
    });
}

testimonialIndicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
    });
});

if (totalTestimonials > 0) {
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
        showTestimonial(currentTestimonial);
    }, 8000);
}


function updateCountdown() {
    const countdownDays = document.getElementById('countdown-days');
    const countdownHours = document.getElementById('countdown-hours');
    const countdownMinutes = document.getElementById('countdown-minutes');
    const countdownSeconds = document.getElementById('countdown-seconds');

    if (countdownDays && countdownHours && countdownMinutes && countdownSeconds) {
        const targetDate = new Date().getTime() + (2 * 24 * 60 * 60 * 1000) + (14 * 60 * 60 * 1000) + (23 * 60 * 1000) + (45 * 1000);

        const countdownFunction = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            countdownDays.textContent = days.toString().padStart(2, '0');
            countdownHours.textContent = hours.toString().padStart(2, '0');
            countdownMinutes.textContent = minutes.toString().padStart(2, '0');
            countdownSeconds.textContent = seconds.toString().padStart(2, '0');

            if (distance < 0) {
                clearInterval(countdownFunction);
                countdownDays.textContent = "00";
                countdownHours.textContent = "00";
                countdownMinutes.textContent = "00";
                countdownSeconds.textContent = "00";
            }
        }, 1000);
    }
}
updateCountdown();


const enrollmentForm = document.getElementById('enrollment-form');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const emailError = document.getElementById('email-error');
const phoneError = document.getElementById('phone-error');

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function validatePhone(phone) {
    const re = /^(\+62|62|0)8[1-9][0-9]{6,10}$/; 
    return re.test(String(phone));
}

if (enrollmentForm) {
    if (emailInput) {
        emailInput.addEventListener('blur', () => {
            if (!validateEmail(emailInput.value)) {
                emailError.classList.remove('hidden');
                emailInput.classList.add('border-error');
            } else {
                emailError.classList.add('hidden');
                emailInput.classList.remove('border-error');
            }
        });
    }

    if (phoneInput) {
        phoneInput.addEventListener('blur', () => {
            if (!validatePhone(phoneInput.value)) {
                phoneError.classList.remove('hidden');
                phoneInput.classList.add('border-error');
            } else {
                phoneError.classList.add('hidden');
                phoneInput.classList.remove('border-error');
            }
        });
    }

    enrollmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        if (!validateEmail(emailInput ? emailInput.value : '')) {
            if (emailError) emailError.classList.remove('hidden');
            if (emailInput) emailInput.classList.add('border-error');
            isValid = false;
        } else {
            if (emailError) emailError.classList.add('hidden');
            if (emailInput) emailInput.classList.remove('border-error');
        }

        if (!validatePhone(phoneInput ? phoneInput.value : '')) {
            if (phoneError) phoneError.classList.remove('hidden');
            if (phoneInput) phoneInput.classList.add('border-error');
            isValid = false;
        } else {
            if (phoneError) phoneError.classList.add('hidden');
            if (phoneInput) phoneInput.classList.remove('border-error');
        }

        if (isValid) {
            alert('Terima kasih! Kami akan menghubungi Anda dalam 24 jam untuk konsultasi gratis.');
            enrollmentForm.reset();
        } else {
            alert('Mohon periksa kembali data Anda. Pastikan email dan nomor WhatsApp valid.');
        }
    });
}

const backToTopBtn = document.getElementById('back-to-top');

if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.remove('opacity-0', 'invisible');
            backToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            backToTopBtn.classList.add('opacity-0', 'invisible');
            backToTopBtn.classList.remove('opacity-100', 'visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

const notifications = [
    { name: 'Andi S.', course: 'Trading Forex' },
    { name: 'Sari D.', course: 'Cryptocurrency' },
    { name: 'Budi H.', course: 'Manajemen Keuangan' },
    { name: 'Maya P.', course: 'Analisis Teknikal' }
];

function showNotification() {
    const notificationContainer = document.querySelector('.notification-item');
    if (!notificationContainer) return;

    const notification = notifications[Math.floor(Math.random() * notifications.length)];
    let notificationEl = notificationContainer.querySelector('span');
    if (!notificationEl) {
        
        notificationEl = document.createElement('span');
        notificationContainer.appendChild(notificationEl);
    }
    notificationEl.innerHTML = `<strong>${notification.name}</strong> baru saja mendaftar kursus ${notification.course}`;
    
    notificationContainer.style.transform = 'translateX(-100%)';
    notificationContainer.style.opacity = '0';
    
    setTimeout(() => {
        notificationContainer.style.transform = 'translateX(0)';
        notificationContainer.style.opacity = '1';
    }, 100);

    setTimeout(() => {
        notificationContainer.style.transform = 'translateX(-100%)';
        notificationContainer.style.opacity = '0';
    }, 4000);
}

setTimeout(showNotification, 3000);
setInterval(showNotification, 10000);

let exitIntentShown = false;
document.addEventListener('mouseleave', (e) => {
    if (e.clientY <= 0 && !exitIntentShown && window.innerWidth >= 768) { 
        exitIntentShown = true;
        alert('Tunggu! Dapatkan diskon eksklusif 20% dengan kode: FINLEARN20. Hubungi WhatsApp kami sekarang!');
    }
});
