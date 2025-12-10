document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    let isMenuOpen = false;

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            isMenuOpen = !isMenuOpen;
            if (isMenuOpen) {
                mobileMenu.classList.add('active');
                // Change icon to X
                mobileMenuBtn.innerHTML = '<i data-lucide="x" width="24" height="24"></i>';
            } else {
                mobileMenu.classList.remove('active');
                // Change icon to Menu
                mobileMenuBtn.innerHTML = '<i data-lucide="menu" width="24" height="24"></i>';
            }
            lucide.createIcons();
        });

        // Close mobile menu when a link is clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                isMenuOpen = false;
                mobileMenu.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i data-lucide="menu" width="24" height="24"></i>';
                lucide.createIcons();
            });
        });
    }

    // Scroll Animation Observer (re-adapted for standard CSS)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // If there were any elements with animate-on-scroll class, we would observe them
    // For now, the CSS has a simple load animation for the hero content
});
