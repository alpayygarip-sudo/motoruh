import { initCommonFeatures } from './common.js';
import { forumCategories } from './data.js';
import { showNotification, resizeImage } from "./utils.js";

document.addEventListener('DOMContentLoaded', () => {
    initCommonFeatures();
    initializePage();
});

function initializePage() {
    setupInitialData();
    renderAuthUI();
    renderThreads(); // Sayfa yüklendiğinde konuları iskelet yükleme efektiyle getirecek
    renderPopularThreads();
    renderCategories();
    renderActiveUsers();
    setupEventListeners();
}

let currentPage = 1;
const topicsPerPage = 7;
let allThreads = [];
let users = [];
let loggedInUser = null;
let currentSearchTerm = "";
let currentSort = "latest";
let uploadedImages = [];
let tempResetCode = null;

function setupInitialData() {
    users = JSON.parse(localStorage.getItem("users")) || [];
    loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser")) || null;
    allThreads = JSON.parse(localStorage.getItem('forumThreads')) || [];
}

function getPasswordErrors(password) {
    const errors = [];
    if (password.length < 6) errors.push("en az 6 karakter");
    if (!/[A-Z]/.test(password)) errors.push("en az 1 büyük harf");
    if (!/[0-9]/.test(password)) errors.push("en az 1 rakam");
    if (!/[*!@#$%]/.test(password)) errors.push("en az 1 özel karakter (*!@#$%)");
    return errors;
}

function validatePasswordRealtime(password) {
    const rules = {
        length: document.getElementById('rule-length'),
        uppercase: document.getElementById('rule-uppercase'),
        number: document.getElementById('rule-number'),
        special: document.getElementById('rule-special')
    };
    if (!rules.length || !rules.special) return;
    rules.length.classList.toggle('valid', password.length >= 6);
    rules.uppercase.classList.toggle('valid', /[A-Z]/.test(password));
    rules.number.classList.toggle('valid', /[0-9]/.test(password));
    rules.special.classList.toggle('valid', /[*!@#$%]/.test(password));
}

function togglePasswordVisibility(e) {
    const toggleButton = e.target.closest(".toggle-password");
    if (!toggleButton) return;
    const targetId = toggleButton.dataset.target;
    const targetInput = document.getElementById(targetId);
    if (targetInput) {
        const isPassword = targetInput.type === "password";
        targetInput.type = isPassword ? "text" : "password";
        toggleButton.innerHTML = isPassword ? '<i data-lucide="eye-off"></i>' : '<i data-lucide="eye"></i>';
        if(window.lucide) lucide.createIcons();
    }
}

function renderAuthUI() {
    const authContainer = document.getElementById("auth-container");
    if (loggedInUser) {
        const currentUser = users.find((u) => u.id === loggedInUser.id);
        const profilePic = currentUser?.profilePicture || "https://placehold.co/150x150/2d2d2d/F5F6FA?text=?";
        const fullName = currentUser ? `${currentUser.name} ${currentUser.surname}`.toUpperCase() : loggedInUser.name.toUpperCase();
        authContainer.innerHTML = `<div class="flex flex-col items-center text-center gap-4 mb-4"><a href="profil.html?id=${loggedInUser.id}" title="Profil Sayfasına Git"><img src="${profilePic}" alt="Profil Resmi" class="w-20 h-20 rounded-full object-cover border-4 border-slate-700 hover:border-orange-500 transition-colors"></a><div class="font-bold text-2xl text-white truncate">${fullName}</div></div><div class="grid grid-cols-2 gap-2 py-2"><a href="profil.html?id=${loggedInUser.id}" title="Profilim" class="btn btn-secondary btn-sm justify-start gap-2"><i data-lucide="user"></i> Profilim</a><a href="mesajlar.html" title="Mesajlar" class="btn btn-secondary btn-sm justify-start gap-2"><i data-lucide="message-square"></i> Mesajlar</a><a href="hesap-detaylari.html" title="Hesap Ayarları" class="btn btn-secondary btn-sm justify-start gap-2"><i data-lucide="settings"></i> Ayarlar</a><button id="logout-btn" title="Oturumu Kapat" class="btn btn-secondary btn-sm justify-start gap-2 text-red-400 hover:bg-red-500/20 hover:border-red-500"><i data-lucide="log-out"></i> Çıkış Yap</button></div>`;
        authContainer.querySelector("#logout-btn").addEventListener("click", handleLogout);
    } else {
        authContainer.innerHTML = `<h3 class="text-xl font-bold mb-4">Üye Girişi</h3><form id="login-form" novalidate><div class="auth-form-group"><input type="email" id="login-email" class="auth-input" placeholder="E-posta Adresi" required></div><div class="auth-form-group password-wrapper"><input type="password" id="login-password" class="auth-input pr-10" placeholder="Parola" required><span class="toggle-password" data-target="login-password"><i data-lucide="eye"></i></span></div><div class="text-right text-sm mb-4"><span id="forgot-password-link" class="auth-switch-link">Şifremi Unuttum</span></div><div id="login-error" class="auth-error-message mb-4"></div><button type="submit" class="btn btn-primary w-full">Giriş Yap</button></form><p class="text-center text-sm text-gray-400 mt-4">Hesabın yok mu? <span id="show-register-form" class="auth-switch-link">Kayıt Ol</span></p>`;
        authContainer.querySelector("#show-register-form").addEventListener("click", renderRegisterForm);
        authContainer.querySelector("#forgot-password-link").addEventListener("click", renderForgotPasswordForm);
        authContainer.querySelector("#login-form").addEventListener("submit", handleLogin);
    }
    if(window.lucide) lucide.createIcons();
}

function renderRegisterForm() {
    const authContainer = document.getElementById("auth-container");
    authContainer.innerHTML = `
    <h3 class="text-xl font-bold mb-4">Kayıt Ol</h3>
    <form id="register-form" novalidate>
        <div class="grid grid-cols-2 gap-4">
            <div class="auth-form-group col-span-1"><input type="text" id="register-name" class="auth-input" placeholder="İsim" required></div>
            <div class="auth-form-group col-span-1"><input type="text" id="register-surname" class="auth-input" placeholder="Soyisim" required></div>
        </div>
        <div class="auth-form-group"><input type="email" id="register-email" class="auth-input" placeholder="E-posta" required></div>
        <div class="auth-form-group">
            <label class="text-xs text-gray-400 mb-1 block">Doğum Tarihi</label>
            <div class="grid grid-cols-3 gap-2">
                <select id="register-day" class="modern-input" required><option value="">Gün</option></select>
                <select id="register-month" class="modern-input" required><option value="">Ay</option></select>
                <select id="register-year" class="modern-input" required><option value="">Yıl</option></select>
            </div>
        </div>
        <div class="auth-form-group password-wrapper"><input type="password" id="register-password" class="auth-input pr-10" placeholder="Parola" required><span class="toggle-password" data-target="register-password"><i data-lucide="eye"></i></span></div>
        <div class="auth-form-group password-wrapper"><input type="password" id="register-password-confirm" class="auth-input pr-10" placeholder="Parola Tekrar" required><span class="toggle-password" data-target="register-password-confirm"><i data-lucide="eye"></i></span></div>
        <ul class="password-rules"><li id="rule-length">En az 6 karakter</li><li id="rule-uppercase">En az 1 büyük harf</li><li id="rule-number">En az 1 rakam</li><li id="rule-special">En az 1 özel karakter (*!@#$%)</li></ul>
        <div id="register-error" class="auth-error-message mb-4"></div>
        <button type="submit" class="btn btn-primary w-full">Kayıt Ol ve Giriş Yap</button>
    </form>
    <p class="text-center text-sm text-gray-400 mt-4">Zaten üye misin? <span id="show-login-form" class="auth-switch-link">Giriş Yap</span></p>`;
    
    const daySelect = authContainer.querySelector('#register-day');
    const monthSelect = authContainer.querySelector('#register-month');
    const yearSelect = authContainer.querySelector('#register-year');
    for (let i = 1; i <= 31; i++) daySelect.innerHTML += `<option value="${i}">${i}</option>`;
    const aylar = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    aylar.forEach((ay, index) => { monthSelect.innerHTML += `<option value="${index + 1}">${ay}</option>`; });
    const currentYear = new Date().getFullYear();
    const maxYear = currentYear - 18;
    const minYear = maxYear - 80;
    for (let i = maxYear; i >= minYear; i--) yearSelect.innerHTML += `<option value="${i}">${i}</option>`;
    
    authContainer.querySelector("#show-login-form").addEventListener("click", renderAuthUI);
    authContainer.querySelector("#register-form").addEventListener("submit", handleRegister);
    const passwordInput = authContainer.querySelector('#register-password');
    passwordInput.addEventListener('input', () => validatePasswordRealtime(passwordInput.value));
    if(window.lucide) lucide.createIcons();
}

function renderForgotPasswordForm() {
    const authContainer = document.getElementById("auth-container");
    authContainer.innerHTML = `<h3 class="text-xl font-bold mb-4">Şifremi Unuttum</h3><form id="forgot-password-form" novalidate><p class="text-sm text-gray-400 mb-4">Kayıtlı e-posta adresinizi girin, size bir sıfırlama kodu göndereceğiz.</p><div class="auth-form-group"><input type="email" id="forgot-email" class="auth-input" placeholder="E-posta Adresi" required></div><button type="submit" class="btn btn-primary w-full mt-4">Sıfırlama Kodu Gönder</button></form><p class="text-center text-sm text-gray-400 mt-4"><span id="back-to-login" class="auth-switch-link">Giriş'e Geri Dön</span></p>`;
    authContainer.querySelector("#back-to-login").addEventListener("click", renderAuthUI);
    authContainer.querySelector("#forgot-password-form").addEventListener("submit", handleForgotPassword);
}

function renderResetPasswordForm(email) {
    const authContainer = document.getElementById("auth-container");
    authContainer.innerHTML = `<h3 class="text-xl font-bold mb-4">Şifre Yenile</h3><form id="reset-password-form" novalidate><p class="text-sm text-gray-400 mb-4">${email} adresine gönderilen kodu girin.</p><div class="auth-form-group"><input type="text" id="reset-code" class="auth-input" placeholder="Sıfırlama Kodu" required></div><div class="auth-form-group password-wrapper"><input type="password" id="reset-new-password" class="auth-input pr-10" placeholder="Yeni Parola" required><span class="toggle-password" data-target="reset-new-password"><i data-lucide="eye"></i></span></div><div class="auth-form-group password-wrapper"><input type="password" id="reset-confirm-password" class="auth-input pr-10" placeholder="Yeni Parola Tekrar" required><span class="toggle-password" data-target="reset-confirm-password"><i data-lucide="eye"></i></span></div><div id="reset-error" class="auth-error-message mb-4"></div><button type="submit" class="btn btn-primary w-full mt-4">Şifreyi Yenile ve Giriş Yap</button></form><p class="text-center text-sm text-gray-400 mt-4"><span id="back-to-login" class="auth-switch-link">Giriş'e Geri Dön</span></p>`;
    authContainer.querySelector("#back-to-login").addEventListener("click", renderAuthUI);
    authContainer.querySelector("#reset-password-form").addEventListener("submit", (e) => handleResetPassword(e, email));
    if(window.lucide) lucide.createIcons();
}

// GÜNCELLEME: İskelet Yükleme, Gelişmiş Kart Yapısı ve Gelişmiş Boş Durum mantığı eklendi.
function renderThreads() {
    const threadList = document.getElementById("thread-list");

    // Geçici İskelet HTML'i oluştur
    let skeletonHTML = '';
    for (let i = 0; i < 3; i++) { // 3 tane iskelet kartı gösterelim
        skeletonHTML += `
            <div class="skeleton-card">
                <div class="flex items-start gap-4">
                    <div class="flex flex-col items-center flex-shrink-0 w-20">
                        <div class="skeleton w-12 h-12 rounded-full"></div>
                        <div class="skeleton h-4 w-full mt-2"></div>
                    </div>
                    <div class="flex-grow space-y-3">
                        <div class="skeleton h-4 w-3/4"></div>
                        <div class="skeleton h-4 w-1/2"></div>
                        <div class="skeleton h-4 w-full mt-2"></div>
                        <div class="skeleton h-4 w-full"></div>
                    </div>
                </div>
            </div>`;
    }
    threadList.innerHTML = skeletonHTML;

    // Gerçek render işlemini küçük bir gecikmeyle simüle et
    // Backend'e geçtiğinde bu setTimeout yerine fetch işleminin .then() bloğu gelecek
    setTimeout(() => {
        let threadsToRender = [...allThreads];

        if (currentSearchTerm) {
            threadsToRender = threadsToRender.filter(t => t.title.toLowerCase().includes(currentSearchTerm) || t.content.toLowerCase().includes(currentSearchTerm));
        }
        if (currentSort === "latest") {
            threadsToRender.sort((a, b) => new Date(b.date) - new Date(a.date));
        } else if (currentSort === "popular") {
            threadsToRender.sort((a, b) => (b.comments?.length || 0) - (a.comments?.length || 0));
        }
        
        const startIndex = (currentPage - 1) * topicsPerPage;
        const endIndex = startIndex + topicsPerPage;
        const paginatedThreads = threadsToRender.slice(startIndex, endIndex);

        if (paginatedThreads.length > 0) {
            threadList.innerHTML = paginatedThreads.map((thread) => {
                const author = users.find(u => u.id === thread.authorId) || { name: 'Bilinmeyen', surname: 'Kullanıcı', profilePicture: 'https://placehold.co/150/64748b/F5F6FA?text=?' };
                const authorFullName = `${author.name} ${author.surname}`;
                const authorProfilePic = author.profilePicture;
                const threadDate = new Date(thread.date).toLocaleString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
                return `
                <div class="thread-card group" data-href="konu-detay.html?id=${thread.id}">
                    <div class="flex items-start gap-4">
                        <div class="flex flex-col items-center flex-shrink-0 w-20 text-center">
                            <a href="profil.html?id=${thread.authorId}" title="${authorFullName} profilini gör">
                                <img src="${authorProfilePic}" alt="${authorFullName}" class="w-12 h-12 rounded-full object-cover border-2 border-slate-700 hover:border-orange-500 transition-colors">
                            </a>
                            <a href="profil.html?id=${thread.authorId}" class="mt-2 text-xs font-semibold text-gray-300 hover:text-orange-500 hover:underline truncate-text-single-line w-full" title="${authorFullName} profilini gör">
                                ${authorFullName}
                            </a>
                        </div>
                        <div class="flex-grow">
                            <h2 class="text-xl font-bold text-white transition-colors group-hover:text-orange-500">
                                ${thread.title} 
                                ${thread.bestAnswerId ? '<span class="text-xs font-semibold text-green-400 ml-2">[ÇÖZÜLDÜ]</span>' : ''}
                            </h2>
                            <p class="text-sm text-gray-400 mt-1">
                                <span class="font-semibold text-orange-400">${thread.category}</span> kategorisinde, ${threadDate}
                            </p>
                            <p class="text-gray-300 mt-3">${thread.content.substring(0, 150)}...</p>
                            
                            <div class="flex items-center gap-6 text-gray-400 text-sm mt-4 pt-3 border-t border-slate-700/50">
                                <div class="flex items-center gap-2" title="Yorumlar">
                                    <i data-lucide="message-square" class="w-4 h-4"></i>
                                    <span>${thread.comments?.length || 0}</span>
                                </div>
                                <div class="flex items-center gap-2" title="Beğeniler">
                                    <i data-lucide="thumbs-up" class="w-4 h-4"></i>
                                    <span>${thread.reactions?.length || 0}</span>
                                </div>
                                <div class="flex items-center gap-2" title="Görüntülenme">
                                    <i data-lucide="eye" class="w-4 h-4"></i>
                                    <span>${Math.floor((thread.comments?.length || 0) * 3.7) + 5}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
            }).join("");
        } else {
            // GÜNCELLEME: Gelişmiş boş durum (empty state) eklendi.
            threadList.innerHTML = `
                <div class="text-center py-16 px-6 bg-slate-800 rounded-lg border-2 border-dashed border-slate-700">
                    <i data-lucide="ghost" class="w-16 h-16 mx-auto text-slate-600 mb-4"></i>
                    <h3 class="text-2xl font-bold text-white mb-2">Burada Henüz Bir Şey Yok</h3>
                    <p class="text-gray-400 mb-6">Görünüşe göre bu kriterlere uyan bir konu bulunamadı.</p>
                    <button id="start-first-thread-btn" class="btn btn-primary">
                        <i data-lucide="plus" class="w-5 h-5 mr-2"></i>
                        İlk Konuyu Sen Başlat!
                    </button>
                </div>`;
            document.getElementById('start-first-thread-btn').addEventListener('click', () => {
                document.getElementById('new-thread-prompt').click();
            });
        }

        renderPagination(threadsToRender.length);
        if(window.lucide) lucide.createIcons();
    }, 500);
}

function renderPagination(totalTopics) {
    const paginationControls = document.getElementById("pagination-controls");
    if (!paginationControls) return;
    const totalPages = Math.ceil(totalTopics / topicsPerPage);
    if (totalPages <= 1) { paginationControls.innerHTML = ""; return; }
    let buttonsHTML = `<button class="pagination-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>&laquo;</button>`;
    for (let i = 1; i <= totalPages; i++) { buttonsHTML += `<button class="pagination-btn ${i === currentPage ? "active" : ""}" data-page="${i}">${i}</button>`; }
    buttonsHTML += `<button class="pagination-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""}>&raquo;</button>`;
    paginationControls.innerHTML = buttonsHTML;
}

function renderCategories() {
    const categoryList = document.getElementById("category-filter-list");
    if (categoryList) categoryList.innerHTML = forumCategories.map((cat) => `<a href="#" class="block text-gray-300 hover:text-orange-500 transition-colors">${cat}</a>`).join("");
}

function renderPopularThreads() {
    const popularThreadsList = document.getElementById("popular-threads-list");
    if (!popularThreadsList) return;
    const popular = [...allThreads].filter((t) => t.status === "published" || !t.status).sort((a, b) => (b.comments?.length || 0) - (a.comments?.length || 0)).slice(0, 5);
    popularThreadsList.innerHTML = popular.length > 0 ? popular.map((t) => `<a href="konu-detay.html?id=${t.id}" class="block truncate-text-single-line" title="${t.title}">${t.title}</a>`).join("") : '<p class="text-gray-400 text-sm">Henüz popüler konu yok.</p>';
}

function renderActiveUsers() {
    const activeUsersList = document.getElementById("active-users-list");
    if (!activeUsersList || users.length === 0 || allThreads.length === 0) return;
    const userActivity = {};
    users.forEach(user => { userActivity[user.id] = { ...user, score: 0 }; });
    allThreads.forEach(thread => {
        if (userActivity[thread.authorId]) userActivity[thread.authorId].score += 2;
        function countComments(comments) {
            if (!comments) return;
            comments.forEach(comment => {
                if (userActivity[comment.authorId]) userActivity[comment.authorId].score += 1;
                if (comment.replies) countComments(comment.replies);
            });
        }
        if (thread.comments) countComments(thread.comments);
    });
    const sortedUsers = Object.values(userActivity).filter(u => u.score > 0).sort((a, b) => b.score - a.score).slice(0, 5);
    if (sortedUsers.length === 0) { activeUsersList.innerHTML = '<p class="text-gray-400 text-sm">Henüz aktif kullanıcı yok.</p>'; return; }
    activeUsersList.innerHTML = sortedUsers.map(user => `
        <div class="user-list-item">
            <a href="profil.html?id=${user.id}"><img src="${user.profilePicture}" alt="${user.name}" class="user-avatar"></a>
            <div class="user-info">
                <a href="profil.html?id=${user.id}" class="user-name hover:text-orange-500">${user.name} ${user.surname}</a>
                <p class="user-stats">${user.score} Katkı Puanı</p>
            </div>
        </div>`).join('');
    if(window.lucide) lucide.createIcons();
}

function handleLogout() {
    loggedInUser = null;
    sessionStorage.removeItem("loggedInUser");
    renderAuthUI();
    renderThreads();
}

async function handleLogin(e) {
    e.preventDefault();
    const form = e.target;
    const errorDiv = form.querySelector("#login-error");
    errorDiv.textContent = "";
    const email = form.querySelector("#login-email").value.trim();
    const password = form.querySelector("#login-password").value;
    if (!email || !password) {
        errorDiv.textContent = "Lütfen tüm alanları doldurun.";
        return;
    }
    const mockUser = { id: 1, name: "Motorcu", surname: "Dostu", email, profilePicture: "https://placehold.co/150x150/ff4800/FFFFFF?text=M", registrationDate: new Date().toISOString(), about: "Motosiklet tutkunu, yollarda olmayı seven biriyim.", garage: [] };
    let allUsers = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = allUsers.some(user => user.id === mockUser.id);
    if (!userExists) {
        allUsers.push(mockUser);
        localStorage.setItem('users', JSON.stringify(allUsers));
        users = allUsers;
    }
    loggedInUser = mockUser;
    sessionStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
    showNotification('Giriş başarılı!', 'success');
    renderAuthUI();
    renderThreads();
}

async function handleRegister(e) {
    e.preventDefault();
    const form = e.target;
    const errorDiv = form.querySelector("#register-error");
    errorDiv.textContent = "";
    const name = form.querySelector("#register-name").value.trim();
    const surname = form.querySelector("#register-surname").value.trim();
    const email = form.querySelector("#register-email").value.trim();
    const password = form.querySelector("#register-password").value;
    const day = form.querySelector("#register-day").value;
    const month = form.querySelector("#register-month").value;
    const year = form.querySelector("#register-year").value;
    const dob = (day && month && year) ? `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}` : null;
    if (!name || !surname || !email || !password || !dob) {
        errorDiv.textContent = "Lütfen tüm alanları doldurun.";
        return;
    }
    const newUser = { id: Date.now(), name, surname, email, password, profilePicture: `https://placehold.co/150x150/2d2d2d/F5F6FA?text=${name.charAt(0)}`, registrationDate: new Date().toISOString(), isEmailVerified: false, garage: [], coverPicture: '', about: '' };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    loggedInUser = newUser;
    sessionStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
    showNotification('Başarıyla kayıt oldun ve giriş yaptın!', 'success');
    renderAuthUI();
    renderThreads();
}

function handleForgotPassword(e) {
    e.preventDefault();
    const email = e.target.querySelector("#forgot-email").value.trim();
    const user = users.find((u) => u.email === email);
    if (!user) { showNotification("Bu e-posta adresi sistemde kayıtlı değil.", "error"); return; }
    tempResetCode = Math.floor(100000 + Math.random() * 900000).toString();
    showNotification(`Sıfırlama kodunuz (simülasyon): ${tempResetCode}`, "info", 10000);
    renderResetPasswordForm(email);
}

function handleResetPassword(e, email) {
    e.preventDefault();
    const form = e.target;
    const errorDiv = form.querySelector('#reset-error');
    const code = form.querySelector('#reset-code').value;
    const newPassword = form.querySelector('#reset-new-password').value;
    const confirmPassword = form.querySelector('#reset-confirm-password').value;
    if(code !== tempResetCode) { errorDiv.textContent = "Sıfırlama kodu hatalı."; return; }
    if(newPassword !== confirmPassword) { errorDiv.textContent = "Yeni parolalar eşleşmiyor."; return; }
    const passwordErrors = getPasswordErrors(newPassword);
    if(passwordErrors.length > 0) { errorDiv.textContent = "Yeni parola kurallara uymuyor."; return; }
    const userIndex = users.findIndex(u => u.email === email);
    users[userIndex].password = newPassword;
    localStorage.setItem('users', JSON.stringify(users));
    tempResetCode = null;
    showNotification('Şifreniz başarıyla yenilendi!', 'success');
    const user = users[userIndex];
    loggedInUser = { id: user.id, name: user.name, surname: user.surname };
    sessionStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
    renderAuthUI();
    renderThreads();
}
     
function handleNewEventSubmit(e) {
    if (!loggedInUser) {
        alert('Yeni sürüş oluşturmak için giriş yapmalısınız.');
        return;
    }
    const newEvent = {
        _id: `event_${Date.now()}`,
        eventName: document.getElementById('event-name').value,
        description: document.getElementById('event-description').value,
        meetupPoint: document.getElementById('event-meetup').value,
        city: document.getElementById('event-city').value,
        eventDate: document.getElementById('event-date').value,
        maxAttendees: document.getElementById('event-max-attendees').value,
        authorId: loggedInUser.id,
        authorName: `${loggedInUser.name} ${loggedInUser.surname}`,
        attendees: []
    };
    const allEvents = JSON.parse(localStorage.getItem('forumEvents')) || [];
    allEvents.push(newEvent);
    localStorage.setItem('forumEvents', JSON.stringify(allEvents));
}

function handleNewThreadSubmit(e) {
    e.preventDefault();
    const submitButton = document.getElementById('submit-new-thread-btn');
    const loadingBar = submitButton.querySelector(".btn-loading-bar");
    const buttonText = submitButton.querySelector(".btn-text");

    buttonText.textContent = "Yayınlanıyor...";
    loadingBar.style.width = "100%";
    submitButton.disabled = true;

    try {
        const title = document.getElementById("thread-title").value.trim();
        const content = document.getElementById("thread-content").value.trim();
        const category = document.getElementById("thread-category").value;
        if (!title || !content || !category) {
            showNotification("Başlık, içerik ve kategori alanları boş bırakılamaz.", "error");
            throw new Error("Validation failed");
        }
        const newThread = { id: Date.now(), title, content, category, authorId: loggedInUser.id, date: new Date().toISOString(), images: uploadedImages, comments: [], reactions: [], bestAnswerId: null, status: "published" };
        allThreads.unshift(newThread);
        localStorage.setItem('forumThreads', JSON.stringify(allThreads));
        showNotification("Konu başarıyla yayınlandı!", "success");
        currentPage = 1;
        renderThreads();
        document.getElementById("new-thread-form").reset();
        document.getElementById("image-preview-container").innerHTML = "";
        uploadedImages = [];
        document.getElementById("close-modal-btn").click();
    } catch (error) {
        if (error.message !== "Validation failed") { showNotification("Konu yayınlanırken bir hata oluştu.", 'error'); }
    } finally {
        loadingBar.style.width = "0%";
        buttonText.textContent = "Konuyu Yayınla";
        submitButton.disabled = false;
    }
}

function setupEventListeners() {
    const authContainer = document.getElementById("auth-container");
    const threadList = document.getElementById("thread-list");
    const newThreadPrompt = document.getElementById("new-thread-prompt");
    const closeModalBtn = document.getElementById("close-modal-btn");
    const newThreadForm = document.getElementById("new-thread-form");
    const addImageBtn = document.getElementById("add-image-btn");
    const imageInput = document.getElementById("thread-images");
    const imagePreviewContainer = document.getElementById("image-preview-container");
    const searchThreadsInput = document.getElementById("search-threads");
    const sortBySelect = document.getElementById("sort-by");
    const paginationControls = document.getElementById("pagination-controls");
    const tabButtons = document.querySelectorAll('.tab-btn');
    const newEventModal = document.getElementById('new-event-modal');
    const newEventForm = document.getElementById('new-event-form');

    authContainer.addEventListener("click", (e) => {
        if (e.target.closest(".toggle-password")) { togglePasswordVisibility(e); }
    });

    newThreadPrompt.addEventListener("click", () => {
        if (!loggedInUser) {
            showNotification("Yeni konu açmak için giriş yapmalısınız.", "error");
            return;
        }
        const categorySelect = document.getElementById("thread-category");
        if (categorySelect) categorySelect.innerHTML = forumCategories.map((cat) => `<option value="${cat}">${cat}</option>`).join("");
        document.getElementById("new-thread-modal").classList.replace("hidden", "flex");
    });
    
    closeModalBtn.addEventListener("click", () => { document.getElementById("new-thread-modal").classList.replace("flex", "hidden"); });
    newThreadForm.addEventListener("submit", handleNewThreadSubmit);
    addImageBtn.addEventListener("click", () => imageInput.click());
    
    imageInput.addEventListener("change", async (e) => {
        const files = Array.from(e.target.files);
        if (!files.length) return;
        imagePreviewContainer.innerHTML = '<p class="text-gray-300">Görseller işleniyor...</p>';
        uploadedImages = [];
        try {
            const resizedDataUrls = await Promise.all(files.map(file => resizeImage(file, 800, 800)));
            imagePreviewContainer.innerHTML = "";
            uploadedImages = resizedDataUrls;
            uploadedImages.forEach((dataUrl, index) => {
                const previewCard = document.createElement("div");
                previewCard.className = "image-preview-card";
                previewCard.innerHTML = `<img src="${dataUrl}" alt="Önizleme"><button type="button" class="delete-preview-btn" data-index="${index}"><i data-lucide="x"></i></button>`;
                imagePreviewContainer.appendChild(previewCard);
            });
            if(window.lucide) lucide.createIcons();
        } catch (error) {
            imagePreviewContainer.innerHTML = '<p class="text-red-500">Görsel işlenirken hata oluştu.</p>';
            showNotification("Görsellerden biri işlenemedi.", "error");
        }
    });

    imagePreviewContainer.addEventListener('click', (e) => {
        const deleteButton = e.target.closest('.delete-preview-btn');
        if (!deleteButton) return;
        const indexToRemove = parseInt(deleteButton.dataset.index, 10);
        uploadedImages.splice(indexToRemove, 1);
        const cardToRemove = deleteButton.parentElement;
        cardToRemove.remove();
    });

    threadList.addEventListener('click', (e) => {
        const card = e.target.closest('.thread-card');
        if (!card) return;
        const isInteractive = e.target.closest('a, button');
        if (!isInteractive) {
            const targetURL = card.dataset.href;
            if (targetURL) {
                window.location.href = targetURL;
            }
        }
    });

    searchThreadsInput.addEventListener("input", (e) => { currentSearchTerm = e.target.value.toLowerCase(); currentPage = 1; renderThreads(); });
    sortBySelect.addEventListener("change", (e) => { currentSort = e.target.value; currentPage = 1; renderThreads(); });
    paginationControls.addEventListener("click", (e) => { 
        const button = e.target.closest(".pagination-btn"); 
        if (button && !button.disabled) { 
            currentPage = parseInt(button.dataset.page); 
            renderThreads(); 
            window.scrollTo({ top: 0, behavior: "smooth" }); 
        } 
    });

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tab = button.dataset.tab;
            if (tab === 'events') {
                window.location.href = 'surusler.html';
                return;
            }
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
            button.classList.add('active');
            document.getElementById(tab + '-panel').classList.add('active');
        });
    });

    if(newEventModal) {
        document.querySelectorAll('.close-event-modal-btn, .cancel-event-btn').forEach(btn => {
            btn.addEventListener('click', () => newEventModal.classList.replace('flex', 'hidden'));
        });
        newEventForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleNewEventSubmit(e);
            newEventModal.classList.replace('flex', 'hidden');
        });
    }
}