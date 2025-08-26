# Express CRUD API

A simple RESTful API built with **Node.js** and the **Express.js** framework that demonstrates basic CRUD (Create, Read, Update, Delete) operations.  
This project is structured with controllers, middleware, and routes, making it easy to extend and maintain.

---

## 🚀 Features
- REST API endpoints for CRUD operations
- Modular route and controller structure
- Custom middleware for logging, error handling, and 404 handling
- Environment variables support
- Static file serving (HTML pages inside `public/`)

---

## 📂 Project Structure
EXPRESS-CRUD-API
├── controllers
│ └── postsController.js # Handles CRUD logic for posts
├── middleware
│ ├── error.js # Centralized error handling
│ ├── logger.js # Request logging middleware
│ └── notFound.js # 404 handling middleware
├── public
│ ├── about.html # Example static page
│ └── index.html # Example static homepage
├── routes
│ └── posts.js # Routes for posts CRUD API
├── .env # Environment variables
├── .gitignore # Git ignore rules
├── package.json # Project dependencies and scripts
├── package-lock.json
└── server.js # Entry point

📜 Middleware

Logger → Logs incoming requests with method and path.
Error Handler → Handles application errors gracefully.
Not Found Handler → Catches unhandled routes (404).

🌐 Static Files

The public directory serves static files:
http://localhost:8000/ → index.html
http://localhost:8000/about.html → about.html

