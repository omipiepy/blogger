# Blogger

This project is a full-stack blogging platform that enables users to create and manage blog content. It features a modern, interactive frontend built with React.js and a simple backend powered by PHP and MySQL. The application supports multiple users, user authentication, post creation with images, commenting, and category management.

Whether you're an individual who wants to write blog posts or an admin managing content, this system is designed to make content creation smooth and accessible.

---

## Key Features

- User Authentication: Users can register, log in, and log out securely.
- Create & Edit Posts: Authenticated users can add new blog posts, including uploading an image.
- Post Management: Users can update or delete their own posts.
- Comment System: Readers can comment on posts.
- Category Support: Posts can be organized using categories.
- Frontend-Backend Communication: The frontend communicates with PHP scripts via RESTful JSON-based API calls.
- Clean UI: A modern and responsive user interface using React.js components.

---

## Technologies Used

### Frontend
- React.js (with hooks and Context API for state management)
- JavaScript (ES6+)
- CSS
- Vite (for development and build)

### Backend
- PHP (procedural style)
- MySQL (database)
- REST-like PHP API endpoints

---

## Project Folder Structure

### Frontend (frontend/)

```
frontend/
├── public/
│   └── open-book.png
├── src/
│   ├── components/
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   └── pages/
│   │       ├── AddCategory.jsx
│   │       ├── CreatePost.jsx
│   │       ├── Dashboard.jsx
│   │       ├── DisplayPosts.jsx
│   │       ├── EditPost.jsx
│   │       ├── Home.jsx
│   │       ├── Login.jsx
│   │       ├── PostList.jsx
│   │       └── Register.jsx
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   └── auth.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── eslint.config.js
└── README.md
```

### Backend (backend/)

```
backend/
├── image/
├── addcategory.php
├── db.php
├── deletepost.php
├── displaypost.php
├── editpost.php
├── getcategories.php
├── getcomments.php
├── getpost.php
├── insertcomment.php
├── insertpost.php
├── login.php
├── logout.php
├── register.php
└── .gitignore
```

---

## Getting Started

### 1. Clone the Repository

```
git clone https://github.com/omnipiepy/blogger.git
```

### 2. Set Up the Backend

- Install XAMPP or any PHP server.
- Place the `backend` folder inside the `htdocs` directory.
- Start Apache and MySQL from XAMPP.
- Create a new MySQL database (e.g., `blog_db`) and import the SQL schema.
- Update database connection in `db.php` as needed:
```
$conn = mysqli_connect("localhost", "root", "", "blog_db");
```

### 3. Set Up the Frontend

```
cd frontend
npm install
npm run dev
```

Make sure the API URLs in `api.js` point to your local PHP server, e.g.:
```
const BASE_URL = "http://localhost/backend/";
```

---

## Future Improvements

- Add rich text editor for posts
- Use JWT for authentication
- Add user roles (admin, author, reader)
- Improve image validation and compression
- Enhance UI/UX with better styling or Tailwind CSS

---

## License

This project is open-source and free to use for learning and development purposes.

---

## Author

Developed by Kohinoor Dallakoti.  
Feel free to contribute, suggest improvements, or fork the project.
