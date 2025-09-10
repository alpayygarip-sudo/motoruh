import { motorcycles, brands, categoryData } from './data.js';
import { initCommonFeatures } from './common.js';
import { showDetails, showVideoPlayer } from './utils.js';

document.addEventListener('DOMContentLoaded', () => {
    sessionStorage.removeItem('findMyMotoAnswers');
    initCommonFeatures();

    const questionsWrapper = document.getElementById('questions-wrapper');
    const resultsSection = document.getElementById('results-section');
    const resultsGrid = document.getElementById('results-grid');
    const startOverBtn = document.getElementById('start-over-btn');
    const pageTitle = document.getElementById('page-title');
    const progressBarContainer = document.getElementById('progress-bar-container');
    const liveCountContainer = document.getElementById('live-results-count-container');
    const detailModal = document.getElementById('detail-modal');

    let userAnswers = JSON.parse(sessionStorage.getItem('findMyMotoAnswers')) || {};
    let currentActiveQuestionIndex = 0;

    const questions = [
        { id: 'mainCategory', question: 'Motosikleti ağırlıklı olarak nerede kullanacaksın?', options: [{ text: 'Şehir İçi & Asfalt', value: 'asphalt_oriented', icon: 'building-2' }, { text: 'Uzun Yol & Touring', value: 'touring_oriented', icon: 'route' }, { text: 'Arazi & Macera', value: 'versatile_offroad', icon: 'mountain-snow' }] },
        { id: 'ridingStyle', question: 'Genel olarak sürüş tarzın nasıl?', options: [{ text: 'Sakin ve Konforlu', value: 'calm_comfort', icon: 'sofa' }, { text: 'Sportif ve Performanslı', value: 'sporty_performance', icon: 'gauge-circle' }, { text: 'Hız ve Adrenalin Odaklı', value: 'speed_adrenaline', icon: 'rocket' }] },
        { id: 'engineDisplacement', question: 'Motor Hacmi beklentin nedir?', options: [{ text: 'Başlangıç (125-400cc)', value: '125_400cc', icon: 'battery-low' }, { text: 'Orta Seviye (400-750cc)', value: '400_750cc', icon: 'battery-medium' }, { text: 'Yüksek Hacim (750cc+)', value: '750_plus_cc', icon: 'battery-full' }] },
        { id: 'powerOutput', question: 'Ne kadar güce ihtiyacın var?', options: [{ text: 'Kontrol edilebilir (50 HP altı)', value: '0_50hp', icon: 'sliders-horizontal' }, { text: 'Dengeli (50-100 HP arası)', value: '50_100hp', icon: 'bar-chart-3' }, { text: 'Yüksek Performans (100 HP üstü)', value: '100_plus_hp', icon: 'chevrons-up' }] },
        { id: 'weightHandling', question: 'Motosikletin ağırlığı nasıl olmalı?', options: [{ text: 'Hafif ve Kıvrak (< 180 kg)', value: '0_180kg', icon: 'feather' }, { text: 'Dengeli (180-220 kg)', value: '180_220kg', icon: 'anchor' }, { text: 'Ağır ve Stabil (> 220 kg)', value: '220_plus_kg', icon: 'ship-wheel' }] },
        { id: 'absStatus', question: 'ABS Fren Sistemi önemli mi?', options: [{ text: 'Evet, kesinlikle olmalı', value: 'must_have_abs', icon: 'shield-check' }, { text: 'Hayır, fark etmez', value: 'no_abs_needed', icon: 'shield-x' }] },
        { id: 'experienceLevel', question: 'Motosiklet tecrüben hangi seviyede?', options: [{ text: 'Yeni Başladım (A2)', value: 'beginner', icon: 'baby' }, { text: 'Orta Seviye (Birkaç Yıl)', value: 'intermediate', icon: 'user' }, { text: 'Tecrübeliyim (Uzun Yıllar)', value: 'expert', icon: 'crown' }] },
        { id: 'torquePreference', question: 'Motor karakteri olarak neyi tercih edersin?', options: [{ text: 'Alt devirlerde canlılık (Tork)', value: 'torque_focused', icon: 'activity' }, { text: 'Üst devirlerde güç (Beygir)', value: 'hp_focused', icon: 'zap' }, { text: 'İkisi de dengeli olsun', value: 'balanced', icon: 'git-compare' }] },
        { id: 'slipperClutch', question: 'Gelişmiş debriyaj sistemi (Kaydırmalı Debriyaj) önemli mi?', options: [{ text: 'Evet, performansta fark yaratır', value: 'yes_slipper', icon: 'sparkles' }, { text: 'Hayır, standart olması yeterli', value: 'no_slipper', icon: 'disc' }] },
        { id: 'fuelEconomy', question: 'Yakıt ekonomisi senin için ne kadar önemli?', options: [{ text: 'Çok Önemli (Az yaksın)', value: 'very_important', icon: 'leaf' }, { text: 'Orta Derece Önemli', value: 'moderately_important', icon: 'fuel' }, { text: 'Önemli Değil (Performans öncelikli)', value: 'not_important', icon: 'plane-takeoff' }] },
    ];

    function renderProgressBar() {
        progressBarContainer.innerHTML = questions.map((q, index) => `<div class="progress-step cursor-pointer" data-step-index="${index}"><div class="progress-step-circle">${index + 1}</div><div class="progress-step-line"></div></div>`).join('');
    }

    function getFilteredMotos(answers) {
        let currentMotos = [...motorcycles];
        if (answers.mainCategory) {
            if (answers.mainCategory === 'asphalt_oriented') { currentMotos = currentMotos.filter(m => ['Naked', 'Racing', 'Scooter', 'Cruiser'].includes(m.category)); }
            else if (answers.mainCategory === 'touring_oriented') { currentMotos = currentMotos.filter(m => ['Cruiser', 'Enduro'].includes(m.category)); }
            else if (answers.mainCategory === 'versatile_offroad') { currentMotos = currentMotos.filter(m => m.category === 'Enduro'); }
        }
        if (answers.ridingStyle) {
            if (answers.ridingStyle === 'calm_comfort') { currentMotos = currentMotos.filter(m => ['Cruiser', 'Scooter'].includes(m.category) || (parseFloat(m.specs['Tork']) || 0) < 80); }
            else if (answers.ridingStyle === 'sporty_performance') { currentMotos = currentMotos.filter(m => ['Naked', 'Racing'].includes(m.category)); }
            else if (answers.ridingStyle === 'speed_adrenaline') { currentMotos = currentMotos.filter(m => m.category === 'Racing' || (parseFloat(m.specs['Beygir Gücü']) || 0) > 150); }
        }
        if (answers.engineDisplacement) { currentMotos = currentMotos.filter(m => { const cc = parseFloat(m.specs['Motor Hacmi']) || 0; if (answers.engineDisplacement === '125_400cc') return cc >= 125 && cc <= 400; if (answers.engineDisplacement === '400_750cc') return cc > 400 && cc <= 750; if (answers.engineDisplacement === '750_plus_cc') return cc > 750; return false; }); }
        if (answers.powerOutput) { currentMotos = currentMotos.filter(m => { const hp = parseFloat(m.specs['Beygir Gücü']) || 0; if (answers.powerOutput === '0_50hp') return hp <= 50; if (answers.powerOutput === '50_100hp') return hp > 50 && hp <= 100; if (answers.powerOutput === '100_plus_hp') return hp > 100; return false; }); }
        if (answers.weightHandling) { currentMotos = currentMotos.filter(m => { const w = parseFloat(m.specs['Ağırlık']) || 0; if (answers.weightHandling === '0_180kg') return w <= 180; if (answers.weightHandling === '180_220kg') return w > 180 && w <= 220; if (answers.weightHandling === '220_plus_kg') return w > 220; return false; }); }
        if (answers.absStatus) { currentMotos = currentMotos.filter(m => answers.absStatus === 'must_have_abs' ? (m.specs['ABS Durumu']==='Standart' || m.specs['ABS Durumu']==='Değiştirilebilir') : true); }
        if (answers.experienceLevel) {
            if (answers.experienceLevel === 'beginner') { currentMotos = currentMotos.filter(m => (parseFloat(m.specs['Beygir Gücü']) || 0) <= 75); }
            else if (answers.experienceLevel === 'intermediate') { currentMotos = currentMotos.filter(m => (parseFloat(m.specs['Beygir Gücü']) || 0) > 40 && (parseFloat(m.specs['Beygir Gücü']) || 0) <= 120); }
        }
        if (answers.torquePreference) {
            if (answers.torquePreference === 'torque_focused') { currentMotos = currentMotos.filter(m => (parseFloat(m.specs['Tork']) || 0) > 80); }
            else if (answers.torquePreference === 'hp_focused') { currentMotos = currentMotos.filter(m => (parseFloat(m.specs['Beygir Gücü']) || 0) > 100); }
        }
        if (answers.slipperClutch === 'yes_slipper') { currentMotos = currentMotos.filter(m => m.specs['Kaydırmalı Debriyaj'] === 'Var'); }
        if (answers.fuelEconomy) {
            if (answers.fuelEconomy === 'very_important') { currentMotos = currentMotos.filter(m => (parseFloat(m.specs['Yakıt Tüketimi']) || 99) <= 4.0); }
            else if (answers.fuelEconomy === 'moderately_important') { currentMotos = currentMotos.filter(m => (parseFloat(m.specs['Yakıt Tüketimi']) || 99) <= 5.5); }
        }
        return currentMotos;
    }
    
    function calculateMatchScore(moto, answers) {
        let score = 0;
        if (!answers || Object.keys(answers).length === 0) return 0;
        if (answers.mainCategory) {
            if (answers.mainCategory === 'asphalt_oriented' && ['Naked', 'Racing', 'Scooter', 'Cruiser'].includes(moto.category)) score++;
            if (answers.mainCategory === 'touring_oriented' && ['Cruiser', 'Enduro'].includes(moto.category)) score++;
            if (answers.mainCategory === 'versatile_offroad' && moto.category === 'Enduro') score++;
        }
        if (answers.ridingStyle) {
            if (answers.ridingStyle === 'calm_comfort' && (['Cruiser', 'Scooter'].includes(moto.category) || (parseFloat(moto.specs['Tork']) || 0) < 80)) score++;
            if (answers.ridingStyle === 'sporty_performance' && ['Naked', 'Racing'].includes(moto.category)) score++;
            if (answers.ridingStyle === 'speed_adrenaline' && (moto.category === 'Racing' || (parseFloat(moto.specs['Beygir Gücü']) || 0) > 150)) score++;
        }
        if (answers.experienceLevel === 'beginner' && (parseFloat(moto.specs['Beygir Gücü']) || 0) <= 75) { score++; }
        if (answers.weightHandling === '0_180kg' && (parseFloat(moto.specs['Ağırlık']) || 0) <= 180) { score++; }
        return score;
    }

    function generateRecommendationText(moto, answers) {
        let reasons = [];
        if (answers.ridingStyle === 'calm_comfort' && ['Cruiser', 'Scooter'].includes(moto.category)) { reasons.push('sakin ve konforlu sürüş tarzınıza uygun'); }
        if (answers.ridingStyle === 'sporty_performance' && ['Naked', 'Racing'].includes(moto.category)) { reasons.push('sportif sürüş beklentinizi karşılıyor'); }
        if (answers.weightHandling === '0_180kg' && (parseFloat(moto.specs['Ağırlık']) || 0) <= 180) { reasons.push('hafif ve kıvrak bir motosiklet olmasıyla öne çıkıyor'); }
        if (answers.experienceLevel === 'beginner' && (parseFloat(moto.specs['Beygir Gücü']) || 0) <= 75) { reasons.push('başlangıç seviyesi için kontrol edilebilir gücüyle ideal'); }
        if (reasons.length === 0) {
            if (Object.keys(answers).length > 2) { return `Genel kriterlerinize uyan dengeli bir model.`; }
            return 'Bu motosikletin özelliklerini keşfetmeye başlayın.'
        }
        return `Özellikle ${reasons.join(' ve ')} olması nedeniyle sizin için iyi bir seçim.`;
    }
    // MEVCUT renderAllQuestions FONKSİYONUNU SİLİP, BUNU EKLEYİN
// MEVCUT renderAllQuestions FONKSİYONUNU SİLİP, BUNU EKLEYİN
function renderAllQuestions() {
    questionsWrapper.innerHTML = questions.map((q, index) => {
        // TÜM SORULAR İÇİN STANDART SEÇENEK KUTULARINI KULLAN
        const optionsHTML = q.options.map(option => `
            <div class="option-box" data-value="${option.value}">
                <i data-lucide="${option.icon}" class="option-icon"></i>
                <span>${option.text}</span>
            </div>
        `).join('');

        return `
            <div class="question-card hidden" data-question-index="${index}"> 
                ${index > 0 ? `<button type="button" class="back-question-btn"><i data-lucide="arrow-left"></i></button>` : ''} 
                <div class="question-header">${q.question}</div>
                <div class="options-container">
                    ${optionsHTML}
                </div>
            </div>
        `;
    }).join('');
}

    function updateLiveResultCount() {
        const count = getFilteredMotos(userAnswers).length;
        if(liveCountContainer){
            liveCountContainer.innerHTML = `<p>Mevcut seçimlerinize göre <span class="font-bold text-orange-400">${count}</span> motosiklet bulundu.</p>`;
            liveCountContainer.classList.add('visible');
        }
    }
    
    function activateQuestion(index, direction = 'forward') {
        if (index < 0 || index >= questions.length) return;
        resultsSection.classList.add('hidden');
        questionsWrapper.classList.remove('hidden');
        if (liveCountContainer) liveCountContainer.classList.remove('hidden');
        pageTitle.textContent = 'Size En Uygun Motosikleti Bulun!';
        const progressSteps = progressBarContainer.querySelectorAll('.progress-step');
        progressSteps.forEach((step, stepIndex) => {
            step.classList.remove('active', 'completed');
            if (stepIndex < index) {
                step.classList.add('completed');
            }
            if (stepIndex === index) {
                step.classList.add('active');
            }
        });
        const currentCard = questionsWrapper.querySelector(`.question-card[data-question-index="${currentActiveQuestionIndex}"]`);
        const newCard = questionsWrapper.querySelector(`.question-card[data-question-index="${index}"]`);
        if (currentCard && newCard && currentCard !== newCard) {
            const outClass = direction === 'forward' ? 'animate-slide-out-left' : 'animate-slide-out-right';
            const inClass = direction === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left';
            currentCard.classList.add(outClass);
            newCard.classList.remove('hidden');
            newCard.classList.add(inClass);
            setTimeout(() => {
                currentCard.classList.add('hidden');
                currentCard.classList.remove(outClass);
                newCard.classList.remove(inClass);
            }, 500);
        } else if (newCard) {
            newCard.classList.remove('hidden');
            newCard.classList.add('animate-scale-in');
            setTimeout(() => {
                newCard.classList.remove('animate-scale-in');
            }, 500);
        }
        currentActiveQuestionIndex = index;
        if(newCard) {
            const questionId = questions[index].id;
            const previousAnswer = userAnswers[questionId];
            if (previousAnswer) {
                const selectedBox = newCard.querySelector(`.option-box[data-value="${previousAnswer}"]`);
                if (selectedBox) selectedBox.classList.add('selected');
            }
            updateOptionStates(newCard);
        }
        lucide.createIcons();
    }
    
    function updateOptionStates(questionCard) {
        const questionIndex = parseInt(questionCard.dataset.questionIndex);
        const questionId = questions[questionIndex].id;
        const optionBoxes = questionCard.querySelectorAll('.option-box');
        optionBoxes.forEach(box => {
            const tempAnswers = { ...userAnswers, [questionId]: box.dataset.value };
            const potentialResults = getFilteredMotos(tempAnswers);
            box.classList.toggle('disabled', potentialResults.length === 0);
        });
    }

    function showResults() {
        resultsSection.classList.remove('hidden');
        questionsWrapper.classList.add('hidden');
        if(liveCountContainer) liveCountContainer.classList.add('hidden');
        pageTitle.textContent = 'Sizin İçin Önerilen Motosikletler';
        let filteredMotos = getFilteredMotos(userAnswers);
        if (filteredMotos.length > 0) {
            filteredMotos.forEach(moto => moto.score = calculateMatchScore(moto, userAnswers));
            filteredMotos.sort((a, b) => b.score - a.score);
            const bestScore = filteredMotos[0].score;
            resultsGrid.innerHTML = filteredMotos.map(moto => {
                const isBestMatch = moto.score === bestScore && bestScore > 0;
                const recommendationText = generateRecommendationText(moto, userAnswers);
                return `
                <div class="moto-card ${isBestMatch ? 'best-match' : ''}" data-id="${moto.id}">
                    ${isBestMatch ? '<div class="best-match-badge"><i data-lucide="star"></i> En İyi Eşleşme</div>' : ''}
                    <div class="moto-card__image-wrapper">
                        <img src="${moto.image}" onerror="this.onerror=null;this.src='https://placehold.co/600x400/111/FFF?text=${moto.imagePlaceholder || moto.name}';" class="moto-card__image">
                        <div class="moto-card__badge">${moto.brand}</div>
                    </div>
                    <div class="moto-card__details">
                        <h3 class="moto-card__title" title="${moto.name}">${moto.name}</h3>
                        <p class="moto-card__subtitle">${moto.category}</p>
                        <p class="recommendation-text">${recommendationText}</p>
                        <div class="moto-card__specs">
                            <div class="moto-card__spec-item" title="Beygir Gücü"><i data-lucide="gauge"></i><span>${moto.specs['Beygir Gücü'] || 'N/A'}</span></div>
                            <div class="moto-card__spec-item" title="Tork"><i data-lucide="zap"></i><span>${moto.specs['Tork'] || 'N/A'}</span></div>
                            <div class="moto-card__spec-item" title="Ağırlık"><i data-lucide="weight"></i><span>${moto.specs['Ağırlık'] || 'N/A'}</span></div>
                        </div>
                    </div>
                </div>`;
            }).join('');
        } else {
            resultsGrid.innerHTML = `<div class="col-span-full text-center py-10 text-gray-400 text-xl bg-slate-800 rounded-lg"><i data-lucide="info" class="w-16 h-16 mx-auto text-gray-400 mb-4"></i><p>Üzgünüz, kriterlerinize uygun motosiklet bulunamadı.</p></div>`;
        }
        lucide.createIcons();
    }

    function setupEventListeners() {
        questionsWrapper.addEventListener('click', (event) => {
            const optionBox = event.target.closest('.option-box');
            if (optionBox) {
                handleOptionBoxClick(optionBox);
                return;
            }
            const backButton = event.target.closest('.back-question-btn');
            if (backButton) {
                const questionIndex = parseInt(backButton.closest('.question-card').dataset.questionIndex);
                if (questionIndex > 0) activateQuestion(questionIndex - 1, 'backward');
            }
        });
        startOverBtn.addEventListener('click', () => {
            userAnswers = {};
            sessionStorage.removeItem('findMyMotoAnswers');
            activateQuestion(0);
            updateLiveResultCount();
        });
        progressBarContainer.addEventListener('click', (e) => {
            const step = e.target.closest('.progress-step');
            if (!step) return;
            const targetIndex = parseInt(step.dataset.stepIndex);
            const isCompleted = step.classList.contains('completed');
            if (targetIndex === currentActiveQuestionIndex || isCompleted) {
                const direction = targetIndex > currentActiveQuestionIndex ? 'forward' : 'backward';
                activateQuestion(targetIndex, direction);
            } else {
                step.classList.add('shake');
                setTimeout(() => step.classList.remove('shake'), 600);
            }
        });
        resultsGrid.addEventListener('click', (e) => {
            const motoCard = e.target.closest('.moto-card');
            if (motoCard) {
                const motoId = parseInt(motoCard.dataset.id);
                showDetails(motorcycles, motoId);
            }
        });
        if (detailModal) {
            detailModal.addEventListener('click', (e) => {
                const videoThumbnail = e.target.closest('.video-thumbnail-wrapper');
                if (videoThumbnail) {
                    const motoId = parseInt(videoThumbnail.dataset.motoId);
                    const moto = motorcycles.find(m => m.id === motoId);
                    if (moto) {
                        const videoData = {
                            videoSrc: videoThumbnail.dataset.videoSrc,
                            videoTitle: videoThumbnail.dataset.videoTitle,
                            moto: moto
                        };
                        showVideoPlayer(videoData);
                    }
                }
            });
        }
    }
// YUKARIDAKİ FONKSİYONU BU YENİ HALİYLE DEĞİŞTİRİN
function handleOptionBoxClick(optionBox) {
    if (optionBox.classList.contains('disabled')) return;
    const questionCard = optionBox.closest('.question-card');
    const questionIndex = parseInt(questionCard.dataset.questionIndex);
    const questionId = questions[questionIndex].id;
    const value = optionBox.dataset.value;
    questionCard.querySelectorAll('.option-box').forEach(box => box.classList.remove('selected'));
    optionBox.classList.add('selected');
    userAnswers[questionId] = value;
    sessionStorage.setItem('findMyMotoAnswers', JSON.stringify(userAnswers));
    updateLiveResultCount();
    if (questionIndex < questions.length - 1) {
        // GECİKME KALDIRILDI, ANİMASYON HEMEN BAŞLAYACAK
        activateQuestion(questionIndex + 1, 'forward');
    } else {
        // Sonuç ekranına geçişte küçük bir bekleme kalabilir, bu estetik durur.
        setTimeout(() => showResults(), 300);
    }
}

    renderProgressBar();
    renderAllQuestions();
    setupEventListeners();
    activateQuestion(currentActiveQuestionIndex);
    updateLiveResultCount();
});