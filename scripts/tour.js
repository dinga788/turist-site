function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

function loadTourData() {
    const tourId = getUrlParameter('id');
    
    if (!tourId) {
        console.error('ID тура не указан');
        return;
    }

    const tourIdElement = document.getElementById('tour-id');
    if (tourIdElement) {
        tourIdElement.textContent = tourId;
    }
}

function setupNavigation() {
    const burgerMenu = document.querySelector('.burgerMenu');
    const mobileMenu = document.querySelector('.mobileMenu');
    
    if (burgerMenu && mobileMenu) {
        burgerMenu.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            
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
            window.location.href = '/index.html#contacts';
        });
    }

    const mobileZvonockBtn = document.getElementById('mobileZvonockBtn');
    if (mobileZvonockBtn) {
        mobileZvonockBtn.addEventListener('click', function() {
            window.location.href = '/index.html#contacts';
            
            if (document.querySelector('.burgerMenu').classList.contains('active')) {
                document.querySelector('.burgerMenu').classList.remove('active');
                document.querySelector('.mobileMenu').classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    loadTourData();
    setupNavigation();
    setupZvonockButtons();
});