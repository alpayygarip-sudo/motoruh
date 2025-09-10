import { initCommonFeatures } from './common.js';
import { brands, motorcycles, rankSystem } from './data.js';
import { calculateUserStats, calculateUserRank } from './utils.js';

let isEditMode = false;
let editingMotoId = null;
let newMotoImages = [];

document.addEventListener('DOMContentLoaded', () => {
    initCommonFeatures();
    initializeProfilePage();
});

function getUserIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    return id ? parseInt(id, 10) : null;
}

function getLoggedInUser() {
    try {
        return JSON.parse(sessionStorage.getItem('loggedInUser'));
    } catch (e) {
        return null;
    }
}

async function initializeProfilePage() {
    let userId = getUserIdFromURL();
    const loggedInUser = getLoggedInUser();

    if (!userId && loggedInUser) {
        window.location.href = `profil.html?id=${loggedInUser.id}`;
        return; 
    }

    if (!userId) {
        document.querySelector('main').innerHTML = '<p class="text-red-500 text-center">Görüntülenecek bir profil belirtilmedi.</p>';
        return;
    }
    
    const isOwnProfile = loggedInUser ? Number(loggedInUser.id) === Number(userId) : false;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const allThreads = JSON.parse(localStorage.getItem('forumThreads')) || [];
    const currentUser = users.find(u => u.id === userId);

    if (!currentUser) {
        document.querySelector('main').innerHTML = '<p class="text-red-500 text-center">Böyle bir kullanıcı bulunamadı.</p>';
        return;
    }

    document.title = `${currentUser.name} ${currentUser.surname} Profili`;
    const userThreads = allThreads.filter(t => t.authorId === userId);

    renderProfileHeader(currentUser, allThreads, isOwnProfile);
    renderTabsAndPanels(currentUser, userThreads, isOwnProfile);
    setupTabEvents();
    setupGarageModalEvents(userId);
    setupEditProfileEvents(currentUser, allThreads);
    setupGarageClickEvents(userId);
    setupMessageButtonListener();

    const backButton = document.getElementById('profile-back-btn');
    if (backButton) {
        backButton.addEventListener('click', () => {
            window.history.back();
        });
    }

    if (window.lucide) {
        lucide.createIcons();
    }
}

function renderProfileHeader(user, allThreads, isOwnProfile) {
    const headerContainer = document.getElementById('profile-header');
    if (!headerContainer) return;
    
    const stats = calculateUserStats(user.id, allThreads);
    const currentRank = calculateUserRank(stats.score, rankSystem);
    const nextRank = rankSystem.find(r => r.level === currentRank.level + 1);
    const progressPercent = nextRank ? (stats.score / nextRank.threshold * 100) : 100;
    const joinDate = user.registrationDate ? new Date(user.registrationDate).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long' }) : 'Bilinmiyor';
    const actionButtonsHTML = isOwnProfile 
        ? `<button id="edit-profile-main-btn" class="btn btn-secondary btn-sm mt-4"><i data-lucide="edit"></i> Profili Düzenle</button>`
        : `<button id="send-message-btn" data-user-id="${user.id}" class="btn btn-primary btn-sm mt-4"><i data-lucide="send"></i> Mesaj Gönder</button>`;
    const frameHTML = user.selectedFrame 
        ? `<img src="${user.selectedFrame}" alt="Profil Çerçevesi" class="profile-avatar-frame">` 
        : '';

    headerContainer.innerHTML = `
        <img src="${user.coverPicture || 'https://placehold.co/1600x400/1a1a1a/2d2d2d?text=+'}" alt="Kapak Fotoğrafı" class="profile-cover-photo">
        <div class="profile-header-content">
            <div class="profile-avatar-wrapper">
                <img src="${user.profilePicture}" alt="${user.name}" class="profile-avatar">
                ${frameHTML}
            </div>
            <h1 class="profile-name">${user.name} ${user.surname}</h1>
            <div class="profile-rank-info">
                <h2 class="profile-rank-name ${currentRank.color}">${currentRank.name}</h2>
                <div class="progress-bar-container" title="${stats.score} / ${nextRank ? nextRank.threshold : 'MAX'} Puan">
                    <div class="progress-bar" style="width: ${progressPercent}%"></div>
                </div>
                <p class="profile-rank-xp">${stats.score} / ${nextRank ? nextRank.threshold : 'MAX'} Puan</p>
            </div>
            <div class="profile-stats">
                <span><i data-lucide="calendar-days"></i>Katılım: ${joinDate}</span>
                <span><i data-lucide="message-square"></i>Konu Sayısı: ${stats.threadCount}</span>
                <span><i data-lucide="messages-square"></i>Yorum Sayısı: ${stats.commentCount}</span>
            </div>
            <div class="profile-actions">${actionButtonsHTML}</div>
        </div>
    `;
    if (window.lucide) lucide.createIcons();
}

function renderTabsAndPanels(user, userThreads, isOwnProfile) {
    const tabsContainer = document.getElementById('profile-tabs');
    const panelsContainer = document.getElementById('tab-panels');
    if (!tabsContainer || !panelsContainer) return;
    const tabs = [ { id: 'garage', title: 'Garaj' }, { id: 'threads', title: 'Açtığı Konular' }, { id: 'about', title: 'Hakkında' } ];
    tabsContainer.innerHTML = tabs.map((tab, index) => `<button class="tab-button ${index === 0 ? 'active' : ''}" data-tab="${tab.id}">${tab.title}</button>`).join('');
    const addMotoCardHTML = isOwnProfile ? `<div class="add-moto-card"><button id="add-moto-btn" class="add-moto-button"><i data-lucide="plus-circle" class="w-12 h-12"></i><span>Garajına Yeni Motor Ekle</span></button></div>` : '';
    panelsContainer.innerHTML = `
        <div id="panel-garage" class="tab-panel active"><div class="garage-grid">${addMotoCardHTML}${renderGarageItems(user.garage || [], isOwnProfile)}</div></div>
        <div id="panel-threads" class="tab-panel">${renderUserThreads(userThreads)}</div>
        <div id="panel-about" class="tab-panel">${renderAbout(user)}</div>
    `;
}

function renderGarageItems(garageItems, isOwnProfile) {
    if (garageItems.length === 0) {
        return isOwnProfile ? '' : '<p class="text-center text-gray-500 py-8 col-span-full">Bu kullanıcının garajında henüz motosiklet yok.</p>';
    }
    return garageItems.map(moto => {
        const image = (moto.images && moto.images.length > 0) ? moto.images[0] : 'https://placehold.co/400x200/2d2d2d/F5F6FA?text=?';
        const actionsHTML = isOwnProfile ? `<div class="garage-card-actions"><button class="action-btn-icon edit edit-moto-btn" title="Düzenle" data-moto-id="${moto.id}"><i data-lucide="pencil" class="pointer-events-none"></i></button><button class="action-btn-icon delete delete-moto-btn" title="Sil" data-moto-id="${moto.id}"><i data-lucide="trash-2" class="pointer-events-none"></i></button></div>` : '';
        
        return `
            <div class="garage-card animate-slide-in-up" data-moto-id="${moto.id}">
                ${actionsHTML}
                <img src="${image}" alt="${moto.make} ${moto.model}" class="garage-card-image">
                <div class="garage-card-content cursor-pointer">
                    <h3 class="garage-card-title">${moto.make}</h3>
                    <p class="garage-card-model">${moto.model} (${moto.year})</p>
                    <div class="flex justify-between items-center text-sm text-gray-400 mt-4 border-t border-slate-700 pt-3">
                        <span class="flex items-center gap-1"><i data-lucide="eye" class="w-4 h-4"></i> ${moto.viewCount || 0}</span>
                        <span class="flex items-center gap-1"><i data-lucide="thumbs-up" class="w-4 h-4"></i> ${moto.likes?.length || 0}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderUserThreads(threads) {
     if (threads.length === 0) { return '<p class="text-center text-gray-500 py-8">Kullanıcının henüz açtığı bir konu yok.</p>'; }
    return `<div class="space-y-4">${threads.map(thread => `<a href="konu-detay.html?id=${thread.id}" class="thread-card-link-wrapper group"><div class="thread-card bg-slate-800"><div class="flex items-start gap-4"><div class="flex-grow"><h3 class="text-xl font-bold text-white group-hover:text-orange-500 transition-colors">${thread.title}</h3><p class="text-sm text-gray-400 mt-1"><span class="font-semibold text-orange-400">${thread.category}</span> kategorisinde, ${new Date(thread.date).toLocaleDateString('tr-TR')}</p></div></div></div></a>`).join('')}</div>`;
}

function renderAbout(user) {
    const aboutText = user.about || 'Kullanıcı henüz hakkında bir bilgi girmemiş.';
    return `<div class="bg-slate-800 rounded-lg p-8 max-w-4xl mx-auto"><p class="text-center text-lg leading-relaxed">${aboutText.replace(/\n/g, '<br>')}</p></div>`;
}

function setupTabEvents() {
    const tabsContainer = document.getElementById('profile-tabs');
    if (!tabsContainer) return;
    tabsContainer.addEventListener('click', (e) => {
        const targetButton = e.target.closest('.tab-button');
        if (!targetButton) return;
        tabsContainer.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
        targetButton.classList.add('active');
        const targetPanelId = 'panel-' + targetButton.dataset.tab;
        document.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.toggle('active', panel.id === targetPanelId);
        });
    });
}

function setupGarageModalEvents(userId) {
    const addMotoBtn = document.getElementById('add-moto-btn');
    const addMotoModal = document.getElementById('add-moto-modal');
    if (!addMotoModal) return;

    const modalTitle = document.getElementById('moto-modal-title');
    const submitButton = document.getElementById('moto-modal-submit-btn');
    const closeBtn = document.getElementById('close-moto-modal-btn');
    const cancelBtn = document.getElementById('cancel-moto-btn');
    const motoForm = document.getElementById('add-moto-form');
    
    const makeSelect = document.getElementById('moto-make');
    const modelSelect = document.getElementById('moto-model');
    const yearSelect = document.getElementById('moto-year');
    
    const addImagesBtn = document.getElementById('add-moto-images-btn');
    const imageInput = document.getElementById('moto-image-input');
    const imagePreviewGrid = document.getElementById('image-preview-grid');

    const openModal = () => {
        isEditMode = false;
        editingMotoId = null;
        motoForm.reset();
        newMotoImages = [];
        imagePreviewGrid.innerHTML = '';
        
        modalTitle.textContent = 'Garajına Motosiklet Ekle';
        submitButton.textContent = 'Garaja Ekle';

        modelSelect.innerHTML = '<option value="">Önce Marka Seçin...</option>';
        modelSelect.disabled = true;
        yearSelect.innerHTML = '<option value="">Önce Model Seçin...</option>';
        yearSelect.disabled = true;

        makeSelect.innerHTML = '<option value="">Marka Seçin...</option>';
        brands.forEach(brand => {
            makeSelect.innerHTML += `<option value="${brand.name}">${brand.name}</option>`;
        });

        addMotoModal.classList.remove('hidden');
        addMotoModal.classList.add('flex');
    };

    const closeModal = () => addMotoModal.classList.add('hidden');
    
    if (addMotoBtn) addMotoBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    addImagesBtn.addEventListener('click', () => imageInput.click());

    makeSelect.addEventListener('change', () => {
        const selectedBrand = makeSelect.value;
        modelSelect.innerHTML = '<option value="">Model Seçin...</option>';
        yearSelect.innerHTML = '<option value="">Önce Model Seçin...</option>';
        yearSelect.disabled = true;
        if (selectedBrand) {
            motorcycles.filter(m => m.brand === selectedBrand).forEach(moto => {
                modelSelect.innerHTML += `<option value="${moto.name}">${moto.name}</option>`;
            });
            modelSelect.disabled = false;
        } else {
            modelSelect.disabled = true;
        }
    });

    modelSelect.addEventListener('change', () => {
        yearSelect.innerHTML = '<option value="">Yıl Seçin...</option>';
        if (modelSelect.value) {
            const currentYear = new Date().getFullYear();
            for (let year = currentYear; year >= 1980; year--) {
                yearSelect.innerHTML += `<option value="${year}">${year}</option>`;
            }
            yearSelect.disabled = false;
        } else {
            yearSelect.disabled = true;
        }
    });
    
    imageInput.addEventListener('change', (event) => {
        const files = Array.from(event.target.files);
        files.forEach(file => {
            const reader = new FileReader();
            reader.onload = e => {
                newMotoImages.push(e.target.result);
                renderImagePreviews();
            };
            reader.readAsDataURL(file);
        });
    });
    
    function renderImagePreviews() {
        imagePreviewGrid.innerHTML = newMotoImages.map((src, index) => `
            <div class="image-preview-item" data-index="${index}">
                <img src="${src}" alt="Önizleme">
                <button type="button" class="remove-image-btn" title="Görseli Kaldır">X</button>
                ${index === 0 ? '<span class="cover-badge">Kapak</span>' : ''}
            </div>
        `).join('');
    }
    
    imagePreviewGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-image-btn')) {
            const item = e.target.closest('.image-preview-item');
            const index = parseInt(item.dataset.index);
            newMotoImages.splice(index, 1);
            renderImagePreviews();
        }
    });

    motoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex === -1) return;

        const mods = document.getElementById('moto-mods').value.split(',').map(mod => mod.trim()).filter(Boolean);
        const newOrUpdatedMoto = {
            id: isEditMode ? editingMotoId : Date.now(),
            make: document.getElementById('moto-make').value,
            model: document.getElementById('moto-model').value,
            year: document.getElementById('moto-year').value,
            mods: mods,
            images: newMotoImages,
            likes: [],
            viewCount: 0
        };

        if (isEditMode) {
            const motoIndex = users[userIndex].garage.findIndex(m => m.id === editingMotoId);
            if (motoIndex > -1) {
                users[userIndex].garage[motoIndex] = { ...users[userIndex].garage[motoIndex], ...newOrUpdatedMoto };
            }
        } else {
            if (!users[userIndex].garage) users[userIndex].garage = [];
            users[userIndex].garage.push(newOrUpdatedMoto);
        }
        
        localStorage.setItem('users', JSON.stringify(users));
        initializeProfilePage();
        closeModal();
    });
}

function openMotoDetailModal(motoId, userId) {
    const modalContainer = document.getElementById('moto-detail-modal-container');
    const modalBody = document.getElementById('moto-detail-modal-body');
    const modalTitle = document.getElementById('moto-detail-title');
    const closeBtn = document.getElementById('moto-detail-close-btn');

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.id === userId);
    if (!user || !user.garage) return;

    const moto = user.garage.find(m => m.id === motoId);
    if (!moto) return;
    
    const loggedInUser = getLoggedInUser();
    if(!loggedInUser || loggedInUser.id !== userId) {
        moto.viewCount = (moto.viewCount || 0) + 1;
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    modalTitle.textContent = `${moto.make} ${moto.model} (${moto.year})`;

    const isLiked = loggedInUser ? moto.likes?.includes(loggedInUser.id) : false;

    modalBody.innerHTML = `
        <div class="moto-gallery">
            <div class="moto-gallery-inner">
                ${moto.images.map(src => `<img src="${src}" class="moto-gallery-item">`).join('')}
            </div>
            ${moto.images.length > 1 ? `
            <button class="gallery-nav-button prev"><i data-lucide="chevron-left" class="pointer-events-none"></i></button>
            <button class="gallery-nav-button next"><i data-lucide="chevron-right" class="pointer-events-none"></i></button>
            ` : ''}
        </div>
        <div class="moto-detail-stats">
            <div><i data-lucide="eye" class="w-5 h-5"></i><span>${moto.viewCount || 0} Görüntülenme</span></div>
            <div class="like-button ${isLiked ? 'liked' : ''}" data-moto-id="${moto.id}" data-user-id="${userId}">
                <i data-lucide="thumbs-up" class="w-5 h-5"></i><span id="detail-like-count">${moto.likes?.length || 0} Beğeni</span>
            </div>
        </div>
        <div class="moto-detail-mods-section">
            <h4>Modifikasyonlar</h4>
            <div class="moto-detail-mod-list">
                ${moto.mods.length > 0 ? moto.mods.map(mod => `<span class="mod-badge">${mod}</span>`).join('') : '<p class="text-gray-400">Modifikasyon eklenmemiş.</p>'}
            </div>
        </div>
    `;

    modalContainer.classList.add('flex');
    if(window.lucide) lucide.createIcons();
    setupDetailModalListeners(motoId, userId);
}

function setupDetailModalListeners(motoId, userId) {
    const modalContainer = document.getElementById('moto-detail-modal-container');
    const galleryInner = modalContainer.querySelector('.moto-gallery-inner');
    const prevBtn = modalContainer.querySelector('.gallery-nav-button.prev');
    const nextBtn = modalContainer.querySelector('.gallery-nav-button.next');
    const likeBtn = modalContainer.querySelector('.like-button');
    const closeBtn = document.getElementById('moto-detail-close-btn');
    
    let currentIndex = 0;
    const totalImages = galleryInner ? galleryInner.children.length : 0;

    const updateSlider = () => {
        if(galleryInner) galleryInner.style.transform = `translateX(-${currentIndex * 100}%)`;
    };

    if(prevBtn) prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex > 0) ? currentIndex - 1 : totalImages - 1;
        updateSlider();
    });

    if(nextBtn) nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex < totalImages - 1) ? currentIndex + 1 : 0;
        updateSlider();
    });

    if(likeBtn) likeBtn.addEventListener('click', () => {
        const loggedInUser = getLoggedInUser();
        if(!loggedInUser) { alert("Beğeni yapmak için giriş yapmalısınız."); return; }
        
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.id === userId);
        const moto = user?.garage.find(m => m.id === motoId);
        if(!moto) return;
        
        if(!moto.likes) moto.likes = [];
        
        const userLikeIndex = moto.likes.indexOf(loggedInUser.id);
        if (userLikeIndex > -1) {
            moto.likes.splice(userLikeIndex, 1);
            likeBtn.classList.remove('liked');
        } else {
            moto.likes.push(loggedInUser.id);
            likeBtn.classList.add('liked');
        }
        localStorage.setItem('users', JSON.stringify(users));
        document.getElementById('detail-like-count').textContent = `${moto.likes.length} Beğeni`;
        initializeProfilePage();
    });

    const closeModal = () => modalContainer.classList.remove('flex');
    closeBtn.addEventListener('click', closeModal);
    modalContainer.addEventListener('click', (e) => {
        if(e.target === modalContainer) closeModal();
    });
}

function setupGarageClickEvents(userId) {
    const garagePanel = document.getElementById('panel-garage');
    if (!garagePanel) return;

    garagePanel.addEventListener('click', (e) => {
        const card = e.target.closest('.garage-card');
        const editBtn = e.target.closest('.edit-moto-btn');
        const deleteBtn = e.target.closest('.delete-moto-btn');

        if (editBtn) {
            e.stopPropagation();
            const motoId = parseInt(editBtn.dataset.motoId);
            handleEditMotorcycle(motoId, userId);
            return;
        }

        if (deleteBtn) {
            e.stopPropagation();
            const motoId = parseInt(deleteBtn.dataset.motoId);
            openDeleteConfirmation(motoId, userId);
            return;
        }
        
        if (card) {
            const motoId = parseInt(card.dataset.motoId);
            openMotoDetailModal(motoId, userId);
        }
    });
}

function handleEditMotorcycle(motoId, userId) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.id === userId);
    if (!user || !user.garage) return;

    const motoToEdit = user.garage.find(m => m.id === motoId);
    if (!motoToEdit) return;

    isEditMode = true;
    editingMotoId = motoId;

    const addMotoModal = document.getElementById('add-moto-modal');
    const modalTitle = document.getElementById('moto-modal-title');
    const submitButton = document.getElementById('moto-modal-submit-btn');

    modalTitle.textContent = 'Motosikleti Düzenle';
    submitButton.textContent = 'Değişiklikleri Kaydet';

    newMotoImages = [...motoToEdit.images];
    renderImagePreviews(); // renderImagePreviews'ı setupGarageModalEvents içinde tanımlamıştık.

    document.getElementById('moto-mods').value = motoToEdit.mods.join(', ');
    
    const makeSelect = document.getElementById('moto-make');
    makeSelect.value = motoToEdit.make;

    const modelSelect = document.getElementById('moto-model');
    modelSelect.innerHTML = '<option value="">Model Seçin...</option>';
    motorcycles.filter(m => m.brand === motoToEdit.make).forEach(moto => {
        modelSelect.innerHTML += `<option value="${moto.name}">${moto.name}</option>`;
    });
    modelSelect.value = motoToEdit.model;
    modelSelect.disabled = false;

    const yearSelect = document.getElementById('moto-year');
    yearSelect.innerHTML = '<option value="">Yıl Seçin...</option>';
    const currentYear = new Date().getFullYear();
    for (let year = currentYear; year >= 1980; year--) {
        yearSelect.innerHTML += `<option value="${year}">${year}</option>`;
    }
    yearSelect.value = motoToEdit.year;
    yearSelect.disabled = false;

    addMotoModal.classList.remove('hidden');
    addMotoModal.classList.add('flex');
}

function renderFrameSelection(currentUser, currentUserRank) {
    const container = document.getElementById('frame-selection-container');
    if (!container) return;

    container.innerHTML = rankSystem.map(rank => {
        const isUnlocked = currentUserRank.level >= rank.level;
        const isSelected = currentUser.selectedFrame === rank.frame;
        return `<div class="frame-item ${isUnlocked ? '' : 'locked'} ${isSelected ? 'selected' : ''}" data-frame-path="${rank.frame}" title="${isUnlocked ? rank.name + ' Çerçevesi' : rank.name + ' rütbesinde açılır'}"><img src="${rank.frame}" alt="${rank.name}"></div>`;
    }).join('');
}

function setupEditProfileEvents(currentUser, allThreads) {
    const editProfileModal = document.getElementById('edit-profile-modal');
    if (!editProfileModal) return;

    const editProfileBtn = document.getElementById('edit-profile-main-btn');
    const closeBtn = document.getElementById('close-edit-modal-btn');
    const cancelBtn = document.getElementById('cancel-edit-btn');
    const editForm = document.getElementById('edit-profile-form');
    const frameSelectionContainer = document.getElementById('frame-selection-container');
    
    const ppInput = document.getElementById('edit-pp-input');
    const ppPreview = document.getElementById('pp-preview');
    const removePpBtn = document.getElementById('remove-pp-btn');
    const cpInput = document.getElementById('edit-cp-input');
    const cpPreview = document.getElementById('cp-preview');
    const removeCpBtn = document.getElementById('remove-cp-btn');

    let newProfilePicBase64 = null;
    let newCoverPicBase64 = null;

    const openModal = () => {
        if(ppPreview) ppPreview.src = currentUser.profilePicture || 'https://placehold.co/100x100/2d2d2d/F5F6FA?text=?';
        if(cpPreview) cpPreview.src = currentUser.coverPicture || 'https://placehold.co/400x150/2d2d2d/F5F6FA?text=?';
        const aboutTextarea = document.getElementById('edit-about');
        if(aboutTextarea) {
            aboutTextarea.value = currentUser.about || '';
            enableAutoResize(aboutTextarea);
            setTimeout(() => {
                aboutTextarea.style.height = 'auto';
                aboutTextarea.style.height = (aboutTextarea.scrollHeight) + 'px';
            }, 0);
        }
        
        const stats = calculateUserStats(currentUser.id, allThreads);
        const currentRank = calculateUserRank(stats.score, rankSystem);
        renderFrameSelection(currentUser, currentRank);
        
        newProfilePicBase64 = null;
        newCoverPicBase64 = null;
        editProfileModal.classList.remove('hidden');
        editProfileModal.classList.add('flex');
    };

    const closeModal = () => {
        editProfileModal.classList.add('hidden');
        editProfileModal.classList.remove('flex');
    };

    const handleFileSelect = (event, previewElement, storageVarSetter) => {
        const file = event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            if(previewElement) previewElement.src = e.target.result;
            storageVarSetter(e.target.result);
        };
        reader.readAsDataURL(file);
    };
    
    if (editProfileBtn) editProfileBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    document.querySelector('button[onclick*="edit-pp-input"]').addEventListener('click', () => ppInput.click());
    document.querySelector('button[onclick*="edit-cp-input"]').addEventListener('click', () => cpInput.click());

    ppInput.addEventListener('change', (e) => handleFileSelect(e, ppPreview, (val) => newProfilePicBase64 = val));
    cpInput.addEventListener('change', (e) => handleFileSelect(e, cpPreview, (val) => newCoverPicBase64 = val));

    removePpBtn.addEventListener('click', () => {
        if(ppPreview) ppPreview.src = 'https://placehold.co/100x100/2d2d2d/F5F6FA?text=?';
        newProfilePicBase64 = ""; 
        if(ppInput) ppInput.value = '';
    });
    removeCpBtn.addEventListener('click', () => {
        if(cpPreview) cpPreview.src = 'https://placehold.co/400x150/2d2d2d/F5F6FA?text=?';
        newCoverPicBase64 = "";
        if(cpInput) cpInput.value = '';
    });

    if (frameSelectionContainer) {
        frameSelectionContainer.addEventListener('click', (e) => {
            const selectedItem = e.target.closest('.frame-item');
            if (selectedItem && !selectedItem.classList.contains('locked')) {
                frameSelectionContainer.querySelectorAll('.frame-item').forEach(item => item.classList.remove('selected'));
                selectedItem.classList.add('selected');
            }
        });
    }

    editForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex > -1) {
            if (newProfilePicBase64 !== null) users[userIndex].profilePicture = newProfilePicBase64;
            if (newCoverPicBase64 !== null) users[userIndex].coverPicture = newCoverPicBase64;
            users[userIndex].about = document.getElementById('edit-about').value;

            const selectedFrameElement = frameSelectionContainer.querySelector('.frame-item.selected');
            users[userIndex].selectedFrame = selectedFrameElement ? selectedFrameElement.dataset.framePath : "";
            
            localStorage.setItem('users', JSON.stringify(users));
            const loggedInUser = getLoggedInUser();
            if (loggedInUser && loggedInUser.id === currentUser.id) {
                sessionStorage.setItem('loggedInUser', JSON.stringify(users[userIndex]));
            }
            initializeProfilePage();
        }
        closeModal();
    });
}

function openDeleteConfirmation(motoId, userId) {
    const modal = document.getElementById('confirmation-modal');
    const title = document.getElementById('confirmation-title');
    const message = document.getElementById('confirmation-message');
    const confirmBtn = document.getElementById('confirm-action-btn');
    const cancelBtn = document.getElementById('cancel-confirmation-btn');

    if(title) title.textContent = "Motosikleti Sil";
    if(message) message.textContent = "Bu motosikleti garajından kalıcı olarak silmek istediğine emin misin? Bu işlem geri alınamaz.";

    if(modal) modal.classList.remove('hidden');
    if(modal) modal.classList.add('flex');

    const closeModal = () => {
        if(modal) modal.classList.add('hidden');
        if(modal) modal.classList.remove('flex');
        if(confirmBtn) confirmBtn.onclick = null;
    };

    if(cancelBtn) cancelBtn.onclick = closeModal;
    if(confirmBtn) confirmBtn.onclick = () => {
        handleDeleteMotorcycle(motoId, userId);
        closeModal();
    };
}

function handleDeleteMotorcycle(motoId, userId) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex > -1) {
        const garage = users[userIndex].garage || [];
        const motoIndex = garage.findIndex(m => m.id === motoId);
        if (motoIndex > -1) {
            users[userIndex].garage.splice(motoIndex, 1);
            localStorage.setItem('users', JSON.stringify(users));
            const loggedInUser = getLoggedInUser();
            if(loggedInUser && loggedInUser.id === userId) {
                sessionStorage.setItem('loggedInUser', JSON.stringify(users[userIndex]));
            }
            initializeProfilePage();
        }
    }
}

function enableAutoResize(textarea) {
    textarea.addEventListener('input', () => {
        textarea.style.height = 'auto';
        textarea.style.height = (textarea.scrollHeight) + 'px';
    });
}

function setupMessageButtonListener() {
    const sendMessageBtn = document.getElementById('send-message-btn');
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', () => {
            const userId = parseInt(sendMessageBtn.dataset.userId);
            if (window.MotoRuhChat && typeof window.MotoRuhChat.openChatView === 'function') {
                window.MotoRuhChat.openChatView(userId);
            } else {
                console.error("Sohbet sistemi başlatılamadı veya 'openChatView' fonksiyonu bulunamadı.");
            }
        });
    }
}