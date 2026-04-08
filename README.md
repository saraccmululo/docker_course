# Dockerized Node.js + MongoDB Demo App

This project is a simple full-stack application demonstrating how to run a Node.js backend with MongoDB using Docker and Docker Compose.

## About

This project is based on a tutorial by Nana from TechWorld with Nana (YouTube), but has been modified and extended as part of my learning process with Docker.

## Tech Stack

- Node.js (Express)
- MongoDB
- Mongo Express (database UI)
- Docker
- Docker Compose

## Features

- Simple user profile app
- Backend API with Node.js
- MongoDB database for data storage
- Mongo Express UI for database management
- Fully containerized setup

## Running the App with Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/saraccmululo/docker_course
cd docker_course
```

### 2. Create a `.env` file

```env
MONGO_USERNAME=admin
MONGO_PASSWORD=password
```

Important: Do not commit real credentials to GitHub. Add the .env file to your .gitignore file before commiting.
These are demo credentials for development only.

### 3. Start the application

```bash
docker-compose up --build
```

### 4. Access the services

- App: http://localhost:3000
- Mongo Express: http://localhost:8080

Login for Mongo Express:

- Username: admin
- Password: password

### 5. Stop the application

To remove all containers:

```bash
docker-compose down
```

---

## Database

- Database name: `my-db`
- Collection: `users`

You can create them using Mongo Express UI.

---

## Project Structure

```
.
├── app/
├── Dockerfile
├── docker-compose.yml
├── .env
└── .gitignore

```

---

## What I Learned

- How to containerize a Node.js app
- How to run MongoDB in Docker
- Using Docker Compose to manage multi-container apps
- Networking between containers
- Using environment variables for configuration

---

## Credits

This project is inspired by a tutorial from
**TechWorld with Nana** on YouTube.

---

## Note

This project is for learning purposes.
Credentials are stored in environment variables and should not be used as-is in production.

```

```
