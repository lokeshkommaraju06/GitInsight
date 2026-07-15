# GitInsight - GitHub Repository Analytics Dashboard

GitInsight is a clean, minimal, and professional MERN stack application that allows users to search public GitHub repositories, view basic analytics (language distribution and commit activity), and bookmark their favorite repositories.

## 🚀 Features
- **User Authentication**: Secure JWT-based Login/Register flow.
- **Repository Search**: Connects to the GitHub REST API to fetch details about any public repository.
- **Data Visualization**: Includes a Pie Chart for Language Distribution and a Line Chart for Recent Commit Activity using Chart.js.
- **Bookmarks**: Users can save repositories they like and manage them from a dedicated page.
- **Recent Searches**: Keeps track of the user's last 5 searched repositories.

## 🛠️ Tech Stack
- **Frontend**: React (Vite), React Router, Axios, Chart.js, React-Chartjs-2, Vanilla CSS.
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT Authentication, bcrypt.
- **External API**: GitHub REST API.

## 📂 Project Structure
```
GitInsight/
├── backend/            # Express Server, MongoDB Models, Controllers, Routes
├── frontend/           # React Frontend (Vite), Components, Pages, Context, Services
└── README.md
```

## ⚙️ Installation Guide

### Prerequisites
- Node.js installed
- MongoDB installed locally OR a MongoDB Atlas connection string.

### 1. Clone the repository
```bash
git clone https://github.com/your-username/GitInsight.git
cd GitInsight
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/gitinsight  # OR your Atlas URI
JWT_SECRET=super_secret_jwt_key
GITHUB_API_KEY=your_github_personal_access_token # (Optional) Prevents rate-limiting
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal.
```bash
cd frontend
npm install
```
Start the frontend server:
```bash
npm run dev
```

The application will be running at `http://localhost:5173`.

## 📚 API Documentation

### Authentication
- `POST /api/auth/register` - Register a new user (Body: `username`, `password`)
- `POST /api/auth/login` - Authenticate a user and get token (Body: `username`, `password`)

### GitHub Search
- `GET /api/github/repository?query=owner/repo` - Fetch repository details (Protected)
- `GET /api/github/repository/languages?query=owner/repo` - Fetch repository language stats (Protected)
- `GET /api/github/repository/commits?query=owner/repo` - Fetch recent repository commits (Protected)

### Bookmarks
- `POST /api/bookmarks` - Save a repository bookmark (Protected)
- `GET /api/bookmarks` - Get all user bookmarks (Protected)
- `DELETE /api/bookmarks/:id` - Delete a bookmark (Protected)

### History
- `GET /api/history` - Get last 5 search history items (Protected)
