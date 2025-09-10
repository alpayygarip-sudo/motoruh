import { brands } from './data.js';
import { services as initialServices, cities } from './service-data.js';
import { initCommonFeatures } from './common.js';

document.addEventListener('DOMContentLoaded', () => {
    initCommonFeatures();

    // --- ELEMENT SEÇİCİLERİ ---
    const brandSelectContainer = document.getElementById('brand-select-container');
    const brandSelectButton = document.getElementById('brand-select-button');
    const brandSelectText = document.getElementById('brand-select-text');
    const brandLogoDropdown = document.getElementById('brand-logo-dropdown');
    const brandLogoGrid = document.getElementById('brand-logo-grid');
    const citySelect = document.getElementById('city-select');
    const districtSelect = document.getElementById('district-select');
    const searchBtn = document.getElementById('search-service-btn');
    const resultsContainer = document.getElementById('service-results');
    
    // Modal Elemanları
    const showSuggestionModalBtn = document.getElementById('show-suggestion-modal-btn');
    const suggestionModal = document.getElementById('suggestion-modal');
    const closeSuggestionModalBtn = document.getElementById('close-suggestion-modal-btn');
    const suggestionForm = document.getElementById('suggestion-form');
    const suggestCitySelect = document.getElementById('suggest-city');

    let allServices = [];
    let selectedBrand = null;

    // --- VERİ YÖNETİMİ ---
    function setupServices() {
        const userAddedServices = JSON.parse(localStorage.getItem('userAddedServices')) || [];
        const serviceNames = new Set(initialServices.map(s => s.name));
        const uniqueUserAdded = userAddedServices.filter(s => !serviceNames.has(s.name));
        allServices = [...initialServices, ...uniqueUserAdded];
    }

    // --- MODAL YÖNETİMİ ---
    function openSuggestionModal() { suggestionModal.classList.remove('hidden'); suggestionModal.classList.add('flex'); }
    function closeSuggestionModal() { suggestionModal.classList.add('hidden'); suggestionModal.classList.remove('flex'); }

    // service-locator.js içinde sadece bu fonksiyonu değiştirin

// service-locator.js içinde sadece bu fonksiyonu değiştirin

function handleServiceSuggestion(e) {
    e.preventDefault();
    const newService = {
        // ... (mevcut kod aynı kalıyor)
        brand: "Çoklu Marka",
        city: suggestionForm.querySelector('#suggest-city').value,
        district: suggestionForm.querySelector('#suggest-district').value,
        name: suggestionForm.querySelector('#suggest-name').value,
        address: suggestionForm.querySelector('#suggest-address').value,
        phone: suggestionForm.querySelector('#suggest-phone').value,
        type: suggestionForm.querySelector('#suggest-type').value,
    };

    const pendingServices = JSON.parse(localStorage.getItem('pendingServices')) || [];
    pendingServices.push(newService);
    localStorage.setItem('pendingServices', JSON.stringify(pendingServices));

    // YENİ: Aktiviteyi logla
    if (window.logActivity) {
        window.logActivity('service', `'${newService.name}' için yeni bir servis önerisi yapıldı.`, { serviceName: newService.name });
    }

    alert('Öneriniz onay için yöneticiye gönderildi. Teşekkürler!');
    suggestionForm.reset();
    closeSuggestionModal();
}
    
    // --- ARAYÜZ OLUŞTURMA ---
    function populateCities(selectElement) {
        const majorCities = ["İstanbul", "Ankara", "İzmir", "Bursa"];
        const otherCities = Object.keys(cities).filter(city => !majorCities.includes(city)).sort();
        const sortedCities = [...majorCities, ...otherCities];
        sortedCities.forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            selectElement.appendChild(option.cloneNode(true));
        });
    }

    function renderResults(results) {
        resultsContainer.innerHTML = '';
        if (results.length === 0) {
    resultsContainer.innerHTML = `
        <div class="text-center py-16">
            <i data-lucide="wrench" class="w-16 h-16 mx-auto text-slate-600 mb-4"></i>
            <h4 class="text-xl font-bold text-white">Aradığınız Kriterlere Uygun Servis Bulunamadı</h4>
            <p class="text-gray-400 mt-2">Farklı bir il veya marka seçmeyi deneyin ya da bildiğiniz bir servisi ekleyerek topluluğa yardımcı olun.</p>
            <button id="suggest-service-from-empty-state" class="btn btn-secondary mt-6">Yeni Servis Öner</button>
        </div>
    `;
    lucide.createIcons(); // Yeni ikonu render etmek için
    // Yeni eklenen butona işlevsellik kazandıralım
    document.getElementById('suggest-service-from-empty-state').addEventListener('click', openSuggestionModal);
    return;
}
        const resultsHTML = results.map(service => {
            const badgeClass = service.type === 'Yetkili Servis' ? 'badge-authorized' : 'badge-private';
            const mapQuery = encodeURIComponent(`${service.name}, ${service.address}`);
            const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
            return `
            <div class="bg-slate-800 rounded-lg overflow-hidden shadow-lg mb-6 grid grid-cols-1 md:grid-cols-3 animate-slide-in-top">
                <div class="p-6 md:col-span-2 flex flex-col">
                    <div>
                        <h3 class="text-2xl font-bold text-orange-500">${service.name}</h3>
                        <p class="text-gray-300 mt-2 text-lg">${service.address}</p>
                        <p class="font-semibold text-white mt-4 text-lg">Telefon: ${service.phone || 'Belirtilmemiş'}</p>
                        <p class="text-sm text-gray-400 mt-4">Marka: ${service.brand} / Konum: ${service.district}, ${service.city}</p>
                    </div>
                    <div class="mt-auto pt-4">
                        <span class="service-type-badge ${badgeClass}">${service.type}</span>
                    </div>
                </div>
                <div class="md:col-span-1 h-64 md:h-full bg-gray-700">
                    <iframe src="${mapEmbedUrl}" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </div>`;
        }).join('');
        resultsContainer.innerHTML = resultsHTML;
        lucide.createIcons();
    }

    // --- OLAY DİNLEYİCİLERİ ---
    brands.forEach(brand => {
        const card = document.createElement('div');
        card.className = 'service-brand-card';
        card.dataset.brandName = brand.name;
        card.title = brand.name;
        card.innerHTML = `<img src="${brand.logo}" alt="${brand.name} Logo">`;
        brandLogoGrid.appendChild(card);
    });

    brandLogoGrid.addEventListener('click', (e) => {
        const selectedCard = e.target.closest('.service-brand-card');
        if (!selectedCard) return;
        brandLogoGrid.querySelectorAll('.service-brand-card').forEach(card => card.classList.remove('selected-brand'));
        selectedCard.classList.add('selected-brand');
        selectedBrand = selectedCard.dataset.brandName;
        brandSelectText.textContent = selectedBrand;
        citySelect.disabled = false;
        brandLogoDropdown.classList.add('hidden');
        brandSelectButton.classList.remove('open');
    });
    
    document.addEventListener('click', (e) => {
        const isClickInside = brandSelectContainer.contains(e.target);
        if (isClickInside) {
            if (e.target.closest('#brand-select-button')) {
                 brandLogoDropdown.classList.toggle('hidden');
                 brandSelectButton.classList.toggle('open');
            }
        } else {
            brandLogoDropdown.classList.add('hidden');
            brandSelectButton.classList.remove('open');
        }
    });

    citySelect.addEventListener('change', () => {
        const selectedCity = citySelect.value;
        districtSelect.innerHTML = '<option value="">-- İlçe Seçiniz --</option>';
        if (selectedCity) {
            districtSelect.disabled = false;
            const allOption = document.createElement('option');
            allOption.value = 'Fark Etmez';
            allOption.textContent = 'Fark Etmez';
            districtSelect.appendChild(allOption);
            const districts = cities[selectedCity] || [];
            districts.sort().forEach(district => {
                const option = document.createElement('option');
                option.value = district;
                option.textContent = district;
                districtSelect.appendChild(option);
            });
        } else {
            districtSelect.disabled = true;
        }
    });

    searchBtn.addEventListener('click', () => {
    if (!selectedBrand) { showNotification('Lütfen bir marka seçiniz!', 'error'); return; }
    if (!citySelect.value) { showNotification('Lütfen bir il seçiniz!', 'error'); return; }

    // 1. Arama başlar başlamaz iskelet yapıyı göster
    const skeletonCardHTML = `
        <div class="bg-slate-800 rounded-lg overflow-hidden shadow-lg mb-6 grid grid-cols-1 md:grid-cols-3">
            <div class="p-6 md:col-span-2 flex flex-col">
                <div>
                    <div class="skeleton w-3/4 mb-4" style="height: 2rem;"></div>
                    <div class="skeleton w-full mb-2" style="height: 1em;"></div>
                    <div class="skeleton w-5/6" style="height: 1em;"></div>
                    <div class="skeleton w-1/2 mt-4" style="height: 1.25em;"></div>
                </div>
                <div class="mt-auto pt-4">
                    <div class="skeleton" style="width: 120px; height: 24px; border-radius: 9999px;"></div>
                </div>
            </div>
            <div class="md:col-span-1 h-64 md:h-full skeleton"></div>
        </div>`;
    resultsContainer.innerHTML = skeletonCardHTML.repeat(3); // 3 tane iskelet kartı göster

    // 2. Arama ve sonuçları gösterme işlemini küçük bir gecikmeyle yap
    // Bu, tarayıcının iskelet yapıyı çizmesine zaman tanır ve daha akıcı bir his verir.
    setTimeout(() => {
        const selectedCity = citySelect.value;
        const selectedDistrict = districtSelect.value;

        let filteredServices = allServices.filter(service => {
            const brandMatch = service.brand === selectedBrand || service.brand === "Çoklu Marka";
            const cityMatch = service.city === selectedCity;
            const districtMatch = !selectedDistrict || selectedDistrict === 'Fark Etmez' || service.district === selectedDistrict;
            return brandMatch && cityMatch && districtMatch;
        });
        renderResults(filteredServices);
    }, 500); // Yarım saniye sonra sonuçları göster
});
    showSuggestionModalBtn.addEventListener('click', openSuggestionModal);
    closeSuggestionModalBtn.addEventListener('click', closeSuggestionModal);
    suggestionModal.addEventListener('click', (e) => { if (e.target === suggestionModal) closeSuggestionModal(); });
    suggestionForm.addEventListener('submit', handleServiceSuggestion);

    // --- BAŞLATMA ---
    setupServices();
    populateCities(citySelect);
    populateCities(suggestCitySelect); // Modal'daki il listesini de doldur
});