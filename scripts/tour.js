const domCache = {};

function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

function loadTourData() {
    const tourId = getUrlParameter('id');
    
    if (tourId) {
        const tourIdElement = document.getElementById('tourId');
        if (tourIdElement) {
            tourIdElement.textContent = tourId;
        }
    } else {
        console.warn('ID тура не указан в URL');
    }
}

function setupNavigation() {
    domCache.burgerMenu = document.querySelector('.burgerMenu');
    domCache.mobileMenu = document.querySelector('.mobileMenu');
    
    if (domCache.burgerMenu && domCache.mobileMenu) {
        domCache.burgerMenu.addEventListener('click', function() {
            this.classList.toggle('active');
            domCache.mobileMenu.classList.toggle('active');
            
            if (this.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }
}

function setupZvonockButtons() {
    const zvonockBtn = document.getElementById('zvonockBtn');
    if (zvonockBtn) {
        zvonockBtn.addEventListener('click', function() {
            window.location.href = 'index.html#contacts';
        });
    }

    const mobileZvonockBtn = document.getElementById('mobileZvonockBtn');
    if (mobileZvonockBtn) {
        mobileZvonockBtn.addEventListener('click', function() {
            window.location.href = 'index.html#contacts';
            
            if (domCache.burgerMenu?.classList.contains('active')) {
                domCache.burgerMenu.classList.remove('active');
                domCache.mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

function smoothScroll(targetId) {
    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;
    
    const headerHeight = document.querySelector('header')?.offsetHeight || 0;
    const offsetTop = targetElement.offsetTop - headerHeight;
    
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
}

document.addEventListener('DOMContentLoaded', function() {
    domCache.burgerMenu = document.querySelector('.burgerMenu');
    domCache.mobileMenu = document.querySelector('.mobileMenu');
    
    loadTourData();
    setupNavigation();
    setupZvonockButtons();

    document.querySelectorAll('.navigationElementA, .mobileNav .navigationElement').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (domCache.burgerMenu?.classList.contains('active')) {
                domCache.burgerMenu.classList.remove('active');
                domCache.mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
            
            if (targetId.includes('index.html')) {
                window.location.href = targetId;
            } else {
                smoothScroll(targetId);
            }
        });
    });
});