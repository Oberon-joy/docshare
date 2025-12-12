// ========== API CONFIGURATION ==========
const API_BASE = 'http://localhost:5000/api';

// ========== STATE MANAGEMENT ==========
let currentUser = null;
let allDocuments = [];
let filteredDocuments = [];

// ========== DOM ELEMENTS ==========
const documentsGrid = document.getElementById('documentsGrid');
const categoriesGrid = document.getElementById('categoriesGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const subjectFilter = document.getElementById('subjectFilter');
const sortFilter = document.getElementById('sortFilter');
const userBtn = document.getElementById('userBtn');
const userAvatar = document.getElementById('userAvatar');
const dropdownMenu = document.getElementById('dropdownMenu');
const documentModal = document.getElementById('documentModal');
const modalClose = document.getElementById('modalClose');
const documentsCount = document.getElementById('documentsCount');
const emptyState = document.getElementById('emptyState');
const uploadBtn = document.getElementById('uploadBtn');
const heroUploadBtn = document.getElementById('heroUploadBtn');

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    loadDocuments();
    loadCategories();
    loadSubjects();
    checkUserSession();
    attachEventListeners();
});

// ========== EVENT LISTENERS ==========
function attachEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', debounce(filterDocuments, 300));
    
    // Filters
    categoryFilter.addEventListener('change', filterDocuments);
    subjectFilter.addEventListener('change', filterDocuments);
    sortFilter.addEventListener('change', filterDocuments);
    
    // Modal
    modalClose.addEventListener('click', closeModal);
    documentModal.addEventListener('click', (e) => {
        if (e.target === documentModal) closeModal();
    });
    
    // Upload buttons
    uploadBtn.addEventListener('click', () => {
        if (currentUser) {
            window.location.href = 'upload.html';
        } else {
            alert('Vui lòng đăng nhập để tải lên tài liệu');
            window.location.href = 'login.html';
        }
    });
    
    if (heroUploadBtn) {
        heroUploadBtn.addEventListener('click', () => {
            if (currentUser) {
                window.location.href = 'upload.html';
            } else {
                alert('Vui lòng đăng nhập để tải lên tài liệu');
                window.location.href = 'login.html';
            }
        });
    }
}

// ========== API CALLS ==========

// Load all documents
async function loadDocuments() {
    try {
        const response = await fetch(`${API_BASE}/documents`);
        allDocuments = await response.json();
        filteredDocuments = [...allDocuments];
        renderDocuments();
    } catch (error) {
        console.error('Error loading documents:', error);
        documentsGrid.innerHTML = '<p>Lỗi khi tải tài liệu</p>';
    }
}

// Load categories
async function loadCategories() {
    try {
        const response = await fetch(`${API_BASE}/categories`);
        const categories = await response.json();
        renderCategories(categories);
        
        // Populate category filter
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = cat;
            categoryFilter.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading categories:', error);
    }
}

// Load subjects
async function loadSubjects() {
    try {
        const response = await fetch(`${API_BASE}/subjects`);
        const subjects = await response.json();
        
        // Populate subject filter
        subjects.forEach(subj => {
            const option = document.createElement('option');
            option.value = subj;
            option.textContent = subj;
            subjectFilter.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading subjects:', error);
    }
}

// Check user session
async function checkUserSession() {
    try {
        const response = await fetch(`${API_BASE}/auth/me`);
        if (response.ok) {
            currentUser = await response.json();
            updateUserUI();
        }
    } catch (error) {
        // User not logged in
        currentUser = null;
    }
}

// ========== RENDERING FUNCTIONS ==========

// Render categories
function renderCategories(categories) {
    const colors = ['#3B82F6', '#0EA5E9', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];
    
    categoriesGrid.innerHTML = categories.slice(0, 6).map((cat, index) => {
        const bgColor = colors[index % colors.length];
        return `
            <div class="category-card" style="background: linear-gradient(135deg, ${bgColor}, #${Math.floor(Math.random()*16777215).toString(16)});" onclick="filterByCategory('${cat}')">
                <h4>📚 ${cat}</h4>
                <p>${allDocuments.filter(d => d.category === cat).length} tài liệu</p>
            </div>
        `;
    }).join('');
}

// Render documents
function renderDocuments() {
    if (filteredDocuments.length === 0) {
        documentsGrid.style.display = 'none';
        emptyState.style.display = 'block';
        documentsCount.textContent = '0 tài liệu';
        return;
    }
    
    documentsGrid.style.display = 'grid';
    emptyState.style.display = 'none';
    documentsCount.textContent = `${filteredDocuments.length} tài liệu`;
    
    documentsGrid.innerHTML = filteredDocuments.map(doc => `
        <div class="document-card" onclick="openDocumentModal('${doc.id}')">
            <div class="document-thumbnail">
                ${doc.thumbnail ? `<img src="${doc.thumbnail}" alt="${doc.title}">` : doc.title}
            </div>
            <div class="document-info">
                <h3 class="document-title">${doc.title}</h3>
                <p class="document-author">👤 ${doc.author}</p>
                <div class="document-stats">
                    <span>📥 ${doc.downloads}</span>
                    <span>❤️ ${doc.likes}</span>
                </div>
                <div class="document-tags">
                    ${doc.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="document-actions">
                    <button class="btn-download" onclick="downloadDocument(event, '${doc.id}')">Tải</button>
                    <button class="btn-like" onclick="likeDocument(event, '${doc.id}')">👍</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Open document modal
async function openDocumentModal(docId) {
    try {
        const response = await fetch(`${API_BASE}/documents/${docId}`);
        const doc = await response.json();
        
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <div class="modal-document-detail">
                <div class="modal-thumbnail">
                    ${doc.thumbnail ? `<img src="${doc.thumbnail}" alt="${doc.title}">` : doc.title}
                </div>
                <h2 class="modal-title">${doc.title}</h2>
                <p class="modal-description">${doc.description}</p>
                
                <div class="modal-meta">
                    <div class="modal-meta-item">
                        <div class="modal-meta-value">${doc.downloads}</div>
                        <div class="modal-meta-label">Lượt tải</div>
                    </div>
                    <div class="modal-meta-item">
                        <div class="modal-meta-value">${doc.likes}</div>
                        <div class="modal-meta-label">Lượt thích</div>
                    </div>
                </div>
                
                <div style="margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--border);">
                    <p><strong>👤 Tác giả:</strong> ${doc.author}</p>
                    <p><strong>📂 Khoa:</strong> ${doc.category}</p>
                    <p><strong>📚 Môn học:</strong> ${doc.subject}</p>
                    <p><strong>📅 Ngày đăng:</strong> ${doc.uploadDate}</p>
                    <p><strong>📦 Kích thước:</strong> ${doc.fileSize}</p>
                    <div style="margin-top: 0.5rem;">
                        ${doc.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </div>
                
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="downloadDocument(event, '${doc.id}', true)">📥 Tải xuống</button>
                    <button class="btn btn-secondary" onclick="bookmarkDocument(event, '${doc.id}')">🔖 Lưu</button>
                </div>
            </div>
        `;
        
        documentModal.classList.add('active');
    } catch (error) {
        console.error('Error loading document:', error);
        alert('Không thể tải thông tin tài liệu');
    }
}

// Close modal
function closeModal() {
    documentModal.classList.remove('active');
}

// ========== ACTIONS ==========

// Filter documents
function filterDocuments() {
    const searchTerm = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const subject = subjectFilter.value;
    const sortBy = sortFilter.value;
    
    filteredDocuments = allDocuments.filter(doc => {
        const matchSearch = !searchTerm || 
            doc.title.toLowerCase().includes(searchTerm) ||
            doc.description.toLowerCase().includes(searchTerm) ||
            doc.tags.some(tag => tag.toLowerCase().includes(searchTerm));
        
        const matchCategory = !category || doc.category === category;
        const matchSubject = !subject || doc.subject === subject;
        
        return matchSearch && matchCategory && matchSubject;
    });
    
    // Sort
    if (sortBy === 'popular') {
        filteredDocuments.sort((a, b) => b.likes - a.likes);
    } else if (sortBy === 'mostDownloaded') {
        filteredDocuments.sort((a, b) => b.downloads - a.downloads);
    } else {
        filteredDocuments.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
    }
    
    renderDocuments();
}

// Filter by category
function filterByCategory(category) {
    categoryFilter.value = category;
    filterDocuments();
    document.querySelector('.documents-header').scrollIntoView({ behavior: 'smooth' });
}

// Download document
async function downloadDocument(event, docId, fromModal = false) {
    event.stopPropagation();
    
    try {
        await fetch(`${API_BASE}/documents/${docId}/download`, { method: 'POST' });
        
        // Find document and update UI
        const doc = allDocuments.find(d => d.id === docId);
        if (doc) {
            doc.downloads += 1;
            renderDocuments();
            if (fromModal) {
                alert('Tải xuống thành công! Cảm ơn bạn đã sử dụng tài liệu này.');
            }
        }
    } catch (error) {
        console.error('Error downloading:', error);
    }
}

// Like document
async function likeDocument(event, docId) {
    event.stopPropagation();
    
    try {
        await fetch(`${API_BASE}/documents/${docId}/like`, { method: 'POST' });
        
        const doc = allDocuments.find(d => d.id === docId);
        if (doc) {
            doc.likes += 1;
            renderDocuments();
        }
    } catch (error) {
        console.error('Error liking:', error);
    }
}

// Bookmark document
async function bookmarkDocument(event, docId) {
    event.stopPropagation();
    
    if (!currentUser) {
        alert('Vui lòng đăng nhập để lưu tài liệu');
        window.location.href = 'login.html';
        return;
    }
    
    try {
        await fetch(`${API_BASE}/bookmarks/${docId}`, { method: 'POST' });
        alert('Tài liệu đã được lưu vào thư viện!');
    } catch (error) {
        console.error('Error bookmarking:', error);
    }
}

// Handle logout
function handleLogout(event) {
    event.preventDefault();
    fetch(`${API_BASE}/auth/logout`, { method: 'POST' })
        .then(() => {
            currentUser = null;
            updateUserUI();
            window.location.reload();
        });
}

// ========== USER INTERFACE ==========

// Update user UI
function updateUserUI() {
    const loginLink = document.getElementById('loginLink');
    const registerLink = document.getElementById('registerLink');
    const profileLink = document.getElementById('profileLink');
    const logoutLink = document.getElementById('logoutLink');
    
    if (currentUser) {
        userAvatar.src = currentUser.avatar || 'https://ui-avatars.com/api/?name=Guest&background=3B82F6&color=fff';
        loginLink.style.display = 'none';
        registerLink.style.display = 'none';
        profileLink.style.display = 'block';
        logoutLink.style.display = 'block';
    } else {
        userAvatar.src = 'https://ui-avatars.com/api/?name=Guest&background=3B82F6&color=fff';
        loginLink.style.display = 'block';
        registerLink.style.display = 'block';
        profileLink.style.display = 'none';
        logoutLink.style.display = 'none';
    }
}

// ========== UTILITY FUNCTIONS ==========

// Debounce function
function debounce(fn, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn(...args), delay);
    };
}
