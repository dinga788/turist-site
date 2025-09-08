const tours = [
    {
        id: 1,
        name: "Название тура в 2 строки",
        description: "Описание тура в 2 или 3 строки текста или как-то так",
        price: "99 999 ₽",
        image: "/src/image/bacgroundImgPopular.jpg"
    },
    {
        id: 2,
        name: "Название тура в 2 строки",
        description: "Описание тура в 2 или 3 строки текста или как-то так",
        price: "99 999 ₽",
        image: "/src/image/bacgroundImgPopular.jpg"
    },
    {
        id: 3,
        name: "Название тура в 2 строки",
        description: "Описание тура в 2 или 3 строки текста или как-то так",
        price: "99 999 ₽",
        image: "/src/image/bacgroundImgPopular.jpg"
    },
    {
        id: 4,
        name: "Название тура в 2 строки",
        description: "Описание тура в 2 или 3 строки текста или как-то так",
        price: "99 999 ₽",
        image: "/src/image/bacgroundImgPopular.jpg"
    }
];

const tourCardsData = {
    menu1: [
        { id: 101, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 102, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 103, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 104, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 105, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 106, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 107, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 107, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" }
    ],
    menu2: [
        { id: 108, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "49 999 ₽" },
        { id: 109, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 110, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 111, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 112, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 113, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 114, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 115, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" }
    ],
    menu3: [
        { id: 116, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "59 999 ₽" },
        { id: 117, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 118, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 119, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 120, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 121, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 122, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" },
        { id: 123, image: "/src/image/bacgroundImg.jpg", title: "Название тура в одну, две или три строки текста", price: "39 999 ₽" }
    ]
};

const newsData = [
    {
        image: "/src/image/bacgroundImg.jpg",
        date: "16 окт. 2025",
        readingTime: "5 мин.",
        title: "Как выбрать тур: советы экспертов",
        description: "Подобрали для вас полезные рекомендации — как сэкономить, выбрать отель и не забыть важное."
    },
    {
        image: "/src/image/bacgroundImg.jpg",
        date: "16 окт. 2025",
        readingTime: "5 мин.",
        title: "Как выбрать тур: советы экспертов",
        description: "Подобрали для вас полезные рекомендации — как сэкономить, выбрать отель и не забыть важное."
    }
];

let currentMenu = 'menu1';

function createPopularTourCard(tour) {
    return `
        <div class="tur" style="background-image: url('${tour.image}')">
            <div class="turContent">
                <h3 class="turName">${tour.name}</h3>
                <p class="turDescription">${tour.description}</p>
                <div class="turCenaAndturButton">
                    <h3 class="turCena">${tour.price}</h3>
                    <a href="/tour.html?id=${tour.id}" class="turButton">
                        <img src="/src/image/strelka.svg" alt="Подробнее">
                    </a>
                </div>
            </div>
        </div>
    `;
}

function createNormalTourCard(cardData) {
    return `
        <div class="turCard">
            <img src="${cardData.image}" alt="${cardData.title}" class="turCardBacground">
            <div class="turCardInfa">
                <p class="turCardInfaDescription">${cardData.title}</p>
                <div class="turCardInfaCenaAndBtn">
                    <h3 class="turCardInfaCena">от ${cardData.price}</h3>
                    <a href="/tour.html?id=${cardData.id}" class="turCardInfaBtn">
                        <img src="/src/image/strelkaBlack.svg" alt="Подробнее">
                    </a>
                </div>
            </div>
        </div>
    `;
}

function createNewsCard(news) {
    return `
        <div class="newsCard">
            <img src="${news.image}" alt="${news.title}">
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
    const container = document.getElementById('popularCards');
    if (!container) return console.error('Контейнер популярных карточек не найден!');
    container.innerHTML = tours.map(createPopularTourCard).join('');
}

function renderAllTourCards(menuKey = 'menu1') {
    const container = $('#turCardsContainer');
    if (!container.length) return console.error('Контейнер всех туров не найден!');

    if ($('#turCardsContainer').hasClass('slick-initialized')) {
        $('#turCardsContainer').slick('unslick');
    }

    const cardsData = tourCardsData[menuKey] || [];
    container.html(cardsData.map(createNormalTourCard).join(''));

    currentMenu = menuKey;
    updateActiveMenu();

    setTimeout(() => {
        if (cardsData.length > 0) initTurSlider();
    }, 50);
}

function renderNewsCards() {
    const container = document.getElementById('newsCardsContainer');
    if (!container) return console.error('Контейнер новостей не найден!');
    container.innerHTML = newsData.map(createNewsCard).join('');
}

function addNewCard(newCardData) {
    tourCardsData.push(newCardData);
    renderAllTourCards();
}

function addNewsCard(newNews) {
    newsData.push(newNews);
    renderNewsCards();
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
    
    $(window).on('resize', () => $('#turCardsContainer').slick('resize'));
}

function smoothScroll(targetId) {
    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;
    targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function scrollToTarget(targetId) {
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const headerHeight = document.querySelector('header').offsetHeight;
        const offsetTop = targetElement.offsetTop - headerHeight;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
}

function updateActiveMenuOnScroll() {
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('.navigationElementA, .mobileNav .navigationElement');
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = '#' + section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentSection) link.classList.add('active');
    });
}

function setupHotTours() {
    document.querySelectorAll('.hotTurBtn').forEach(button => {
        button.addEventListener('click', function() {
            const container = this.closest('.hotTurContainer');
            const tourId = container.getAttribute('dataTourId');
            if (tourId) window.location.href = `/tour.html?id=${tourId}`;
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
        return console.error('jQuery или Slick не загружены!');
    }

    renderPopularCards();
    renderAllTourCards('menu1');
    renderNewsCards();
    setupHotTours();

    document.querySelectorAll('.menuTitleElement').forEach((element, index) => {
        element.addEventListener('click', () => {
            const menuKey = ['menu1', 'menu2', 'menu3'][index];
            renderAllTourCards(menuKey);
        });
    });
    
    console.log('Популярные карточки загружены:', tours.length);
    console.log('Все туры загружены:', Object.keys(tourCardsData).reduce((acc, key) => acc + tourCardsData[key].length, 0));
});

document.querySelectorAll('.mobileNav .navigationElement').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.burgerMenu').classList.remove('active');
        document.querySelector('.mobileMenu').classList.remove('active');
        document.body.style.overflow = '';
    });
});

document.querySelector('.burgerMenu').addEventListener('click', function() {
    this.classList.toggle('active');
    const mobileMenu = document.querySelector('.mobileMenu');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = this.classList.contains('active') ? 'hidden' : '';
});

document.querySelectorAll('.navigationElementA, .mobileNav .navigationElement').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (document.querySelector('.burgerMenu').classList.contains('active')) {
            document.querySelector('.burgerMenu').classList.remove('active');
            document.querySelector('.mobileMenu').classList.remove('active');
            document.body.style.overflow = '';
        }
        
        smoothScroll(targetId);
    });
});

document.getElementById('podobratTurBtn').addEventListener('click', () => smoothScroll('#tours'));
document.getElementById('zvonockBtn').addEventListener('click', () => smoothScroll('#contacts'));
document.getElementById('mobileZvonockBtn').addEventListener('click', function() {
    smoothScroll('#contacts');
    if (document.querySelector('.burgerMenu').classList.contains('active')) {
        document.querySelector('.burgerMenu').classList.remove('active');
        document.querySelector('.mobileMenu').classList.remove('active');
        document.body.style.overflow = '';
    }
});

window.addEventListener('scroll', updateActiveMenuOnScroll);