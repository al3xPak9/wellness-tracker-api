# Wellness Tracker API

A RESTful backend API built with Node.js, Express, and MongoDB to log and manage daily wellness check-ins (mood, energy levels, and personal notes). Built as a practical backend project during my 2nd year of DAW (Desarrollo de Aplicaciones Web).

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Database:** MongoDB Atlas & Mongoose
- **Environment Management:** dotenv

## API Endpoints

| Method   | Endpoint        | Description                                            |
| :------- | :-------------- | :----------------------------------------------------- |
| `GET`    | `/`             | Health check confirming the server is running          |
| `GET`    | `/checkins`     | Retrieve all wellness check-ins sorted by newest first |
| `POST`   | `/checkins`     | Create a new wellness check-in                         |
| `DELETE` | `/checkins/:id` | Delete a specific check-in by its MongoDB ID           |

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone [https://github.com/al3xPak9/wellness-tracker-api.git](https://github.com/al3xPak9/wellness-tracker-api.git)
   cd wellness-tracker-api
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root folder and add your MongoDB connection string:
   ```text
   MONGO_URI=your_mongodb_connection_string
   ```
4. Start the server:
   ```bash
   node index.js
   ```
