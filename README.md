# EduSpark Academy

EduSpark Academy is a professional EdTech platform designed to provide industry-focused courses and career tracking for students and professionals. This project is built using the MERN stack (MongoDB, Express, React, Node.js).

## 🚀 Features

- **Dynamic Course Listing**: Browse various courses with details.
- **Learning Path**: Visual timeline of career progression.
- **Enquiry System**: Students can submit enquiries which are stored in the database.
- **Responsive Design**: Fully responsive UI built with Tailwind CSS.
- **Admin Interface**: Login page for administrative access (UI only).

## 🔐 Admin Credentials

For testing the Admin Login functionality, use the following credentials:
- **Email**: `admin@eduspark.com`
- **Password**: `admin123`

## 🛠 Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Axios, React Router DOM
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)

## 📦 Installation & Run Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running (locally or Atlas)

### 1. Backend Setup

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (Optional, defaults are provided):
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/eduspark_db
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### 2. Frontend Setup

1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Application will be available at `http://localhost:5173`

## 🧪 Verification

- **Frontend**: Visit `http://localhost:5173` to browse the site.
- **Backend**: Ensure MongoDB is running. Submit a form on the Enquiry page and check the network tab/database for success.

## 📄 License

This project is for educational purposes.
