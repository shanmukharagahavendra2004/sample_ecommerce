---

## 🛒 Nexora – Mock E-Commerce Cart

A full-stack shopping cart web application built for **Vibe Commerce’s internship screening**.
The project demonstrates key e-commerce flows — product listing, cart management, and mock checkout — using the **MERN stack** (MongoDB, Express.js, React.js, Node.js).

---

### 🚀 Features

* View available products (name, price, image).
* Add or remove items from the cart.
* View cart summary with total price.
* Mock checkout form (name, email) → generates receipt.
* Responsive UI using **Tailwind CSS**.
* Backend integrated with MongoDB for product and cart data.

---

### 🧩 Tech Stack

**Frontend:** React.js, Tailwind CSS
**Backend:** Node.js, Express.js
**Database:** MongoDB
**API Communication:** REST APIs

---



### ⚙️ Installation & Setup

#### 1. Clone the Repository

```bash
git clone https://github.com/shanmukharagahavendra2004/sample_ecommerce.git
cd sample_ecommerce
```

---

#### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` folder with:

```env
MONGO_URI=<your_mongodb_connection_string>
PORT=5000
```

Seed mock products:

```bash
npm run seed
```

Run the backend:

```bash
npm run dev
```

---

#### 3. Setup Frontend

Open another terminal and run:

```bash
cd frontend
npm install
npm start
```

---

### 🌐 Access the App

Once both servers are running:

* Frontend → [http://localhost:3000](http://localhost:3000)
* Backend API → [http://localhost:5000](http://localhost:5000)

---

### 🧾 Mock Checkout Flow

1. Select products → Add to Cart
2. Open Cart → adjust quantity or remove items
3. Proceed to Checkout → fill form → receive receipt

---

### 📸 Screenshots (optional)

You can add:

* `frontend/public/screenshots/home.png`
* `frontend/public/screenshots/cart.png`
* `frontend/public/screenshots/checkout.png`

Then reference them in your README like:

```md
![Home Page](frontend/public/screenshots/home.png)
```

---

