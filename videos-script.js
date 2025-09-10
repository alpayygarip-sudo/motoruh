import { motorcycles, brands as brandData } from './data.js';
import { initCommonFeatures } from './common.js';
import { showVideoPlayer } from './utils.js';

const testTypeTitles = {
    'acceleration': '0-100km/s Hızlanma',
    'topSpeed': 'Maksimum Hız',
    'seatHeight': 'Sele Boyu',
    'techReview': 'Teknik İnceleme'
};

let state = {
    filters: {
        brands: new Set(),
        models: new Set()
    },
    sort: 'name-asc',
    searchTerm: '',
    selectedVideoType: null
};

document.addEventListener('DOMContentLoaded', () => {
    initCommonFeatures();
    history.replaceState({ page: 'selection' }, '', window.location.pathname);
    renderInitialSelection();
});

window.addEventListener('popstate', (event) => {
    if (event.state && event.state.page === 'selection') {
        const contentContainer = document.getElementById('content-container');
        const selectionContainer = document.getElementById('selection-container');
        contentContainer.classList.add('hidden');
        contentContainer.innerHTML = ''; 
        selectionContainer.classList.remove('hidden');
    }
});

function renderInitialSelection() {
    const selectionContainer = document.getElementById('selection-container');
    if (!selectionContainer) return;

    // GÜNCELLEME: Dizi içinde sadece dosya isimleri olmalı. "images/" ön eki buradan kaldırıldı.
    const bgImages = ['videostype1.png', 'videostype2.png', 'videostype3.png', 'videostype4.png'];

    selectionContainer.innerHTML = `
        <div class="text-center mb-12 animate-fade-in">
            <h1 class="text-4xl lg:text-5xl font-bold text-white mb-4">Video Galerisini Keşfet</h1>
            <p class="text-lg text-slate-400">İzlemek istediğiniz video kategorisini seçin.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            ${Object.entries(testTypeTitles).map(([key, title], index) => `
                <div class="type-selection-card" data-video-type="${key}">
                    <div 
                        class="type-selection-card-bg" 
                        /* Kod burada "images/" ön ekini kendisi ekleyerek doğru yolu oluşturuyor */
                        style="background-image: url('images/${bgImages[index]}');">
                    </div>
                    <div class="type-selection-card-overlay"></div>
                    <h3 class="type-selection-card-title">${title}</h3>
                </div>
            `).join('')}
        </div>
    `;

    selectionContainer.addEventListener('click', handleTypeSelection);
    lucide.createIcons();
}

function handleTypeSelection(event) {
    const card = event.target.closest('.type-selection-card');
    if (!card) return;

    state.selectedVideoType = card.dataset.videoType;
    
    history.pushState({ page: 'grid' }, '', `#${state.selectedVideoType}`);
    
    const selectionContainer = document.getElementById('selection-container');
    const contentContainer = document.getElementById('content-container');
    
    selectionContainer.classList.add('hidden');
    contentContainer.classList.remove('hidden');

    renderPageLayout();
    applyFiltersAndRender();
    setupEventListeners();
}

function renderPageLayout() {
    const contentContainer = document.getElementById('content-container');
    const filterContentHTML = generateFilterHTML();

    contentContainer.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <aside id="desktop-filter-panel" class="hidden lg:block lg:col-span-1">${filterContentHTML}</aside>
            <div class="lg:col-span-3">
                <div class="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                    <div class="flex items-center gap-4 w-full md:w-auto">
                        <button id="back-to-selection-btn" class="btn btn-secondary btn-icon" title="Kategori Seçimine Geri Dön"><i data-lucide="arrow-left"></i></button>
                        <button id="mobile-filter-btn" class="btn btn-primary lg:hidden flex-grow"><i data-lucide="filter"></i><span>Filtrele</span></button>
                        <h2 class="text-xl font-bold text-white whitespace-nowrap hidden md:block"><span id="results-count">0</span> sonuç bulundu</h2>
                    </div>
                    <select id="sort-options" class="modal-select w-full md:w-auto">
                        <option value="name-asc">İsim (A-Z)</option>
                        <option value="name-desc">İsim (Z-A)</option>
                        <option value="hp-desc">Beygir Gücü (Yüksekten Düşüğe)</option>
                        <option value="hp-asc">Beygir Gücü (Düşükten Yükseğe)</option>
                    </select>
                </div>
                <div id="video-grid" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"></div>
            </div>
        </div>
    `;
    
    const mobileFilterPanel = document.getElementById('mobile-filter-panel');
    mobileFilterPanel.innerHTML = `
        <div class="mobile-filter-panel__header">
            <h3>Filtreler</h3>
            <button id="close-filter-btn" class="btn-icon"><i data-lucide="x"></i></button>
        </div>
        ${filterContentHTML}
    `;
    lucide.createIcons();
}

function generateFilterHTML() {
    const brandFiltersHTML = brandData.map(brand => `
        <div><label class="modern-checkbox-label"><input type="checkbox" name="brand" value="${brand.name}" class="filter-checkbox"><span class="custom-checkbox"></span><span>${brand.name}</span></label></div>
    `).join('');

    return `
        <div class="filter-panel-inner">
            <div class="mb-6">
                <h4 class="font-semibold mb-3 text-orange-400">Model Ara</h4>
                <div class="relative"><input type="search" id="search-input" placeholder="örn: CBR 650R..." class="appearance-none w-full bg-slate-800 text-gray-100 border border-slate-700 rounded-lg p-2 pl-10 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 placeholder:text-slate-500"><i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500"></i></div>
            </div>
            <div class="mb-6">
                <h4 class="font-semibold mb-3 text-orange-400">Marka</h4>
                <div id="brand-filters" class="space-y-2">${brandFiltersHTML}</div>
            </div>
            <div id="model-filter-container" class="mb-6 hidden">
                <h4 class="font-semibold mb-3 text-orange-400">Model</h4>
                <div id="model-filters" class="space-y-2"></div>
            </div>
            <div class="mt-6 pt-6 border-t border-slate-700 flex items-center gap-4">
                <button id="apply-filters-btn" class="btn btn-primary flex-grow"><i data-lucide="filter"></i><span>Uygula</span></button>
                <button id="clear-filters-btn" class="btn btn-secondary" title="Filtreleri Temizle"><i data-lucide="rotate-ccw"></i></button>
            </div>
        </div>
    `;
}

function applyFiltersAndRender() {
    const videoGrid = document.getElementById('video-grid');
    const resultsCountEl = document.getElementById('results-count');
    if (!videoGrid || !resultsCountEl) return;

    let videosOfType = [];
    motorcycles.forEach(moto => {
        if (moto.videos && moto.videos[state.selectedVideoType]) {
            videosOfType.push({ 
                moto, 
                videoType: state.selectedVideoType, 
                videoSrc: moto.videos[state.selectedVideoType] 
            });
        }
    });

    const filteredVideos = videosOfType.filter(({ moto }) => {
        const brandMatch = state.filters.brands.size === 0 || state.filters.brands.has(moto.brand);
        const modelMatch = state.filters.models.size === 0 || state.filters.models.has(moto.name);
        const searchTermMatch = state.searchTerm.length === 0 || moto.name.toLowerCase().includes(state.searchTerm.toLowerCase());
        return brandMatch && modelMatch && searchTermMatch;
    });

    filteredVideos.sort((a, b) => {
        const hpA = parseFloat(a.moto.specs['Beygir Gücü']) || 0;
        const hpB = parseFloat(b.moto.specs['Beygir Gücü']) || 0;
        switch (state.sort) {
            case 'name-desc': return b.moto.name.localeCompare(a.moto.name);
            case 'hp-desc': return hpB - hpA;
            case 'hp-asc': return hpA - hpB;
            case 'name-asc': default: return a.moto.name.localeCompare(b.moto.name);
        }
    });

    resultsCountEl.textContent = filteredVideos.length;
    if (filteredVideos.length === 0) {
        videoGrid.innerHTML = `<div class="md:col-span-2 xl:col-span-3 text-center py-16 bg-slate-800 rounded-lg"><i data-lucide="search-x" class="w-16 h-16 mx-auto text-gray-400 mb-4"></i><p class="text-xl text-gray-300">Bu kriterlere uygun video bulunamadı.</p></div>`;
    } else {
        videoGrid.innerHTML = filteredVideos.map(({ moto, videoType, videoSrc }) => {
            return `
                <div class="moto-card video-play-btn cursor-pointer" data-video-src="${videoSrc}" data-moto-id="${moto.id}" data-video-type="${videoType}">
                    <div class="moto-card__image-wrapper">
                        <img src="${moto.image}" onerror="this.onerror=null;this.src='https://placehold.co/600x400/111/FFF?text=${moto.imagePlaceholder || moto.name}';" alt="${moto.name}" class="moto-card__image">
                        <div class="moto-card__badge">${moto.brand}</div>
                    </div>
                    <div class="moto-card__details">
                        <h3 class="moto-card__title" title="${moto.name}">${moto.name}</h3>
                        <p class="moto-card__subtitle">${testTypeTitles[videoType]}</p>
                        <div class="moto-card__specs">
                            <div class="moto-card__spec-item" title="Beygir Gücü"><i data-lucide="gauge"></i><span>${moto.specs['Beygir Gücü'] || 'N/A'}</span></div>
                            <div class="moto-card__spec-item" title="Tork"><i data-lucide="zap"></i><span>${moto.specs['Tork'] || 'N/A'}</span></div>
                            <div class="moto-card__spec-item" title="Ağırlık"><i data-lucide="weight"></i><span>${moto.specs['Ağırlık'] || 'N/A'}</span></div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
    lucide.createIcons();
}

function updateModelFilter(panelElement) {
    const modelContainer = panelElement.querySelector('#model-filter-container');
    const modelFiltersDiv = panelElement.querySelector('#model-filters');
    const brandCheckboxes = panelElement.querySelectorAll('#brand-filters input:checked');
    const selectedBrands = new Set(Array.from(brandCheckboxes).map(cb => cb.value));

    if (selectedBrands.size === 0) {
        modelContainer.classList.add('hidden');
        modelFiltersDiv.innerHTML = '';
        return;
    }

    const relevantModels = new Set();
    motorcycles.forEach(moto => {
        if (selectedBrands.has(moto.brand)) {
            relevantModels.add(moto.name);
        }
    });
    const sortedModels = Array.from(relevantModels).sort();
    modelFiltersDiv.innerHTML = sortedModels.map(modelName => `
        <div><label class="modern-checkbox-label"><input type="checkbox" name="model" value="${modelName}" class="filter-checkbox"><span class="custom-checkbox"></span><span>${modelName}</span></label></div>
    `).join('');
    modelContainer.classList.remove('hidden');
}

function setupEventListeners() {
    const backBtn = document.getElementById('back-to-selection-btn');
    const videoGrid = document.getElementById('video-grid');
    const sortOptions = document.getElementById('sort-options');
    
    const mobileFilterBtn = document.getElementById('mobile-filter-btn');
    const mobileFilterPanel = document.getElementById('mobile-filter-panel');
    const mobileFilterOverlay = document.getElementById('mobile-filter-overlay');
    const closeFilterBtn = document.getElementById('close-filter-btn');
    
    const desktopPanel = document.getElementById('desktop-filter-panel');
    const allPanels = [desktopPanel, mobileFilterPanel];

    if (backBtn) {
        backBtn.addEventListener('click', () => history.back());
    }

    mobileFilterBtn.addEventListener('click', () => {
        mobileFilterPanel.classList.add('open');
        mobileFilterOverlay.classList.add('visible');
    });
    closeFilterBtn.addEventListener('click', closeMobileFilter);
    mobileFilterOverlay.addEventListener('click', closeMobileFilter);

    function closeMobileFilter() {
        mobileFilterPanel.classList.remove('open');
        mobileFilterOverlay.classList.remove('visible');
    }

    allPanels.forEach(panel => {
        if(!panel) return;
        
        const applyBtn = panel.querySelector('#apply-filters-btn');
        const clearBtn = panel.querySelector('#clear-filters-btn');
        const searchInput = panel.querySelector('#search-input');
        const brandFilters = panel.querySelector('#brand-filters');

        applyBtn.addEventListener('click', () => {
            state.searchTerm = desktopPanel.querySelector('#search-input').value.trim();
            
            const brandCheckboxes = desktopPanel.querySelectorAll('#brand-filters input:checked');
            state.filters.brands = new Set(Array.from(brandCheckboxes).map(cb => cb.value));

            const modelCheckboxes = desktopPanel.querySelectorAll('#model-filters input:checked');
            state.filters.models = new Set(Array.from(modelCheckboxes).map(cb => cb.value));
            
            applyFiltersAndRender();
            closeMobileFilter();
        });

        clearBtn.addEventListener('click', () => {
            desktopPanel.querySelector('#search-input').value = '';
            mobileFilterPanel.querySelector('#search-input').value = '';
            
            allPanels.forEach(p => {
                p.querySelectorAll('.filter-checkbox').forEach(cb => cb.checked = false);
            });

            updateModelFilter(desktopPanel);
            updateModelFilter(mobileFilterPanel);
            applyBtn.click();
        });

        brandFilters.addEventListener('change', () => {
            const selectedBrands = new Set(Array.from(panel.querySelectorAll('#brand-filters input:checked')).map(cb => cb.value));
            
            allPanels.forEach(p => {
                p.querySelectorAll('#brand-filters input').forEach(cb => {
                    cb.checked = selectedBrands.has(cb.value);
                });
                updateModelFilter(p);
            });
        });
    });
    
    if (videoGrid) {
        videoGrid.addEventListener('click', event => {
            const videoPlayBtn = event.target.closest('.video-play-btn');
            if (videoPlayBtn) {
                const videoSrc = videoPlayBtn.dataset.videoSrc;
                const motoId = parseInt(videoPlayBtn.dataset.motoId);
                const videoType = videoPlayBtn.dataset.videoType;
                const motoData = motorcycles.find(m => m.id === motoId);

                if (!motoData) return;
                
                const videoTitle = `${motoData.name} | ${testTypeTitles[videoType]}`;
                const videoData = { videoSrc, videoTitle, moto: motoData, videoType: videoType };

                if (videoSrc) {
                    showVideoPlayer(videoData);
                }
            }
        });
    }

    if (sortOptions) {
        sortOptions.addEventListener('change', () => {
            state.sort = sortOptions.value;
            applyFiltersAndRender();
        });
    }
}