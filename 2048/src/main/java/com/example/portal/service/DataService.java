package com.example.portal.service;

import com.example.portal.model.DashboardStats;
import com.example.portal.model.Product;
import com.example.portal.model.User;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

public class DataService {
    private static DataService instance;
    private final Random random;
    
    private DataService() {
        this.random = new Random();
    }
    
    public static DataService getInstance() {
        if (instance == null) {
            instance = new DataService();
        }
        return instance;
    }

    // Simulate network delay
    private void simulateDelay() {
        try {
            Thread.sleep(800 + random.nextInt(500));
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    // Simulate random errors (10% chance)
    private void simulateRandomError() throws Exception {
        if (random.nextDouble() < 0.1) {
            throw new Exception("Network error: Failed to fetch data");
        }
    }

    public DashboardStats getDashboardStats() throws Exception {
        simulateDelay();
        simulateRandomError();
        
        return new DashboardStats(
            1247,
            8932,
            "$48,291",
            "+23.5%"
        );
    }

    public List<Product> getProducts(String category, String sortBy) throws Exception {
        simulateDelay();
        simulateRandomError();
        
        List<Product> products = new ArrayList<>();
        products.add(new Product(1, "Wireless Headphones", "electronics", 89.99, 4.5, "headphones"));
        products.add(new Product(2, "Smart Watch", "electronics", 249.99, 4.8, "watch"));
        products.add(new Product(3, "Cotton T-Shirt", "clothing", 19.99, 4.2, "shirt"));
        products.add(new Product(4, "Denim Jeans", "clothing", 49.99, 4.6, "jeans"));
        products.add(new Product(5, "JavaScript Guide", "books", 29.99, 4.7, "book"));
        products.add(new Product(6, "Cooking Masterclass", "books", 34.99, 4.3, "cookbook"));
        products.add(new Product(7, "Smart Lamp", "home", 39.99, 4.4, "lamp"));
        products.add(new Product(8, "Plant Pot Set", "home", 24.99, 4.1, "plants"));
        products.add(new Product(9, "Laptop Stand", "electronics", 34.99, 4.6, "stand"));
        products.add(new Product(10, "Winter Jacket", "clothing", 89.99, 4.5, "jacket"));
        products.add(new Product(11, "Yoga Mat", "home", 29.99, 4.8, "yoga"));
        products.add(new Product(12, "Bluetooth Speaker", "electronics", 59.99, 4.3, "speaker"));

        // Filter by category
        if (category != null && !category.trim().isEmpty()) {
            products = products.stream()
                    .filter(p -> p.getCategory().equals(category))
                    .collect(Collectors.toList());
        }

        // Sort products
        if (sortBy != null) {
            switch (sortBy) {
                case "price":
                    products.sort(Comparator.comparingDouble(Product::getPrice));
                    break;
                case "rating":
                    products.sort(Comparator.comparingDouble(Product::getRating).reversed());
                    break;
                default:
                    products.sort(Comparator.comparing(Product::getName));
            }
        }

        return products;
    }

    public List<User> getUsers() throws Exception {
        simulateDelay();
        simulateRandomError();
        
        List<User> users = new ArrayList<>();
        users.add(new User(1, "John Doe", "john@example.com", "active"));
        users.add(new User(2, "Jane Smith", "jane@example.com", "active"));
        users.add(new User(3, "Bob Johnson", "bob@example.com", "inactive"));
        users.add(new User(4, "Alice Brown", "alice@example.com", "active"));
        users.add(new User(5, "Charlie Wilson", "charlie@example.com", "active"));
        users.add(new User(6, "Diana Martinez", "diana@example.com", "inactive"));
        users.add(new User(7, "Edward Davis", "edward@example.com", "active"));
        users.add(new User(8, "Fiona Garcia", "fiona@example.com", "active"));
        
        return users;
    }

    public static class AnalyticsData {
        public List<DataPoint> sales;
        public List<DataPoint> activity;

        public AnalyticsData(List<DataPoint> sales, List<DataPoint> activity) {
            this.sales = sales;
            this.activity = activity;
        }
    }

    public static class DataPoint {
        public String label;
        public int value;

        public DataPoint(String label, int value) {
            this.label = label;
            this.value = value;
        }
    }

    public AnalyticsData getAnalytics() throws Exception {
        simulateDelay();
        simulateRandomError();
        
        List<DataPoint> sales = new ArrayList<>();
        sales.add(new DataPoint("Jan", 12000));
        sales.add(new DataPoint("Feb", 15000));
        sales.add(new DataPoint("Mar", 18000));
        sales.add(new DataPoint("Apr", 16000));
        sales.add(new DataPoint("May", 22000));
        sales.add(new DataPoint("Jun", 25000));

        List<DataPoint> activity = new ArrayList<>();
        activity.add(new DataPoint("Mon", 320));
        activity.add(new DataPoint("Tue", 450));
        activity.add(new DataPoint("Wed", 380));
        activity.add(new DataPoint("Thu", 520));
        activity.add(new DataPoint("Fri", 680));
        activity.add(new DataPoint("Sat", 420));
        activity.add(new DataPoint("Sun", 350));

        return new AnalyticsData(sales, activity);
    }
}
