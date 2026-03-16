package com.example.portal.model;

public class DashboardStats {
    private int totalProducts;
    private int activeUsers;
    private String totalRevenue;
    private String growthRate;

    public DashboardStats() {}

    public DashboardStats(int totalProducts, int activeUsers, String totalRevenue, String growthRate) {
        this.totalProducts = totalProducts;
        this.activeUsers = activeUsers;
        this.totalRevenue = totalRevenue;
        this.growthRate = growthRate;
    }

    // Getters and Setters
    public int getTotalProducts() {
        return totalProducts;
    }

    public void setTotalProducts(int totalProducts) {
        this.totalProducts = totalProducts;
    }

    public int getActiveUsers() {
        return activeUsers;
    }

    public void setActiveUsers(int activeUsers) {
        this.activeUsers = activeUsers;
    }

    public String getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(String totalRevenue) {
        this.totalRevenue = totalRevenue;
    }

    public String getGrowthRate() {
        return growthRate;
    }

    public void setGrowthRate(String growthRate) {
        this.growthRate = growthRate;
    }

    @Override
    public String toString() {
        return "DashboardStats{" +
                "totalProducts=" + totalProducts +
                ", activeUsers=" + activeUsers +
                ", totalRevenue='" + totalRevenue + '\'' +
                ", growthRate='" + growthRate + '\'' +
                '}';
    }
}
