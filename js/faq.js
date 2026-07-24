/* ============================================================
   JS/faq.js – FAQ Accordion
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    const faqData = [{
        question: 'What courses does Aapla Institute offer?',
        answer: 'We offer a wide range of IT courses including Full Stack Development, Data Science, DevOps, Cloud Computing, UI/UX Design, Python, Java, and many more. All courses are designed to be industry-relevant and career-focused.'
    }, {
        question: 'Do you provide placement assistance?',
        answer: 'Yes, we provide 100% placement assistance including resume building, mock interviews, and direct connections with hiring partners. Our students have been placed in top companies like TCS, Infosys, Accenture, and more.'
    }, {
        question: 'Are the courses online or offline?',
        answer: 'We offer both online and offline (classroom) training options. You can choose the mode that best suits your learning style and schedule. All courses include live sessions, recorded content, and hands-on projects.'
    }, {
        question: 'What is the duration of the courses?',
        answer: 'Course durations vary from 2 months to 7 months depending on the program. Most courses are designed to be completed within 3-6 months with flexible learning options.'
    }, {
        question: 'Do you offer any certification?',
        answer: 'Yes, upon successful completion of the course, you will receive an industry-recognized certificate from Aapla Institute that adds significant value to your resume and professional profile.'
    }, {
        question: 'How can I enroll for a free demo class?',
        answer: 'You can book a free demo class by clicking on the "Free Demo" button on our website or by filling out the contact form. Our team will reach out to you to schedule a session at your convenience.'
    }];

    const accordionContainer = document.getElementById('faqAccordion');

    if (accordionContainer) {
        accordionContainer.innerHTML = faqData.map((item, index) => `
            <div class="faq-item reveal" data-delay="${index * 0.06}">
                <button class="faq-item__question" aria-expanded="false">
                    ${item.question}
                    <i class="fas fa-chevron-down"></i>
                </button>
                <div class="faq-item__answer">
                    <p>${item.answer}</p>
                </div>
            </div>
        `).join('');

        // Accordion toggle
        const faqItems = accordionContainer.querySelectorAll('.faq-item');

        faqItems.forEach((item, index) => {
            const questionBtn = item.querySelector('.faq-item__question');
            questionBtn.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close all other items
                faqItems.forEach(other => {
                    if (other !== item) {
                        other.classList.remove('active');
                        other.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
                    }
                });

                if (isActive) {
                    item.classList.remove('active');
                    questionBtn.setAttribute('aria-expanded', 'false');
                } else {
                    item.classList.add('active');
                    questionBtn.setAttribute('aria-expanded', 'true');
                }
            });
        });

        // Open first item by default for better UX
        if (faqItems.length > 0) {
            faqItems[0].classList.add('active');
            faqItems[0].querySelector('.faq-item__question').setAttribute('aria-expanded', 'true');
        }
    }

});