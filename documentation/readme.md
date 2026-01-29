# 🏗️ Construction ERP Management System

A complete web-based Enterprise Resource Planning (ERP) system designed specifically for construction project management. Built with Python Flask backend and React frontend.

## ✨ Features

### For Managers 👔
- **Dashboard Analytics**: Real-time overview of all projects, tasks, and resources
- **Project Management**: Create, edit, and delete projects with GPS coordinates
- **Task Monitoring**: View all tasks with image proof uploaded by foremen
- **Material Approval**: Approve or reject material requests (with required rejection reasons)
- **Payment Management**: Review and approve payment requests (with required rejection reasons)
- **Attendance Tracking**: Monitor foremen attendance with GPS validation
- **Notifications**: Real-time notifications for approvals, rejections, and updates
- **Reports**: Generate and download PDF reports for projects

### For Foremen 👷
- **Project Overview**: View assigned projects and progress
- **Task Management**: Create and update tasks with image proof upload
- **Material Requests**: Request materials for projects
- **GPS Attendance**: File attendance with automatic GPS location validation
- **Camera Integration**: Upload task proof via camera or file upload
- **Payment Requests**: Submit salary and advance payment requests
- **Notifications**: Real-time notifications for approvals, rejections, and updates

## 🛠️ Tech Stack

### Backend
- **Python 3.14+** with Flask
- **MySQL** database with PyMySQL
- **bcrypt** for password hashing
- **ReportLab** for PDF generation
- **Flask-CORS** for cross-origin requests

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **Axios** for API calls
- **Lucide React** for icons

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd construction-erp
   ```

2. **Setup Backend**
   ```bash
   cd backend
   pip install -r requirements.txt
   # Configure .env file with database credentials
   python app.py
   ```

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Setup Database**
   - Import `database/construction_erp_final.sql`
   - Import `database/dummy_data.sql`

## 🔐 User Accounts

- **Manager**: username: `admin`, password: `password123`
- **Foremen**: username: `foreman1` to `foreman10`, password: `password123`

## 📚 API Documentation

Access API documentation at `http://localhost:5000/api/docs`

## 🔧 Environment Variables

Create `.env` file in backend directory:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=construction_erp
SECRET_KEY=your-secret-key
FLASK_ENV=development
```

## 📄 License

This project is built for The 8 Construction Company.
- **Vite** - Build tool
- **Tailwind CSS** - Styling framework
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Database
- **MySQL 8.0+** - Relational database

---

## 📦 Prerequisites

Before installation, ensure you have:

1. **Python 3.14.0** or higher
   - Download: https://www.python.org/downloads/

2. **Node.js 11.6.1** or higher
   - Download: https://nodejs.org/

3. **MySQL Server 8.0** or higher
   - Download: https://dev.mysql.com/downloads/mysql/

4. **MySQL Workbench** (recommended for database management)
   - Download: https://dev.mysql.com/downloads/workbench/

---

## 🚀 Installation

### Step 1: Database Setup

1. Open **MySQL Workbench**
2. Connect to your MySQL server
3. Create a new SQL tab
4. Copy and paste the contents of `database/construction_erp_final.sql`
5. Execute the script (click the lightning bolt icon ⚡)
6. Verify the database was created:
```sql
   SHOW DATABASES;
   USE construction_erp;
   SHOW TABLES;
```

### Step 2: Backend Setup

1. Open Command Prompt (Windows) or Terminal (Mac/Linux)

2. Navigate to backend directory:
```bash
   cd path/to/construction-erp-backend
```

3. Install Python dependencies:
```bash
   python -m pip install Flask Flask-CORS PyMySQL bcrypt python-dotenv Pillow werkzeug cryptography
```

4. Configure database connection:
   - Open `app.py`
   - Find line 14:
```python
     'password': 'YOUR_MYSQL_PASSWORD_HERE',
```
   - Replace with your actual MySQL password

5. Create uploads directory:
```bash
   mkdir uploads
   mkdir uploads\task_proofs
```

### Step 3: Frontend Setup

1. Open a **NEW** Command Prompt/Terminal

2. Navigate to frontend directory:
```bash
   cd path/to/construction-erp-frontend
```

3. Install dependencies:
```bash
   npm install
```

4. (Optional) Add custom assets:
   - Create `public/assets` folder
   - Add your login background video: `public/assets/login-bg.mp4`
   - Add your logo: `public/assets/logo.png`

---

## ⚙️ Configuration

### Backend Configuration (`backend/app.py`)
```python
# Database settings
DB_CONFIG = {
    'host': 'localhost',
    'user': 'root',
    'password': 'YOUR_PASSWORD',  # ← Change this
    'database': 'construction_erp',
}

# Upload settings
MAX_DISTANCE = 500  # GPS validation radius in meters
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}
```

### Frontend Configuration (`frontend/vite.config.js`)
```javascript
export default defineConfig({
  server: {
    port: 3000,  // Frontend port
    proxy: {
      '/api': {
        target: 'http://localhost:5000',  // Backend URL
        changeOrigin: true,
      }
    }
  }
})
```

---

## ▶️ Running the Application

### Start Backend (Terminal 1)
```bash
cd backend
python app.py
```

You should see:
```
 * Running on http://0.0.0.0:5000
```

### Start Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```

You should see:
```
  Local:   http://localhost:3000
```

### Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

---

## 👥 User Accounts

### Demo Credentials

| Role     | Username      | Password    |
|----------|---------------|-------------|
| Manager  | admin         | password123 |
| Foreman  | john_foreman  | password123 |
| Foreman  | mike_foreman  | password123 |

**Note**: All passwords are hashed using bcrypt in the database.

---

## 📁 Project Structure
```
construction-erp/
│
├── backend/
│   ├── app.py                    # Main Flask application
│   ├── uploads/                  # User uploaded files
│   │   └── task_proofs/          # Task proof images
│   └── requirements.txt          # (Optional) Python dependencies
│
├── frontend/
│   ├── public/
│   │   └── assets/               # Static assets (logo, video)
│   ├── src/
│   │   ├── App.jsx               # Main React component
│   │   ├── main.jsx              # Entry point
│   │   ├── index.css             # Global styles
│   │   └── utils/
│   │       ├── api.js            # API helper functions
│   │       └── gps.js            # GPS utilities
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── database/
    └── construction_erp_final.sql # Database schema
```

---

## 📡 API Documentation

### Authentication Endpoints

#### Login
```
POST /api/auth/login
Body: { "username": "admin", "password": "password123" }
Response: { "success": true, "user": {...} }
```

#### Logout
```
POST /api/auth/logout
Response: { "success": true }
```

#### Check Session
```
GET /api/auth/session
Response: { "authenticated": true, "user": {...} }
```

### Project Endpoints

#### Get All Projects
```
GET /api/projects
Response: { "success": true, "projects": [...] }
```

#### Create Project (Manager only)
```
POST /api/projects
Body: {
  "name": "Highway Construction",
  "location": "North City",
  "site_latitude": 40.7128,
  "site_longitude": -74.0060,
  "budget": 500000,
  "start_date": "2024-01-15",
  "deadline": "2025-12-31"
}
```

#### Update Project (Manager only)
```
PUT /api/projects/{id}
Body: { "status": "active", "foreman_id": 2 }
```

#### Delete Project (Manager only)
```
DELETE /api/projects/{id}
```

### Task Endpoints

#### Get All Tasks
```
GET /api/tasks
```

#### Create Task
```
POST /api/tasks
Body: {
  "project_id": 1,
  "title": "Foundation Work",
  "description": "Excavate and pour foundation",
  "priority": "High",
  "assigned_to": 2,
  "due_date": "2024-12-31"
}
```

#### Update Task
```
PUT /api/tasks/{id}
Body: { "status": "completed" }
```

#### Upload Task Proof (Foreman only)
```
POST /api/tasks/{id}/upload-proof
Content-Type: multipart/form-data
Body: FormData with 'image' file
```

### Material Endpoints

#### Get Materials
```
GET /api/materials
```

#### Get Material Requests
```
GET /api/material-requests
```

#### Create Material Request (Foreman only)
```
POST /api/material-requests
Body: {
  "project_id": 1,
  "material_id": 1,
  "quantity": 100,
  "unit": "bags",
  "notes": "For foundation work"
}
```

#### Approve/Reject Material Request (Manager only)
```
PUT /api/material-requests/{id}/approve
Body: { "status": "approved" }  // or "rejected"
```

### Attendance Endpoints

#### Get Attendance Records
```
GET /api/attendance
```

#### File Attendance (Foreman only)
```
POST /api/attendance
Body: {
  "project_id": 1,
  "date": "2024-11-28",
  "status": "present",
  "latitude": 40.7130,
  "longitude": -74.0058
}
Response: { "success": true, "distance": 25.5 }  // Distance in meters
Error: { "error": "You are too far from the construction site", "distance": 1200 }
```

### Payment Endpoints

#### Get Payments
```
GET /api/payments
```

#### Create Payment Request (Foreman only)
```
POST /api/payments
Body: {
  "project_id": 1,
  "amount": 5000,
  "payment_type": "salary",
  "notes": "October 2024 salary"
}
```

#### Approve/Reject Payment (Manager only)
```
PUT /api/payments/{id}/approve
Body: { "status": "approved" }  // or "rejected"
```

### Dashboard Endpoints

#### Get Manager Dashboard Stats (Manager only)
```
GET /api/dashboard/stats
Response: {
  "success": true,
  "stats": {
    "active_projects": 5,
    "pending_tasks": 12,
    "active_foremen": 3,
    "total_budget": 2500000,
    "pending_material_requests": 4,
    "pending_payment_requests": 2
  }
}
```

#### Get All Foremen (Manager only)
```
GET /api/foremen
Response: { "success": true, "foremen": [...] }
```

---

## 🔧 Troubleshooting

### Common Issues

#### 1. Database Connection Error
```
pymysql.err.OperationalError: (2003, "Can't connect to MySQL server")
```
**Solution**: 
- Verify MySQL is running
- Check username and password in `app.py`
- Ensure database `construction_erp` exists

#### 2. CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solution**:
- Ensure backend is running on port 5000
- Check `CORS(app, supports_credentials=True, origins=['http://localhost:3000'])` in app.py

#### 3. Module Not Found Error
```
ModuleNotFoundError: No module named 'flask'
```
**Solution**:
```bash
python -m pip install Flask Flask-CORS PyMySQL bcrypt
```

#### 4. GPS Location Not Working
**Solution**:
- Use HTTPS in production (GPS requires secure context)
- Grant browser location permissions
- For development, use `localhost` (works without HTTPS)

#### 5. Image Upload Failing
```
Failed to upload proof image
```
**Solution**:
- Check `uploads/task_proofs/` directory exists
- Verify file size is under 16MB
- Ensure file type is PNG, JPG, JPEG, or GIF

#### 6. Frontend Build Errors
```
Error: Cannot find module 'vite'
```
**Solution**:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

#### 7. Session Not Persisting
**Solution**:
- Check `withCredentials: true` in axios config (`src/utils/api.js`)
- Verify backend session configuration
- Clear browser cookies and try again

---

## 🔒 Security Notes

### For Development
- Uses simple secret key
- Passwords are bcrypt hashed
- Session-based authentication

### For Production (Important!)
- Change `app.secret_key` to a strong random value
- Enable HTTPS
- Set `SESSION_COOKIE_SECURE = True`
- Use environment variables for sensitive data
- Implement rate limiting
- Add input validation
- Enable SQL injection protection
- Set up proper CORS origins

---

## 📝 Database Schema Overview

### Main Tables
- **users**: Manager and Foreman accounts
- **projects**: Construction projects with GPS coordinates
- **tasks**: Tasks with image proof support
- **materials**: Material catalog
- **material_requests**: Material request/approval workflow
- **attendance**: Foreman attendance with GPS validation
- **payments**: Payment request/approval workflow

### Key Relationships
- Projects → Foremen (one-to-many)
- Projects → Tasks (one-to-many)
- Tasks → Image Proofs (one-to-one)
- Attendance → GPS Coordinates (validated against project site)

---

## 🎯 Key Features Explained

### GPS Attendance Validation
When a foreman files attendance:
1. Browser requests GPS location
2. System calculates distance from project site
3. If distance > 500 meters, attendance is rejected
4. Distance is stored for manager review

### Task Image Proof
Foremen can upload proof images in two ways:
1. **Camera**: Take photo directly from device camera
2. **Upload**: Choose from device gallery
3. Images are stored in `backend/uploads/task_proofs/`
4. Managers can view proofs in task list

### Real-time Progress Tracking
- Project progress calculated from completed tasks
- Budget tracking shows spent vs allocated
- Deadline countdown in days
- All data updates in real-time

---

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review API documentation
3. Check browser console for errors
4. Review backend terminal for error messages

---

## 📄 License

This project is created for educational purposes.

---

## 🎉 Congratulations!

You now have a fully functional Construction ERP system. Happy building! 🏗️