/* ============================================================
   JS/counter.js – Animated Counters
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    // ---------- Hero Stats Counter (animated) ----------
    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'), 10);
                if (!isNaN(target) && target > 0) {
                    animateCounter(el, target);
                }
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    // ---------- Stats Section Counter ----------
    const statBlocks = document.querySelectorAll('.stat-block__number');

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'), 10);
                if (!isNaN(target) && target > 0) {
                    animateCounter(el, target);
                }
                statObserver.unobserve(el);
            }
        });
    }, { threshold: 0.4 });

    statBlocks.forEach(el => statObserver.observe(el));

    // ---------- Counter Animation Function ----------
    function animateCounter(element, target) {
        let current = 0;
        const increment = Math.ceil(target / 80); // 80 steps
        const duration = 2000; // 2 seconds
        const stepTime = Math.floor(duration / 80);

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = current.toLocaleString();
            }
        }, stepTime);

        // Fallback: if target is small, just set it
        if (target < 10) {
            element.textContent = target;
            clearInterval(timer);
        }
    }

    // ---------- Also handle numbers that might already be visible ----------
    // Check if any counters are already in view on load
    setTimeout(() => {
        document.querySelectorAll('.stat-number:not(.counted), .stat-block__number:not(.counted)').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const target = parseInt(el.getAttribute('data-count'), 10);
                if (!isNaN(target) && target > 0) {
                    animateCounter(el, target);
                    el.classList.add('counted');
                }
            }
        });
    }, 500);

});