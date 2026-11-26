        // 1. Mobile Menu Toggle Logic
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const menuIcon = document.getElementById('menu-icon');
        const mobileLinks = document.querySelectorAll('.mobile-link');

        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            if (mobileMenu.classList.contains('hidden')) {
                menuIcon.classList.remove('fa-xmark');
                menuIcon.classList.add('fa-bars');
            } else {
                menuIcon.classList.remove('fa-bars');
                menuIcon.classList.add('fa-xmark');
            }
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuIcon.classList.remove('fa-xmark');
                menuIcon.classList.add('fa-bars');
            });
        });

        // 2. Background Hero Carousel (3 Slides, No Indicators)
        const slides = document.querySelectorAll('.hero-slide');
        let currentSlide = 0;

        function cycleSlides() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }

        setInterval(cycleSlides, 5000); // 5 seconds per slide transition

        // 3. Dynamic Typewriter Effect for Hero Headline
        const typedTextSpan = document.getElementById('typed-text');
        const textArray = [
            "SHIELDING YOUR PEACE OF MIND",
            "ELITE PHYSICAL & CYBER PROTECTION",
            "NEXT-GEN SECURITY IN NAIROBI, KENYA"
        ];
        const typingDelay = 80;
        const erasingDelay = 40;
        const newTextDelay = 2000; // Pause between phrases
        let textArrayIndex = 0;
        let charIndex = 0;

        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, typingDelay);
            } else {
                setTimeout(erase, newTextDelay);
            }
        }

        function erase() {
            if (charIndex > 0) {
                typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, erasingDelay);
            } else {
                textArrayIndex++;
                if (textArrayIndex >= textArray.length) textArrayIndex = 0;
                setTimeout(type, typingDelay + 300);
            }
        }

        document.addEventListener("DOMContentLoaded", function() {
            if (textArray.length) setTimeout(type, 500);
            
            // Set dynamic footer year
            document.getElementById('current-year').textContent = new Date().getFullYear();
        });

        // 4. Live Nairobi East Africa Time (EAT) Clock
        function updateNairobiTime() {
            const timeSpan = document.getElementById('nairobi-time');
            if (timeSpan) {
                const now = new Date();
                const options = { timeZone: 'Africa/Nairobi', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' };
                timeSpan.textContent = 'EAT ' + now.toLocaleTimeString('en-US', options);
            }
        }
        setInterval(updateNairobiTime, 1000);
        updateNairobiTime();

        // 5. Contact Form Submission Handling (Without alert())
        function handleFormSubmit(event) {
            event.preventDefault();
            const alertBox = document.getElementById('form-alert');
            
            // Display loading state
            alertBox.className = "mt-4 p-4 rounded-xl text-sm font-semibold bg-brandRed/20 border border-brandRed text-white block";
            alertBox.innerHTML = `<i class="fa-solid fa-spinner animate-spin mr-2"></i> Transmitting security request to Nairobi Dispatch...`;

            setTimeout(() => {
                alertBox.className = "mt-4 p-4 rounded-xl text-sm font-semibold bg-emerald-900/40 border border-emerald-500 text-emerald-300 block";
                alertBox.innerHTML = `<i class="fa-solid fa-circle-check mr-2 text-emerald-400"></i> Request Received! A Brillex Security Command Officer will contact you within 15 minutes.`;
                document.getElementById('contact-form').reset();
            }, 1800);
        }

        // 6. Count Live Counter Stats up from zero when the About Us stats enter view
        function startLiveCounters() {
            const counters = document.querySelectorAll('.counter[data-target]');
            counters.forEach(counter => {
                const target = Number(counter.dataset.target);
                if (!Number.isFinite(target)) return;

                const decimals = (counter.dataset.target.split('.')[1] || '').length;
                const suffix = counter.dataset.suffix || '';
                const duration = 1800;
                const startTime = performance.now();
                counter.textContent = `${(0).toFixed(decimals)}${suffix}`;

                function updateCounter(now) {
                    const progress = Math.min((now - startTime) / duration, 1);
                    const easedProgress = 1 - Math.pow(1 - progress, 3);
                    const value = target * easedProgress;
                    counter.textContent = `${value.toFixed(decimals)}${suffix}`;
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = `${target.toFixed(decimals)}${suffix}`;
                    }
                }

                requestAnimationFrame(updateCounter);
            });
        }

        const liveStats = document.querySelector('.counter[data-target]');
        if (liveStats && 'IntersectionObserver' in window) {
            const statsObserver = new IntersectionObserver((entries, observer) => {
                if (entries.some(entry => entry.isIntersecting)) {
                    startLiveCounters();
                    observer.disconnect();
                }
            }, { threshold: 0.25 });
            statsObserver.observe(liveStats.closest('#about') || liveStats);
        } else {
            startLiveCounters();
        }

// Brillex additions: service photography, security products and WhatsApp contact.
document.addEventListener('DOMContentLoaded', () => {
    const productImages = Array.from(document.getElementById('product-card-images')?.content.querySelectorAll('img') || []);
    const products = [
        { name: 'IP Camera', detail: 'Weather-resistant 2MP surveillance camera for home and business.', price: 8500 },
        { name: 'HD Camera', detail: 'High-definition camera for clear video surveillance.', price: 12500 },
        { name: 'Digital Video Recorder(DVR)', detail: 'Fingerprint and card-based entry control terminal.', price: 18500 },
        { name: 'Network Video Recorder (NVR)', detail: 'Reliable 8-channel recording and remote viewing support.', price: 24500 },
        { name: 'GPS Tracker', detail: 'Our GPS tracking solutions provide real-time location monitoring, route tracking, and enhanced vehicle security.', price: 12500 },
        { name: 'Security Alarm System', detail: 'Outdoor motion-activated lighting for perimeter security.', price: 6500 },

        { name: 'Galvanised Electric Wire', detail: 'Durable and corrosion-resistant wiring for security installations.', price: 8500 },
        { name: 'Electric Fence Energizer', detail: 'High-voltage energizer for perimeter protection.', price: 24500 },
        { name: 'Solar Panels', detail: 'Efficient solar panels for off-grid security systems.', price: 18500 },
        { name: 'Solar Floodlights', detail: 'Energy-efficient floodlights powered by solar energy.', price: 32000 },
        { name: 'Solar Inverter', detail: 'Reliable inverter for converting solar power to usable electricity.', price: 12500 },
        { name: 'Solar Battery', detail: 'High-capacity battery for storing solar energy.', price: 6500 },

        { name: 'Fire Extinguisher', detail: 'Portable fire extinguisher for emergency situations.', price: 18500 },
        { name: 'First-Aid Kit', detail: 'Comprehensive first-aid kit for medical emergencies.', price: 32000 },

    ];
    const serviceSection = document.getElementById('services');
    if (serviceSection && !document.getElementById('products')) {
        const section = document.createElement('section');
        section.id = 'products';
        section.className = 'products-section';
        section.innerHTML = `<div class="products-container"><div class="products-heading"><span>BRILLEX SECURITY SHOP</span><h2>Security Products</h2><p>Explore dependable security equipment for homes, businesses and facilities. Prices are indicative in KSh; contact us to confirm availability, installation and final quote.</p></div><div class="products-grid">${products.map(product => `<article class="product-card">${productImages[products.indexOf(product)]?.outerHTML || ""}<div class="product-card-content"><h3>${product.name}</h3><p>${product.detail}</p><div class="product-card-bottom"><strong>KSh ${product.price.toLocaleString('en-KE')}</strong><a href="https://wa.me/254722527116?text=${encodeURIComponent(`Hello Brillex, I would like to enquire about the ${product.name}.`)}" target="_blank" rel="noopener noreferrer">Enquire <span aria-hidden="true">→</span></a></div></div></article>`).join('')}</div></div>`;
        serviceSection.insertAdjacentElement('afterend', section);
    }

    const whatsappUrl = 'https://wa.me/254722527116?text=Hello%20Brillex%20Security%2C%20I%20would%20like%20to%20make%20an%20enquiry.';
    const whatsapp = document.createElement('a');
    whatsapp.className = 'whatsapp-float';
    whatsapp.href = whatsappUrl;
    whatsapp.target = '_blank';
    whatsapp.rel = 'noopener noreferrer';
    whatsapp.setAttribute('aria-label', 'Chat with Brillex Security on WhatsApp');
    whatsapp.innerHTML = '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i><span>Chat with us</span>';
    document.body.appendChild(whatsapp);

    const navMarkup = '<a href="#products" class="text-gray-300 hover:text-brandRed transition py-1 border-b-2 border-transparent hover:border-brandRed">Products</a>';
    const desktopNav = document.querySelector('header nav');
    if (desktopNav && !desktopNav.querySelector('a[href="#products"]')) {
        const servicesLink = desktopNav.querySelector('a[href="#services"]');
        if (servicesLink) servicesLink.insertAdjacentHTML('afterend', navMarkup);
    }
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu && !mobileMenu.querySelector('a[href="#products"]')) {
        const servicesLink = mobileMenu.querySelector('a[href="#services"]');
        if (servicesLink) servicesLink.insertAdjacentHTML('afterend', '<a href="#products" class="mobile-link text-gray-300 hover:text-brandRed transition">Products</a>');
    }
});
