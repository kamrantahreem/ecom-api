E-Commerce REST API

A comprehensive backend solution for e-commerce applications. This API manages the core business logic required for an online store, featuring secure authentication and flexible data handling for products and orders.

🚀 Features

User Authentication: Secure registration and user management (Register.js).

Product Management: Full CRUD operations for general products and specialized bakery items (Product.js, Bakery.js).

Shopping Cart System: Manage user carts dynamically (Cart.js).

Order Processing: Handle checkout and order history (Order.js).

Media Handling: Built-in support for file uploads via the uploads directory.

Scalable Architecture: Clean separation of models and configurations.

🛠️ Tech Stack

Runtime: Node.js

Framework: Express.js

Language: JavaScript (ES6+)

Storage: Local file system for uploads (integrated with database logic)

📂 Project Structure


├── index.js        # Main entry point and server setup

├── config.js       # Global configuration and database settings

├── Bakery.js       # Bakery-specific product logic

├── Product.js      # General product management

├── Cart.js         # Shopping cart operations

├── Order.js        # Order fulfillment and tracking

├── Register.js    # User registration and auth logic

└── uploads/        # Directory for product images and media

⚙️ Getting Started

Clone the repository:


git clone https://github.com/kamrantahreem/ecom-api.git

Navigate to the directory:


cd ecom-api

Install dependencies:


npm install

Environment Setup:

Configure your environment variables in a .env file or within config.js (e.g., Database URL, Port).

Start the server:


node index.js

The API will be live at http://localhost:3000 (or your configured port).

🤝 Contributing

Contributions are welcome to help expand the API endpoints or improve security.

Fork the Project.

Create your Feature Branch (git checkout -b feature/NewEndpoint).

Commit your Changes (git commit -m 'Add new endpoint').

Push to the Branch (git push origin feature/NewEndpoint).

Open a Pull Request.
