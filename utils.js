import { motorcycles, specExplanations } from './data.js';

const videoModal = document.getElementById('video-modal');
const videoModalContent = videoModal ? videoModal.querySelector('.video-modal-content') : null;
const videoPlayerContainer = document.getElementById('video-player-container');
const closeVideoModalBtn = document.getElementById('close-video-modal');
const videoModalTitle = document.getElementById('video-modal-title');
const videoLoader = document.getElementById('video-loader');
const motoDetailsPanel = document.getElementById('moto-details-panel');
const modalMotoImage = document.getElementById('modal-moto-image');
const modalMotoName = document.getElementById('modal-moto-name');
const modalMotoSpecs = document.getElementById('modal-moto-specs');

function setupGlobalEventListeners() {
    // Video Modal Kontrolleri
    const videoModal = document.getElementById('video-modal');
    if (videoModal) {
        const closeVideoModalBtn = document.getElementById('close-video-modal');
        if(closeVideoModalBtn) {
            closeVideoModalBtn.addEventListener('click', () => hideVideoPlayer());
        }
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                hideVideoPlayer();
            }
        });
        // Modal içindeki "Diğer Videolar" linklerine tıklandığında çalışacak olay delegasyonu
        const motoDetailsPanel = document.getElementById('moto-details-panel');
        if (motoDetailsPanel) {
            motoDetailsPanel.addEventListener('click', (e) => {
                const relatedVideoBtn = e.target.closest('.related-video-item');
                if (!relatedVideoBtn) return;

                e.preventDefault();

                const motoId = parseInt(relatedVideoBtn.dataset.motoId);
                const videoType = relatedVideoBtn.dataset.videoType;
                const moto = motorcycles.find(m => m.id === motoId);
                
                if (!moto) {
                    console.error('Motosiklet bulunamadı:', motoId);
                    return;
                }
                const testTypeTitles = { 'acceleration': '0-100km/s Hızlanma', 'topSpeed': 'Maksimum Hız', 'seatHeight': 'Sele Boyu', 'techReview': 'Teknik İnceleme' };
                const videoData = {
                    videoSrc: moto.videos[videoType],
                    videoTitle: `${moto.name} | ${testTypeTitles[videoType]}`,
                    moto: moto,
                    videoType: videoType
                };
                showVideoPlayer(videoData); 
            });
        }
    }

    // Detay Modal Kontrolleri
    const detailModal = document.getElementById('detail-modal');
    if (detailModal) {
        const closeModalBtn = document.getElementById('close-modal');
        if(closeModalBtn) {
            closeModalBtn.addEventListener('click', () => hideDetails());
        }
        detailModal.addEventListener('click', (e) => {
            if (e.target.id === 'detail-modal') hideDetails();
        });
    }

    // Yukarı Çık Butonu Kontrolü
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            scrollToTopBtn.classList.toggle('visible', window.scrollY > 400);
        });
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

export function showVideoPlayer(videoData) {
    const videoModal = document.getElementById('video-modal');
    if (!videoModal) return;
    const { videoSrc, videoTitle, moto, videoType } = videoData;

    const elements = {
        title: document.getElementById('video-modal-title'),
        playerContainer: document.getElementById('video-player-container'),
        image: document.getElementById('modal-moto-image'),
        name: document.getElementById('modal-moto-name'),
        specs: document.getElementById('modal-moto-specs'),
        related: document.getElementById('related-videos-container'),
        content: videoModal.querySelector('.video-modal-content')
    };
    if (Object.values(elements).some(el => !el)) {
        console.error("Video modal elementlerinden biri eksik.");
        return;
    }

    elements.title.textContent = videoTitle;
    elements.image.src = moto.image;
    elements.name.textContent = moto.name;
    elements.specs.innerHTML = Object.entries(moto.specs).map(([key, value]) => `
        <div class="flex justify-between border-b border-slate-700/50 py-1.5"><span class="text-slate-400">${key}</span><span class="font-bold text-white">${value}</span></div>
    `).join('');

    const testTypeTitles = { 'acceleration': '0-100km/s Hızlanma', 'topSpeed': 'Maksimum Hız', 'seatHeight': 'Sele Boyu', 'techReview': 'Teknik İnceleme' };
    elements.related.innerHTML = Object.keys(moto.videos || {}).map(type => {
        if (type === videoType) return '';
        return `<a href="#" class="related-video-item" data-moto-id="${moto.id}" data-video-type="${type}"><i data-lucide="play-circle" class="w-5 h-5 text-orange-400"></i><span>${testTypeTitles[type]}</span></a>`;
    }).join('') || '<p class="text-sm text-slate-500">Bu modele ait başka video bulunmuyor.</p>';
    
    elements.playerContainer.innerHTML = `<video controls autoplay class="w-full h-full" src="${videoSrc}"></video>`;
    document.body.classList.add('modal-open');
    videoModal.classList.remove('hidden');
    videoModal.classList.add('flex');
    setTimeout(() => {
        videoModal.classList.remove('opacity-0');
        elements.content.classList.remove('scale-95');
    }, 10);
    lucide.createIcons();
}

export function hideVideoPlayer() {
    const videoModal = document.getElementById('video-modal');
    if (!videoModal) return;
    videoModal.classList.add('opacity-0');
    videoModal.querySelector('.video-modal-content').classList.add('scale-95');
    setTimeout(() => {
        videoModal.classList.add('hidden');
        videoModal.classList.remove('flex');
        const player = document.getElementById('video-player-container');
        if (player) player.innerHTML = '';
    }, 300);
    document.body.classList.remove('modal-open');
}

export function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    if (!scrollToTopBtn) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

export function showNotification(message, type = 'info', duration = 4000) {
    const container = document.getElementById('notification-container');
    if (!container) return;
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    container.appendChild(notification);
    setTimeout(() => {
        notification.classList.add('fade-out');
        notification.addEventListener('animationend', () => notification.remove());
    }, duration);
}

export function showDetails(moto) {
    const detailModal = document.getElementById('detail-modal');
    const modalContent = document.getElementById('modal-content');
    if (!detailModal || !modalContent) return;

    const testTypeTitles = { 'acceleration': '0-100km/s Hızlanma', 'topSpeed': 'Maksimum Hız', 'seatHeight': 'Sele Boyu', 'techReview': 'Teknik İnceleme' };
    modalContent.innerHTML = `
        <div class="relative">
            <div class="h-64 md:h-80 w-full rounded-t-2xl overflow-hidden relative"><img src="${moto.image}" alt="${moto.name}" class="w-full h-full object-cover"><div class="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div></div>
            <div class="absolute bottom-0 left-0 p-8"><p class="text-lg font-semibold text-orange-400">${moto.brand} / ${moto.category}</p><h2 class="text-4xl md:text-5xl font-bold text-white">${moto.name}</h2></div>
        </div>
        <div class="p-8 space-y-8">
            <section><h3 class="text-2xl font-bold text-white mb-4 border-b-2 border-orange-500 pb-2 inline-block">Teknik Özellikler</h3><div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                ${Object.entries(moto.specs).map(([key, value]) => {
                    const explanation = specExplanations[key];
                    return `<div class="tooltip-container"><div class="info-icon-wrapper"><span>${key}</span>${explanation ? `<i data-lucide="info" class="info-icon"></i><div class="tooltip-content"><p>${explanation.short}</p></div>` : ''}</div><span class="font-semibold text-white">${value}</span></div>`;
                }).join('')}
            </div></section>
            <section><h3 class="text-2xl font-bold text-white mb-4 border-b-2 border-orange-500 pb-2 inline-block">Videolar</h3><div class="video-gallery-grid">
                ${Object.entries(moto.videos).map(([type, src]) => `
                    <div class="video-thumbnail-wrapper" data-video-src="${src}" data-moto-id="${moto.id}" data-video-type="${type}" data-video-title="${moto.name} | ${testTypeTitles[type]}">
                        <img src="${moto.image}" alt="${testTypeTitles[type]}" class="video-thumbnail-image"><div class="video-thumbnail-overlay"><i data-lucide="play" class="w-12 h-12 text-white"></i></div><p class="video-thumbnail-title">${testTypeTitles[type]}</p>
                    </div>`).join('')}
            </div></section>
        </div>`;

    detailModal.classList.remove('hidden');
    detailModal.classList.add('flex');
    document.body.classList.add('modal-open');
    lucide.createIcons();
}
export function renderComments(container, threadData, allUsers = [], loggedInUser = null) {
    const renderCommentBranch = (commentsArray) => {
        if (!commentsArray || commentsArray.length === 0) return '';
        return commentsArray.map(comment => {
            const authorData = allUsers.find(u => u.id === comment.authorId);
            const authorPic = authorData?.profilePicture || 'https://placehold.co/150/64748b/F5F6FA?text=?';
            const isCommentOwner = loggedInUser && loggedInUser.id === comment.authorId;
            const isThreadOwner = loggedInUser && loggedInUser.id === threadData.authorId;
            const isBestAnswer = threadData.bestAnswerId === comment.id;
            const userReaction = loggedInUser ? (comment.reactions || []).find(r => r.userId === loggedInUser.id) : null;
            const reactionSummary = (comment.reactions || []).reduce((summary, reaction) => {
                summary[reaction.reactionType] = (summary[reaction.reactionType] || 0) + 1;
                return summary;
            }, {});
            const repliesHTML = renderCommentBranch(comment.replies);
            return `<div class="comment-item" data-comment-id="${comment.id}"><div class="flex items-start gap-3"><a href="public-profile.html?id=${comment.authorId}"><img src="${authorPic}" alt="${comment.author}" class="w-10 h-10 rounded-full object-cover"></a><div class="flex-grow bg-slate-900/50 p-3 rounded-lg"><a href="public-profile.html?id=${comment.authorId}" class="font-bold text-orange-400 hover:underline">${comment.author}</a><p class="text-gray-300 mt-1 comment-content-display">${comment.content}</p></div></div><div class="comment-actions flex items-center gap-4 mt-2 text-xs text-gray-400 pl-14"><div class="reaction-container"><button class="thread-action-btn reaction-trigger-btn ${userReaction ? 'text-orange-500 font-bold' : ''}" title="Tepki Ver"><i data-lucide="${userReaction ? userReaction.reactionType : 'smile-plus'}" class="w-4 h-4"></i></button></div><span class="thread-action-btn reply-to-comment-btn" title="Cevapla"><i data-lucide="message-square" class="w-4 h-4"></i> Cevapla</span>${isCommentOwner ? `<span class="thread-action-btn edit-comment-btn" title="Düzenle"><i data-lucide="pencil" class="w-4 h-4"></i></span><span class="thread-action-btn delete-comment-btn" title="Sil"><i data-lucide="trash-2" class="w-4 h-4"></i></span>` : ''}${isThreadOwner && !isCommentOwner && !isBestAnswer ? `<span class="thread-action-btn mark-best-answer-btn" title="En iyi cevap olarak işaretle"><i data-lucide="check-circle" class="w-4 h-4"></i> En İyi Cevap</span>` : ''}${isThreadOwner && isBestAnswer ? `<span class="thread-action-btn mark-best-answer-btn" title="En iyi cevap işaretini kaldır"><i data-lucide="x-circle" class="w-4 h-4 text-red-400"></i> İşareti Kaldır</span>` : ''}</div>${(comment.reactions || []).length > 0 ? `<div class="reactions-display">${Object.entries(reactionSummary).map(([reaction, count]) => `...`).join('')}</div>` : ''}<div class="reply-form-container mt-2 pl-14"></div>${(comment.replies || []).length > 0 ? `<div class="ml-8 pl-6 border-l-2 border-slate-700 mt-4 space-y-4">${repliesHTML}</div>` : ''}</div>`;
        }).join('');
    };
    const bestAnswer = threadData.bestAnswerId ? (threadData.comments || []).find(c => c.id === threadData.bestAnswerId) : null;
    const bestAnswerHTML = bestAnswer ? `<div class="best-answer-highlight">${renderCommentBranch([bestAnswer])}</div>` : '';
    const otherCommentsHTML = renderCommentBranch((threadData.comments || []).filter(c => c.id !== threadData.bestAnswerId));
    const newCommentFormHTML = loggedInUser ? `<form class="new-comment-form mt-6" data-thread-id="${threadData.id}"><textarea name="comment" placeholder="Yorumunu yaz..." required class="modern-textarea" rows="1"></textarea><div class="flex justify-end mt-2"><button type="submit" class="btn btn-primary btn-sm">Yorum Yap</button></div></form>` : '<p class="text-center text-sm text-gray-400 mt-4">Yorum yapmak için <button id="login-to-comment-btn" class="text-orange-500 hover:underline bg-transparent border-none">giriş yapmalısınız</button>.</p>';
    const fullHTML = `${bestAnswerHTML}<h2 class="text-2xl font-bold my-6 ${bestAnswerHTML ? 'border-t border-slate-700 pt-6' : ''}">Yorumlar (${(threadData.comments || []).length})</h2><div class="space-y-6">${otherCommentsHTML}</div>${newCommentFormHTML}`;
    if (container) container.innerHTML = fullHTML;
    return fullHTML;
}

export function resizeImage(file, maxWidth = 800, maxHeight = 800, quality = 0.5) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target.result;
            img.onload = () => {
                const canvas = document.createElement("canvas");
                let width = img.width;
                let height = img.height;
                if (width > height) {
                    if (width > maxWidth) {
                        height *= maxWidth / width;
                        width = maxWidth;
                    }
                } else {
                    if (height > maxHeight) {
                        width *= maxHeight / height;
                        height = maxHeight;
                    }
                }
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL("image/jpeg", quality));
            };
            img.onerror = reject;
        };
        reader.onerror = reject;
    });
}

export function createSpotlight(targetSelector) {
    const targetElement = document.querySelector(targetSelector);
    const overlay = document.getElementById('spotlight-overlay');
    const hole = document.getElementById('spotlight-hole');
    if (!targetElement || !overlay || !hole) {
        console.error('Spotlight için gerekli elementler bulunamadı.');
        return;
    }
    const rect = targetElement.getBoundingClientRect();
    const targetX = rect.left + rect.width / 2;
    const targetY = rect.top + rect.height / 2;
    const radius = Math.max(rect.width, rect.height) * 0.75;
    hole.setAttribute('cx', targetX);
    hole.setAttribute('cy', targetY);
    hole.setAttribute('r', '0');
    overlay.classList.add('visible');
    targetElement.classList.add('spotlight-pulse-target');
    targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
        hole.setAttribute('r', radius);
    }, 50);
    setTimeout(() => {
        targetElement.classList.remove('spotlight-pulse-target');
        hole.setAttribute('r', '0');
        setTimeout(() => {
            overlay.classList.remove('visible');
        }, 700);
    }, 3000);
}

export function calculateUserStats(userId, allThreads) {
    if (!userId || !allThreads || !Array.isArray(allThreads)) {
        return { score: 0, threadCount: 0, commentCount: 0 };
    }
    let stats = { score: 0, threadCount: 0, commentCount: 0 };
    const processComments = (comments) => {
        if (!comments) return;
        for (const comment of comments) {
            if (comment.authorId === userId) {
                stats.commentCount++;
                stats.score += 2;
            }
            if (comment.likes && comment.likes.length > 0) {
                stats.score += comment.likes.length;
            }
            if (comment.replies) {
                processComments(comment.replies);
            }
        }
    };
    allThreads.forEach(thread => {
        if (thread.authorId === userId) {
            stats.threadCount++;
            stats.score += 5;
            if (thread.likes && thread.likes.length > 0) {
                stats.score += thread.likes.length;
            }
        }
        if (thread.comments) {
            processComments(thread.comments);
        }
    });
    return stats;
}

export function calculateUserRank(userScore, rankSystem = defaultRankSystem) {
    if (!rankSystem || rankSystem.length === 0) {
        return { level: 1, name: 'Rütbe Yok', threshold: 0, color: 'text-gray-400', frame: '' };
    }
    let currentRank = rankSystem[0];
    for (const rank of rankSystem) {
        if (userScore >= rank.threshold) {
            currentRank = rank;
        } else {
            break;
        }
    }
    return currentRank;
}

export function openCostCalculator(motoId) {
    const modal = document.getElementById('cost-calculator-modal');
    if (!modal) return;
    const moto = motorcycles.find(m => m.id === motoId);
    if (!moto || !moto.maintenance) {
        showNotification('Bu motosiklet için bakım verisi bulunmuyor.', 'error');
        return;
    }
}