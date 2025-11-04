// Конфигурация для редактируемого контента (упрощено, без SDK)
const defaultConfig = {
    site_title: "TherapyPro",
    hero_title: "Устраните боль, восстановите баланс",
    hero_subtitle: "Экспертная мануальная терапия и иглоукалывание в Минске",
    cta_button: "Записаться на приём",
    about_title: "Обо мне",
    about_text: "Я – посвящённый терапевт с многолетним опытом в области физической реабилитации и мануальной терапии. Моя миссия – помочь каждому пациенту восстановить здоровье и качество жизни через персонализированные техники лечения. Использую современные методы диагностики и лечения, включая мануальную терапию, различные виды массажа и иглоукалывание сухими иглами.",
    contact_email: "info@therapypro.by",
    contact_phone: "+375 29 123-45-67"
};

// Полные данные услуг (все 20 из оригинального HTML)
const servicesData = [
    { title: "Антицеллюлитный массаж + спина", price: "100 BYN", duration: "45 мин", description: "Комплексная процедура для борьбы с целлюлитом, улучшения кровообращения и расслабления мышц спины. Включает глубокий массаж проблемных зон и спины." },
    { title: "Мануальная терапия позвоночника", price: "80 BYN", duration: "60 мин", description: "Специализированная терапия для восстановления подвижности позвоночника, снятия болей и улучшения осанки." },
    { title: "Классический массаж спины", price: "70 BYN", duration: "45 мин", description: "Расслабляющий массаж спины для снятия напряжения, улучшения кровообращения и общего расслабления." },
    { title: "Лимфодренажный массаж", price: "90 BYN", duration: "50 мин", description: "Процедура для улучшения лимфотока, снятия отёков и детоксикации организма." },
    { title: "Терапия триггерных точек", price: "75 BYN", duration: "40 мин", description: "Метод лечения мышечных болей путём воздействия на триггерные точки для снятия спазмов." },
    { title: "Иглоукалывание сухими иглами", price: "70 BYN", duration: "30 мин", description: "Традиционная китайская методика для снятия болей, улучшения циркуляции энергии и общего оздоровления." },
    { title: "Мануальная терапия суставов", price: "85 BYN", duration: "60 мин", description: "Восстановление подвижности суставов, снятие болей и улучшение функциональности." },
    { title: "Антистрессовый массаж", price: "80 BYN", duration: "50 мин", description: "Полное расслабление тела и ума, снятие стресса и улучшение эмоционального состояния." },
    { title: "Массаж шеи и плеч", price: "65 BYN", duration: "30 мин", description: "Снятие напряжения в шее и плечах, улучшение осанки и предотвращение головных болей." },
    { title: "Терапия позвоночника для беременных", price: "90 BYN", duration: "60 мин", description: "Специализированная процедура для облегчения болей в спине во время беременности." },
    { title: "Восстановительный массаж после травм", price: "85 BYN", duration: "45 мин", description: "Помощь в реабилитации после травм, снятие болей и восстановление тканей." },
    { title: "Иглорефлексотерапия", price: "75 BYN", duration: "40 мин", description: "Стимуляция рефлексных точек для лечения различных заболеваний и улучшения здоровья." },
    { title: "Мануальная терапия тазового дна", price: "95 BYN", duration: "60 мин", description: "Лечение дисфункций тазового дна, улучшение контроля и снятие болей." },
    { title: "Релаксирующий массаж всего тела", price: "120 BYN", duration: "90 мин", description: "Глубокое расслабление всего тела, улучшение кровообращения и общего самочувствия." },
    { title: "Терапия для спортсменов", price: "100 BYN", duration: "60 мин", description: "Восстановление после физических нагрузок, снятие усталости и улучшение производительности." },
    { title: "Массаж стоп", price: "60 BYN", duration: "30 мин", description: "Улучшение кровообращения в стопах, снятие усталости и профилактика заболеваний." },
    { title: "Мануальная терапия головы и шеи", price: "80 BYN", duration: "45 мин", description: "Снятие головных болей, улучшение кровообращения и расслабление мышц." },
    { title: "Антицеллюлитный массаж ног", price: "85 BYN", duration: "45 мин", description: "Борьба с целлюлитом, улучшение формы ног и кровообращения." },
    { title: "Терапия позвоночника для пожилых", price: "75 BYN", duration: "50 мин", description: "Поддержание здоровья позвоночника, снятие болей и улучшение подвижности." },
    { title: "Иглоукалывание для снятия стресса", price: "70 BYN", duration: "30 мин", description: "Гармонизация энергии, снятие стресса и улучшение эмоционального баланса." }
];

// Полные данные сертификатов (все 20 из оригинального HTML)
const certificatesData = [
    { title: "Диплом мануального терапевта", icon: "🎓" },
    { title: "Сертификат по иглоукалыванию", icon: "📜" },
    { title: "Диплом массажиста", icon: "🏆" },
    { title: "Сертификат по лимфодренажу", icon: "💧" },
    { title: "Диплом физиотерапевта", icon: "🩺" },
    { title: "Сертификат по терапии триггерных точек", icon: "🔍" },
    { title: "Диплом по рефлексотерапии", icon: "🌟" },
    { title: "Сертификат по мануальной терапии суставов", icon: "🦴" },
    { title: "Диплом по антистрессовому массажу", icon: "😌" },
    { title: "Сертификат по терапии для спортсменов", icon: "🏃‍♂️" },
    { title: "Диплом по массажу стоп", icon: "🦶" },
    { title: "Сертификат по терапии позвоночника", icon: "🌀" },
    { title: "Диплом по иглорефлексотерапии", icon: "🌿" },
    { title: "Сертификат по мануальной терапии тазового дна", icon: "👩‍⚕️" },
    { title: "Диплом по релаксирующему массажу", icon: "🌸" },
    { title: "Сертификат по антицеллюлитному массажу", icon: "🍋" },
    { title: "Диплом по терапии для беременных", icon: "🤰" },
    { title: "Сертификат по восстановительному массажу", icon: "🔧" },
    { title: "Диплом по терапии головы и шеи", icon: "🧠" },
    { title: "Сертификат по терапии для пожилых", icon: "👴" }
];

let currentServicesCount = 5;
let currentCertificatesCount = 5;

// Инициализация страницы (main init)
document.addEventListener('DOMContentLoaded', () => {
    initializeServices();
    initializeCertificates();
    initializeAnimations();
    initializeNavigation();
    initializeFAQ();
    initializeContactForm();
    // initializeHeaderAnimation();
});

// Функции для услуг (services)
function initializeServices() {
    const grid = document.getElementById('services-grid');
    const btn = document.getElementById('show-more-services');
    
    servicesData.forEach((service, index) => {
        const card = document.createElement('div');
        card.className = 'service-card fade-in';
        card.style.display = index < currentServicesCount ? 'block' : 'none';
        card.innerHTML = `
            <div class="service-header">
                <h3 class="service-title">${service.title}</h3>
                <span class="service-price">${service.price}</span>
            </div>
            <p style="color: #fff; margin-bottom: 10px">${service.duration}</p>
            <div class="service-description">${service.description}</div>
        `;
        card.addEventListener('click', () => {
            card.querySelector('.service-description').classList.toggle('expanded');
        });
        grid.appendChild(card);
    });
    
    btn.addEventListener('click', () => {
        const wasExpanded = currentServicesCount >= servicesData.length;
        currentServicesCount = wasExpanded ? 5 : Math.min(currentServicesCount + 5, servicesData.length);
        updateVisibility(grid, currentServicesCount, servicesData.length, btn, 'услуги');
        if (wasExpanded) scrollToSection('services');
    });
}

// Функции для дипломов (certificates) - аналогично услугам
function initializeCertificates() {
    const grid = document.getElementById('certificates-grid');
    const btn = document.getElementById('show-more-certificates');
    
    certificatesData.forEach((cert, index) => {
        const card = document.createElement('div');
        card.className = 'certificate-card fade-in';
        card.style.display = index < currentCertificatesCount ? 'block' : 'none';
        card.innerHTML = `<div class="certificate-icon">${cert.icon}</div><h3>${cert.title}</h3>`;
        grid.appendChild(card);
    });
    
    btn.addEventListener('click', () => {
        const wasExpanded = currentCertificatesCount >= certificatesData.length;
        currentCertificatesCount = wasExpanded ? 5 : Math.min(currentCertificatesCount + 5, certificatesData.length);
        updateVisibility(grid, currentCertificatesCount, certificatesData.length, btn, 'сертификаты');
        if (wasExpanded) scrollToSection('certificates');
    });
}

// Общая функция для обновления видимости (упрощено)
function updateVisibility(grid, count, total, btn, type) {
    const cards = grid.querySelectorAll('.certificate-card, .service-card');
    cards.forEach((card, index) => {
        card.style.display = index < count ? 'block' : 'none';
        setTimeout(() => {
            card.style.opacity = index < count ? '1' : '0';
            card.style.transform = index < count ? 'translateY(0)' : 'translateY(20px)';
        }, index * 50);
    });
    btn.textContent = count >= total ? `Свернуть ${type}` : `Показать ещё ${type}`;
}

// Функции для анимаций (animations)
function initializeAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// Функции для навигации (navigation) - исправлено для бургер-меню
function initializeNavigation() {
    const burger = document.getElementById('burger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open'); // Предотвращает скролл при открытии меню
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
    
    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

// Функции для FAQ
function initializeFAQ() {
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const answer = item.querySelector('.faq-answer');
            const isActive = item.classList.contains('active');
            
            // Закрыть все другие
            document.querySelectorAll('.faq-item.active').forEach(activeItem => {
                if (activeItem !== item) {
                    activeItem.classList.remove('active');
                    activeItem.querySelector('.faq-answer').classList.remove('expanded');
                }
            });
            
            item.classList.toggle('active', !isActive);
            answer.classList.toggle('expanded', !isActive);
        });
    });
}

// Функции для формы контактов
function initializeContactForm() {
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        // Имитация отправки (можно заменить на реальную логику)
        showNotification('Сообщение отправлено успешно!');
        form.reset();
    });
}

// Функции для уведомления
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Функции для анимации заголовка
// function initializeHeaderAnimation() {
//     const header = document.querySelector('.header');
//     window.addEventListener('scroll', () => {
//         if (window.scrollY > 100) {
//             header.classList.add('scrolled');
//         } else {
//             header.classList.remove('scrolled');
//         }
//     });
// }

// Общая функция для прокрутки к секции
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.scrollIntoView({ behavior: 'smooth' });
}
