import { initCommonFeatures } from './common.js';
import { blogPosts } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    initCommonFeatures();

    const postContentContainer = document.getElementById('blog-post-content');
    const sidebarContainer = document.getElementById('blog-sidebar');
    const urlParams = new URLSearchParams(window.location.search);
    const postLink = "blog-detail.html?" + urlParams.toString();
    const post = blogPosts.find(p => p.link === postLink);

    if (post) {
        renderPost(post);
        renderSidebar(post.id);
        document.title = `${post.title} - MotoRuh Blog`;
    } else {
        renderNotFound();
    }

    lucide.createIcons();
});

function renderPost(post) {
    const postContentContainer = document.getElementById('blog-post-content');
    
    const postHTML = `
        <img src="${post.image}" alt="${post.title}" class="post-image">
        
        <div class="post-meta">
            <span class="font-semibold text-primary">${post.category}</span>
            <span class="flex items-center gap-2">
                <img src="${post.authorAvatar}" class="w-6 h-6 rounded-full object-cover">
                ${post.author}
            </span>
            <span><i data-lucide="calendar" class="w-4 h-4"></i> ${new Date(post.date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            <span><i data-lucide="eye" class="w-4 h-4"></i> ${post.views || 0} Görüntülenme</span>
        </div>

        <h1 class="post-title">${post.title}</h1>

        <div class="post-body">
             ${post.content || post.summary}
        </div>
    `;
    postContentContainer.innerHTML = postHTML;
}

function renderSidebar(currentPostId) {
    const sidebarContainer = document.getElementById('blog-sidebar');
    const recentPosts = blogPosts
        .filter(p => p.id !== currentPostId)
        .sort((a,b) => new Date(b.date) - new Date(a.date))
        .slice(0, 4); // 4 yazı gösterelim

    const recentPostsHTML = recentPosts.map(post => `
        <a href="${post.link}" class="flex items-start gap-4 group">
            <img src="${post.image}" alt="${post.title}" class="w-24 h-20 object-cover rounded-md flex-shrink-0">
            <div class="flex-grow">
                <p class="text-xs text-primary font-semibold">${post.category}</p>
                <h4 class="font-semibold text-white group-hover:text-orange-400 transition-colors leading-tight">${post.title}</h4>
            </div>
        </a>
    `).join('');

    const sidebarHTML = `
        <div class="sidebar-widget">
            <h3 class="widget-title">Son Yazılar</h3>
            <div class="space-y-6">
                ${recentPostsHTML}
            </div>
        </div>
    `;
    sidebarContainer.innerHTML = sidebarHTML;
}

function renderNotFound() {
    const mainContainer = document.querySelector('main');
    mainContainer.innerHTML = `
        <div class="text-center py-24">
            <i data-lucide="search-x" class="w-24 h-24 mx-auto text-slate-600 mb-4"></i>
            <h1 class="text-4xl font-bold text-white">Yazı Bulunamadı</h1>
            <p class="text-slate-400 mt-4">Aradığınız blog yazısı mevcut değil veya kaldırılmış olabilir.</p>
            <a href="blog.html" class="btn btn-primary mt-8">Tüm Yazılara Geri Dön</a>
        </div>
    `;
}