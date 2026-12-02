// Меню на мобильных
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
const header = document.getElementById('header');

burger.addEventListener('click', () => {
    burger.classList.toggle('burger--open');
    navLinks.classList.toggle('nav__links--open');
});

// Закрываем меню по клику на пункт
navLinks.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => {
        burger.classList.remove('burger--open');
        navLinks.classList.remove('nav__links--open');
    })
);

// Шапка при прокрутке
window.addEventListener('scroll', () => {
    header.classList.toggle('header--scrolled', window.scrollY > 40);
});

// Плавное появление секций
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Анимация счётчиков
const animateNumber = (el) => {
    const target = +el.dataset.target;
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        // easing для естественного замедления в конце
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
};

const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumber(entry.target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat__number').forEach(el => statsObserver.observe(el));
