export { initCommonFeatures };

function getLoggedInUser() {
    try {
        return JSON.parse(sessionStorage.getItem('loggedInUser'));
    } catch (e) {
        return null;
    }
}

async function initCommonFeatures() {
    await loadHeader();
    setupDynamicNavbar();
    setupScrollToTop();
    setupThemeToggle();
    setupNotificationSystem();
    setupMobileMenu();
}

async function loadHeader() {
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (headerPlaceholder) {
        try {
            const response = await fetch('header.html');
            if (!response.ok) throw new Error('Header yüklenemedi.');
            const headerHTML = await response.text();
            headerPlaceholder.innerHTML = headerHTML;
            if (window.lucide) {
                lucide.createIcons();
            }
        } catch (error) {
            console.error(error);
        }
    }
}

function setupDynamicNavbar() {
    const header = document.getElementById('main-header');
    if (!header) return;
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) {
        header.classList.add('scrolled');
        return;
    }
    const checkScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', checkScroll);
    checkScroll();
}

function setupScrollToTop() {
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    if (!scrollToTopBtn) return;
    window.addEventListener('scroll', () => {
        scrollToTopBtn.classList.toggle('visible', window.scrollY > 400);
    });
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
function setupThemeToggle() {
    document.body.addEventListener('click', e => {
        const themeToggleBtn = e.target.closest('#theme-toggle-btn');
        if (!themeToggleBtn) return;

        const moonIcon = document.getElementById('theme-icon-moon');
        const sunIcon = document.getElementById('theme-icon-sun');
        
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        
        if (moonIcon && sunIcon) {
            moonIcon.classList.toggle('hidden', isLight);
            sunIcon.classList.toggle('hidden', !isLight);
        }
    });

    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
        setTimeout(() => {
            const moonIcon = document.getElementById('theme-icon-moon');
            const sunIcon = document.getElementById('theme-icon-sun');
            if(moonIcon && sunIcon){
                moonIcon.classList.add('hidden');
                sunIcon.classList.remove('hidden');
            }
        }, 100);
    }
}

function setupNotificationSystem() {
    document.body.addEventListener('click', e => {
        const notificationBell = e.target.closest('#notification-bell');
        const notificationPanel = document.getElementById('notification-panel');
        if (!notificationPanel) return;

        if (notificationBell) {
            e.stopPropagation();
            notificationPanel.classList.toggle('hidden');
        } else if (!e.target.closest('#notification-panel')) {
            notificationPanel.classList.add('hidden');
        }
    });
}

function setupMobileMenu() {
    const menuButton = document.getElementById('mobile-menu-btn');
    const menuPanel = document.getElementById('mobile-menu-panel');
    if (!menuButton || !menuPanel) return;

    menuButton.addEventListener('click', () => {
        const isOpen = menuPanel.classList.contains('open');
        const icon = menuButton.querySelector('i');
        menuPanel.classList.toggle('open');
        document.body.classList.toggle('mobile-menu-open');
        icon.setAttribute('data-lucide', isOpen ? 'menu' : 'x');
        lucide.createIcons();
    });

    menuPanel.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            menuPanel.classList.remove('open');
            document.body.classList.remove('mobile-menu-open');
            const icon = menuButton.querySelector('i');
            icon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        }
    });
}

function setupDropdowns() {
    // Bu fonksiyon, masaüstü görünümündeki açılır menülerin CSS ile :hover üzerinden
    // çalışması için şimdilik boş bırakılmıştır. Gelecekte tıklama ile açılma
    // istenirse bu fonksiyonun içi doldurulabilir.
}

function initializeChat() {
    // Bu alana projenizin orijinalindeki sohbet sistemi ile ilgili 
    // tüm JavaScript kodları gelmelidir.
}