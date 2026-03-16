// Java Web Portal JavaScript Application
class JavaPortalApp {
    constructor() {
        this.apiBase = window.location.origin + '/dynamic-web-portal/api';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadInitialData();
    }

    setupEventListeners() {
        // Navigation toggle
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                    navToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            });
        });

        // Product filters
        const categoryFilter = document.getElementById('category-filter');
        const sortFilter = document.getElementById('sort-filter');
        const refreshBtn = document.getElementById('refresh-products');

        categoryFilter.addEventListener('change', () => this.loadProducts());
        sortFilter.addEventListener('change', () => this.loadProducts());
        refreshBtn.addEventListener('click', () => this.loadProducts());

        // Notification close button
        const notificationClose = document.querySelector('.notification-close');
        notificationClose.addEventListener('click', () => this.hideNotification());

        // Close notification when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.notification')) {
                this.hideNotification();
            }
        });
    }

    async loadInitialData() {
        try {
            await Promise.all([
                this.loadDashboardStats(),
                this.loadProducts(),
                this.loadUsers(),
                this.loadAnalytics()
            ]);
        } catch (error) {
            this.showNotification('Failed to load initial data', 'error');
        }
    }

    async loadDashboardStats() {
        try {
            const response = await this.fetchWithTimeout(`${this.apiBase}/dashboard`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const stats = await response.json();
            
            document.getElementById('total-products').textContent = stats.totalProducts.toLocaleString();
            document.getElementById('active-users').textContent = stats.activeUsers.toLocaleString();
            document.getElementById('total-revenue').textContent = stats.totalRevenue;
            document.getElementById('growth-rate').textContent = stats.growthRate;

            // Add fade-in animation
            document.querySelectorAll('.stat-card').forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('fade-in');
                }, index * 100);
            });
        } catch (error) {
            console.error('Error loading dashboard stats:', error);
            this.showNotification('Failed to load dashboard statistics', 'error');
        }
    }

    async loadProducts() {
        const container = document.getElementById('products-container');
        const category = document.getElementById('category-filter').value;
        const sortBy = document.getElementById('sort-filter').value;

        // Show loading state
        container.innerHTML = '<div class="loading-placeholder">Loading products...</div>';

        try {
            const params = new URLSearchParams();
            if (category) params.append('category', category);
            if (sortBy) params.append('sortBy', sortBy);
            
            const response = await this.fetchWithTimeout(`${this.apiBase}/products?${params}`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const products = await response.json();
            this.renderProducts(products);
        } catch (error) {
            console.error('Error loading products:', error);
            container.innerHTML = '<div class="error-message">Failed to load products. Please try again.</div>';
            this.showNotification('Failed to load products', 'error');
        }
    }

    renderProducts(products) {
        const container = document.getElementById('products-container');
        
        if (products.length === 0) {
            container.innerHTML = '<div class="text-center">No products found matching your criteria.</div>';
            return;
        }

        const productsHTML = products.map(product => `
            <article class="product-card fade-in">
                <div class="product-image">
                    <img src="https://picsum.photos/seed/${product.image}/300/200.jpg" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <div class="product-rating">
                        <span class="stars">${this.generateStars(product.rating)}</span>
                        <span>${product.rating} (${Math.floor(Math.random() * 100 + 20)} reviews)</span>
                    </div>
                </div>
            </article>
        `).join('');

        container.innerHTML = productsHTML;
    }

    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5 ? 1 : 0;
        const emptyStars = 5 - fullStars - halfStar;
        
        return '★'.repeat(fullStars) + (halfStar ? '☆' : '') + '☆'.repeat(emptyStars);
    }

    async loadUsers() {
        const container = document.getElementById('users-container');
        
        // Show loading state
        container.innerHTML = '<div class="loading-placeholder">Loading users...</div>';

        try {
            const response = await this.fetchWithTimeout(`${this.apiBase}/users`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const users = await response.json();
            this.renderUsers(users);
        } catch (error) {
            console.error('Error loading users:', error);
            container.innerHTML = '<div class="error-message">Failed to load users. Please try again.</div>';
            this.showNotification('Failed to load users', 'error');
        }
    }

    renderUsers(users) {
        const container = document.getElementById('users-container');
        
        const usersHTML = users.map(user => `
            <article class="user-card fade-in">
                <div class="user-avatar">${user.name.split(' ').map(n => n[0]).join('')}</div>
                <div class="user-info">
                    <h4>${user.name}</h4>
                    <p class="user-email">${user.email}</p>
                    <span class="user-status status-${user.status}">${user.status}</span>
                </div>
            </article>
        `).join('');

        container.innerHTML = usersHTML;
    }

    async loadAnalytics() {
        try {
            const response = await this.fetchWithTimeout(`${this.apiBase}/analytics`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const analytics = await response.json();
            this.renderCharts(analytics);
        } catch (error) {
            console.error('Error loading analytics:', error);
            document.getElementById('sales-chart').innerHTML = '<div class="error-message">Failed to load sales data</div>';
            document.getElementById('activity-chart').innerHTML = '<div class="error-message">Failed to load activity data</div>';
            this.showNotification('Failed to load analytics data', 'error');
        }
    }

    renderCharts(analytics) {
        // Simple chart rendering using CSS and HTML
        const salesChart = this.createBarChart(analytics.sales, 'Sales Trend');
        const activityChart = this.createBarChart(analytics.activity, 'User Activity');

        document.getElementById('sales-chart').innerHTML = salesChart;
        document.getElementById('activity-chart').innerHTML = activityChart;
    }

    createBarChart(data, title) {
        const maxValue = Math.max(...data.map(d => d.value));
        
        return `
            <div style="height: 100%; display: flex; align-items: flex-end; justify-content: space-around; padding: 1rem;">
                ${data.map(item => `
                    <div style="display: flex; flex-direction: column; align-items: center; flex: 1;">
                        <div style="height: ${(item.value / maxValue) * 200}px; width: 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 4px 4px 0 0; margin-bottom: 0.5rem;"></div>
                        <span style="font-size: 0.75rem; color: #64748b;">${item.label}</span>
                        <span style="font-size: 0.625rem; color: #94a3b8;">$${(item.value / 1000).toFixed(1)}k</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    // Utility method for fetch with timeout
    async fetchWithTimeout(url, options = {}, timeout = 10000) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeout);

        try {
            const response = await fetch(url, {
                ...options,
                signal: controller.signal
            });
            clearTimeout(timeoutId);
            return response;
        } catch (error) {
            clearTimeout(timeoutId);
            if (error.name === 'AbortError') {
                throw new Error('Request timeout');
            }
            throw error;
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.getElementById('notification');
        const messageElement = notification.querySelector('.notification-message');
        
        messageElement.textContent = message;
        notification.classList.add('show');
        
        // Auto-hide after 3 seconds
        setTimeout(() => {
            this.hideNotification();
        }, 3000);
    }

    hideNotification() {
        const notification = document.getElementById('notification');
        notification.classList.remove('show');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new JavaPortalApp();
});

// Add some interactivity for demonstration
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.stat-card, .product-card, .user-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});
