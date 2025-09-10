import { initCommonFeatures } from './common.js';
import { showNotification } from './utils.js';

let isEditMode = false;
let editingEventId = null;

let startMap, endMap;
let startMarker, endMarker;

document.addEventListener('DOMContentLoaded', () => {
    initCommonFeatures();
    initializePage();
});

function initializePage() {
    displayEvents();
    setupInlineFormEvents();
    setupFilterListeners();
    setupCardActionListeners();
    document.getElementById('back-button').addEventListener('click', () => window.history.back());

    if (window.lucide) {
        lucide.createIcons();
    }
}

function displayEvents() {
    const allEvents = JSON.parse(localStorage.getItem('forumEvents')) || [];
    const searchInput = document.getElementById('search-input');
    const cityFilter = document.getElementById('filter-city');
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCity = cityFilter.value;

    const filteredEvents = allEvents.filter(event => {
        const nameMatch = event.eventName.toLowerCase().includes(searchTerm);
        const addressForFiltering = (event.routeData && event.routeData.startAddress) ? event.routeData.startAddress : (event.city || '');
        const cityMatch = (selectedCity === 'all' || addressForFiltering.toLowerCase().includes(selectedCity.toLowerCase()));
        return nameMatch && cityMatch;
    });

    const now = new Date();
    const upcomingEvents = filteredEvents.filter(event => new Date(event.eventDate) >= now);
    const pastEvents = filteredEvents.filter(event => new Date(event.eventDate) < now);

    renderEvents(upcomingEvents.sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate)), 'upcoming-events-grid');
    renderEvents(pastEvents.sort((a, b) => new Date(b.eventDate) - new Date(a.eventDate)), 'past-events-grid');

    if(window.lucide) lucide.createIcons();
}

function setupFilterListeners() {
    const searchInput = document.getElementById('search-input');
    const cityFilter = document.getElementById('filter-city');
    searchInput.addEventListener('input', displayEvents);
    cityFilter.addEventListener('change', displayEvents);
}

function renderEvents(events, containerId) {
    const container = document.getElementById(containerId);
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const allUsers = JSON.parse(localStorage.getItem('users')) || [];

    if (!container) return;
    if (events.length === 0) {
        container.innerHTML = '<p class="text-gray-500 col-span-full text-center py-4">Bu kriterlere uygun sürüş bulunamadı.</p>';
        return;
    }
    container.innerHTML = events.map(event => {
        const eventDate = new Date(event.eventDate);
        const dateString = eventDate.toLocaleString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        const attendeesCount = event.attendees?.length || 0;
        const isOwner = loggedInUser && loggedInUser.id === event.authorId;

        const actionsHTML = isOwner && event.status !== 'canceled' ? `
            <div class="event-card-actions">
                <button class="action-btn-icon edit edit-event-btn" title="Düzenle" data-event-id="${event._id}"><i data-lucide="pencil" class="pointer-events-none"></i></button>
                <button class="action-btn-icon cancel cancel-event-btn" title="İptal Et" data-event-id="${event._id}"><i data-lucide="x-circle" class="pointer-events-none"></i></button>
            </div>
        ` : '';

        const statusOverlay = event.status === 'canceled' ? `<div class="event-status-overlay"><span class="status-tag status-canceled">İPTAL EDİLDİ</span></div>` : '';
        const startLocation = (event.routeData && event.routeData.startAddress) ? event.routeData.startAddress.split(',')[0] : (event.city || 'Belirtilmemiş');
        
        const attendeesHTML = (event.attendees || []).slice(0, 5).map(attendee => {
            const user = allUsers.find(u => u.id === attendee.userId);
            return user ? `<img src="${user.profilePicture}" alt="${user.name}" class="attendee-avatar" title="${user.name}">` : '';
        }).join('');
        const moreAttendees = (event.attendees?.length || 0) > 5 ? `<div class="attendee-more">+${event.attendees.length - 5}</div>` : '';

        return `
            <div class="relative">
                <div class="event-card animate-fade-in">
                    ${actionsHTML}
                    ${statusOverlay}
                    <a href="surus-detay.html?id=${event._id}" class="event-card-link">
                        <div class="event-card-image-wrapper"><img src="${event.image}" class="event-card-image" alt="${event.eventName}"></div>
                        <div class="event-card-content">
                            <p class="event-card-date">${dateString}</p>
                            <h3 class="event-card-title">${event.eventName}</h3>
                            <p class="event-card-location"><i data-lucide="map-pin" class="w-4 h-4"></i><span>${startLocation}</span></p>
                            <div class="event-card-footer">
                                <div class="attendees-list">${attendeesHTML}${moreAttendees}</div>
                                <span class="font-bold">${attendeesCount} / ${event.maxAttendees} Katılımcı</span>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        `;
    }).join('');
}

function setupCardActionListeners() {
    const mainContent = document.querySelector('.container');
    mainContent.addEventListener('click', (e) => {
        const editBtn = e.target.closest('.edit-event-btn');
        const cancelBtn = e.target.closest('.cancel-event-btn');
        if (editBtn) {
            e.preventDefault();
            e.stopPropagation();
            handleEditEvent(editBtn.dataset.eventId);
        }
        if (cancelBtn) {
            e.preventDefault();
            e.stopPropagation();
            handleCancelEvent(cancelBtn.dataset.eventId);
        }
    });
}

function handleEditEvent(eventId) {
    const allEvents = JSON.parse(localStorage.getItem('forumEvents')) || [];
    const eventToEdit = allEvents.find(e => e._id === eventId);
    if (!eventToEdit) return;

    isEditMode = true;
    editingEventId = eventId;
    
    const createEventSection = document.getElementById('create-event-section');
    document.getElementById('event-name').value = eventToEdit.eventName;
    // Düzeltme: form içindeki h2'yi hedefle
    const formTitle = createEventSection.querySelector('h2');
    if (formTitle) formTitle.textContent = 'Sürüşü Düzenle';
    createEventSection.querySelector('button[type="submit"]').textContent = 'Değişiklikleri Kaydet';
    document.getElementById('event-image-preview').src = eventToEdit.image;
    document.getElementById('event-description').value = eventToEdit.description;
    
    const eventDate = new Date(eventToEdit.eventDate);
    const formattedDate = new Date(eventDate.getTime() - (eventDate.getTimezoneOffset() * 60000)).toISOString().slice(0, 16);
    document.getElementById('event-date').value = formattedDate;
    document.getElementById('event-max-attendees').value = eventToEdit.maxAttendees;

    document.querySelector('.controls-bar').style.display = 'none';
    createEventSection.classList.remove('hidden');
    window.scrollTo({ top: createEventSection.offsetTop - 20, behavior: 'smooth' });
    
    const startCoords = eventToEdit.routeData ? eventToEdit.routeData.startCoords : null;
    const endCoords = eventToEdit.routeData ? eventToEdit.routeData.endCoords : null;
    initializePlannerMaps(startCoords, endCoords);
    document.getElementById('start-address-input').value = eventToEdit.routeData?.startAddress || '';
    document.getElementById('end-address-input').value = eventToEdit.routeData?.endAddress || '';
}

function handleCancelEvent(eventId) {
    if (!confirm("Bu sürüşü iptal etmek istediğinizden emin misiniz?")) return;
    const allEvents = JSON.parse(localStorage.getItem('forumEvents')) || [];
    const eventIndex = allEvents.findIndex(e => e._id === eventId);
    if (eventIndex > -1) {
        allEvents[eventIndex].status = 'canceled';
        localStorage.setItem('forumEvents', JSON.stringify(allEvents));
        showNotification("Sürüş iptal edildi.", "info");
        displayEvents();
    }
}

function setupInlineFormEvents() {
    const showFormBtn = document.getElementById('show-create-event-form-btn');
    const createEventSection = document.getElementById('create-event-section');
    const cancelBtn = document.getElementById('cancel-event-btn');
    const newEventForm = document.getElementById('new-event-form');
    const controlsBar = document.querySelector('.controls-bar');
    if (!showFormBtn || !createEventSection || !newEventForm || !controlsBar) return;

    const showForm = () => {
        isEditMode = false;
        editingEventId = null;
        newEventForm.reset();
        
        const formTitle = createEventSection.querySelector('h2');
        if (formTitle) formTitle.textContent = 'Yeni Sürüş Planla';
        createEventSection.querySelector('button[type="submit"]').textContent = 'Sürüşü Yayınla';
        
        controlsBar.style.display = 'none';
        createEventSection.classList.remove('hidden');
        
        initializePlannerMaps(); 
    };

    const hideForm = () => {
        createEventSection.classList.add('hidden');
        controlsBar.style.display = 'flex';
        if (startMap) startMap.remove();
        if (endMap) endMap.remove();
        startMap = endMap = startMarker = endMarker = null;
    };

    showFormBtn.addEventListener('click', showForm);
    cancelBtn.addEventListener('click', hideForm);
    setupAttendeeCounter();
    setupImageUpload();
    autoResizeTextareas();

    newEventForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (handleNewEventSubmit()) {
            hideForm();
            displayEvents();
        }
    });
}

function handleNewEventSubmit() {
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        showNotification('Bu işlem için giriş yapmalısınız.', 'error');
        return false;
    }
    
    const startAddress = document.getElementById('start-address-input').value.trim();
    const endAddress = document.getElementById('end-address-input').value.trim();
    if (!startMarker || !endMarker || !startAddress || !endAddress) {
        showNotification("Lütfen haritadan başlangıç ve bitiş noktası seçin ve adreslerin dolu olduğundan emin olun.", "error");
        return false;
    }
    
    const eventData = {
        eventName: document.getElementById('event-name').value,
        image: document.getElementById('event-image-preview').src,
        description: document.getElementById('event-description').value,
        routeData: {
            startCoords: startMarker.getLatLng(),
            endCoords: endMarker.getLatLng(),
            startAddress: startAddress,
            endAddress: endAddress,
        },
        eventDate: document.getElementById('event-date').value,
        maxAttendees: document.getElementById('event-max-attendees').value,
        city: startAddress.split(',').slice(-3, -2)[0]?.trim() || 'Bilinmiyor'
    };
    
    const allEvents = JSON.parse(localStorage.getItem('forumEvents')) || [];
    if (isEditMode && editingEventId) {
        const eventIndex = allEvents.findIndex(e => e._id === editingEventId);
        if (eventIndex > -1) {
            allEvents[eventIndex] = { ...allEvents[eventIndex], ...eventData };
            showNotification("Sürüş başarıyla güncellendi!", "success");
        }
    } else {
        const newEvent = { 
            ...eventData, 
            _id: `event_${Date.now()}`, 
            authorId: loggedInUser.id, 
            attendees: [{ userId: loggedInUser.id }]
        };
        allEvents.unshift(newEvent);
        showNotification("Sürüş başarıyla oluşturuldu!", "success");
    }
    localStorage.setItem('forumEvents', JSON.stringify(allEvents));
    return true;
}

function setupAttendeeCounter() {
    const counter = document.querySelector('.attendee-counter');
    const display = document.getElementById('event-max-attendees');
    if (!counter || !display) return;
    counter.addEventListener('click', (e) => {
        const button = e.target.closest('.counter-btn');
        if(!button) return;
        let currentValue = parseInt(display.value);
        if (button.dataset.action === 'increment') {
            display.value = currentValue + 1;
        } else if (button.dataset.action === 'decrement' && currentValue > 2) {
            display.value = currentValue - 1;
        }
    });
}

function setupImageUpload() {
    const imageInput = document.getElementById('event-image-input');
    const preview = document.getElementById('event-image-preview');
    if (!imageInput || !preview) return;
    preview.addEventListener('click', () => imageInput.click());
    imageInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            preview.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

function autoResizeTextareas() {
    document.querySelectorAll('.auto-resize-textarea').forEach(textarea => {
        textarea.addEventListener('input', () => {
            textarea.style.height = 'auto';
            textarea.style.height = (textarea.scrollHeight) + 'px';
        });
    });
}

function initializePlannerMaps(startCoords = null, endCoords = null) {
    if (typeof L === 'undefined') {
        console.error("Leaflet kütüphanesi yüklenemedi.");
        return;
    }
    const defaultCenter = [40.1826, 29.0669];

    if (startMap) startMap.remove();
    if (endMap) endMap.remove();

    startMap = L.map('start-point-map').setView(startCoords || defaultCenter, 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(startMap);
    
    endMap = L.map('end-point-map').setView(endCoords || defaultCenter, 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(endMap);

    if (startCoords) {
        startMarker = L.marker(startCoords).addTo(startMap);
    } else {
        startMarker = null;
    }
    
    if (endCoords) {
        endMarker = L.marker(endCoords).addTo(endMap);
    } else {
        endMarker = null;
    }

    const updateAddress = (latlng, inputElement) => {
        fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latlng.lat}&lon=${latlng.lng}`)
            .then(res => res.json())
            .then(data => {
                if (data && data.display_name) {
                    inputElement.value = data.display_name;
                }
            }).catch(err => console.error("Adres alınamadı:", err));
    };

    startMap.on('click', function(e) {
        if (!startMarker) {
            startMarker = L.marker(e.latlng).addTo(startMap);
        } else {
            startMarker.setLatLng(e.latlng);
        }
        startMap.panTo(e.latlng);
        updateAddress(e.latlng, document.getElementById('start-address-input'));
    });

    endMap.on('click', function(e) {
        if (!endMarker) {
            endMarker = L.marker(e.latlng).addTo(endMap);
        } else {
            endMarker.setLatLng(e.latlng);
        }
        endMap.panTo(e.latlng);
        updateAddress(e.latlng, document.getElementById('end-address-input'));
    });
}