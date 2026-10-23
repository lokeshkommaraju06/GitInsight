# GitInsight - GitHub Repository Analytics Dashboard

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://frontend-blush-mu-22.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/lokeshkommaraju06/GitInsight)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?style=for-the-badge&logo=mongodb)](https://cloud.mongodb.com)

> **GitInsight** is a full-stack MERN application that enables users to search any public GitHub repository, visualize key analytics (language distribution and commit trends via Chart.js), save favorite repositories, and track recent search history.

---

## 🌐 Live Demo

🔗 **Explore the Live Application**: **[https://frontend-blush-mu-22.vercel.app](https://frontend-blush-mu-22.vercel.app)**  
*(Deployed on Vercel with MongoDB Atlas cloud database)*

---

## ✨ Key Features

- **🔐 User Authentication**: Secure registration and login flow utilizing JWT tokens and hashed passwords (bcrypt).
- **🔍 Repository Search**: Real-time integration with the GitHub REST API to fetch comprehensive repository stats (Stars, Forks, Issues, Watchers, Owner details).
- **📊 Interactive Data Visualizations**:
  - **Language Breakdown**: Pie Chart displaying programming language proportions across the repository.
  - **Commit Activity**: Interactive Line Chart tracking recent commit velocity and activity over time using Chart.js.
- **⭐ Bookmarks Management**: Save, view, and remove favorite repositories directly from a dedicated dashboard.
- **🕒 Search History**: Automatically preserves and displays the user's 5 most recent repository lookups for one-click access.
- **⚡ Responsive UI**: Clean, mobile-friendly interface built with modern React.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 (Vite)
- **Routing**: React Router DOM (Single Page Application)
- **Data Visualization**: Chart.js & react-chartjs-2
- **HTTP Client**: Axios
- **Styling**: Modern, responsive CSS3

### Backend
- **Runtime & Framework**: Node.js & Express.js
- **Database**: MongoDB Atlas via Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT) & bcrypt
- **External API**: GitHub REST API
- **Hosting**: Vercel Serverless Functions

---

## 📂 Project Structure

```
GitInsight/
├── backend/
│   ├── config/          # Database connection (db.js)
│   ├── controllers/     # Auth, GitHub, Bookmarks, and History controllers
│   ├── middleware/      # JWT authentication protection
│   ├── models/          # Mongoose Schemas (User, Bookmark, History)
│   ├── routes/          # Express route definitions
│   ├── server.js        # Express application entry point
│   └── vercel.json      # Vercel serverless deployment configuration
├── frontend/
│   ├── src/
│   │   ├── components/  # Navbar, RepoCard, Charts (Pie & Line), History
│   │   ├── context/     # Auth Context for global user state
│   │   ├── pages/       # Dashboard, Login, Register, Bookmarks
│   │   ├── services/    # Axios API service handlers
│   │   ├── App.jsx      # Route configurations & protected routes
│   │   └── main.jsx     # Vite React DOM root
│   └── vercel.json      # Single Page Application rewrite rules
└── README.md
```

---

## ⚙️ Local Development Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB Atlas](https://cloud.mongodb.com/) account or local MongoDB instance

### 1. Clone the Repository
```bash
git clone https://github.com/lokeshkommaraju06/GitInsight.git
cd GitInsight
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
GITHUB_API_KEY=your_optional_github_token
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
In a new terminal:
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```

Visit `http://localhost:5173` to test the application locally.

---

## 📚 API Endpoints

### Authentication
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register new user account | Public |
| `POST` | `/api/auth/login` | Authenticate user & retrieve JWT token | Public |

### GitHub Analytics
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/api/github/repository?query=owner/repo` | Fetch repository summary | Protected |
| `GET` | `/api/github/repository/languages?query=owner/repo` | Fetch language distribution | Protected |
| `GET` | `/api/github/repository/commits?query=owner/repo` | Fetch commit history stats | Protected |

### Bookmarks & History
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/api/bookmarks` | Get all saved bookmarks | Protected |
| `POST` | `/api/bookmarks` | Save repository to bookmarks | Protected |
| `DELETE` | `/api/bookmarks/:id` | Remove a bookmark | Protected |
| `GET` | `/api/history` | Retrieve last 5 recent searches | Protected |

---

## 👨‍💻 Author
- **Lokesh Kommaraju** - [GitHub Profile](https://github.com/lokeshkommaraju06)
