import { motorcycles, brands } from './data.js';
import { initCommonFeatures } from './common.js';

document.addEventListener('DOMContentLoaded', () => {
    initCommonFeatures();

    const brandSelect = document.getElementById('brand-select');
    const modelSelect = document.getElementById('model-select');
    const kmInput = document.getElementById('km-input');
    const resultsWrapper = document.getElementById('results-wrapper');
    const summaryCardsContainer = document.getElementById('summary-cards-container');
    const detailedAnalysisContainer = document.getElementById('detailed-analysis-container');
    const chainLubeInfo = document.getElementById('chain-lube-info');

    let selectedMoto = null;

    function debounce(func, delay = 300) {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                func.apply(this, args);
            }, delay);
        };
    }

    const availableBrands = [...new Set(motorcycles.filter(m => m.maintenance).map(m => m.brand))].sort();
    brandSelect.innerHTML = '<option selected disabled>Marka Seçin...</option>';
    availableBrands.forEach(brandName => {
        const option = new Option(brandName, brandName);
        brandSelect.appendChild(option);
    });

    brandSelect.addEventListener('change', () => {
        const selectedBrand = brandSelect.value;
        modelSelect.innerHTML = '<option selected disabled>Model Seçin...</option>';
        const filteredModels = motorcycles.filter(moto => moto.brand === selectedBrand && moto.maintenance);
        
        filteredModels.forEach(moto => {
            const option = new Option(moto.name, moto.id);
            modelSelect.appendChild(option);
        });
        
        modelSelect.disabled = false;
        kmInput.disabled = true;
        kmInput.value = '';
        resultsWrapper.classList.add('hidden');
    });

    modelSelect.addEventListener('change', () => {
        const selectedModelId = parseInt(modelSelect.value);
        selectedMoto = motorcycles.find(m => m.id === selectedModelId);
        kmInput.disabled = false;
        resultsWrapper.classList.add('hidden');
    });

    kmInput.addEventListener('input', debounce(handleCalculation, 300));

    function handleCalculation() {
        const currentKm = parseInt(String(kmInput.value).replace(/\D/g, ''));

        if (!selectedMoto || isNaN(currentKm) || currentKm < 0) {
            resultsWrapper.classList.add('hidden');
            return;
        }

        const maintenanceHistory = calculateMaintenanceHistory(selectedMoto, currentKm);
        displaySummary(maintenanceHistory, currentKm);
        displayDetailedAnalysis(selectedMoto, maintenanceHistory);
        
        // Zincirli bir motorsa bilgi kutusunu göster
        if (selectedMoto.category !== 'Scooter') {
            displayChainLubeInfo();
        } else {
            chainLubeInfo.classList.add('hidden');
        }

        resultsWrapper.classList.remove('hidden');
        resultsWrapper.classList.add('visible');
    }

    function calculateMaintenanceHistory(moto, currentKm) {
        let totalCost = 0;
        let tasksToDo = 0;
        const laborCostPerHour = moto.maintenance.baseLaborCostPerHour;
        const allMaintenance = [];

        for (const category in moto.maintenance.maintenanceCategories) {
            for (const kmKey in moto.maintenance.maintenanceCategories[category]) {
                if (parseInt(kmKey) <= currentKm) {
                    allMaintenance.push({
                        km: parseInt(kmKey),
                        category: category,
                        details: moto.maintenance.maintenanceCategories[category][kmKey]
                    });
                }
            }
        }
        allMaintenance.sort((a,b) => a.km - b.km);
        
        tasksToDo = allMaintenance.length;

        allMaintenance.forEach(task => {
            let taskCost = 0;
            task.details.parts.forEach(part => taskCost += part.cost);
            task.details.labor.forEach(job => taskCost += job.hours * laborCostPerHour);
            totalCost += taskCost;
        });

        return { allMaintenance, totalCost, tasksToDo };
    }
    // hesaplayici.js dosyasındaki SADECE displaySummary fonksiyonunu güncelleyin

function displaySummary(history, currentKm) {
    summaryCardsContainer.innerHTML = `
        <div class="summary-card current-km">
            <div>
                <p>Mevcut Kilometre</p>
                <h3>${currentKm.toLocaleString('tr-TR')} km</h3>
            </div>
        </div>
        <div class="summary-card total-cost">
            <div>
                <p>Toplam Bakım Maliyeti</p>
                <h3>₺${Math.round(history.totalCost).toLocaleString('tr-TR')}</h3>
            </div>
        </div>
        <div class="summary-card tasks-todo">
            <div>
                <p>Yapılması Gereken Bakım</p>
                <h3 id="tasks-to-do-counter">${history.tasksToDo} Adet</h3>
            </div>
        </div>
    `;
}
    
    function displayChainLubeInfo() {
        chainLubeInfo.innerHTML = `
            <div class="info-box">
                <i data-lucide="info" class="w-6 h-6"></i>
                <p class="text-sm">Unutmayın: Zincirinizi her 500-700 km'de bir veya her yağmurlu sürüş sonrası temizleyip yağlamanız, ömrünü uzatacaktır.</p>
            </div>
        `;
        chainLubeInfo.classList.remove('hidden');
        lucide.createIcons();
    }

    function displayDetailedAnalysis(moto, history) {
        const groupedByCategory = history.allMaintenance.reduce((acc, task) => {
            if (!acc[task.category]) {
                acc[task.category] = [];
            }
            acc[task.category].push(task);
            return acc;
        }, {});

        const accordionHTML = Object.entries(groupedByCategory).map(([category, tasks], index) => {
            const tasksHTML = tasks.map(task => {
                 let totalPartsCost = 0;
                 task.details.parts.forEach(p => totalPartsCost += p.cost);
                 const partsHTML = task.details.parts.map(part => `
                    <li class="flex justify-between text-sm">
                        <a href="${part.searchLink || '#'}" target="_blank" title="${part.name} için internette ara">
                            - ${part.name} <i data-lucide="search" class="inline w-3 h-3 ml-1"></i>
                        </a>
                        <span>~${part.cost.toLocaleString('tr-TR')} TL</span>
                    </li>
                 `).join('');

                return `
                    <div class="service-item">
                        <h4 class="font-bold text-white">${task.km.toLocaleString('tr-TR')} km - ${task.details.name}</h4>
                        <ul class="mt-2 pl-4 text-slate-300 space-y-1">${partsHTML}</ul>
                    </div>
                `;
            }).join('');

            return `
                <div class="accordion-item">
                    <div class="accordion-header" data-index="${index}">
                        <h3>${category} (${tasks.length} Bakım)</h3>
                        <i data-lucide="chevron-down" class="icon"></i>
                    </div>
                    <div class="accordion-content" id="content-${index}">
                        ${tasksHTML}
                    </div>
                </div>
            `;
        }).join('');
        
        detailedAnalysisContainer.innerHTML = accordionHTML;
        lucide.createIcons();
        attachAccordionListeners();
    }

    function attachAccordionListeners() {
        const headers = document.querySelectorAll(".accordion-header");
        headers.forEach(header => {
            header.addEventListener("click", () => {
                const item = header.parentElement;
                const content = document.getElementById(`content-${header.dataset.index}`);
                
                if (item.classList.contains("open")) {
                    item.classList.remove("open");
                    content.style.maxHeight = null;
                } else {
                    // İsteğe bağlı: diğer açık olanları kapat
                    // headers.forEach(h => {
                    //     h.parentElement.classList.remove('open');
                    //     document.getElementById(`content-${h.dataset.index}`).style.maxHeight = null;
                    // });
                    
                    item.classList.add("open");
                    content.style.maxHeight = content.scrollHeight + "px";
                }
            });
        });
    }
});