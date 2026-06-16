# WanderLust 🌍

A full-stack travel listing platform inspired by Airbnb, built using Node.js, Express.js, MongoDB, and EJS. WanderLust allows users to explore destinations, create and manage listings, and share travel experiences through reviews and ratings.

## Features

* User Authentication & Authorization using Passport.js
* Secure Login and Registration System
* Create, Read, Update, and Delete (CRUD) Listings
* Review and Rating System
* Ownership-Based Access Control
* Responsive User Interface
* Flash Messages and Error Handling
* MongoDB Database Integration
* RESTful Routing Architecture

## Tech Stack

### Frontend

* HTML5
* CSS3
* Bootstrap 5
* EJS

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Authentication

* Passport.js
* Express Session

## Project Structure

```
WanderLust/
├── models/
├── routes/
├── controllers/
├── views/
├── public/
├── middleware.js
├── app.js
└── package.json
```

## Installation

1. Clone the repository

```bash
git clone https://github.com/your-username/wanderlust.git
```

2. Navigate to the project directory

```bash
cd wanderlust
```

3. Install dependencies

```bash
npm install
```

4. Create a `.env` file and add required environment variables

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_secret_key
```

5. Start the server

```bash
node app.js
```

6. Open your browser and visit

```bash
http://localhost:8080
```

## Key Highlights

* Built using MVC Architecture for better scalability and maintainability.
* Implemented secure authentication and authorization workflows.
* Designed RESTful APIs and database schemas for efficient data management.
* Developed a responsive and user-friendly interface for seamless navigation.

## Future Enhancements

* Wishlist/Favorites Feature
* Booking System
* Payment Gateway Integration
* Advanced Search and Filters
* Google Maps Integration
* Cloud Image Storage

## Author

**Arshad A. Khoja**

B.Tech Information Technology Student
G H Patel College of Engineering & Technology (GCET)
