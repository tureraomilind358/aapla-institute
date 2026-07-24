/* ============================================================
   JS/slider.js – Testimonial Slider & Logo Slider
   ============================================================ */

'use strict';

// ---------- Testimonial Slider ----------
document.addEventListener('DOMContentLoaded', () => {

    const testimonials = [{
        name: 'Priya Sharma',
        role: 'Software Engineer at TCS',
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        text: 'Aapla Institute gave me the confidence and skills to crack my dream job. The mentors are incredibly supportive and the curriculum is industry-aligned.',
        rating: 5
    }, {
        name: 'Rahul Verma',
        role: 'Full Stack Developer at Infosys',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        text: 'The practical approach and live projects at Aapla made all the difference. I landed a great role within 2 months of completing my course.',
        rating: 5
    }, {
        name: 'Sneha Patel',
        role: 'Data Analyst at Accenture',
        avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
        text: 'I was able to transition into data science smoothly thanks to Aapla\'s comprehensive curriculum and career support. Highly recommended!',
        rating: 5
    }, {
        name: 'Amit Kumar',
        role: 'DevOps Engineer at Capgemini',
        avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
        text: 'The DevOps program at Aapla is world-class. The hands-on labs and real-world scenarios prepared me for the challenges of the industry.',
        rating: 4
    }];

    const track = document.getElementById('testimonialTrack');
    const dotsContainer = document.getElementById('testimonialDots');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');

    if (!track) return;

    let currentIndex = 0;
    let autoSlideInterval = null;
    const totalSlides = testimonials.length;

    // Render slides
    function renderSlides() {
        track.innerHTML = testimonials.map(t => `
            <div class="testimonial-slide">
                <img src="${t.avatar}" alt="${t.name}" class="testimonial-slide__avatar" loading="lazy" />
                <div class="testimonial-slide__content">
                    <h4 class="testimonial-slide__name">${t.name}</h4>
                    <p class="testimonial-slide__role">${t.role}</p>
                    <div class="testimonial-slide__stars">${'★'.repeat(t.rating)}${'☆'.repeat(5 - t.rating)}</div>
                    <p class="testimonial-slide__text">"${t.text}"</p>
                </div>
            </div>
        `).join('');
    }

    // Render dots
    function renderDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = testimonials.map((_, i) => `
            <button class="slider-dot ${i === currentIndex ? 'active' : ''}" data-index="${i}" aria-label="Slide ${i + 1}"></button>
        `).join('');

        dotsContainer.querySelectorAll('.slider-dot').forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-index'));
                goToSlide(index);
                resetAutoSlide();
            });
        });
    }

    function goToSlide(index) {
        currentIndex = index;
        if (currentIndex < 0) currentIndex = totalSlides - 1;
        if (currentIndex >= totalSlides) currentIndex = 0;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        // Update dots
        if (dotsContainer) {
            dotsContainer.querySelectorAll('.slider-dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }
    }

    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    function resetAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
            autoSlideInterval = null;
        }
        startAutoSlide();
    }

    function startAutoSlide() {
        if (autoSlideInterval) clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    // Event listeners
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide();
        resetAutoSlide(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide();
        resetAutoSlide(); });

    // Init
    renderSlides();
    renderDots();
    goToSlide(0);
    startAutoSlide();

    // Pause on hover
    const sliderContainer = document.querySelector('.testimonials__slider');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            if (autoSlideInterval) {
                clearInterval(autoSlideInterval);
                autoSlideInterval = null;
            }
        });
        sliderContainer.addEventListener('mouseleave', startAutoSlide);
    }

    // ---------- Logo Slider (infinite scroll) ----------
    const logoSlider = document.getElementById('logoSlider');
    if (logoSlider) {
        // Clone the slider content for seamless loop (already done in HTML with duplicate slides)
        // Speed is controlled by CSS animation
        // Pause on hover
        logoSlider.addEventListener('mouseenter', () => {
            logoSlider.style.animationPlayState = 'paused';
        });
        logoSlider.addEventListener('mouseleave', () => {
            logoSlider.style.animationPlayState = 'running';
        });
    }

});