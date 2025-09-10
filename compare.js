import { initCommonFeatures } from './common.js'; 
import { motorcycles, brands, specExplanations } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    initCommonFeatures();

    // Ana Sayfa Elementleri
    const comparisonCardsContainer = document.getElementById('comparison-cards');
    const tableContainer = document.getElementById('comparison-table-container');
    const tableHeader = document.getElementById('table-header');
    const tableBody = document.getElementById('table-body');
    const emptyStateContainer = document.getElementById('empty-state');
    const mainContent = document.querySelector('main');
    const addMotoPlaceholder = document.getElementById('add-moto-placeholder');
    // YENİ: Ana "Motosiklet Ekle" butonu
    const addMotoMainBtn = document.getElementById('add-moto-main-btn');

    // Modal Pencere Elementleri
    const addMotoModal = document.getElementById('add-moto-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalBrandSelect = document.getElementById('modal-brand-select');
    const modalModelSelect = document.getElementById('modal-model-select');
    const addToCompareBtn = document.getElementById('add-to-compare-btn');

    let comparisonList = JSON.parse(localStorage.getItem('comparisonList')) || [];

    if (comparisonList.length === 0) {
        mainContent.classList.add('hidden');
        emptyStateContainer.classList.remove('hidden');
        lucide.createIcons();
        return;
    }

    renderPage();

    function renderPage() {
        renderComparisonCards();
        renderAddCard(); // Bu fonksiyon şimdi sadece "add-moto-placeholder" içindeki kartı yönetecek
        toggleMainAddButton(); // YENİ: Ana butonu yöneten fonksiyon
        renderComparisonTable();
        setupModal();
        lucide.createIcons();
    }
    
    function renderComparisonCards() {
        comparisonCardsContainer.innerHTML = comparisonList.map((moto, index) => `
            <div class="compare-card" style="animation-delay: ${index * 100}ms">
                <img src="${moto.image}" alt="${moto.name}" class="compare-card__image">
                <div class="compare-card__content">
                    <p class="compare-card__brand">${moto.brand}</p>
                    <h3 class="compare-card__name">${moto.name}</h3>
                    <button class="compare-card__remove-btn" data-id="${moto.id}">
                        <i data-lucide="x-circle" class="inline w-4 h-4 mr-1"></i>Kaldır
                    </button>
                </div>
            </div>
        `).join('');
        
        document.querySelectorAll('.compare-card__remove-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const motoIdToRemove = parseInt(e.currentTarget.dataset.id);
                comparisonList = comparisonList.filter(moto => moto.id !== motoIdToRemove);
                localStorage.setItem('comparisonList', JSON.stringify(comparisonList));
                window.location.reload();
            });
        });
    }

    // GÜNCELLEME: Bu fonksiyon sadece `comparison-cards` içindeki "Motosiklet Ekle" kartını yönetecek.
    function renderAddCard() {
        const addMotoPlaceholderElement = document.getElementById('add-moto-placeholder');
        if (!addMotoPlaceholderElement) { // Güvenlik kontrolü
            return;
        }

        // Eğer 4'ten az motosiklet varsa ve placeholder'a ek kart eklenecekse
        if (comparisonList.length < 4) {
            addMotoPlaceholderElement.innerHTML = `
                <div id="add-moto-card" class="add-moto-card" style="animation-delay: ${comparisonList.length * 100}ms">
                    <i data-lucide="plus-circle" class="w-16 h-16"></i>
                    <p>Motosiklet Ekle</p>
                </div>
            `;
            document.getElementById('add-moto-card').addEventListener('click', () => {
                showModal();
            });
        } else {
            addMotoPlaceholderElement.innerHTML = ''; // Liste doluysa kartı kaldır
        }
    }

    // YENİ FONKSİYON: Sayfa genelindeki "Motosiklet Ekle" butonunun görünürlüğünü kontrol eder.
    function toggleMainAddButton() {
        if (!addMotoMainBtn) return; // Güvenlik kontrolü

        if (comparisonList.length > 0 && comparisonList.length < 4) {
            addMotoMainBtn.classList.remove('hidden');
            addMotoMainBtn.addEventListener('click', showModal); // Butona tıklama eventi ekle
        } else {
            addMotoMainBtn.classList.add('hidden');
            addMotoMainBtn.removeEventListener('click', showModal); // Buton gizliyse eventi kaldır
        }
    }

    function renderComparisonTable() {
        if (comparisonList.length < 2) {
            tableContainer.classList.add('hidden');
            return;
        }
        tableContainer.classList.remove('hidden');

        const allSpecKeys = new Set();
        comparisonList.forEach(moto => Object.keys(moto.specs).forEach(key => allSpecKeys.add(key)));
        const specKeys = Array.from(allSpecKeys);

        let headerHTML = '<tr><th class="w-1/5">Özellik</th>';
        comparisonList.forEach(moto => headerHTML += `<th class="text-center">${moto.name}</th>`);
        headerHTML += '</tr>';
        tableHeader.innerHTML = headerHTML;

        let bodyHTML = specKeys.map(key => {
            let row = `<tr><td>${key}</td>`;

            const values = comparisonList.map(moto => {
                const value = moto.specs[key] || '-';
                const numericValue = parseFloat(String(value).replace(',', '.'));
                return { text: value, value: isNaN(numericValue) ? null : numericValue };
            });

            const numericValuesOnly = values.map(v => v.value).filter(v => v !== null);

            let winnerIndex = -1;
            if (numericValuesOnly.length > 0) {
                if (key === 'Ağırlık' || key === 'Yakıt Tüketimi') {
                    const minVal = Math.min(...numericValuesOnly);
                    winnerIndex = values.findIndex(v => v.value === minVal);
                } 
                else {
                    const maxVal = Math.max(...numericValuesOnly);
                    winnerIndex = values.findIndex(v => v.value === maxVal);
                }
            }
            
            values.forEach((val, index) => {
                row += `<td class="${index === winnerIndex ? 'winner' : ''}">${val.text}</td>`;
            });

            row += `</tr>`;
            return row;
        }).join('');
        tableBody.innerHTML = bodyHTML;
    }

    function setupModal() {
        closeModalBtn.addEventListener('click', hideModal);
        addMotoModal.addEventListener('click', (e) => {
            if (e.target === addMotoModal) hideModal();
        });

        // Marka ve Model seçimi için modalın ilk dolumunu yap
        fillBrandSelect();

        modalBrandSelect.addEventListener('change', () => {
            fillModelSelect(modalBrandSelect.value);
            modalModelSelect.disabled = false;
            addToCompareBtn.disabled = true;
        });

        modalModelSelect.addEventListener('change', () => {
            addToCompareBtn.disabled = false;
        });

        addToCompareBtn.addEventListener('click', () => {
            const modelIdToAdd = parseInt(modalModelSelect.value);
            if (!modelIdToAdd) return;

            const motoToAdd = motorcycles.find(m => m.id === modelIdToAdd);
            if (motoToAdd && comparisonList.length < 4) {
                comparisonList.push(motoToAdd);
                localStorage.setItem('comparisonList', JSON.stringify(comparisonList));
                window.location.reload();
            }
        });
    }

    // Modal'ı gösterme fonksiyonu
    function showModal() {
        addMotoModal.classList.remove('hidden');
        addMotoModal.classList.add('flex');
        setTimeout(() => addMotoModal.classList.add('visible'), 10);
        // Modal her açıldığında seçim alanlarını sıfırla
        modalBrandSelect.value = "Marka Seçin...";
        modalModelSelect.innerHTML = '<option selected disabled>Model Seçin...</option>';
        modalModelSelect.disabled = true;
        addToCompareBtn.disabled = true;
        fillBrandSelect(); // Markaları yeniden doldur
    }

    function hideModal() {
        addMotoModal.classList.remove('visible');
        setTimeout(() => {
            addMotoModal.classList.add('hidden');
            addMotoModal.classList.remove('flex');
        }, 300);
    }

    function fillBrandSelect() {
        modalBrandSelect.innerHTML = '<option selected disabled>Marka Seçin...</option>';
        // Mevcut karşılaştırma listesindeki motosikletlerin markalarını filtrele
        const availableBrands = brands.filter(brand => {
            return motorcycles.some(moto => moto.brand === brand.name && !comparisonList.some(compMoto => compMoto.id === moto.id));
        });
        availableBrands.forEach(brand => modalBrandSelect.add(new Option(brand.name, brand.name)));
    }

    function fillModelSelect(selectedBrand) {
        const currentIds = comparisonList.map(m => m.id);
        const availableModels = motorcycles.filter(m => m.brand === selectedBrand && !currentIds.includes(m.id));

        modalModelSelect.innerHTML = '<option selected disabled>Model Seçin...</option>';
        availableModels.forEach(moto => modalModelSelect.add(new Option(moto.name, moto.id)));
    }
    
    lucide.createIcons();
});