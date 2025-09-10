import { motorcycles, categoryData, brands, specExplanations, blogPosts, videos } from './data.js';
import { initCommonFeatures } from './common.js';
import { showDetails, showVideoPlayer } from './utils.js';

document.addEventListener('DOMContentLoaded', () => {
    localStorage.removeItem('comparisonList');
    
    initCommonFeatures().then(() => {
        setupNavbarScroll();
        animateHeroText();
        setupScrollDownButton();
        renderFeaturedVideos();
        renderVideoTypeSelection();
        renderMotoOfTheWeek();
        renderBlogSection();
        renderView();
        updateComparisonBar(); 
        setupComparisonBarToggle();
        setupScrollAnimations();
    });

    const pageContainer = document.getElementById('page-container');
    const selectionTitle = document.getElementById('selection-title');
    // YENİ: Yeni geri butonu seçildi
    const backButton = document.getElementById('selection-back-btn');
    const comparisonBar = document.getElementById('comparison-bar');
    const comparisonItems = document.getElementById('comparison-items');
    const compareNowBtn = document.getElementById('compare-now-btn');
    const comparisonCount = document.getElementById('comparison-count');
    
    let currentState = { view: 'categories', category: null, brand: null };
    let comparisonList = JSON.parse(localStorage.getItem('comparisonList')) || [];
    let isTransitioning = false;

    function setupNavbarScroll() {
        const navbar = document.getElementById('header-placeholder');
        const heroSection = document.querySelector('.hero-section');
        if (!navbar || !heroSection) {
            navbar?.classList.add('solid-bg');
            return;
        }
        const checkScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 50);
        window.addEventListener('scroll', checkScroll);
        checkScroll();
    }

    function animateHeroText() {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroButtons = document.querySelector('.hero-buttons');
        if (!heroTitle) return;
        const text = "DİJİTAL GARAJIN";
        heroTitle.innerHTML = text.split('').map((char, index) => `<span class="char" style="transition-delay: ${index * 50}ms">${char === ' ' ? '&nbsp;' : char}</span>`).join('');
        setTimeout(() => {
            heroTitle.classList.add('revealed');
            heroSubtitle?.classList.add('visible');
            heroButtons?.classList.add('visible');
        }, 200);
    }

    function setupScrollDownButton() {
        const scrollBtn = document.getElementById('scroll-down-btn');
        const targetSection = document.getElementById('selection-engine');
        if (!scrollBtn || !targetSection) return;
        scrollBtn.addEventListener('click', () => targetSection.scrollIntoView({ behavior: 'smooth' }));
    }

    function renderFeaturedVideos() {
        const videoGrid = document.getElementById('featured-videos-grid');
        if (!videoGrid || !videos || videos.length === 0) return;
        const shuffledVideos = [...videos].sort(() => 0.5 - Math.random());
        const videosToShow = shuffledVideos.slice(0, 3);
        videoGrid.innerHTML = videosToShow.map(video => `
            <div class="video-card" data-video-id="${video.id}">
                <div class="video-card__thumbnail-wrapper">
                    <img src="${video.thumbnail}" alt="${video.title}" class="video-card__thumbnail">
                    <video class="video-card__video-preview" muted loop preload="none"><source src="${video.preview}" type="video/mp4"></video>
                    <i data-lucide="play-circle" class="w-16 h-16 video-card__play-icon"></i>
                </div>
                <div class="video-card__content">
                    <h3 class="video-card__title">${video.title}</h3>
                    <p class="video-card__category">${video.category}</p>
                </div>
            </div>`).join('');
        lucide.createIcons();
        videoGrid.querySelectorAll('.video-card').forEach(card => {
            const videoPreview = card.querySelector('.video-card__video-preview');
            let playTimeout;
            card.addEventListener('mouseenter', () => {
                playTimeout = setTimeout(() => { videoPreview.play().catch(e => {}); }, 300);
            });
            card.addEventListener('mouseleave', () => {
                clearTimeout(playTimeout);
                videoPreview.pause();
                videoPreview.currentTime = 0;
            });
            card.addEventListener('click', () => {
                showVideoPlayer(videos.find(v => v.id === parseInt(card.dataset.videoId)));
            });
        });
    }

    function renderVideoTypeSelection() {
        const selectionGrid = document.getElementById('video-type-selection-grid');
        if (!selectionGrid) return;
        const testTypeTitles = { 'acceleration': '0-100km/s Hızlanma', 'topSpeed': 'Maksimum Hız', 'seatHeight': 'Sele Boyu', 'techReview': 'Teknik İnceleme' };
        const bgImages = ['videostype1.png', 'videostype2.png', 'videostype3.png', 'videostype4.png'];
        selectionGrid.innerHTML = Object.entries(testTypeTitles).map(([key, title], index) => `
            <a href="videos.html#${key}" class="type-selection-card">
                <div class="type-selection-card-bg" style="background-image: url('images/${bgImages[index]}');"></div>
                <div class="type-selection-card-overlay"></div>
                <h3 class="type-selection-card-title">${title}</h3>
            </a>`).join('');
    }

    function findMotoOfTheWeek() {
        const allUsers = JSON.parse(localStorage.getItem('users')) || [];
        let mostLikedMoto = null, maxLikes = -1, ownerOfWinner = null;
        allUsers.forEach(user => {
            user.garage?.forEach(moto => {
                const likeCount = moto.likes?.length || 0;
                if (likeCount > maxLikes) {
                    maxLikes = likeCount;
                    mostLikedMoto = moto;
                    ownerOfWinner = user;
                }
            });
        });
        return mostLikedMoto ? { winningMoto: mostLikedMoto, owner: ownerOfWinner } : null;
    }

    function renderMotoOfTheWeek() {
        const motwContainer = document.getElementById('motw-cta-section');
        if (!motwContainer) return;
        const result = findMotoOfTheWeek();
        if (!result) {
            motwContainer.innerHTML = `
            <div class="join-garage-cta-only">
                <div class="absolute inset-0 opacity-10" style="background-image: url('images/pattern-circuit.png'); background-size: cover;"></div>
                <div class="relative z-10">
                    <h2 class="text-5xl font-russo-one text-white mb-6 uppercase">Dijital Garajına Katıl!</h2>
                    <p class="text-xl text-white text-opacity-80 max-w-3xl mx-auto mb-10">Kendi motosikletlerini sergile, diğer motorcularla bağlantı kur ve topluluğun bir parçası ol.</p>
                    <a href="register.html" class="btn btn-primary btn-lg"><i data-lucide="user-plus"></i><span>Hemen Üye Ol</span></a>
                </div>
            </div>`;
        } else {
            const { winningMoto, owner } = result;
            const coverImage = (winningMoto.images && winningMoto.images.length > 0) ? winningMoto.images[0] : 'https://placehold.co/600x400/111/FFF?text=Görsel+Yok';
            motwContainer.innerHTML = `
            <div class="motw-cta-combined">
                <div class="motw-details-combined">
                    <p class="motw-brand text-orange-400">Haftanın Motoru</p>
                    <h2 class="text-4xl font-bold">${winningMoto.model} (${winningMoto.year})</h2>
                    <div class="motw-stats"><i data-lucide="thumbs-up" class="w-8 h-8 text-orange-500"></i><span>${winningMoto.likes?.length || 0} Beğeni</span></div>
                    <div class="motw-owner-info">
                        <img src="${owner.profilePicture}" alt="${owner.name}" class="motw-owner-avatar">
                        <div><p class="text-sm text-gray-400">Sahibi</p><a href="profil.html?id=${owner.id}">${owner.name} ${owner.surname}</a></div>
                    </div>
                </div>
                <div class="motw-image-wrapper-combined group"><img src="${coverImage}" alt="${winningMoto.make} ${winningMoto.model}" class="motw-image"></div>
                <div class="cta-details-combined">
                     <h3 class="text-3xl font-russo-one text-white mb-4 uppercase">Sıradaki Sen Ol!</h3>
                     <p class="text-lg text-white text-opacity-80 mb-6">Kendi garajını oluştur, motorunu sergile ve topluluğun bir sonraki yıldızı sen ol.</p>
                     <a href="register.html" class="btn btn-primary btn-lg"><i data-lucide="user-plus"></i><span>Hemen Başla</span></a>
                </div>
            </div>`;
        }
        lucide.createIcons();
    }


    function renderBlogSection() {
    const featuredContainer = document.getElementById('featured-post-container');
    const secondaryContainer = document.getElementById('secondary-posts-container');
    if (!featuredContainer || !secondaryContainer || !blogPosts) return;

    const featuredPost = blogPosts.find(p => p.featured) || blogPosts[0];
    const secondaryPosts = blogPosts.filter(p => p.id !== featuredPost.id).slice(0, 2);

    featuredContainer.innerHTML = `
        <a href="${featuredPost.link}" class="featured-post-card">
            <div class="featured-post-bg" style="background-image: url('${featuredPost.image}');"></div>
            <div class="featured-post-overlay"></div>
            <div class="featured-post-content">
                <span class="featured-post-category">${featuredPost.category}</span>
                <h3 class="featured-post-title">${featuredPost.title}</h3>
                <div class="featured-post-author">
                    <span>${featuredPost.author}</span>
                    <span class="mx-2">&bull;</span>
                    <span>${new Date(featuredPost.date).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
            </div>
        </a>
    `;

    secondaryContainer.innerHTML = secondaryPosts.map(post => `
        <a href="${post.link}" class="secondary-post-card">
            <div class="secondary-post-content">
                <span class="secondary-post-category">${post.category}</span>
                <h4 class="secondary-post-title">${post.title}</h4>
                <p class="secondary-post-date">${new Date(post.date).toLocaleDateString('tr-TR', { month: 'long', day: 'numeric' })}</p>
            </div>
        </a>
    `).join('');
}
    
function renderView() {
    if (isTransitioning) return;
    isTransitioning = true;
    let newPageHTML = '';
    
    updateBackButtonVisibility();

    switch (currentState.view) {
        case 'brands':
            selectionTitle.textContent = `2. Marka Seç`;
            newPageHTML = renderBrandsPage(currentState.category);
            break;
        case 'models':
            selectionTitle.textContent = `3. Model Seç`;
            newPageHTML = renderModelListPage(currentState.brand, currentState.category);
            break;
        default:
            selectionTitle.textContent = '1. Motosiklet Tipini Seç';
            newPageHTML = renderCategoryPage();
            break;
    }

    const currentPageEl = pageContainer.querySelector('.page');
    if (currentPageEl) {
        currentPageEl.classList.add('animate-slide-out-left');
        setTimeout(() => {
            pageContainer.innerHTML = newPageHTML;
            const newPage = pageContainer.querySelector('.page');
            if (newPage) {
                pageContainer.style.height = newPage.offsetHeight + 'px';
                newPage.classList.add('animate-slide-in-right');
            }
            lucide.createIcons();
            isTransitioning = false;
        }, 500);
    } else {
        pageContainer.innerHTML = newPageHTML;
        const newPage = pageContainer.querySelector('.page');
        if (newPage) {
            pageContainer.style.height = newPage.offsetHeight + 'px';
            newPage.classList.add('animate-scale-in');
        }
        lucide.createIcons();
        isTransitioning = false;
    }
}
   

  
// script.js dosyasındaki setupComparisonBarToggle fonksiyonunu bununla değiştirin

function setupComparisonBarToggle() {
    const toggle = document.getElementById('comparison-toggle');
    if (toggle) {
        toggle.addEventListener('click', () => {
            // Sadece 'open' class'ını değiştir. Görünür olup olmadığını 'visible' class'ı kontrol edecek.
            const isOpen = comparisonBar.classList.toggle('open');
            const toggleIcon = toggle.querySelector('i');
            
            // İkonu duruma göre güncelle
            if (isOpen) {
                toggleIcon.setAttribute('data-lucide', 'chevrons-down');
            } else {
                toggleIcon.setAttribute('data-lucide', 'chevrons-up');
            }
            lucide.createIcons();
        });
    }
}
function renderCategoryPage() {
        const categoryBackgrounds = { "Racing": "images/categories/racing_bg.jpg", "Naked": "images/categories/naked_bg.jpg", "Enduro": "images/categories/enduro_bg.jpg", "Cruiser": "images/categories/cruiser_bg.jpg", "Scooter": "images/categories/scooter_bg.jpg" };
        const categoryGridHTML = Object.entries(categoryData).map(([name, data]) => `
            <div data-category="${name}" class="type-selection-card">
                <div class="type-selection-card-bg" style="background-image: url('${categoryBackgrounds[name] || data.backgroundImage}');"></div>
                <div class="type-selection-card-overlay"></div>
                <h3 class="type-selection-card-title">${name}</h3>
            </div>`).join('');
        return `<section class="page"><div class="category-grid">${categoryGridHTML}</div></section>`;
    }

    function renderBrandsPage(category) {
        const availableBrands = [...new Set(motorcycles.filter(m => m.category === category).map(m => m.brand))];
        const brandGridHTML = availableBrands.map(brandName => {
            const brandData = brands.find(b => b.name === brandName);
            if (!brandData) return '';
            return `
                <div data-brand="${brandName}" class="selection-card logo-card">
                    <img src="${brandData.logo}" alt="${brandName} Logo" onerror="this.onerror=null;this.src='https://placehold.co/400x300/111/FFF?text=${brandName}';" class="selection-card-img logo-only">
                </div>`;
        }).join('');
        // GÜNCELLEME: Alttaki geri butonu kaldırıldı.
        return `<section class="page"><div class="selection-grid">${brandGridHTML}</div></section>`;
    }

    function renderModelListPage(brand, category) {
        const filtered = motorcycles.filter(m => m.brand === brand && m.category === category);
        const motorcycleGridHTML = filtered.map(moto => {
            const isCompared = comparisonList.some(item => item.id === moto.id);
            return `
                <div class="moto-card minimal">
                    <div class="moto-card__image-wrapper"><img src="${moto.image}" alt="${moto.name}" onerror="this.onerror=null;this.src='https://placehold.co/600x400/111/FFF?text=${moto.imagePlaceholder || moto.name}';" class="moto-card__image"></div>
                    <div class="moto-card__details"><h3 class="moto-card__title" title="${moto.name}">${moto.name}</h3></div>
                    <div class="p-2"><button class="btn btn-sm ${isCompared ? 'btn-danger' : 'btn-primary'} add-compare-btn w-full" data-id="${moto.id}"><i data-lucide="${isCompared ? 'minus-circle' : 'plus-circle'}" class="w-4 h-4"></i><span>${isCompared ? 'Çıkar' : 'Ekle'}</span></button></div>
                </div>`;
        }).join('');
        // GÜNCELLEME: Alttaki geri butonu kaldırıldı.
        return `<section class="page"><div class="model-grid">${motorcycleGridHTML}</div></section>`;
    }
    
    // YENİ: Geri butonunu yöneten fonksiyon
    function updateBackButtonVisibility() {
        if (currentState.view === 'categories') {
            backButton.classList.add('hidden');
        } else {
            backButton.classList.remove('hidden');
        }
    }

    // GÜNCELLEME: Ana event listener, artık yeni geri butonunu da dinliyor
    document.body.addEventListener('click', (e) => {
        const categoryCard = e.target.closest('[data-category]');
        const brandCard = e.target.closest('[data-brand]');
        const compareBtn = e.target.closest('.add-compare-btn');
        const backBtn = e.target.closest('#selection-back-btn'); // Yeni geri butonu

        if (categoryCard && currentState.view === 'categories') {
            currentState.view = 'brands';
            currentState.category = categoryCard.dataset.category;
            renderView();
            return;
        }

        if (brandCard && currentState.view === 'brands') {
            currentState.view = 'models';
            currentState.brand = brandCard.dataset.brand;
            renderView();
            return;
        }

        if (backBtn) {
            if (currentState.view === 'models') {
                currentState.view = 'brands';
                currentState.brand = null;
            } else if (currentState.view === 'brands') {
                currentState.view = 'categories';
                currentState.category = null;
            }
            renderView();
            return;
        }

        if (compareBtn) {
            const motoId = parseInt(compareBtn.dataset.id);
            let motoIndex = comparisonList.findIndex(item => item.id === motoId);
            if (motoIndex > -1) {
                comparisonList.splice(motoIndex, 1);
            } else {
                if (comparisonList.length >= 4) { alert("En fazla 4 motosiklet karşılaştırabilirsiniz."); return; }
                const motoToAdd = motorcycles.find(m => m.id === motoId);
                if(motoToAdd) comparisonList.push(motoToAdd);
            }
            localStorage.setItem('comparisonList', JSON.stringify(comparisonList));
            renderView(); 
            lucide.createIcons();
            updateComparisonBar();
        }
    });
    pageContainer.addEventListener('click', (e) => {
        const categoryCard = e.target.closest('[data-category]');
        if (categoryCard && currentState.view === 'categories') {
            currentState.view = 'brands';
            currentState.category = categoryCard.dataset.category;
            renderView(); return;
        }
        const brandCard = e.target.closest('[data-brand]');
        if (brandCard && currentState.view === 'brands') {
            currentState.view = 'models';
            currentState.brand = brandCard.dataset.brand;
            renderView(); return;
        }
        const backBtn = e.target.closest('.back-btn');
        if (backBtn) {
            currentState.view = backBtn.dataset.view;
            if(backBtn.dataset.view === 'brands') currentState.brand = null;
            if(backBtn.dataset.view === 'categories') currentState.category = null;
            renderView(); return;
        }
        const compareBtn = e.target.closest('.add-compare-btn');
        if (compareBtn) {
            const motoId = parseInt(compareBtn.dataset.id);
            let motoIndex = comparisonList.findIndex(item => item.id === motoId);
            if (motoIndex > -1) {
                comparisonList.splice(motoIndex, 1);
            } else {
                if (comparisonList.length >= 4) { alert("En fazla 4 motosiklet karşılaştırabilirsiniz."); return; }
                const motoToAdd = motorcycles.find(m => m.id === motoId);
                if(motoToAdd) comparisonList.push(motoToAdd);
            }
            localStorage.setItem('comparisonList', JSON.stringify(comparisonList));
            renderView(); 
            lucide.createIcons();
            updateComparisonBar();
        }
    });

    compareNowBtn.addEventListener('click', () => {
        if (comparisonList.length >= 2) {
            window.location.href = 'compare.html';
        }
    });
});


// YENİ FONKSİYON: Swiper'ı başlatan kısım
function initializeCategorySwiper() {
    new Swiper('.category-swiper', {
        slidesPerView: 1, // Mobil'de tek kart göster
        spaceBetween: 16, // Kartlar arası boşluk (tailwing gap-4'e denk gelir)
        centeredSlides: true, // Ortalanmış slaytlar
        loop: false, // Sonsuz döngü kapatıldı, tüm kategorileri görmek için kaydırılması lazım
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        // Responsiveness için breakpoints
        breakpoints: {
            // 640px ve üzeri ekranlarda Swiper'ı devre dışı bırak
            // veya çoklu slayt gösterimine geç
            640: {
                slidesPerView: 2,
                spaceBetween: 24,
                centeredSlides: false,
                pagination: {
                    el: '.swiper-pagination',
                    enabled: false, // Pagination'ı kapat
                },
                // Swiper'ı tamamen devre dışı bırakmak için `grid` eklenebilir
                // Ama şu anki CSS ile otomatik grid'e dönüyor
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 24,
                centeredSlides: false,
                pagination: {
                    el: '.swiper-pagination',
                    enabled: false,
                },
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 24,
                centeredSlides: false,
                pagination: {
                    el: '.swiper-pagination',
                    enabled: false,
                },
            },
            1280: {
                slidesPerView: 5,
                spaceBetween: 24,
                centeredSlides: false,
                pagination: {
                    el: '.swiper-pagination',
                    enabled: false,
                },
            }
        },
        // Swiper'ın sadece belirli ekran boyutlarında etkin olmasını sağla
        // Bu, Swiper'ı breakpoint'lerin altında başlatır, üstünde ise DOM'u eski haline getirir.
        // Aslında bizim CSS'imiz Swiper'ı daha geniş ekranlarda etkisiz hale getirecek.
        // O yüzden bu seçenek yerine CSS tabanlı responsive daha iyi çalışıyor.
        on: {
            init: function () {
                // breakpoint altında sadece Swiper çalışsın
                if (window.innerWidth >= 640) {
                    this.destroy(true, true);
                    // Masaüstü grid CSS'i otomatik uygulanacaktır.
                }
            },
            resize: function () {
                if (window.innerWidth >= 640) {
                    if (this.initialized) {
                        this.destroy(true, true);
                        // Masaüstü grid CSS'i otomatik uygulanacaktır.
                    }
                } else {
                    if (!this.initialized) {
                        // Swiper'ı yeniden başlat
                        // Bu kısım biraz karmaşık olabilir, normalde destroy sonrası yeni Swiper instance'ı gerekir
                        // Ancak bizim durumumuzda, CSS ile kontrol ettiğimiz için, Swiper instance'ı her zaman oluşacak
                        // Sadece `slidesPerView` ayarı değişecek.
                        // Bu nedenle `destroy` çağrısı yerine, responsive ayarlar doğrudan Swiper'ın kendi `breakpoints`'ı tarafından yönetilmeli.
                        // Yukarıdaki `breakpoints` objesi bu işi yapar.
                    }
                }
            }
        }
    });
}


