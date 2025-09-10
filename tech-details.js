import { initCommonFeatures } from './common.js';

document.addEventListener('DOMContentLoaded', () => {
    initCommonFeatures();

    const pathContainer = document.getElementById('journey-path-container');
    const contentContainer = document.getElementById('journey-content-container');
    const contentSections = document.querySelectorAll('.journey-step');

    if (!pathContainer || contentSections.length === 0) return;

    // Haritayı ve içeriği senkronize eden ana fonksiyon
    function syncMapAndContent() {
        pathContainer.innerHTML = ''; // Haritayı temizle

        // Dikey yolu çizen çizgiyi ekle
        const line = document.createElement('div');
        line.className = 'journey-line';
        pathContainer.appendChild(line);

        let lastNodeTop = 0;

        // Her içerik bölümü için haritaya bir nokta (node) ekle
        contentSections.forEach(section => {
            const nodeId = section.dataset.nodeId;
            const title = section.dataset.title;
            const sectionTop = section.offsetTop; // Sağdaki bölümün dikey konumu

            const nodeHTML = `
                <div class="journey-node" id="node-${nodeId}" data-node-id="${nodeId}" style="top: ${sectionTop}px;">
                    <div class="journey-node-icon">
                        <span>${nodeId}</span>
                    </div>
                    <h3 class="journey-node-title">${title}</h3>
                </div>
            `;
            pathContainer.innerHTML += nodeHTML;
            lastNodeTop = sectionTop; // Son noktanın konumunu kaydet
        });
        
        // Dikey çizginin yüksekliğini son noktaya kadar uzat
        line.style.height = `${lastNodeTop}px`;
    }

    // Sayfa ilk yüklendiğinde senkronizasyonu çalıştır
    syncMapAndContent();

    // Pencere yeniden boyutlandırıldığında senkronizasyonu tekrar çalıştır
    window.addEventListener('resize', syncMapAndContent);

    // Intersection Observer (Aktif bölümü renklendirmek için - bu kısım aynı)
    const pathNodes = document.querySelectorAll('.journey-node'); // Nodeları yeniden seç
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeNodeId = entry.target.dataset.nodeId;
                
                pathNodes.forEach(node => {
                    const nodeId = node.dataset.nodeId;
                    node.classList.toggle('active', nodeId === activeNodeId);
                    node.classList.toggle('completed', parseInt(nodeId) < parseInt(activeNodeId));
                });
            }
        });
    }, {
        root: null,
        threshold: 0.5 // Bölümün %50'si göründüğünde aktif olsun
    });

    contentSections.forEach(section => {
        observer.observe(section);
    });
});