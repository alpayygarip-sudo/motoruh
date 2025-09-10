import { initCommonFeatures } from './common.js';
import { blogPosts } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    initCommonFeatures();

    const categoryFilterButtons = document.getElementById('category-filter-buttons');
    const blogSearchInput = document.getElementById('blog-search-input');
    const blogPostsList = document.getElementById('blog-posts-list');
    const noResultsMessage = document.getElementById('no-results');

    let currentCategory = 'all';
    let currentSearchTerm = '';

    renderCategoryFilters();
    filterAndRenderPosts();

    // Event Listeners
    categoryFilterButtons.addEventListener('click', (e) => {
        const targetBtn = e.target.closest('.category-filter-btn');
        if (targetBtn) {
            categoryFilterButtons.querySelectorAll('.category-filter-btn').forEach(btn => btn.classList.remove('active'));
            targetBtn.classList.add('active');
            currentCategory = targetBtn.dataset.category;
            filterAndRenderPosts();
        }
    });

    blogSearchInput.addEventListener('input', debounce((e) => {
        currentSearchTerm = e.target.value.toLowerCase();
        filterAndRenderPosts();
    }, 300));

    function debounce(func, delay) {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), delay);
        };
    }

    function renderCategoryFilters() {
        const categories = [...new Set(blogPosts.map(post => post.category))];
        const categoryButtonsHTML = categories.map(category => `
            <button class="btn btn-secondary category-filter-btn" data-category="${category}">${category}</button>
        `).join('');
        categoryFilterButtons.insertAdjacentHTML('beforeend', categoryButtonsHTML);
    }

    function filterAndRenderPosts() {
        let filteredPosts = [...blogPosts].sort((a, b) => new Date(b.date) - new Date(a.date));

        if (currentCategory !== 'all') {
            filteredPosts = filteredPosts.filter(post => post.category === currentCategory);
        }

        if (currentSearchTerm) {
            filteredPosts = filteredPosts.filter(post => 
                post.title.toLowerCase().includes(currentSearchTerm) ||
                post.summary.toLowerCase().includes(currentSearchTerm) ||
                post.category.toLowerCase().includes(currentSearchTerm)
            );
        }

        blogPostsList.innerHTML = ''; // Temizle

        if (filteredPosts.length === 0) {
            noResultsMessage.classList.remove('hidden');
            return;
        } else {
            noResultsMessage.classList.add('hidden');
        }

        // Kartları animasyon gecikmesiyle ekle
        filteredPosts.forEach((post, index) => {
            const postCardHTML = `
                <a href="${post.link}" class="blog-card" style="animation-delay: ${index * 100}ms">
                    <div class="blog-card__image-wrapper">
                         <img src="${post.image}" alt="${post.title}" class="blog-card__image">
                    </div>
                    <div class="blog-card__content">
                        <p class="blog-card__category">${post.category}</p>
                        <h3 class="blog-card__title">${post.title}</h3>
                        <div class="blog-card__meta">
                            <span><i data-lucide="user" class="w-4 h-4"></i>${post.author}</span>
                            <span><i data-lucide="calendar" class="w-4 h-4"></i>${new Date(post.date).toLocaleDateString('tr-TR')}</span>
                        </div>
                    </div>
                </a>
            `;
            blogPostsList.insertAdjacentHTML('beforeend', postCardHTML);
        });
        
        lucide.createIcons();
    }
});