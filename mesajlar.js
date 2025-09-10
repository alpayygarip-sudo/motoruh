import { initCommonFeatures } from './common.js';
document.addEventListener('DOMContentLoaded', () => {
    initCommonFeatures();
    // --- ELEMENTLER ---
    const conversationListEl = document.getElementById('conversation-list');
    const noChatSelectedEl = document.getElementById('no-chat-selected');
    const activeChatViewEl = document.getElementById('active-chat-view');
    const chatPartnerAvatarEl = document.getElementById('chat-partner-avatar');
    const chatPartnerNameEl = document.getElementById('chat-partner-name');
    const messageContainerEl = document.getElementById('message-container');
    const messageForm = document.getElementById('message-form');
    const messageInput = document.getElementById('message-input');
    const conversationListPanel = document.getElementById('conversation-list-panel');
    const chatWindowPanel = document.getElementById('chat-window-panel');
    const chatBackBtn = document.getElementById('chat-back-btn');
    const newMessageBtn = document.getElementById('new-message-btn');
const newMessageModal = document.getElementById('new-message-modal');
const closeNewMessageModalBtn = document.getElementById('close-new-message-modal');
const userSearchInput = document.getElementById('user-search-input');
const userSearchResults = document.getElementById('user-search-results');

    // --- VERİLER ---
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const allUsers = JSON.parse(localStorage.getItem('forumUsers')) || [];
    let allMessages = JSON.parse(localStorage.getItem('messages')) || [];
    let activeConversationId = null;

    // --- KULLANICI KONTROLÜ ---
    if (!loggedInUser) {
        window.location.href = 'forum.html';
        return;
    }

    // --- YARDIMCI FONKSİYONLAR ---
    const autoResizeTextarea = (el) => {
        el.style.height = 'auto';
        el.style.height = el.scrollHeight + 'px';
    };

    // --- ANA FONKSİYONLAR ---
    function renderConversationList() {
        const userConversations = allMessages.filter(conv => conv.participants.includes(loggedInUser.id));

        if (userConversations.length === 0) {
            conversationListEl.innerHTML = `<p class="text-slate-500 text-center p-4">Henüz bir sohbetiniz yok.</p>`;
            return;
        }

        conversationListEl.innerHTML = userConversations.map(conv => {
            const partnerId = conv.participants.find(pId => pId !== loggedInUser.id);
            const partnerData = allUsers.find(u => u.id === partnerId);
            const lastMessage = conv.messages[conv.messages.length - 1];

            return `
            <div class="conversation-item" data-conversation-id="${conv.id}">
                <img src="${partnerData?.profilePicture || 'https://placehold.co/150/64748b/F5F6FA?text=?'}" alt="Avatar" class="w-12 h-12 rounded-full object-cover">
                <div class="conversation-details">
                    <p class="conversation-partner">${partnerData?.name || 'Bilinmeyen Kullanıcı'}</p>
                    <p class="last-message">${lastMessage?.text || 'Henüz mesaj yok'}</p>
                </div>
            </div>`;
        }).join('');
    }

    function renderChatWindow(conversationId) {
        activeConversationId = conversationId;
        const conversation = allMessages.find(c => c.id === conversationId);
        if (!conversation) return;
        
        const partnerId = conversation.participants.find(pId => pId !== loggedInUser.id);
        const partnerData = allUsers.find(u => u.id === partnerId);
        
        // Aktif sohbeti listede işaretle
        document.querySelectorAll('.conversation-item').forEach(item => {
            item.classList.toggle('active', item.dataset.conversationId === conversationId);
        });

        // Arayüzü güncelle
        chatPartnerAvatarEl.src = partnerData?.profilePicture || 'https://placehold.co/150/64748b/F5F6FA?text=?';
        chatPartnerNameEl.textContent = partnerData?.name || 'Bilinmeyen Kullanıcı';
        
        messageContainerEl.innerHTML = conversation.messages.map(msg => `
            <div class="chat-bubble ${msg.senderId === loggedInUser.id ? 'sent' : 'received'}">
                ${msg.text}
            </div>
        `).join('');

        // En alta kaydır
        messageContainerEl.scrollTop = messageContainerEl.scrollHeight;
        
        // Görünümleri ayarla
        noChatSelectedEl.classList.add('hidden');
        activeChatViewEl.classList.add('flex');
        activeChatViewEl.classList.remove('hidden');

        // Mobil için panelleri ayarla
        conversationListPanel.classList.add('chat-active');
        chatWindowPanel.classList.add('chat-active');
    }

    function handleSendMessage(e) {
        e.preventDefault();
        const text = messageInput.value.trim();
        if (!text || !activeConversationId) return;

        const newMessage = {
            senderId: loggedInUser.id,
            receiverId: allMessages.find(c => c.id === activeConversationId).participants.find(pId => pId !== loggedInUser.id),
            text: text,
            timestamp: new Date().toISOString(),
            isRead: false
        };

        const conversation = allMessages.find(c => c.id === activeConversationId);
        conversation.messages.push(newMessage);
        localStorage.setItem('messages', JSON.stringify(allMessages));

        messageInput.value = '';
        autoResizeTextarea(messageInput);
        renderChatWindow(activeConversationId);
        renderConversationList(); // Son mesajı güncellemek için listeyi de render et
    }


    // --- OLAY DİNLEYİCİLERİ ---
    conversationListEl.addEventListener('click', (e) => {
        const conversationItem = e.target.closest('.conversation-item');
        if (conversationItem) {
            renderChatWindow(conversationItem.dataset.conversationId);
        }
    });

    messageForm.addEventListener('submit', handleSendMessage);
    messageInput.addEventListener('input', () => autoResizeTextarea(messageInput));

    chatBackBtn.addEventListener('click', () => {
        conversationListPanel.classList.remove('chat-active');
        chatWindowPanel.classList.remove('chat-active');
        document.querySelectorAll('.conversation-item').forEach(item => item.classList.remove('active'));
        activeConversationId = null;
    });

   // --- YENİ EKLENECEK KOD (Modal Açma/Kapatma) ---
    newMessageBtn.addEventListener('click', () => {
        newMessageModal.classList.remove('hidden');
        newMessageModal.classList.add('flex');
        userSearchInput.focus();
        // Modal açıldığında tüm kullanıcıları listele
        renderUserSearchResults('');
    });

    function closeModal() {
        newMessageModal.classList.add('hidden');
        newMessageModal.classList.remove('flex');
        userSearchInput.value = '';
        userSearchResults.innerHTML = '';
    }

    closeNewMessageModalBtn.addEventListener('click', closeModal);
    newMessageModal.addEventListener('click', (e) => {
        if (e.target === newMessageModal) {
            closeModal();
        }
    });
    // --- YENİ KOD SONU ---
    // Az önceki kodun altına bu kodları ekleyin

function renderUserSearchResults(searchTerm) {
    const filteredUsers = allUsers.filter(user => 
        user.id !== loggedInUser.id && // Kendisini listeleme
        (user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
         user.surname.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if(filteredUsers.length === 0) {
        userSearchResults.innerHTML = '<p class="text-slate-500 text-center p-4">Kullanıcı bulunamadı.</p>';
        return;
    }

    userSearchResults.innerHTML = filteredUsers.map(user => `
        <div class="user-search-item" data-user-id="${user.id}">
            <img src="${user.profilePicture || 'https://placehold.co/150/64748b/F5F6FA?text=?'}" class="w-10 h-10 rounded-full object-cover">
            <span class="font-semibold">${user.name} ${user.surname}</span>
        </div>
    `).join('');
}

function startOrOpenConversation(partnerId) {
    // Mevcut bir sohbet var mı kontrol et
    let conversation = allMessages.find(c => 
        c.participants.includes(loggedInUser.id) && c.participants.includes(partnerId)
    );

    if (!conversation) {
        // Yoksa yeni bir sohbet oluştur
        conversation = {
            id: `conv_${Date.now()}`,
            participants: [loggedInUser.id, partnerId],
            messages: []
        };
        allMessages.push(conversation);
        localStorage.setItem('messages', JSON.stringify(allMessages));
        renderConversationList(); // Yeni sohbeti listeye ekle
    }
    
    // Sohbet penceresini aç
    renderChatWindow(conversation.id);
    closeModal();
}

userSearchInput.addEventListener('input', (e) => {
    renderUserSearchResults(e.target.value);
});

userSearchResults.addEventListener('click', (e) => {
    const userItem = e.target.closest('.user-search-item');
    if (userItem) {
        const partnerId = parseInt(userItem.dataset.userId);
        startOrOpenConversation(partnerId);
    }
});
function checkUrlForReceiver() {
    const params = new URLSearchParams(window.location.search);
    const receiverId = parseInt(params.get('receiverId'));

    if (receiverId && loggedInUser && receiverId !== loggedInUser.id) {
        console.log(`URL'den gelen alıcı ID'si (${receiverId}) ile sohbet başlatılıyor...`);
        // URL'yi temizleyerek sayfa yenilendiğinde tekrar aynı sohbetin açılmasını engelle
        window.history.replaceState({}, document.title, window.location.pathname);
        startOrOpenConversation(receiverId);
    }
}

    // --- BAŞLATMA ---
    renderConversationList();
    checkUrlForReceiver();
    lucide.createIcons();
});