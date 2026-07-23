# 📝 Full Stack Blogging Platform

A modern Full Stack Blogging Platform built using the MERN Stack. The application allows users to register, authenticate, create blogs, upload images, comment, like posts, search content, and manage their personal profile through a responsive dashboard.

---

# 📌 Project Overview

## Objective

The goal of this project is to build a complete blogging platform that demonstrates modern full-stack web development concepts including:

- User Authentication using JWT
- RESTful API Development
- MongoDB Database Integration
- React Frontend
- Express Backend
- Image Uploads
- User Profile Management
- Blog CRUD Operations
- Comment System
- Like System
- Search Functionality
- Dashboard Analytics

The project follows a client-server architecture where the React frontend communicates with the Express backend through REST APIs.

---

# 🚀 Technology Stack

## Frontend

- React.js
- React Router DOM
- Axios
- Tailwind CSS
- React Icons
- Context API

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Multer

## Database

MongoDB

---

# 🏗 Full Stack Architecture

```
                Browser

                   │

              React Frontend

                   │

        Axios HTTP Requests

                   │

             Express API

                   │

 Authentication Middleware

                   │

         Controllers

                   │

        Mongoose Models

                   │

             MongoDB
```

---

# Authentication Flow

### Registration

```
User

↓

Register Form

↓

Express API

↓

Password Hashing (bcrypt)

↓

MongoDB

↓

Account Created
```

---

### Login

```
User Login

↓

Express API

↓

Verify Password

↓

Generate JWT

↓

JWT stored in LocalStorage

↓

Authenticated Requests
```

---

### Protected Routes

```
React

↓

JWT Token

↓

Authorization Header

↓

Backend Middleware

↓

Verify Token

↓

Allow / Deny Access
```

---

# Frontend ↔ Backend Communication

The frontend communicates using Axios.

Example

```javascript
axios.get("/api/posts");
```

Protected API

```javascript
Authorization: Bearer JWT_TOKEN
```

Example Flow

```
React Component

↓

Axios

↓

Express Route

↓

Controller

↓

MongoDB

↓

JSON Response

↓

React UI
```

---

# State Management

The project uses React Context API.

```
AuthContext

↓

Current User

↓

Login

↓

Logout

↓

Protected Routes

↓

Profile

↓

Dashboard
```

Local State

React useState is used for

- Forms
- Search
- Comments
- Likes
- Blog Editor

---

# Project Features

## Authentication

- User Registration
- Login
- Logout
- Password Hashing
- JWT Authentication
- Protected Routes

---

## Blog Management

- Create Blog
- Read Blog
- Edit Blog
- Delete Blog

---

## User Features

- Profile
- Avatar Upload
- Bio
- Dashboard
- User Search

---

## Social Features

- Like Posts
- Comment System
- Nested Replies

---

## Image Upload

- Avatar Upload
- Blog Cover Image Upload

---

# Folder Structure

```
Full-Stack-Blogging-Platform

│

├── backend

│   ├── config

│   ├── controllers

│   ├── middleware

│   ├── models

│   ├── routes

│   ├── uploads

│   ├── app.js

│   └── server.js

│

├── frontend

│   ├── public

│   ├── src

│   │   ├── components

│   │   ├── pages

│   │   ├── context

│   │   ├── hooks

│   │   ├── services

│   │   └── App.jsx

│

└── README.md
```

---

# Database Design

## User Collection

```
User

_id

username

email

password

avatar

bio

role

createdAt
```

---

## Post Collection

```
Post

_id

title

content

coverImage

author

likes

comments

createdAt
```

---

## Comment Collection

```
Comment

_id

text

author

post

parentComment

createdAt
```

---

# API Endpoints

## Authentication

POST /api/auth/register

POST /api/auth/login

GET /api/auth/me

---

## Users

GET /api/users/profile

PUT /api/users/profile

PUT /api/users/avatar

GET /api/users/search

---

## Posts

GET /api/posts

POST /api/posts

PUT /api/posts/:id

DELETE /api/posts/:id

GET /api/posts/:id

---

## Comments

POST /api/comments/:postId

DELETE /api/comments/:id

---

## Likes

PUT /api/posts/like/:id

---

# Installation Guide

## Clone Repository

```
git clone https://github.com/yourusername/blog-platform.git
```

---

## Backend

```
cd backend

npm install

npm run dev
```

---

## Frontend

```
cd frontend

npm install

npm run dev
```

---

## Environment Variables

Backend `.env`

```
PORT=5000

MONGO_URI=your_mongodb_uri

JWT_SECRET=your_secret

JWT_EXPIRE=7d
```

---

# Deployment Strategy

Frontend

- Vercel

Backend

- Render

Database

- MongoDB Atlas

Uploads

- Local Uploads (Development)

Production

```
Frontend

↓

Vercel

↓

Render Backend

↓

MongoDB Atlas
```

---

# Algorithms Used

## Authentication

- JWT Token Generation
- Password Hashing using bcrypt

---

## Search

Uses MongoDB Regex

```
$regex

$options:"i"
```

---

## Comments

Recursive Parent-Child Relationship

```
Comment

↓

Reply

↓

Reply

↓

Reply
```

---

## Likes

Array lookup

```
if(userLiked)

↓

Unlike

else

↓

Like
```

---

# Data Structures Used

- Arrays
- Objects
- MongoDB Documents
- Nested Documents
- References (ObjectId)
- Hash Maps (JWT Payload)

---

# Security Features

- JWT Authentication
- Password Hashing
- Protected Routes
- Authorization Middleware
- Input Validation
- File Type Validation
- Image Size Validation

---

# Testing Evidence

## Authentication

✔ Register User

✔ Login User

✔ Invalid Password

✔ Invalid Token

---

## Posts

✔ Create Blog

✔ Update Blog

✔ Delete Blog

✔ View Blog

---

## Comments

✔ Add Comment

✔ Add Reply

✔ Delete Comment

---

## Avatar

✔ Upload Image

✔ Invalid File Type

✔ File Size Validation

---

## Search

✔ Existing User

✔ Existing Blog

✔ Empty Search

---

# Screenshots

Include the following screenshots:

1. Home Page

2. Login Page

3. Register Page

4. Dashboard

5. User Profile

6. Blog Details

7. Create Blog

8. Edit Blog

9. Comments

10. Search

11. Avatar Upload

12. MongoDB Collections

13. API Testing (Postman)

14. Responsive Mobile View

---

# Future Improvements

- Email Verification
- Password Reset
- Notifications
- Bookmark Posts
- Rich Text Editor
- Dark Mode
- Cloudinary Image Storage
- Real-Time Chat
- Admin Dashboard
- User Follow System

---

# Conclusion

This Full Stack Blogging Platform demonstrates the implementation of a complete MERN application using modern web development practices. The project integrates secure authentication, RESTful APIs, responsive UI, MongoDB database operations, and user-friendly features such as blogging, commenting, likes, search, and profile management. It showcases practical full-stack development skills and provides a scalable foundation for future enhancements.
