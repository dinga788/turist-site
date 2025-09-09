const domCache = {};
let currentMenu = 'menu1';
let resizeTimer;

const tours = [
    {
        id: 1,
        name: "Название тура в 2 строки",
        description: "Описание тура в 2 или 3 строки текста или как-то так",
        price: "99 999 ₽",
        image: "./image/bacgroundImgPopular.webp"
    },
    {
        id: 2,
        name: "Название тура в 2 строки",
        description: "Описание тура в 2 или 3 строки текста или как-то так",
        price: "99 999 ₽",
        image: "./image/bacgroundImgPopular.webp"
    },
    {
        id: 3,
        name: "Название тура в 2 строки",
        description: "Описание тура в 2 или 3 строки текста или как-то так",
        price: "99 999 ₽",
        image: "./image/bacgroundImgPopular.webp"
    },
    {
        id: 4,
        name: "Название тура в 2 строки",
        description: "Описание тура в 2 или 3 строки текста или как-то так",
        price: "99 999 ₽",
        image: "./image/bacgroundImgPopular.webp"
    }
];

const tourCardsData = {
    menu1: [
        { id: 101, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 102, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 103, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 104, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 105, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 106, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 107, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 108, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" }
    ],
    menu2: [
        { id: 109, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "49 999 ₽" },
        { id: 110, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 111, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 112, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 113, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 114, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 115, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 116, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" }
    ],
    menu3: [
        { id: 117, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "59 999 ₽" },
        { id: 118, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 119, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 120, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 121, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 122, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 123, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 124, image: "./image/bacgroundImg.webp", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" }
    ]
};

const newsData = [
    {
        image: "./image/bacgroundImg.webp",
        date: "16 окт. 2025",
        readingTime: "5 мин.",
        title: "Как выбрать тур: советы экспертов",
        description: "Подобрали для вас полезные рекомендации — как сэкономить, выбрать отель и не забыть важное."
    },
    {
        image: "./image/bacgroundImg.webp",
        date: "16 окт. 2025",
        readingTime: "5 мин.",
        title: "Как выбрать тур: советы экспертов",
        description: "Подобрали для вас полезные рекомендации — как сэкономить, выбрать отель и не забыть важное."
    }
];

function createPopularTourCard(tour) {
    return `
        <div class="tur" style="background-image: url('${tour.image}')">
            <div class="turContent">
                <h3 class="turName">${tour.name}</h3>
                <p class="turDescription">${tour.description}</p>
                <div class="turCenaAndturButton">
                    <h3 class="turCena">${tour.price}</h3>
                    <a href="tour.html?id=${tour.id}" class="turButton">
                        <img src="./image/strelka.svg" alt="Подробнее" width="20" height="20" loading="lazy">
                    </a>
                </div>
            </div>
        </div>
    `;
}

function createNormalTourCard(cardData) {
    return `
        <div class="turCard">
            <img src="${cardData.image}" alt="${cardData.title}" class="turCardBacground" width="300" height="216" loading="lazy">
            <div class="turCardInfa">
                <p class="turCardInfaDescription">${cardData.title}</p>
                <div class="turCardInfaCenaAndBtn">
                    <h3 class="turCardInfaCena">от ${cardData.price}</h3>
                    <a href="tour.html?id=${cardData.id}" class="turCardInfaBtn">
                        <img src="./image/strelkaBlack.svg" alt="Подробнее" width="20" height="20" loading="lazy">
                    </a>
                </div>
            </div>
        </div>
    `;
}

function createNewsCard(news) {
    return `
        <div class="newsCard">
            <img src="${news.image}" alt="${news.title}" width="185" height="185" loading="lazy">
            <div class="newsInfa">
                <div class="newsDate">
                    <h3>${news.date}</h3>
                    <h3>•</h3>
                    <h3>${news.readingTime}</h3>
                </div>
                <div class="newsTitleAndDescription">
                    <h2>${news.title}</h2>
                    <p>${news.description}</p>
                </div>
            </div>
        </div>
    `;
}

function renderPopularCards() {
    if (!domCache.popularCards) domCache.popularCards = document.getElementById('popularCards');
    if (!domCache.popularCards) return;
    
    domCache.popularCards.innerHTML = tours.map(createPopularTourCard).join('');
}

function renderAllTourCards(menuKey = 'menu1') {
    if (!domCache.turCardsContainer) domCache.turCardsContainer = $('#turCardsContainer');
    if (!domCache.turCardsContainer.length) return;
    
    if (domCache.turCardsContainer.hasClass('slick-initialized')) {
        domCache.turCardsContainer.slick('unslick');
    }

    const cardsData = tourCardsData[menuKey] || [];
    domCache.turCardsContainer.html(cardsData.map(createNormalTourCard).join(''));
    currentMenu = menuKey;
    updateActiveMenu();

    if (cardsData.length > 0) {
        setTimeout(initTurSlider, 50);
    }
}

function renderNewsCards() {
    if (!domCache.newsCardsContainer) domCache.newsCardsContainer = document.getElementById('newsCardsContainer');
    if (!domCache.newsCardsContainer) return;
    
    domCache.newsCardsContainer.innerHTML = newsData.map(createNewsCard).join('');
}

function initTurSlider() {
    $('#turCardsContainer').slick({
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: false,
        dots: true,
        adaptiveHeight: true,
        responsive: [
            { breakpoint: 1350, settings: { slidesToShow: 3, slidesToScroll: 1 } },
            { breakpoint: 900, settings: { slidesToShow: 2, slidesToScroll: 1 } },
            { breakpoint: 530, settings: { slidesToShow: 1, slidesToScroll: 1 } }
        ]
    }).on('init', function() {
        $(this).addClass('slick-initialized');
    });
}

function setupEventListeners() {
    domCache.burgerMenu = document.querySelector('.burgerMenu');
    domCache.mobileMenu = document.querySelector('.mobileMenu');
    
    if (domCache.burgerMenu) {
        domCache.burgerMenu.addEventListener('click', function() {
            this.classList.toggle('active');
            domCache.mobileMenu.classList.toggle('active');
            document.body.style.overflow = this.classList.contains('active') ? 'hidden' : '';
        });
    }

    document.querySelectorAll('.navigationElementA').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            closeMobileMenu();
            smoothScroll(targetId);
        });
    });

    document.querySelectorAll('.mobileNav .navigationElement').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            closeMobileMenu();
            smoothScroll(targetId);
        });
    });

    document.getElementById('podobratTurBtn')?.addEventListener('click', () => {
        closeMobileMenu();
        smoothScroll('#tours');
    });
    
    document.getElementById('zvonockBtn')?.addEventListener('click', () => {
        closeMobileMenu();
        smoothScroll('#contacts');
    });
    
    document.getElementById('mobileZvonockBtn')?.addEventListener('click', function() {
        closeMobileMenu();
        smoothScroll('#contacts');
    });

    document.querySelectorAll('.menuTitleElement').forEach((element, index) => {
        element.addEventListener('click', () => {
            const menuKey = ['menu1', 'menu2', 'menu3'][index];
            renderAllTourCards(menuKey);
        });
    });

    setupHotToursButtons();

    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if ($('#turCardsContainer').hasClass('slick-initialized')) {
                $('#turCardsContainer').slick('resize');
            }
        }, 250);
    });
}

function closeMobileMenu() {
    if (domCache.burgerMenu?.classList.contains('active')) {
        domCache.burgerMenu.classList.remove('active');
        domCache.mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function smoothScroll(targetId) {
    const target = document.querySelector(targetId);
    if (!target) return;
    
    target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function setupHotToursButtons() {
    document.querySelectorAll('.hotTurBtn').forEach(button => {
        button.addEventListener('click', function() {
            const tourContainer = this.closest('.hotTurContainer');
            const tourId = tourContainer.getAttribute('dataTourId');
            
            if (tourId) {
                window.location.href = `tour.html?id=${tourId}`;
            }
        });
    });
}

function updateActiveMenu() {
    const menuElements = document.querySelectorAll('.menuTitleElement');
    const lineElements = document.querySelectorAll('.menuLineElement');
    
    menuElements.forEach(el => el.classList.remove('active'));
    lineElements.forEach(el => el.classList.remove('active'));
    
    const activeIndex = ['menu1', 'menu2', 'menu3'].indexOf(currentMenu);
    if (activeIndex !== -1) {
        menuElements[activeIndex].classList.add('active');
        lineElements[activeIndex].classList.add('active');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    if (typeof jQuery === 'undefined' || typeof jQuery.fn.slick === 'undefined') {
        console.error('jQuery или Slick не загружены!');
        return;
    }

    renderPopularCards();
    renderAllTourCards('menu1');
    renderNewsCards();

    setupEventListeners();
});