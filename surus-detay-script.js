import { initCommonFeatures } from './common.js';
import { showNotification } from './utils.js'; // Bildirimler için eklendi

document.addEventListener('DOMContentLoaded', () => {
    initCommonFeatures();
    initializePage();
});

function getEventIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

async function initializePage() {
    const eventId = getEventIdFromURL();
    if (!eventId) {
        document.querySelector('main').innerHTML = '<p class="text-red-500 text-center">Etkinlik ID bulunamadı.</p>';
        return;
    }

    const allEvents = JSON.parse(localStorage.getItem('forumEvents')) || [];
    const currentEvent = allEvents.find(e => e._id === eventId);

    if (!currentEvent) {
        document.querySelector('main').innerHTML = '<p class="text-red-500 text-center">Böyle bir etkinlik bulunamadı.</p>';
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));

    document.title = `${currentEvent.eventName} - Sürüş Detayı`;

    renderEventHeader(currentEvent);
    renderEventDetails(currentEvent);
    renderAttendees(currentEvent, users);
    renderJoinLeaveButton(currentEvent, loggedInUser);
    
    initializeInteractiveMap(currentEvent);

    renderCommentForm();
    renderComments(currentEvent.comments || [], users);
    updateCommentCount(currentEvent.comments || []);
    setupCommentFormListener(currentEvent);
    setupJoinLeaveButtonListener(currentEvent, loggedInUser);

    if (window.lucide) {
        lucide.createIcons();
    }
}

function renderEventHeader(event) {
    document.getElementById('event-detail-title').textContent = event.eventName;
    const headerImageSection = document.getElementById('event-header-image');
    if (headerImageSection && event.image) {
        headerImageSection.style.backgroundImage = `url('${event.image}')`;
    }
}

function renderEventDetails(event) {
    document.getElementById('event-description').textContent = event.description;
}

function renderAttendees(event, users) {
    const container = document.getElementById('attendees-list');
    const attendees = event.attendees || [];
    if (attendees.length === 0) {
        container.innerHTML = '<p class="text-sm text-gray-500">Henüz katılımcı yok.</p>';
        return;
    }
    container.innerHTML = attendees.map(attendee => {
        const user = users.find(u => u.id === attendee.userId);
        if (!user) return '';
        return `
            <div class="attendee-item">
                <a href="profil.html?id=${user.id}" title="${user.name} ${user.surname}">
                    <img src="${user.profilePicture}" alt="${user.name}">
                    <span>${user.name}</span>
                </a>
            </div>
        `;
    }).join('');
}

function renderJoinLeaveButton(event, loggedInUser) {
    const container = document.getElementById('join-leave-container');
    const attendeesCount = event.attendees?.length || 0;
    const isFull = attendeesCount >= event.maxAttendees;
    let buttonHTML = '';

    if (!loggedInUser) {
        buttonHTML = `<button class="btn btn-secondary w-full" disabled>Katılmak için giriş yapmalısın</button>`;
    } else {
        const isAttending = event.attendees?.some(a => a.userId === loggedInUser.id);
        if (isAttending) {
            buttonHTML = `<button id="join-leave-btn" class="btn btn-secondary w-full bg-red-500/20 border-red-500 hover:bg-red-500/40">Katılmaktan Vazgeç</button>`;
        } else if (isFull) {
            buttonHTML = `<button class="btn btn-secondary w-full" disabled>Kontenjan Dolu</button>`;
        } else {
            buttonHTML = `<button id="join-leave-btn" class="btn btn-primary w-full">Sürüşe Katıl</button>`;
        }
    }
    container.innerHTML = `
        <div class="text-center mb-4">
            <p class="text-gray-400">Kontenjan</p>
            <p class="text-3xl font-bold text-white">${attendeesCount} / ${event.maxAttendees}</p>
        </div>
        ${buttonHTML}
    `;
}

function setupJoinLeaveButtonListener(event, loggedInUser) {
    const btn = document.getElementById('join-leave-btn');
    if (!btn || !loggedInUser) return;

    btn.addEventListener('click', () => {
        const allEvents = JSON.parse(localStorage.getItem('forumEvents')) || [];
        const eventIndex = allEvents.findIndex(e => e._id === event._id);
        if (eventIndex === -1) return;

        const currentEvent = allEvents[eventIndex];
        const isAttending = currentEvent.attendees?.some(a => a.userId === loggedInUser.id);

        if (isAttending) {
            currentEvent.attendees = currentEvent.attendees.filter(a => a.userId !== loggedInUser.id);
        } else {
            if (!currentEvent.attendees) currentEvent.attendees = [];
            currentEvent.attendees.push({ userId: loggedInUser.id });
        }
        
        localStorage.setItem('forumEvents', JSON.stringify(allEvents));
        
        const users = JSON.parse(localStorage.getItem('users')) || [];
        renderAttendees(currentEvent, users);
        renderJoinLeaveButton(currentEvent, loggedInUser);
        // Buton yeniden render edildiği için listener'ı tekrar kurmamız gerekiyor
        setupJoinLeaveButtonListener(currentEvent, loggedInUser); 
    });
}

function renderCommentForm() {
    const container = document.getElementById('new-comment-container');
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    if (loggedInUser) {
        container.innerHTML = `
            <form id="comment-form">
                <textarea id="comment-content" rows="4" class="modern-textarea" placeholder="Etkinlik hakkında bir yorum yaz..." required></textarea>
                <div class="text-right mt-4">
                    <button type="submit" class="btn btn-primary">Yorum Yap</button>
                </div>
            </form>
        `;
    } else {
        container.innerHTML = '<p class="text-center bg-slate-800 p-4 rounded-lg">Yorum yapmak için <a href="forum.html" class="text-orange-500 underline">giriş yapmalısınız</a>.</p>';
    }
}

function renderComments(comments, users) {
    const container = document.getElementById('comments-list');
    if (!comments || comments.length === 0) {
        container.innerHTML = '<p class="text-center text-gray-500 py-8">Henüz hiç yorum yapılmamış.</p>';
        return;
    }
    container.innerHTML = comments.map(comment => {
        const author = users.find(u => u.id === comment.authorId);
        const authorName = author ? `${author.name} ${author.surname}` : 'Bilinmeyen Kullanıcı';
        const authorPic = author ? author.profilePicture : 'https://placehold.co/150/64748b/F5F6FA?text=?';
        return `
            <article class="post-layout">
                <aside class="author-panel">
                    <a href="profil.html?id=${comment.authorId}"><img src="${authorPic}" alt="${authorName}" class="author-avatar"></a>
                    <div class="author-details text-center mt-3">
                         <a href="profil.html?id=${comment.authorId}" class="author-name hover:text-orange-500">${authorName}</a>
                    </div>
                </aside>
                <div class="post-content-container">
                    <div class="post-header"><time class="post-date">${new Date(comment.date).toLocaleString('tr-TR')}</time></div>
                    <div class="post-body"><p>${comment.content.replace(/\n/g, '<br>')}</p></div>
                </div>
            </article>
        `;
    }).join('');
}

function updateCommentCount(comments) {
    const countElement = document.getElementById('comment-count');
    if (countElement) {
        countElement.textContent = comments?.length || 0;
    }
}

function handleCommentSubmit(event, currentEvent) {
    event.preventDefault();
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const content = document.getElementById('comment-content').value.trim();
    if (!content) return;

    const newComment = { id: Date.now(), authorId: loggedInUser.id, content, date: new Date().toISOString(), replies: [] };
    
    const allEvents = JSON.parse(localStorage.getItem('forumEvents')) || [];
    const eventIndex = allEvents.findIndex(e => e._id === currentEvent._id);
    if (eventIndex > -1) {
        if (!allEvents[eventIndex].comments) allEvents[eventIndex].comments = [];
        allEvents[eventIndex].comments.push(newComment);
        localStorage.setItem('forumEvents', JSON.stringify(allEvents));
        
        const users = JSON.parse(localStorage.getItem('users')) || [];
        renderComments(allEvents[eventIndex].comments, users);
        updateCommentCount(allEvents[eventIndex].comments);
        document.getElementById('comment-content').value = '';
        if(window.lucide) lucide.createIcons();
    }
}

function setupCommentFormListener(currentEvent) {
    const commentForm = document.getElementById('comment-form');
    if (commentForm) {
        commentForm.addEventListener('submit', (e) => handleCommentSubmit(e, currentEvent));
    }
}

function initializeInteractiveMap(event) {
    const mapContainer = document.getElementById('event-map');
    if (!mapContainer || typeof L === 'undefined' || typeof L.Routing === 'undefined') {
        console.error("Harita kütüphaneleri yüklenemedi.");
        return;
    }

    if (!event.routeData || !event.routeData.startCoords || !event.routeData.endCoords) {
        mapContainer.innerHTML = '<p class="text-gray-400 text-center p-8">Bu sürüş için rota bilgisi bulunmuyor.</p>';
        return;
    }

    const startCoords = [event.routeData.startCoords.lat, event.routeData.startCoords.lng];
    const endCoords = [event.routeData.endCoords.lat, event.routeData.endCoords.lng];

    const map = L.map('event-map');
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

    const greenIcon = new L.Icon({iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png', shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png', iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]});
    const redIcon = new L.Icon({iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png', shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png', iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]});

    const routingControl = L.Routing.control({
        waypoints: [
            L.latLng(startCoords),
            L.latLng(endCoords)
        ],
        routeWhileDragging: false,
        addWaypoints: false,
        show: false,
        createMarker: function(i, waypoint) {
            return L.marker(waypoint.latLng, {
                icon: i === 0 ? greenIcon : redIcon
            });
        },
        lineOptions: {
            styles: [{ color: 'var(--primary)', opacity: 0.8, weight: 6 }]
        }
    }).addTo(map);

    routingControl.on('routesfound', function(e) {
        const routes = e.routes;
        if (!routes.length) return;
        const summary = routes[0].summary;
        const totalDistance = (summary.totalDistance / 1000).toFixed(1);
        const totalTime = Math.round(summary.totalTime / 60);
        const hours = Math.floor(totalTime / 60);
        const minutes = totalTime % 60;
        const timeString = `${hours > 0 ? hours + ' saat' : ''} ${minutes} dakika`;

        const summaryContainer = document.getElementById('route-summary');
        if (summaryContainer) {
            summaryContainer.innerHTML = `
                <div class="summary-item">
                    <div class="icon"><i data-lucide="route"></i></div>
                    <div>
                        <div class="value">${totalDistance} km</div>
                        <div class="label">Mesafe</div>
                    </div>
                </div>
                <div class="summary-item">
                    <div class="icon"><i data-lucide="clock"></i></div>
                    <div>
                        <div class="value">${timeString}</div>
                        <div class="label">Tahmini Süre</div>
                    </div>
                </div>
            `;
            if (window.lucide) lucide.createIcons();
        }
    });
}