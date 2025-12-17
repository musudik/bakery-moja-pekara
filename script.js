/* ========================================
   MOJA PEKARA - Panadería Theme JavaScript
   Traditional Bakery in Munich
   ======================================== */

// ==========================================
// TRANSLATIONS
// ==========================================
const translations = {
    de: {
        // Navigation
        'nav.home': 'Home',
        'nav.about': 'Über Uns',
        'nav.menu': 'Speisekarte',
        'nav.gallery': 'Galerie',
        'nav.contact': 'Kontakt',
        'nav.tagline': 'Bäckerei seit 2020',

        // Hero
        'hero.title': 'BÄCKERFREUDE',
        'hero.subtitle': 'Glückliche Bäcker',

        // About
        'about.title': 'Traditionelle Rezepte\nModern Interpretiert.',
        'about.text1': 'Willkommen bei Moja Pekara – Ihrer traditionellen Bäckerei im Herzen von München. Seit',
        'about.highlight': 'Generationen',
        'about.text2': 'verbinden wir bewährte Handwerkskunst mit der Leidenschaft für hochwertiges Backen.',
        'about.text3': 'Unser Sauerteig reift langsam und natürlich, unsere Zutaten stammen aus der Region.',
        'about.cta': 'Mehr erfahren',

        // Menu
        'menu.title': 'Köstliche Speisen',
        'menu.bread1': 'Bauernbrot',
        'menu.bread1desc': 'Knuspriges Sauerteigbrot mit Kümmel',
        'menu.bread2': 'Roggenvollkorn',
        'menu.bread2desc': '100% Vollkornroggen mit Sonnenblumenkernen',
        'menu.bread3': 'Laugenbrezel',
        'menu.bread3desc': 'Bayerische Tradition, knusprig und saftig',
        'menu.pastry1': 'Buttercroissant',
        'menu.pastry1desc': 'Feinste französische Butter, blättrig gebacken',
        'menu.pastry2': 'Schokoladencroissant',
        'menu.pastry2desc': 'Mit belgischer Zartbitterschokolade',
        'menu.pastry3': 'Apfeltasche',
        'menu.pastry3desc': 'Mit frischen Äpfeln und Zimt',

        // Process
        'process.title': 'Unser Weg',
        'process.subtitle': 'Von der Familie für die Familie, seit über einem Jahrzehnt.',
        'process.step1': 'Familienbetrieb',
        'process.step1desc': 'Gegründet aus Liebe zum Handwerk.',
        'process.step2': 'Leidenschaft',
        'process.step2desc': 'Jedes Brot wird mit Liebe gebacken.',
        'process.step3': 'Café Eröffnung',
        'process.step3desc': 'Kaffee und Gebäck zum Genießen.',
        'process.step4': 'Lieferung',
        'process.step4desc': 'Frisch zu Ihnen nach Hause.',

        // Gallery
        'gallery.title': 'Neueste Beiträge',
        'gallery.subtitle': 'Einblicke in unsere Backstube und aktuelle Neuigkeiten.',
        'gallery.post1': 'Backen macht glücklich',
        'gallery.post1desc': 'Ein Tag in unserer Backstube mit Meister Thomas.',
        'gallery.post2': 'Brote & Gebäck',
        'gallery.post2desc': 'Die Kunst des perfekten Sauerteigs.',
        'gallery.post3': 'Unser Team',
        'gallery.post3desc': 'Die Menschen hinter Moja Pekara.',

        // Contact
        'contact.title': 'Besuchen Sie Uns',
        'contact.subtitle': 'Wir freuen uns auf Ihren Besuch in unserer Bäckerei.',
        'contact.location': 'Standort',
        'contact.directions': 'Wegbeschreibung →',
        'contact.hours': 'Öffnungszeiten',
        'contact.weekdays': 'Mo – Fr: 6:00 – 19:00',
        'contact.saturday': 'Sa: 6:00 – 16:00',
        'contact.sunday': 'So: Geschlossen',
        'contact.phone': 'Kontakt',
        'contact.preorder': 'Vorbestellen',

        // Footer
        'footer.tagline': 'Traditionelle Backkunst in München – Seit Generationen backen wir mit Leidenschaft für Sie.',
        'footer.quicklinks': 'Schnellzugriff',
        'footer.specialties': 'Spezialitäten',
        'footer.contact': 'Kontakt',
        'footer.rights': 'Alle Rechte vorbehalten.',
        'footer.impressum': 'Impressum',
        'footer.privacy': 'Datenschutz',

        // Cookie
        'cookie.text': 'Wir verwenden Cookies, um Ihnen das beste Erlebnis auf unserer Website zu bieten.',
        'cookie.link': 'Mehr erfahren',
        'cookie.accept': 'Akzeptieren',
        'cookie.decline': 'Ablehnen'
    },
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.menu': 'Menu',
        'nav.gallery': 'Gallery',
        'nav.contact': 'Contact',
        'nav.tagline': 'Bakery since 2020',

        // Hero
        'hero.title': 'BAKERS DELIGHT',
        'hero.subtitle': 'Happy Bakers',

        // About
        'about.title': 'Traditional Recipes\nMade Modern.',
        'about.text1': 'Welcome to Moja Pekara – your traditional bakery in the heart of Munich. For',
        'about.highlight': 'generations',
        'about.text2': 'we have combined proven craftsmanship with a passion for quality baking.',
        'about.text3': 'Our sourdough matures slowly and naturally, our ingredients come from the region.',
        'about.cta': 'Read More',

        // Menu
        'menu.title': 'Delicious Food',
        'menu.bread1': 'Farmhouse Bread',
        'menu.bread1desc': 'Crusty sourdough bread with caraway',
        'menu.bread2': 'Whole Rye',
        'menu.bread2desc': '100% whole grain rye with sunflower seeds',
        'menu.bread3': 'Bavarian Pretzel',
        'menu.bread3desc': 'Bavarian tradition, crispy and juicy',
        'menu.pastry1': 'Butter Croissant',
        'menu.pastry1desc': 'Finest French butter, flaky baked',
        'menu.pastry2': 'Chocolate Croissant',
        'menu.pastry2desc': 'With Belgian dark chocolate',
        'menu.pastry3': 'Apple Turnover',
        'menu.pastry3desc': 'With fresh apples and cinnamon',

        // Process
        'process.title': 'Our Process',
        'process.subtitle': 'From family for family, for over a decade.',
        'process.step1': 'Family-Owned',
        'process.step1desc': 'Founded out of love for the craft.',
        'process.step2': 'Passion',
        'process.step2desc': 'Every bread is baked with love.',
        'process.step3': 'Café Opening',
        'process.step3desc': 'Coffee and pastries to enjoy.',
        'process.step4': 'Delivery',
        'process.step4desc': 'Fresh to your doorstep.',

        // Gallery
        'gallery.title': 'Latest Posts',
        'gallery.subtitle': 'Insights into our bakery and latest news.',
        'gallery.post1': 'Baking Makes Happy',
        'gallery.post1desc': 'A day in our bakery with Master Thomas.',
        'gallery.post2': 'Breads & Pastries',
        'gallery.post2desc': 'The art of perfect sourdough.',
        'gallery.post3': 'Our Team',
        'gallery.post3desc': 'The people behind Moja Pekara.',

        // Contact
        'contact.title': 'Visit Us',
        'contact.subtitle': 'We look forward to welcoming you to our bakery.',
        'contact.location': 'Location',
        'contact.directions': 'Get Directions →',
        'contact.hours': 'Opening Hours',
        'contact.weekdays': 'Mon – Fri: 6:00 AM – 7:00 PM',
        'contact.saturday': 'Sat: 6:00 AM – 4:00 PM',
        'contact.sunday': 'Sun: Closed',
        'contact.phone': 'Contact',
        'contact.preorder': 'Pre-order',

        // Footer
        'footer.tagline': 'Traditional Bakery Art in Munich – For generations, we have been baking with passion for you.',
        'footer.quicklinks': 'Quick Links',
        'footer.specialties': 'Specialties',
        'footer.contact': 'Contact',
        'footer.rights': 'All rights reserved.',
        'footer.impressum': 'Legal Notice',
        'footer.privacy': 'Privacy Policy',

        // Cookie
        'cookie.text': 'We use cookies to provide you with the best experience on our website.',
        'cookie.link': 'Learn more',
        'cookie.accept': 'Accept',
        'cookie.decline': 'Decline'
    }
};

// ==========================================
// LANGUAGE SWITCHING
// ==========================================
let currentLanguage = localStorage.getItem('mojaPekaraLang') || 'de';

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('mojaPekaraLang', lang);

    // Update all translatable elements
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            // Handle line breaks in translations
            const text = translations[lang][key];
            if (text.includes('\n')) {
                element.innerHTML = text.replace(/\n/g, '<br>');
            } else {
                element.textContent = text;
            }
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Update active state on language buttons
    document.querySelectorAll('.lang-toggle button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`lang-${lang}`)?.classList.add('active');
    document.querySelector(`.mobile-lang-${lang}`)?.classList.add('active');
}

// Initialize language
document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLanguage);

    // Desktop language toggle
    document.getElementById('lang-de')?.addEventListener('click', () => setLanguage('de'));
    document.getElementById('lang-en')?.addEventListener('click', () => setLanguage('en'));

    // Mobile language toggle
    document.querySelector('.mobile-lang-de')?.addEventListener('click', () => setLanguage('de'));
    document.querySelector('.mobile-lang-en')?.addEventListener('click', () => setLanguage('en'));
});

// ==========================================
// HERO SLIDESHOW
// ==========================================
class HeroSlideshow {
    constructor() {
        this.slides = document.querySelectorAll('.hero-slide');
        this.indicators = document.querySelectorAll('.hero-indicator');
        this.nextBtn = document.getElementById('heroNext');
        this.currentSlide = 0;
        this.intervalTime = 5000;
        this.interval = null;

        if (this.slides.length > 0) {
            this.init();
        }
    }

    init() {
        this.startAutoplay();
        this.setupIndicators();
        this.setupArrows();
    }

    goToSlide(index) {
        this.slides[this.currentSlide].classList.remove('active');
        this.indicators[this.currentSlide].classList.remove('active');

        this.currentSlide = index;
        if (this.currentSlide >= this.slides.length) this.currentSlide = 0;
        if (this.currentSlide < 0) this.currentSlide = this.slides.length - 1;

        this.slides[this.currentSlide].classList.add('active');
        this.indicators[this.currentSlide].classList.add('active');
    }

    nextSlide() {
        this.goToSlide(this.currentSlide + 1);
    }

    startAutoplay() {
        this.interval = setInterval(() => this.nextSlide(), this.intervalTime);
    }

    stopAutoplay() {
        clearInterval(this.interval);
    }

    setupIndicators() {
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                this.stopAutoplay();
                this.goToSlide(index);
                this.startAutoplay();
            });
        });
    }

    setupArrows() {
        this.nextBtn?.addEventListener('click', () => {
            this.stopAutoplay();
            this.nextSlide();
            this.startAutoplay();
        });
    }
}

// ==========================================
// MOBILE NAVIGATION
// ==========================================
class MobileNav {
    constructor() {
        this.hamburger = document.getElementById('hamburger');
        this.mobileMenu = document.getElementById('mobileMenu');
        this.menuLinks = document.querySelectorAll('.mobile-menu a');

        if (this.hamburger && this.mobileMenu) {
            this.init();
        }
    }

    init() {
        this.hamburger.addEventListener('click', () => this.toggle());

        this.menuLinks.forEach(link => {
            link.addEventListener('click', () => this.close());
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.close();
        });
    }

    toggle() {
        this.hamburger.classList.toggle('active');
        this.mobileMenu.classList.toggle('active');
        document.body.style.overflow = this.mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    close() {
        this.hamburger.classList.remove('active');
        this.mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================
class NavbarScroll {
    constructor() {
        this.navbar = document.getElementById('navbar');
        if (this.navbar) {
            this.init();
        }
    }

    init() {
        window.addEventListener('scroll', () => this.handleScroll());
        this.handleScroll();
    }

    handleScroll() {
        if (window.scrollY > 100) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
    }
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
class ScrollAnimations {
    constructor() {
        this.animatedElements = document.querySelectorAll('.menu-item, .gallery-item, .process-item, .contact-card');

        if (this.animatedElements.length > 0) {
            this.init();
        }
    }

    init() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger animation
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 100);
                }
            });
        }, observerOptions);

        this.animatedElements.forEach(el => observer.observe(el));
    }
}

// ==========================================
// GALLERY LIGHTBOX
// ==========================================
class GalleryLightbox {
    constructor() {
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImage = document.getElementById('lightboxImage');
        this.closeBtn = document.getElementById('lightboxClose');
        this.prevBtn = document.getElementById('lightboxPrev');
        this.nextBtn = document.getElementById('lightboxNext');
        this.galleryItems = document.querySelectorAll('.gallery-item');
        this.currentIndex = 0;
        this.images = [];

        if (this.lightbox && this.galleryItems.length > 0) {
            this.init();
        }
    }

    init() {
        this.galleryItems.forEach((item, index) => {
            const img = item.querySelector('img');
            this.images.push(img.src);

            item.addEventListener('click', () => this.open(index));
        });

        this.closeBtn?.addEventListener('click', () => this.close());
        this.prevBtn?.addEventListener('click', () => this.prev());
        this.nextBtn?.addEventListener('click', () => this.next());

        document.addEventListener('keydown', (e) => {
            if (!this.lightbox.classList.contains('active')) return;

            if (e.key === 'Escape') this.close();
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });

        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) this.close();
        });
    }

    open(index) {
        this.currentIndex = index;
        this.lightboxImage.src = this.images[index];
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.lightboxImage.src = this.images[this.currentIndex];
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.lightboxImage.src = this.images[this.currentIndex];
    }
}

// ==========================================
// COOKIE CONSENT
// ==========================================
class CookieConsent {
    constructor() {
        this.banner = document.getElementById('cookieConsent');
        this.acceptBtn = document.getElementById('cookieAccept');
        this.declineBtn = document.getElementById('cookieDecline');

        if (this.banner) {
            this.init();
        }
    }

    init() {
        const consent = localStorage.getItem('mojaPekaraCookies');

        if (!consent) {
            setTimeout(() => this.show(), 1500);
        }

        this.acceptBtn?.addEventListener('click', () => this.accept());
        this.declineBtn?.addEventListener('click', () => this.decline());
    }

    show() {
        this.banner.classList.add('show');
    }

    hide() {
        this.banner.classList.remove('show');
    }

    accept() {
        localStorage.setItem('mojaPekaraCookies', 'accepted');
        this.hide();
    }

    decline() {
        localStorage.setItem('mojaPekaraCookies', 'declined');
        this.hide();
    }
}

// ==========================================
// SMOOTH SCROLL
// ==========================================
class SmoothScroll {
    constructor() {
        this.links = document.querySelectorAll('a[href^="#"]');

        if (this.links.length > 0) {
            this.init();
        }
    }

    init() {
        this.links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const navHeight = document.getElementById('navbar')?.offsetHeight || 80;
                    const targetPosition = target.offsetTop - navHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ==========================================
// INITIALIZE ALL COMPONENTS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    new HeroSlideshow();
    new MobileNav();
    new NavbarScroll();
    new ScrollAnimations();
    new GalleryLightbox();
    new CookieConsent();
    new SmoothScroll();
});
