# Dynamic Web Portal - Java Edition

A responsive web portal demonstrating modern Java web development techniques with servlets, JSP, and asynchronous data fetching.

## Features

### **Java Backend Technologies**
- **Java Servlets** for RESTful API endpoints
- **JSP (JavaServer Pages)** for semantic HTML5 structure
- **Maven** for dependency management and build automation
- **Gson** for JSON serialization/deserialization
- **Java 11+** compatible codebase

### **Frontend Technologies**
- **HTML5 Semantic Elements** (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **CSS3 Grid-based responsive layouts** with mobile-first approach
- **JavaScript Promises** for asynchronous data fetching
- **Client-side rendering** with dynamic content updates
- **Responsive UI design** with breakpoints for all screen sizes

### **Web Application Architecture**
- **Model-View-Controller (MVC)** pattern
- **RESTful API endpoints** for data operations
- **Asynchronous programming** with simulated network delays
- **Error handling** and loading states
- **JSON communication** between frontend and backend

## Project Structure

```
src/
├── main/
│   ├── java/
│   │   └── com/example/portal/
│   │       ├── model/          # Data models (Product, User, DashboardStats)
│   │       ├── service/        # Business logic and data services
│   │       └── servlet/        # REST API servlets
│   └── webapp/
│       ├── WEB-INF/
│       │   └── web.xml        # Deployment descriptor
│       ├── css/
│       │   └── styles.css     # Responsive CSS3 Grid layouts
│       ├── js/
│       │   └── app.js         # JavaScript with Promises
│       └── index.jsp           # Main JSP page with semantic HTML5
├── pom.xml                     # Maven configuration
└── README.md                   # This file
```

## API Endpoints

### Dashboard Statistics
- **GET** `/api/dashboard`
- Returns: `{"totalProducts": 1247, "activeUsers": 8932, "totalRevenue": "$48,291", "growthRate": "+23.5%"}`

### Products Catalog
- **GET** `/api/products?category={category}&sortBy={sortBy}`
- Parameters:
  - `category`: Optional filter (electronics, clothing, books, home)
  - `sortBy`: Sort option (name, price, rating)
- Returns: Array of Product objects

### User Management
- **GET** `/api/users`
- Returns: Array of User objects with status information

### Analytics Data
- **GET** `/api/analytics`
- Returns: Sales and activity data for chart rendering

## Key Demonstrations

### **1. HTML5 Semantic Structure**
- Proper use of `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Accessibility attributes and ARIA labels
- SEO-friendly markup structure

### **2. CSS3 Grid Responsive Design**
- Mobile-first responsive approach
- CSS Grid for complex layouts (stats, products, charts)
- Flexbox for navigation and component layouts
- Responsive breakpoints at 768px and 480px
- CSS custom properties for theming

### **3. JavaScript Promises & Async Programming**
- Promise-based API calls with timeout handling
- `Promise.all()` for parallel data fetching
- Async/await syntax for clean asynchronous code
- Proper error handling with try-catch blocks
- Fetch API with AbortController for timeout management

### **4. Client-Side Rendering**
- Dynamic content generation from Java backend APIs
- Real-time filtering and sorting capabilities
- Interactive charts rendered with HTML/CSS
- Smooth animations and transitions
- Loading states and error messaging

### **5. Java Web Technologies**
- Servlet 4.0 with annotations (`@WebServlet`)
- JSP with JSTL for server-side templating
- Maven build system with embedded Tomcat plugin
- JSON serialization with Gson library
- Proper separation of concerns (Model-View-Controller)

## Running the Application

### Prerequisites
- Java 11 or higher
- Apache Maven 3.6 or higher
- Modern web browser

### Build and Run

1. **Compile the application:**
   ```bash
   mvn clean compile
   ```

2. **Package as WAR:**
   ```bash
   mvn clean package
   ```

3. **Run with embedded Tomcat:**
   ```bash
   mvn tomcat7:run
   ```

4. **Access the application:**
   Open `http://localhost:8080/dynamic-web-portal` in your browser

### Alternative Deployment

The generated WAR file (`target/dynamic-web-portal.war`) can be deployed to any Java servlet container:
- Apache Tomcat
- Jetty
- WildFly
- IBM WebSphere
- Oracle WebLogic

## Technical Features

### **Backend Features**
- Simulated network delays (800ms + random 500ms)
- Random error simulation (10% failure rate)
- Thread-safe singleton service pattern
- Proper HTTP status codes and error responses
- JSON content type handling

### **Frontend Features**
- Intersection Observer for scroll animations
- Responsive navigation with hamburger menu
- Notification system for user feedback
- Image placeholders using Lorem Picsum API
- Star rating system with visual indicators
- User status badges with color coding

### **Responsive Design**
- Desktop: 4-column grid layouts
- Tablet: 2-column grid layouts  
- Mobile: Single-column layouts
- Touch-friendly interface elements
- Optimized typography and spacing

## Educational Objectives

This project demonstrates:

1. **CO1 - Responsive Web Development**: HTML5 semantic elements, CSS3 Grid layouts, mobile-first design
2. **Asynchronous Programming**: JavaScript Promises, Java async patterns, API integration
3. **Client-Side Rendering**: Dynamic content updates, real-time filtering, interactive UI
4. **Java Web Technologies**: Servlets, JSP, Maven, RESTful APIs
5. **Modern Web Architecture**: MVC pattern, separation of concerns, responsive design principles

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

This project is for educational purposes to demonstrate modern web development techniques.
