document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENT SEÇİCİLERİ ---
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    // Dashboard Elementleri
    const statTotalUsers = document.getElementById('stat-total-users');
    const statTotalThreads = document.getElementById('stat-total-threads');
    const statTotalComments = document.getElementById('stat-total-comments');
    const dashboardActiveUsers = document.getElementById('dashboard-active-users');
    const dashboardPopularThreads = document.getElementById('dashboard-popular-threads');

    // Diğer Panel Elementleri
    const userListContainer = document.getElementById('user-management-list');
    const contentListContainer = document.getElementById('content-management-list');
    const serviceListContainer = document.getElementById('pending-services-container');
    const pendingServicesCountBadge = document.getElementById('pending-services-count');
    const activityLogList = document.getElementById('activity-log-list');
    const adminNotificationsContainer = document.getElementById('admin-notifications');

    // Revizyon Modal Elementleri
    const revisionModal = document.getElementById('revision-modal');
    const revisionForm = document.getElementById('revision-form');
    const cancelRevisionBtn = document.getElementById('cancel-revision-btn');
    
    // --- VERİ DEĞİŞKENLERİ ---
    let allUsers = [], allThreads = [], pendingServices = [], activityLog = [];
    let revisionIndex = null; // Hangi konunun düzenleneceğini takip etmek için

    // --- VERİ YÖNETİMİ ---
    function loadData() {
        allUsers = JSON.parse(localStorage.getItem('forumUsers')) || [];
        allThreads = JSON.parse(localStorage.getItem('forumThreads')) || [];
        pendingServices = JSON.parse(localStorage.getItem('pendingServices')) || [];
        activityLog = JSON.parse(localStorage.getItem('activityLog')) || [];
    }

    // --- RENDER FONKSİYONLARI ---

    function renderDashboardStats() {
        if (!statTotalUsers) return; // Dashboard panelinde değilsek çalıştırma
        statTotalUsers.textContent = allUsers.length;
        statTotalThreads.textContent = allThreads.length;

        let totalComments = 0;
        function countComments(comments) {
            totalComments += comments.length;
            comments.forEach(comment => {
                if (comment.replies && comment.replies.length > 0) countComments(comment.replies);
            });
        }
        allThreads.forEach(thread => {
            if (thread.comments) countComments(thread.comments);
        });
        statTotalComments.textContent = totalComments;
    }

    function renderUserChart() {
        const ctx = document.getElementById('user-registration-chart');
        if (!ctx) return;

        // Eğer daha önce bir grafik çizildiyse, onu yok et
        const existingChart = Chart.getChart(ctx);
        if (existingChart) {
            existingChart.destroy();
        }

        const labels = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            labels.push(d.toLocaleDateString('tr-TR', { month: 'long', day: 'numeric' }));
        }

        const data = Array(7).fill(0);
        allUsers.forEach(user => {
            if (!user.registrationDate) return;
            const regDate = new Date(user.registrationDate);
            const today = new Date();
            const diffTime = today - regDate;
            const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
            if (diffDays >= 0 && diffDays < 7) {
                const index = 6 - diffDays;
                data[index]++;
            }
        });

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Yeni Kullanıcılar',
                    data: data,
                    fill: true,
                    backgroundColor: 'rgba(255, 72, 0, 0.2)',
                    borderColor: 'rgba(255, 72, 0, 1)',
                    tension: 0.3
                }]
            },
            options: {
                scales: {
                    y: { beginAtZero: true, ticks: { color: '#A0A0A0', stepSize: 1 } },
                    x: { ticks: { color: '#A0A0A0' } }
                },
                plugins: { legend: { labels: { color: '#A0A0A0' } } }
            }
        });
    }

    function renderDashboardLists() {
        if (!dashboardActiveUsers || !dashboardPopularThreads) return;

        const userActivity = {};
        allThreads.forEach(thread => {
            userActivity[thread.authorId] = (userActivity[thread.authorId] || 0) + 2;
            function countComments(comments) {
                (comments || []).forEach(comment => {
                    userActivity[comment.authorId] = (userActivity[comment.authorId] || 0) + 1;
                    if (comment.replies) countComments(comment.replies);
                });
            }
            if (thread.comments) countComments(thread.comments);
        });

        const sortedUsers = Object.keys(userActivity).sort((a, b) => userActivity[b] - userActivity[a]).slice(0, 5);
        dashboardActiveUsers.innerHTML = sortedUsers.map(userId => {
            const user = allUsers.find(u => u.id === parseInt(userId));
            if (!user) return '';
            return `<div class="dashboard-list-item"><div class="item-info"><img src="${user.profilePicture}" class="item-avatar"><span class="item-name">${user.name} ${user.surname}</span></div><span class="item-stat">${userActivity[userId]} katkı</span></div>`;
        }).join('') || '<p class="text-gray-400 text-sm">Henüz yeterli aktivite yok.</p>';

        const sortedThreads = [...allThreads].sort((a, b) => (b.likes + (b.comments?.length || 0)) - (a.likes + (a.comments?.length || 0))).slice(0, 5);
        dashboardPopularThreads.innerHTML = sortedThreads.map(thread => {
            const interactionCount = (thread.likes || 0) + (thread.comments?.length || 0);
            return `<div class="dashboard-list-item"><div class="item-info"><span class="item-name">${thread.title}</span></div><span class="item-stat">${interactionCount} etkileşim</span></div>`;
        }).join('') || '<p class="text-gray-400 text-sm">Henüz popüler konu yok.</p>';
    }

    function renderUsers() {
        if (!userListContainer) return;
        if (allUsers.length === 0) {
            userListContainer.innerHTML = '<p class="text-gray-400">Henüz kayıtlı kullanıcı bulunmuyor.</p>';
            return;
        }
        userListContainer.innerHTML = allUsers.map((user, index) => `
            <div class="admin-card">
                <div class="info-group">
                    <h4>${user.name} ${user.surname}</h4>
                    <p>${user.email}</p>
                    <p class="status ${user.isBanned ? 'banned' : 'active'}">Durum: ${user.isBanned ? 'Banlı' : 'Aktif'}</p>
                </div>
                <div class="actions-group">
                    <button data-index="${index}" class="btn ${user.isBanned ? 'btn-primary' : 'btn-secondary'} ban-btn">${user.isBanned ? 'Banı Kaldır' : 'Banla'}</button>
                </div>
            </div>`).join('');
    }

    function renderTopics() {
        if (!contentListContainer) return;
        if (allThreads.length === 0) {
            contentListContainer.innerHTML = '<p class="text-gray-400">Henüz paylaşılmış konu bulunmuyor.</p>';
            return;
        }
        contentListContainer.innerHTML = allThreads.map((thread, index) => `
            <div class="admin-card">
                <div class="info-group">
                    <h4>${thread.title}</h4>
                    <p><strong>Yazar:</strong> ${thread.author}</p>
                    <p class="text-sm text-gray-400">${thread.content.substring(0, 100)}...</p>
                    <p class="status active">Durum: ${thread.status === 'pending_revision' ? 'Düzeltme Bekliyor' : 'Yayınlandı'}</p>
                </div>
                <div class="actions-group">
                    <button data-index="${index}" class="btn btn-secondary delete-thread-btn">Konuyu Sil</button>
                    <button data-index="${index}" class="btn btn-primary request-revision-btn">Düzeltme İste</button>
                </div>
            </div>`).join('');
    }

    function renderPendingServices() {
        if (!serviceListContainer) return;
        pendingServicesCountBadge.textContent = pendingServices.length;
        pendingServicesCountBadge.classList.toggle('hidden', pendingServices.length === 0);
        if (pendingServices.length === 0) {
            serviceListContainer.innerHTML = '<p class="text-gray-400">Onay bekleyen yeni bir öneri bulunmuyor.</p>';
            return;
        }
        serviceListContainer.innerHTML = pendingServices.map((service, index) => `
            <div class="admin-card">
                <div class="info-group">
                    <h4>${service.name}</h4>
                    <p><strong>Adres:</strong> ${service.address}, ${service.district}/${service.city}</p>
                </div>
                <div class="actions-group">
                    <button data-index="${index}" class="btn btn-secondary reject-btn">Reddet</button>
                    <button data-index="${index}" class="btn btn-primary approve-btn">Onayla</button>
                </div>
            </div>`).join('');
    }

    function renderActivityLog() {
        if (!activityLogList) return;
        if (activityLog.length === 0) {
            activityLogList.innerHTML = '<p class="text-gray-400">Henüz kaydedilmiş bir aktivite bulunmuyor.</p>';
            return;
        }
        const iconMap = { user: 'user-cog', content: 'file-text', service: 'wrench', security: 'shield-alert' };
        activityLogList.innerHTML = activityLog.map(entry => {
            const icon = iconMap[entry.type] || 'alert-circle';
            const date = new Date(entry.timestamp);
            const formattedDate = `${date.toLocaleDateString('tr-TR')} ${date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}`;
            return `<div class="log-entry" data-type="${entry.type}"><div class="log-description"><i data-lucide="${icon}" class="log-icon w-5 h-5"></i><span>${entry.description}</span></div><span class="log-timestamp">${formattedDate}</span></div>`;
        }).join('');
    }

    // --- OLAY DİNLEYİCİLERİ ---
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            button.classList.add('active');
            document.getElementById(`${button.dataset.tab}-panel`).classList.add('active');
        });
    });

    if (userListContainer) {
        userListContainer.addEventListener('click', e => {
            const index = e.target.dataset.index;
            if (!index) return;
            const user = allUsers[index];
            if (e.target.classList.contains('ban-btn')) {
                const actionText = user.isBanned ? 'banını kaldırmak' : 'banlamak';
                if (confirm(`'${user.name}' kullanıcısını ${actionText} istediğinizden emin misiniz?`)) {
                    user.isBanned = !user.isBanned;
                    localStorage.setItem('forumUsers', JSON.stringify(allUsers));
                    renderUsers();
                }
            }
        });
    }

    if (contentListContainer) {
        contentListContainer.addEventListener('click', e => {
            const index = e.target.dataset.index;
            if (index === undefined) return;
            if (e.target.classList.contains('request-revision-btn')) {
                revisionIndex = index;
                revisionModal.classList.remove('hidden');
                revisionModal.classList.add('flex');
                document.getElementById('revision-reason').focus();
            }
            if (e.target.classList.contains('delete-thread-btn')) {
                if (confirm('Konuyu silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.')) {
                    allThreads.splice(index, 1);
                    localStorage.setItem('forumThreads', JSON.stringify(allThreads));
                    renderTopics();
                    // Dashboard'u da anında güncelle
                    renderDashboardStats();
                    renderDashboardLists();
                }
            }
        });
    }
    
    if (serviceListContainer) {
        serviceListContainer.addEventListener('click', e => {
            const index = e.target.dataset.index;
            if(index === undefined) return;
            const userAddedServices = JSON.parse(localStorage.getItem('userAddedServices')) || [];
            if (e.target.classList.contains('approve-btn')) {
                userAddedServices.push(pendingServices[index]);
                localStorage.setItem('userAddedServices', JSON.stringify(userAddedServices));
            }
            pendingServices.splice(index, 1);
            localStorage.setItem('pendingServices', JSON.stringify(pendingServices));
            renderPendingServices();
        });
    }

    function closeRevisionModal() {
        revisionModal.classList.add('hidden');
        revisionModal.classList.remove('flex');
        revisionForm.reset();
        revisionIndex = null;
    }
    cancelRevisionBtn.addEventListener('click', closeRevisionModal);
    revisionModal.addEventListener('click', e => { if(e.target === revisionModal) closeRevisionModal(); });

    revisionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (revisionIndex === null) return;
        const reason = document.getElementById('revision-reason').value.trim();
        if (!reason) { alert("Lütfen bir neden belirtin."); return; }
        const thread = allThreads[revisionIndex];
        thread.status = 'pending_revision';
        const targetUser = allUsers.find(u => u.id === thread.authorId);
        if (targetUser) {
            if (!targetUser.notifications) targetUser.notifications = [];
            targetUser.notifications.unshift({ id: Date.now(), message: `Yönetici, "${thread.title}" başlıklı konunuz için bir düzeltme talep etti. Neden: "${reason}"`, link: `konu-detay.html?id=${thread.id}`, date: new Date().toISOString(), read: false });
        }
        localStorage.setItem('forumThreads', JSON.stringify(allThreads));
        localStorage.setItem('forumUsers', JSON.stringify(allUsers));
        alert("Düzeltme talebi kullanıcıya iletildi.");
        closeRevisionModal();
        renderTopics();
    });

    // --- BAŞLATMA ---
    function initialize() {
        loadData();
        renderDashboardStats();
        renderUserChart();
        renderDashboardLists();
        renderUsers();
        renderTopics();
        renderPendingServices();
        renderActivityLog();
        lucide.createIcons();
    }
    
    initialize();
});
