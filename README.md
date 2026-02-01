# 📚 Books API

A minimal and well-structured **Books API** built using **Node.js**, **Express**, and **MongoDB**.  
This project demonstrates clean backend design with support for **search, filtering, pagination, and sorting**.

---

## 🚀 Features

- Create a new book
- Text search on book **name** and **description**
- Filter books by **author** (case-insensitive)
- Filter by **publish date range**
- Pagination with configurable limit
- Sorting by name, author, or publish date
- MongoDB indexing for better performance
- Seed script for inserting dummy data

---

## 🛠️ Tech Stack

- Node.js (JavaScript)
- Express
- MongoDB
- Mongoose
- dotenv
- Nodemon (development)

---

## 📁 Project Structure

books-api/
│
├── src/
│ ├── app.js
│ ├── server.js
│ ├── config/
│ │ └── db.js
│ ├── models/
│ │ └── Book.js
│ ├── controllers/
│ │ └── book.controller.js
│ ├── routes/
│ │ └── book.routes.js
│ └── seed/
│ └── seedBooks.js
│
├── .env
├── package.json
└── README.md