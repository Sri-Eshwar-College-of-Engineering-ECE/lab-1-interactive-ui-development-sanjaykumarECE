<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dynamic Data Portal - Java Edition</title>
    <link rel="stylesheet" href="css/styles.css">
</head>
<body>
    <header class="header">
        <nav class="nav">
            <div class="nav-brand">
                <h1>Data Portal (Java)</h1>
            </div>
            <ul class="nav-menu">
                <li><a href="#dashboard" class="nav-link">Dashboard</a></li>
                <li><a href="#products" class="nav-link">Products</a></li>
                <li><a href="#users" class="nav-link">Users</a></li>
                <li><a href="#analytics" class="nav-link">Analytics</a></li>
            </ul>
            <button class="nav-toggle" aria-label="Toggle navigation">
                <span></span>
                <span></span>
                <span></span>
            </button>
        </nav>
    </header>

    <main class="main">
        <section id="dashboard" class="dashboard">
            <div class="container">
                <h2>Dashboard Overview</h2>
                <div class="stats-grid">
                    <article class="stat-card">
                        <h3>Total Products</h3>
                        <p class="stat-number" id="total-products">-</p>
                        <div class="stat-icon">📦</div>
                    </article>
                    <article class="stat-card">
                        <h3>Active Users</h3>
                        <p class="stat-number" id="active-users">-</p>
                        <div class="stat-icon">👥</div>
                    </article>
                    <article class="stat-card">
                        <h3>Total Revenue</h3>
                        <p class="stat-number" id="total-revenue">-</p>
                        <div class="stat-icon">💰</div>
                    </article>
                    <article class="stat-card">
                        <h3>Growth Rate</h3>
                        <p class="stat-number" id="growth-rate">-</p>
                        <div class="stat-icon">📈</div>
                    </article>
                </div>
            </div>
        </section>

        <section id="products" class="products">
            <div class="container">
                <h2>Products Catalog</h2>
                <div class="filter-controls">
                    <select id="category-filter" class="filter-select">
                        <option value="">All Categories</option>
                        <option value="electronics">Electronics</option>
                        <option value="clothing">Clothing</option>
                        <option value="books">Books</option>
                        <option value="home">Home & Garden</option>
                    </select>
                    <select id="sort-filter" class="filter-select">
                        <option value="name">Sort by Name</option>
                        <option value="price">Sort by Price</option>
                        <option value="rating">Sort by Rating</option>
                    </select>
                    <button id="refresh-products" class="btn btn-primary">Refresh</button>
                </div>
                <div class="products-grid" id="products-container">
                    <div class="loading-placeholder">Loading products...</div>
                </div>
            </div>
        </section>

        <section id="users" class="users">
            <div class="container">
                <h2>User Management</h2>
                <div class="users-grid" id="users-container">
                    <div class="loading-placeholder">Loading users...</div>
                </div>
            </div>
        </section>

        <section id="analytics" class="analytics">
            <div class="container">
                <h2>Analytics Dashboard</h2>
                <div class="charts-grid">
                    <article class="chart-container">
                        <h3>Sales Trend</h3>
                        <div class="chart-placeholder" id="sales-chart">
                            <div class="loading-placeholder">Loading chart data...</div>
                        </div>
                    </article>
                    <article class="chart-container">
                        <h3>User Activity</h3>
                        <div class="chart-placeholder" id="activity-chart">
                            <div class="loading-placeholder">Loading chart data...</div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    </main>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2024 Dynamic Data Portal - Java Edition. All rights reserved.</p>
            <div class="footer-links">
                <a href="#privacy">Privacy Policy</a>
                <a href="#terms">Terms of Service</a>
                <a href="#contact">Contact</a>
            </div>
        </div>
    </footer>

    <div class="notification" id="notification">
        <div class="notification-content">
            <span class="notification-message"></span>
            <button class="notification-close">&times;</button>
        </div>
    </div>

    <script src="js/app.js"></script>
</body>
</html>
