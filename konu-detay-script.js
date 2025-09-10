import { initCommonFeatures } from './common.js';

// Bu script içindeki showNotification fonksiyonu için bir yer tutucu.
// Gerçekte bu fonksiyonun utils.js gibi bir dosyadan gelmesi beklenir.
function showNotification(message, type) {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // Gerçek bir bildirim sistemi bu fonksiyonu doldurmalıdır.
}

document.addEventListener('DOMContentLoaded', () => {
    initCommonFeatures().then(() => {
        initializePage();
    });
});

function getThreadIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return parseInt(params.get('id'));
}

function getLoggedInUser() {
    try {
        return JSON.parse(sessionStorage.getItem('loggedInUser'));
    } catch (e) {
        console.error("Error parsing loggedInUser from sessionStorage", e);
        return null;
    }
}

function initializePage() {
    const threadId = getThreadIdFromURL();
    if (!threadId) {
        document.querySelector('main').innerHTML = '<p class="text-red-500 text-center">Konu ID bulunamadı.</p>';
        return;
    }

    const allThreads = JSON.parse(localStorage.getItem('forumThreads')) || [];
    const currentThread = allThreads.find(t => t.id === threadId);

    if (!currentThread) {
        document.querySelector('main').innerHTML = '<p class="text-red-500 text-center">Böyle bir konu bulunamadı.</p>';
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const author = users.find(u => u.id === currentThread.authorId);

    document.title = currentThread.title;

    renderBreadcrumb(currentThread);
    renderOriginalPost(currentThread, author);
    renderSidebarInfo(currentThread);
    renderCommentForm();
    renderComments(currentThread.comments || [], users);
    updateCommentCount(currentThread.comments || []);
    setupCommentFormListener();
    setupBackButtonListener();
    setupPostActionListeners();

    if (window.lucide) {
        lucide.createIcons();
    }
}

function renderBreadcrumb(thread) {
    const container = document.getElementById('breadcrumb-container');
    if (!container) return;
    container.innerHTML = `
        <a href="forum.html" class="hover:text-orange-500">Forum</a>
        <span class="mx-2">&raquo;</span>
        <a href="forum.html?category=${thread.category}" class="hover:text-orange-500">${thread.category}</a>
        <span class="mx-2">&raquo;</span>
        <span class="text-white">${thread.title.substring(0, 50)}...</span>
    `;
}

function renderOriginalPost(thread, author) {
    const container = document.getElementById('thread-op-container');
    if (!container) return;

    const authorName = author ? `${author.name} ${author.surname}` : 'Bilinmeyen Kullanıcı';
    const authorPic = author ? author.profilePicture : 'https://placehold.co/150/64748b/F5F6FA?text=?';
    const joinDate = author && author.registrationDate ? new Date(author.registrationDate).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long' }) : '-';
    
    const imagesHTML = (thread.images && thread.images.length > 0)
        ? `<div class="post-images">${thread.images.map(src => `<a href="${src}" data-fslightbox="thread-images"><div class="post-image-item"><img src="${src}" alt="Konu Görseli"></div></a>`).join('')}</div>`
        : '';

    const threadLikes = thread.likes || 0;

    container.innerHTML = `
        <article class="post-layout">
            <aside class="author-panel">
                <a href="profil.html?id=${thread.authorId}">
                    <img src="${authorPic}" alt="${authorName}" class="author-avatar">
                </a>
                <div class="author-details text-center mt-3">
                    <a href="profil.html?id=${thread.authorId}" class="author-name hover:text-orange-500">${authorName}</a>
                    <p class="author-rank">Asfalt Kovboyu</p>
                    <p class="author-join-date">Katılım: ${joinDate}</p>
                </div>
            </aside>
            <div class="post-content-container">
                <div class="post-header">
                    <h1 class="text-3xl font-bold text-white">${thread.title}</h1>
                    <time class="post-date">${new Date(thread.date).toLocaleString('tr-TR')}</time>
                </div>
                <div class="post-body">
                    ${thread.content.replace(/\n/g, '<br>')}
                    ${imagesHTML}
                </div>
                <div class="post-footer">
                    <button class="post-action-btn like-btn" data-post-id="${thread.id}" data-type="thread">
                        <i data-lucide="thumbs-up" class="w-5 h-5"></i>
                        <span class="like-count">${threadLikes}</span>
                    </button>
                    <button class="post-action-btn reply-btn" data-post-id="${thread.id}" data-type="thread">
                        <i data-lucide="reply" class="w-5 h-5"></i>
                        <span>Yanıtla</span>
                    </button>
                </div>
            </div>
        </article>
    `;
    if (typeof refreshFsLightbox === 'function') {
        refreshFsLightbox();
    }
}

function renderSidebarInfo(thread) {
    const container = document.getElementById('thread-info-sidebar');
    if (!container) return;
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const author = users.find(u => u.id === thread.authorId);
    container.innerHTML = `
        <p><strong>Yazar:</strong> <a href="profil.html?id=${thread.authorId}" class="text-orange-400 hover:underline">${author ? `${author.name} ${author.surname}` : 'Bilinmeyen'}</a></p>
        <p><strong>Tarih:</strong> ${new Date(thread.date).toLocaleDateString('tr-TR')}</p>
        <p><strong>Kategori:</strong> ${thread.category}</p>
        <p><strong>Yorumlar:</strong> <span id="sidebar-comment-count">${thread.comments?.length || 0}</span></p>
    `;
}

function renderCommentForm() {
    const container = document.getElementById('new-comment-container');
    if (!container) return;
    const loggedInUser = getLoggedInUser();

    if (loggedInUser) {
        container.innerHTML = `
            <form id="comment-form">
                <textarea id="comment-content" rows="4" class="modern-textarea" placeholder="Yorumunuzu buraya yazın..." required></textarea>
                <div class="text-right mt-4">
                    <button type="submit" class="btn btn-primary">Yorum Yap</button>
                </div>
            </form>
        `;
    } else {
        container.innerHTML = '<div class="text-center bg-slate-800 p-4 rounded-lg">Yorum yapmak için <a href="forum.html" class="text-orange-500 underline font-bold">giriş yapmalısınız</a>.</div>';
    }
}

function renderComments(comments, users, isReply = false) {
    if (!comments || comments.length === 0) {
        return isReply ? '' : '<p class="text-center text-gray-500 py-8">Henüz hiç yorum yapılmamış. İlk yorumu sen yap!</p>';
    }

    const commentHTML = comments.map(comment => {
        const author = users.find(u => u.id === comment.authorId);
        const authorName = author ? `${author.name} ${author.surname}` : 'Bilinmeyen Kullanıcı';
        const authorPic = author ? author.profilePicture : 'https://placehold.co/150/64748b/F5F6FA?text=?';
        const commentLikes = comment.likes || 0;

        const repliesHTML = (comment.replies && comment.replies.length > 0)
            ? `<div class="replies-container">${renderComments(comment.replies, users, true)}</div>`
            : '';

        return `
            <div class="comment-wrapper">
                <article class="post-layout">
                    <aside class="author-panel">
                        <a href="profil.html?id=${comment.authorId}">
                            <img src="${authorPic}" alt="${authorName}" class="author-avatar">
                        </a>
                        <div class="author-details text-center mt-3">
                             <a href="profil.html?id=${comment.authorId}" class="author-name hover:text-orange-500">${authorName}</a>
                        </div>
                    </aside>
                    <div class="post-content-container">
                        <div class="post-header">
                             <time class="post-date">${new Date(comment.date).toLocaleString('tr-TR')}</time>
                        </div>
                        <div class="post-body">
                            <p>${comment.content.replace(/\n/g, '<br>')}</p>
                        </div>
                        <div class="post-footer">
                            <button class="post-action-btn like-btn" data-post-id="${comment.id}" data-type="comment">
                                <i data-lucide="thumbs-up" class="w-5 h-5"></i>
                                <span class="like-count">${commentLikes}</span>
                            </button>
                            <button class="post-action-btn reply-btn" data-post-id="${comment.id}" data-type="comment">
                                <i data-lucide="reply" class="w-5 h-5"></i>
                                <span>Yanıtla</span>
                            </button>
                        </div>
                    </div>
                </article>
                ${repliesHTML}
            </div>
        `;
    }).join('');

    if (!isReply) {
        const container = document.getElementById('comments-list');
        if (container) {
            container.innerHTML = commentHTML;
        }
    }

    return commentHTML;
}

function updateCommentCount(comments) {
    const countElement = document.getElementById('comment-count');
    const sidebarCountElement = document.getElementById('sidebar-comment-count');
    
    let total = 0;
    function count(commentList) {
        if (!commentList) return;
        total += commentList.length;
        commentList.forEach(c => count(c.replies));
    }
    count(comments);

    if(countElement) countElement.textContent = total;
    if(sidebarCountElement) sidebarCountElement.textContent = total;
}

function handleCommentSubmit(event) {
    event.preventDefault();
    const loggedInUser = getLoggedInUser();
    if (!loggedInUser) {
        showNotification('Yorum yapmak için giriş yapmalısınız.', 'error');
        return;
    }

    const contentTextarea = document.getElementById('comment-content');
    const content = contentTextarea.value.trim();

    if (!content) {
        showNotification('Yorum alanı boş bırakılamaz.', 'error');
        return;
    }

    const newComment = { id: Date.now(), authorId: loggedInUser.id, content: content, date: new Date().toISOString(), likes: 0, replies: [] };
    const threadId = getThreadIdFromURL();
    const allThreads = JSON.parse(localStorage.getItem('forumThreads')) || [];
    const currentThreadIndex = allThreads.findIndex(t => t.id === threadId);

    if (currentThreadIndex > -1) {
        if (!allThreads[currentThreadIndex].comments) {
            allThreads[currentThreadIndex].comments = [];
        }
        allThreads[currentThreadIndex].comments.push(newComment);
        localStorage.setItem('forumThreads', JSON.stringify(allThreads));

        const users = JSON.parse(localStorage.getItem('users')) || [];
        renderComments(allThreads[currentThreadIndex].comments, users);
        updateCommentCount(allThreads[currentThreadIndex].comments);
        contentTextarea.value = '';

        if (window.lucide) {
            lucide.createIcons();
        }
    } else {
        showNotification('Konu bulunamadığı için yorum eklenemedi.', 'error');
    }
}

function setupCommentFormListener() {
    const commentForm = document.getElementById('comment-form');
    if (commentForm) {
        commentForm.addEventListener('submit', handleCommentSubmit);
    }
}

function setupBackButtonListener() {
    const backButton = document.getElementById('back-button');
    if (backButton) {
        backButton.addEventListener('click', () => {
            window.history.back();
        });
    }
}

function setupPostActionListeners() {
    const mainContainer = document.querySelector('.col-span-12.lg\\:col-span-9');
    if(!mainContainer) return;

    mainContainer.addEventListener('click', (e) => {
        const likeButton = e.target.closest('.like-btn');
        const replyButton = e.target.closest('.reply-btn');
        const cancelReplyButton = e.target.closest('.cancel-reply-btn');
        
        if (likeButton) handleLikeClick(likeButton);
        if (replyButton) handleReplyClick(replyButton);
        if (cancelReplyButton) {
            cancelReplyButton.closest('.reply-form-container').remove();
        }
    });

    mainContainer.addEventListener('submit', (e) => {
        if (e.target.matches('.reply-form')) {
            e.preventDefault();
            handleReplySubmit(e.target);
        }
    });
}

function handleLikeClick(button) {
    const loggedInUser = getLoggedInUser();
    if (!loggedInUser) {
        showNotification('Beğenmek için giriş yapmalısınız.', 'error');
        return;
    }

    button.classList.toggle('active');
    let likeCountElement = button.querySelector('.like-count');
    let likeCount = parseInt(likeCountElement.textContent);
    
    if (button.classList.contains('active')) {
        likeCount++;
    } else {
        likeCount--;
    }
    likeCountElement.textContent = likeCount;
}

function handleReplyClick(button) {
    const loggedInUser = getLoggedInUser();
    if (!loggedInUser) {
        showNotification('Yanıtlamak için giriş yapmalısınız.', 'error');
        return;
    }
    
    const postWrapper = button.closest('.comment-wrapper, #thread-op-container > .post-layout');
    const postId = button.dataset.postId;

    const existingForm = document.querySelector('.reply-form-container');
    if (existingForm) {
        if(existingForm.parentElement === postWrapper) {
            existingForm.remove();
            return;
        }
        existingForm.remove();
    }

    const formContainer = document.createElement('div');
    formContainer.className = 'reply-form-container';
    formContainer.innerHTML = `
        <form class="reply-form" data-parent-id="${postId}">
            <textarea name="reply-content" rows="3" class="modern-textarea" placeholder="Yanıtınızı yazın..." required></textarea>
            <div class="flex justify-end gap-2 mt-2">
                <button type="button" class="btn btn-secondary btn-sm cancel-reply-btn">İptal</button>
                <button type="submit" class="btn btn-primary btn-sm">Yanıtla</button>
            </div>
        </form>
    `;
    
    postWrapper.appendChild(formContainer);
    formContainer.querySelector('textarea').focus();
}

function findCommentAndAddReply(comments, parentId, newReply) {
    for (const comment of comments) {
        if (comment.id === parentId) {
            if (!comment.replies) {
                comment.replies = [];
            }
            comment.replies.push(newReply);
            return true;
        }
        if (comment.replies && comment.replies.length > 0) {
            if (findCommentAndAddReply(comment.replies, parentId, newReply)) {
                return true;
            }
        }
    }
    return false;
}

function handleReplySubmit(form) {
    const content = form.querySelector('textarea[name="reply-content"]').value.trim();
    if (!content) {
        showNotification('Yanıt alanı boş bırakılamaz.', 'error');
        return;
    }

    const loggedInUser = getLoggedInUser();
    const parentId = parseInt(form.dataset.parentId);
    const threadId = getThreadIdFromURL();
    
    const newReply = {
        id: Date.now(),
        authorId: loggedInUser.id,
        content: content,
        date: new Date().toISOString(),
        likes: 0,
        replies: []
    };

    const allThreads = JSON.parse(localStorage.getItem('forumThreads')) || [];
    const thread = allThreads.find(t => t.id === threadId);

    if (thread) {
        let parentFound = false;
        if (thread.id === parentId) {
            if (!thread.comments) thread.comments = [];
            thread.comments.push(newReply);
            parentFound = true;
        } else {
            parentFound = findCommentAndAddReply(thread.comments, parentId, newReply);
        }

        if(parentFound) {
            localStorage.setItem('forumThreads', JSON.stringify(allThreads));
            
            const users = JSON.parse(localStorage.getItem('users')) || [];
            renderComments(thread.comments, users);
            updateCommentCount(thread.comments);
            if (window.lucide) {
                lucide.createIcons();
            }
        } else {
            showNotification('Yanıt eklenecek ana yorum bulunamadı.', 'error');
        }
    } else {
        showNotification('Yanıt eklenirken bir hata oluştu.', 'error');
    }
}