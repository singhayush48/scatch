# 🛍️ Back Shop — Full Stack E-Commerce Application

**Back Shop** is a full-stack e-commerce web application focused primarily on backend functionalities.  
It includes secure authentication, product management, cart features, and an admin panel for managing the store.  
While the backend is nearly complete and follows standard industry practices, some parts of the frontend are still in progress and will be completed soon.

---

## 🚀 Features

- **User Authentication** — Register, Login, and Logout using secure password hashing.  
- **Shop Page** — Browse products, add them to the cart, and view cart items.  
- **Admin Panel** — Add and manage products from a secure admin route.  
- **Image Uploads** — Upload product images using Multer.  
- **Session Handling** — Cookies handled using Cookie-Parser.  
- **MongoDB Database** — Store user, product, and cart data securely.  
- **Separation of Concerns** — Follows a clean structure with controllers, routes, and models.

---

## 🧱 Tech Stack

- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (with Mongoose ORM)  
- **Templating / Views:** EJS (or standard HTML templates)  
- **File Uploads:** Multer  
- **Cookies & Auth:** Cookie-Parser, bcrypt  
- **Environment Configuration:** dotenv  

---

## 🗂️ Folder Structure (Example)

```
/project-root
│  README.md
│  package.json
│  .env
│
├─ /server.js
├─ /routes
│   ├─ auth.js
│   ├─ products.js
│   └─ owners.js
├─ /controllers
│   ├─ authController.js
│   ├─ productController.js
│   └─ ownerController.js
├─ /models
│   ├─ User.js
│   └─ Product.js
├─ /middleware
│   ├─ authMiddleware.js
│   └─ uploadMiddleware.js
├─ /public
│   ├─ /images
│   └─ /css
└─ /views
    ├─ login.ejs
    ├─ register.ejs
    ├─ shop.ejs
    └─ admin.ejs
```

---

## ⚙️ Requirements

Before running the project, make sure you have the following installed on your system:

1. **[Node.js](https://nodejs.org/)** (v14 or above)  
2. **[MongoDB](https://www.mongodb.com/try/download/community)** (Database server)  
3. **[MongoDB Compass](https://www.mongodb.com/products/compass)** (GUI tool)

> 💡 **MongoDB Compass** is optional but highly recommended.  
> It helps you easily view, update, delete, or create new database entries and analyze your schema visually.

---

## 📦 Installation Steps

Follow these steps to set up and run the project locally:

### 1️⃣ Clone the Repository

```bash
git clone <your-repository-url>
cd <project-folder>
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Setup MongoDB

- Make sure MongoDB is installed and running on your system.  
- You can start MongoDB manually or by running:
  ```bash
  mongod
  ```
- Use **MongoDB Compass** to verify the connection and view collections.

### 4️⃣ Configure Environment Variables

Create a `.env` file in the project root and add the following:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/backshop
COOKIE_SECRET=your_cookie_secret
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

### 5️⃣ Run the Server

```bash
npm run dev
# or
node server.js
```

Open your browser and visit:
```
http://localhost:5000
```

---

## 🔑 Admin / Owner Panel

The admin panel allows the store owner to **add new products** to the database.

### Access Admin Panel:
The admin panel is not linked through the frontend UI.  
To access it manually, go to:

```
http://localhost:5000/owners/admin
```

### Making an Admin User:
1. Register a new account via the `/register` route.  
2. Open MongoDB Compass → select your database → `users` collection.  
3. Edit your user document and set:
   ```json
   { "isAdmin": true }
   ```
4. Save the change and log in again. You’ll now have access to the admin panel.

---

## 🛒 Usage Flow

1. **Register / Login** – Create an account and log in.  
2. **Shop** – Browse available products and add them to your cart.  
3. **Cart** – View your cart items.  
4. **Admin** – Access `/owners/admin` to add or manage products.  
5. **Upload** – While adding products, upload product images directly using Multer.  
6. **Order Confirmation** – When you proceed to checkout, an order confirmation message appears.

---

## 🧰 Troubleshooting

- **MongoDB not connecting:**  
  Make sure the MongoDB service is running and the connection URI in `.env` is correct.  

- **Multer not saving images:**  
  Check that the upload directory (usually `/public/images/`) exists.  

- **Cookies not working:**  
  Ensure `cookie-parser` is properly initialized in `server.js`.  

- **Admin route not found:**  
  Verify that your backend route is `/owners/admin` (check inside `/routes/owners.js`).  

---

## 🧑‍💻 Development Notes

This project is **more backend-heavy** than frontend.  
The backend includes robust architecture and uses multiple industry-standard packages for security and organization.  
Some parts of the frontend and certain functionalities are still under development,  
and updates will be released soon to enhance the user experience and interface.

---

## 🚀 Future Improvements

- Enhanced frontend with modern UI styling.  
- Better validation and error handling.  
- Product filtering and search system.  
- API-based architecture for React or mobile integration.

---

## 🪪 License

This project is open-source under the **MIT License**.  
You are free to use, modify, and distribute it with proper attribution.

---

## ✅ Quick Start Summary

```bash
# 1. Install dependencies
npm install

# 2. Configure MongoDB and environment variables
#    (Update your .env file with MongoDB URI)

# 3. Start MongoDB server
mongod

# 4. Run the project
npm run dev

# 5. Access in browser
http://localhost:5000
```
