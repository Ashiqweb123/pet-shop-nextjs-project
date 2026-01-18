# 🛍️ Item Listing & Details App (Next.js)

## 📌 Project Description

This is a simple and professional **Next.js (App Router)** based application that demonstrates user login, item listing, and item details functionality.
The project focuses on clean UI, responsive design, and proper routing structure using Next.js best practices.

Users can:

* Log in using a simple authentication logic
* View a public list of items fetched from a JSON source
* Click on an item to view its full details on a dedicated page

---

## ⚙️ Setup & Installation

Follow the steps below to run the project locally:

1. **Clone the repository**

```bash
git clone https://github.com/Ashiqweb123/pet-shop-nextjs-project
```

2. **Navigate to the project folder**

```bash
cd pet-shop-frontend
```

3. **Install dependencies**

```bash
npm install
```

4. **Run the development server**

```bash
npm run dev
```

5. **Open in browser**

```
http://localhost:3000
```

---

## 🧭 Route Summary

| Route         | Description                       |
| ------------- | --------------------------------- |
| `/login`      | Login page                        |
| `/items`      | Public item list page             |
| `/items/[id]` | Item details page (dynamic route) |

---

## ✅ Implemented Features

* Login page with basic authentication
* Public item listing page
* Dynamic item details page
* Data fetching from local JSON
* Responsive UI using Tailwind CSS
* Professional card-based layout
* Client-side routing using Next.js App Router

---

## 🔍 Feature Explanation

### 🔐 Login System

A simple login form checks user credentials and redirects the user to the item list page upon successful login.

### 📃 Item List Page

* Publicly accessible
* Fetches data from a JSON file
* Displays items in a responsive grid layout
* Each item card includes name, description, price, and image
* Each card has a **Details** button

### 📄 Item Details Page

* Dynamic route using `/items/[id]`
* Shows full details of a selected item
* Includes image, price, description, category, SKU, and availability
* Back button for easy navigation

---

## 🎨 UI & Responsiveness

* Built with **Tailwind CSS**
* Fully responsive for mobile, tablet, and desktop
* Clean and modern design suitable for real-world projects

---

## 🚀 Tech Stack

* Next.js (App Router)
* React
* Tailwind CSS
* JavaScript (ES6+)

---

## 📌 Notes

This project is created for learning and demonstration purposes and can be easily extended with backend authentication, database integration, and advanced features.

---

**Made with ❤️ using Next.js**
