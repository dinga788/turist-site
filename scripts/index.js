// Домашняя коллекция DOM-элементов
const domCache = {};
let currentMenu = 'menu1'; // Текущее выбранное меню по умолчанию

// Основной обработчик загрузки документа
document.addEventListener('DOMContentLoaded', function() {
    // Свяжем события и кэшируем элементы
    bindEvents();

    // Проверим доступность библиотек jQuery и Slick
    if (typeof jQuery === 'undefined' || typeof jQuery.fn.slick === 'undefined') {
        console.error('jQuery или Slick не были загружены!');
        return;
    }

    // Добавляем обработчики для меню
    setupMenuHandlers();
    
    // Инициализируем только первый слайдер
    initializeFirstSlider();
});

// Установка событий и функций
function bindEvents() {
    // Кэшируем элементы
    domCache.burgerMenu = document.querySelector('.burgerMenu');
    domCache.mobileMenu = document.querySelector('.mobileMenu');
    
    // Меню-гамбургер
    if (domCache.burgerMenu) {
        domCache.burgerMenu.addEventListener('click', toggleMobileMenu);
    }

    // Обработчики кликов на навигационные ссылки
    document.querySelectorAll('.navigationElementA').forEach(link => {
        link.addEventListener('click', handleNavigationClick);
    });

    // Нажатие на кнопку заказа звонка
    document.getElementById('zvonockBtn')?.addEventListener('click', scrollToContacts);
    document.getElementById('mobileZvonockBtn')?.addEventListener('click', scrollToContacts);

    // Клик на кнопку "Подобрать тур"
    document.getElementById('podobratTurBtn')?.addEventListener('click', scrollToTours);
    
    // Обработчик для формы
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
}

// Добавьте эту функцию для обработки меню
function setupMenuHandlers() {
    const menuItems = document.querySelectorAll('.menuTitleElement');
    const menuLines = document.querySelectorAll('.menuLineElement');
    
    menuItems.forEach((item, index) => {
        // Добавляем data-атрибут если его нет
        if (!item.dataset.menu) {
            item.dataset.menu = `menu${index + 1}`;
        }
        
        item.addEventListener('click', function() {
            // Удаляем активный класс у всех элементов
            menuItems.forEach(el => el.classList.remove('active'));
            menuLines.forEach(el => el.classList.remove('active'));
            
            // Добавляем активный класс к текущему элементу
            this.classList.add('active');
            if (menuLines[index]) {
                menuLines[index].classList.add('active');
            }
            
            // Получаем ID меню из data-атрибута
            const menuId = this.dataset.menu;
            changeMenu(menuId);
        });
    });
}

// Функция для переключения меню
function changeMenu(menuId) {
    // Скрываем все слайдеры
    document.querySelectorAll('.turSlider').forEach(slider => {
        slider.classList.remove('active');
        // Уничтожаем Slick слайдер для скрытых контейнеров
        if (slider.classList.contains('slick-initialized')) {
            jQuery(slider).slick('unslick');
        }
    });
    
    // Показываем выбранный слайдер
    const targetSlider = document.getElementById(`slider${menuId.charAt(0).toUpperCase() + menuId.slice(1)}`);
    if (targetSlider) {
        targetSlider.classList.add('active');
        
        // Инициализируем Slick слайдер только если он еще не инициализирован
        if (!targetSlider.classList.contains('slick-initialized')) {
            initializeSlider(targetSlider);
        }
    }
    
    currentMenu = menuId;
}

// Инициализация только первого слайдера
function initializeFirstSlider() {
    const firstSlider = document.querySelector('.turSlider');
    if (firstSlider) {
        firstSlider.classList.add('active');
        initializeSlider(firstSlider);
    }
    
    // Активируем первое меню
    const firstMenuItem = document.querySelector('.menuTitleElement');
    const firstMenuLine = document.querySelector('.menuLineElement');
    if (firstMenuItem) {
        firstMenuItem.classList.add('active');
        // Добавляем data-атрибут если его нет
        if (!firstMenuItem.dataset.menu) {
            firstMenuItem.dataset.menu = 'menu1';
        }
    }
    if (firstMenuLine) {
        firstMenuLine.classList.add('active');
    }
}

// Инициализация отдельного слайдера
function initializeSlider(sliderElement) {
    jQuery(sliderElement).slick({
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: false,
        dots: true,
        adaptiveHeight: true,
        responsive: [
            {
                breakpoint: 1350,
                settings: {
                    slidesToShow: 3,
                    dots: true
                }
            },
            {
                breakpoint: 900,
                settings: {
                    slidesToShow: 2,
                    dots: true
                }
            },
            {
                breakpoint: 530,
                settings: {
                    slidesToShow: 1,
                    dots: true
                }
            }
        ]
    });
}

// Открытие/закрытие мобильного меню
function toggleMobileMenu(event) {
    event.currentTarget.classList.toggle('active');
    domCache.mobileMenu.classList.toggle('active');
    document.body.style.overflow = domCache.mobileMenu.classList.contains('active') ? 'hidden' : '';
}

// Прокрутка к нужному разделу
function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        section.scrollIntoView({behavior: 'smooth'});
    }
}

// Обработка кликов на навигационные ссылки
function handleNavigationClick(event) {
    event.preventDefault();
    const targetId = this.getAttribute('href');
    scrollToSection(targetId);
    closeMobileMenu();
}

// Прокрутка к контактам
function scrollToContacts() {
    scrollToSection('#contacts');
    closeMobileMenu();
}

// Прокрутка к турам
function scrollToTours() {
    scrollToSection('#tours');
    closeMobileMenu();
}

// Закрытие мобильного меню
function closeMobileMenu() {
    if (domCache.burgerMenu && domCache.burgerMenu.classList.contains('active')) {
        domCache.burgerMenu.classList.remove('active');
        domCache.mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Обработчик отправки формы
function handleFormSubmit(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    
    // Простая валидация
    if (!nameInput.value.trim()) {
        alert('Пожалуйста, введите ваше имя');
        nameInput.focus();
        return;
    }
    
    if (!phoneInput.value.trim()) {
        alert('Пожалуйста, введите ваш телефон');
        phoneInput.focus();
        return;
    }
    
    // Здесь можно добавить отправку данных на сервер
    alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
    
    // Очищаем форму
    event.target.reset();
}

// Таймер для отслеживания изменений размера окна
let resizeTimer;

// Регистрация слушателей изменения размера окна
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateLayout, 250);
});

// Обновляет позицию слайдера при изменении размера окна
function updateLayout() {
    const activeSlider = document.querySelector('.turSlider.active');
    if (activeSlider && typeof jQuery !== 'undefined' && jQuery.fn.slick && activeSlider.classList.contains('slick-initialized')) {
        jQuery(activeSlider).slick('resize');
    }
}

// Плавная прокрутка для всех якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});