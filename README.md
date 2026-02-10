
# 🛒 Online Store – React + Redux Toolkit

A modern and responsive online store built with React and Redux Toolkit, featuring product listing, category filtering, name-based search, product details, and a fully functional shopping cart.  
The project uses Axios for API requests and React‑Icons for clean and lightweight icons.

---

### 🌐 Live Demo
You can view the deployed version of the project here:  
https://shopping-store-afshinsahrae.vercel.app/

---

### ✨ Features

- Global state management using Redux Toolkit
- Fetching product data via Axios
- Beautiful and lightweight icons using React‑Icons
- Product listing page
- Filter products by category
- Search products by name
- Product details page
- Shopping cart with add/remove functionality
- Fully responsive UI

---

### 🛠️ Technologies Used

| Technology    | Purpose          |
| ------------- | ---------------- |
| React         | UI development   |
| Redux Toolkit | State management |
| React Router  | Page routing     |
| Axios         | API requests     |
| React‑Icons   | Icon library     |
| CSS module    | Styling          |

---

### 📦 Installation & Setup

`bash

Clone the repository
git clone https://github.com/afshinsahrae/shopping-store-afshin.git


Install dependencies
`
npm install
`

Start the development server
`
npm run dev
`

The app will run at: `http://localhost:5173`

---


### 🔍 Search & Filter

##### 🔎 Search by Name

Users can type a product name to instantly filter the product list.  
This is implemented using Redux selectors and controlled inputs.

##### 🗂️ Filter by Category

Users can select a product category to view only items belonging to that category.  
The filtering logic is handled through Redux state and dynamic selectors.

---

### 🛒 Shopping Cart

The cart system is fully managed by Redux Toolkit, providing:

- Add products to the cart
- Remove products from the cart
- Display total item count
- Calculate total price
- Persistent state (optional, if localStorage is used)

---

### 📄 Product Details Page

Each product has a dedicated details page that includes:

- Product image
- Title and description
- Price
- Category

Routing is handled using React Router.

---

### 🌐 API Integration (Axios)

The project uses Axios to fetch product data from an API.  
A reusable Axios instance is created in services/config.js:

```
import axios from "axios";

export const api = axios.create({
baseURL: "https://fakestoreapi.com",
});
```

All product-related requests are made through this instance.

---

### 🎨 Icons (React‑Icons)

The UI uses React‑Icons for clean and scalable icons.  
Example:

`
import { FaShoppingCart } from "react-icons/fa";
`

Icons are used for:

- Cart button
- Search icon
- Detail page icons 


---

### 🚀 Future Improvements

- User authentication
- Online payment integration
- Admin dashboard for product management
- Wishlist functionality
- Dark mode
- Integration with a real backend

---

### 🤝 Contributing

Pull requests are welcome.  
For major changes, please open an issue first to discuss what you would like to change.

---

### 📜 License

This project is open-source.  
MIT License