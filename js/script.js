/* ============================================================
   JS/script.js – Core Functionality
   ============================================================ */

'use strict';

// ---------- DOM Ready ----------
document.addEventListener('DOMContentLoaded', () => {

    // ---------- Loader ----------
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 600);
    }

    // ---------- Navbar: Sticky & Color Change ----------
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function handleNavbarScroll() {
        const currentScroll = window.scrollY;
        if (currentScroll > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });

    // ---------- Mobile Hamburger ----------
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navbarNav');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            hamburger.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close on link click
        navMenu.querySelectorAll('.navbar__link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    // ---------- Smooth Scroll for anchor links ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });

    // ---------- Active nav link on scroll ----------
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar__link');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // ---------- Back to Top Button ----------
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }, { passive: true });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ---------- Scroll Reveal (Intersection Observer) ----------
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .slide-up, .fade-in, .scale-on-scroll, .reveal-stagger');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optionally unobserve after reveal for performance
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -20px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ---------- Also observe cards with data-delay for staggered reveal ----------
    document.querySelectorAll('[data-delay]').forEach(el => {
        const delay = parseFloat(el.getAttribute('data-delay')) || 0;
        el.style.transitionDelay = `${delay}s`;
        revealObserver.observe(el);
    });

    // ---------- Course Data ----------
    const courses = [
        { id: 1, title: 'Full Stack Development', category: 'web', duration: '6 Months', projects: 5, certificate: true, price: '₹45,000', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop&auto=format' },
        { id: 2, title: 'Frontend Development', category: 'web', duration: '4 Months', projects: 4, certificate: true, price: '₹35,000', img: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=400&h=250&fit=crop&auto=format' },
        { id: 3, title: 'React JS', category: 'web', duration: '3 Months', projects: 3, certificate: true, price: '₹28,000', img: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=400&h=250&fit=crop&auto=format' },
        { id: 4, title: 'Angular', category: 'web', duration: '3 Months', projects: 3, certificate: true, price: '₹28,000', img: 'https://images.unsplash.com/photo-1545235617-7a424c1a60cb?w=400&h=250&fit=crop&auto=format' },
        { id: 5, title: 'JavaScript', category: 'programming', duration: '2 Months', projects: 2, certificate: true, price: '₹18,000', img: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=250&fit=crop&auto=format' },
        { id: 6, title: 'Python', category: 'programming', duration: '3 Months', projects: 3, certificate: true, price: '₹25,000', img: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop&auto=format' },
        { id: 7, title: 'Java', category: 'programming', duration: '4 Months', projects: 4, certificate: true, price: '₹30,000', img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop&auto=format' },
        { id: 8, title: 'MERN Stack', category: 'web', duration: '5 Months', projects: 4, certificate: true, price: '₹42,000', img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop&auto=format' },
        { id: 9, title: 'Node JS', category: 'web', duration: '3 Months', projects: 3, certificate: true, price: '₹26,000', img: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop&auto=format' },
        { id: 10, title: 'Data Science', category: 'data', duration: '6 Months', projects: 5, certificate: true, price: '₹55,000', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop&auto=format' },
        { id: 11, title: 'Power BI', category: 'data', duration: '2 Months', projects: 2, certificate: true, price: '₹20,000', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop&auto=format' },
        { id: 12, title: 'AI & Machine Learning', category: 'data', duration: '7 Months', projects: 6, certificate: true, price: '₹65,000', img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop&auto=format' },
        { id: 13, title: 'Software Testing', category: 'programming', duration: '3 Months', projects: 3, certificate: true, price: '₹22,000', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop&auto=format' },
        { id: 14, title: 'DevOps', category: 'cloud', duration: '5 Months', projects: 4, certificate: true, price: '₹48,000', img: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400&h=250&fit=crop&auto=format' },
        { id: 15, title: 'Cloud Computing', category: 'cloud', duration: '5 Months', projects: 4, certificate: true, price: '₹50,000', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop&auto=format' },
        { id: 16, title: 'UI UX Design', category: 'web', duration: '4 Months', projects: 4, certificate: true, price: '₹32,000', img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop&auto=format' }
    ];

    // ---------- Render Courses ----------
    const coursesGrid = document.getElementById('coursesGrid');

    function renderCourses(filter = 'all') {
        if (!coursesGrid) return;
        const filtered = filter === 'all' ? courses : courses.filter(c => c.category === filter);

        coursesGrid.innerHTML = filtered.map(course => `
            <div class="course-card reveal" data-delay="0.05">
                <img src="${course.img}" alt="${course.title}" class="course-card__img" loading="lazy" />
                <div class="course-card__body">
                    <h3 class="course-card__title">${course.title}</h3>
                    <div class="course-card__meta">
                        <span><i class="far fa-clock"></i> ${course.duration}</span>
                        <span><i class="fas fa-tasks"></i> ${course.projects} Projects</span>
                        <span><i class="fas fa-certificate"></i> ${course.certificate ? 'Certificate' : ''}</span>
                    </div>
                    <div class="course-card__price">${course.price}</div>
                    <a href="#contact" class="btn btn--primary course-card__btn">Enroll Now</a>
                </div>
            </div>
        `).join('');

        // Re-observe new cards
        document.querySelectorAll('#coursesGrid .course-card').forEach(el => {
            revealObserver.observe(el);
        });
    }

    renderCourses('all');

    // ---------- Course Filter ----------
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            renderCourses(filter);
        });
    });

    // ---------- Gallery Data ----------
    const galleryImages = [
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=400&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=600&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400&h=400&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=400&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&h=400&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=400&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400&h=400&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=400&fit=crop&auto=format'
    ];

    const galleryGrid = document.getElementById('galleryGrid');

    if (galleryGrid) {
        galleryGrid.innerHTML = galleryImages.map((img, index) => `
            <div class="gallery__item reveal" data-delay="${index * 0.05}" style="grid-row: ${index % 3 === 1 ? 'span 2' : 'span 1'}; grid-column: ${index % 5 === 4 ? 'span 2' : 'span 1'};">
                <img src="${img}" alt="Gallery image ${index + 1}" loading="lazy" data-lightbox="${img}" />
            </div>
        `).join('');

        // Lightbox
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxClose = document.getElementById('lightboxClose');

        document.querySelectorAll('.gallery__item img').forEach(img => {
            img.addEventListener('click', () => {
                const src = img.getAttribute('data-lightbox') || img.src;
                lightboxImg.src = src;
                lightbox.classList.add('open');
                document.body.style.overflow = 'hidden';
            });
        });

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeLightbox();
        });

        function closeLightbox() {
            lightbox.classList.remove('open');
            document.body.style.overflow = '';
        }
    }

    // ---------- Typing Effect (Hero) ----------
    const typedElement = document.getElementById('typedText');
    if (typedElement) {
        const phrases = ['Career in IT', 'Future in Tech', 'Dream Job', 'Coding Skills', 'Success Story'];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function typeEffect() {
            const currentPhrase = phrases[phraseIndex];
            if (!isDeleting) {
                // Typing
                typedElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                if (charIndex === currentPhrase.length) {
                    isDeleting = true;
                    typingSpeed = 2000; // pause before deleting
                } else {
                    typingSpeed = 80 + Math.random() * 40;
                }
            } else {
                // Deleting
                typedElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                if (charIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    typingSpeed = 400;
                } else {
                    typingSpeed = 40 + Math.random() * 30;
                }
            }
            setTimeout(typeEffect, typingSpeed);
        }

        typeEffect();
    }

    // ---------- Newsletter Form ----------
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input[type="email"]');
            if (input && input.value.trim()) {
                alert('Thank you for subscribing to our newsletter!');
                input.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }

    // ---------- Re-run reveal for dynamically added content ----------
    // This helps with courses and gallery that were rendered after initial load
    setTimeout(() => {
        document.querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible), .reveal-scale:not(.visible), .slide-up:not(.visible), .fade-in:not(.visible), .scale-on-scroll:not(.visible)').forEach(el => {
            revealObserver.observe(el);
        });
    }, 300);

});