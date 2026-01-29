# 🚀 Construction ERP - Complete Setup Guide

This guide will walk you through **EVERY STEP** to get the Construction ERP system running on your local machine.

---

## 📋 Table of Contents
1. [System Requirements](#system-requirements)
2. [Step 1: Install Prerequisites](#step-1-install-prerequisites)
3. [Step 2: Setup Database](#step-2-setup-database)
4. [Step 3: Setup Backend](#step-3-setup-backend)
5. [Step 4: Setup Frontend](#step-4-setup-frontend)
6. [Step 5: Run the Application](#step-5-run-the-application)
7. [Step 6: Test the System](#step-6-test-the-system)
8. [Troubleshooting](#troubleshooting)

---

## 💻 System Requirements

### Minimum Requirements
- **OS**: Windows 10/11, macOS 10.15+, or Linux (Ubuntu 20.04+)
- **RAM**: 4GB (8GB recommended)
- **Storage**: 2GB free space
- **Internet**: Required for initial setup

### Software Versions
- Python 3.14.0 or higher
- Node.js 11.6.1 or higher
- MySQL 8.0 or higher

---

## 🔧 Step 1: Install Prerequisites

### 1.1 Install Python 3.14.0

#### Windows:
1. Download Python from: https://www.python.org/downloads/
2. **IMPORTANT**: Check ✅ "Add Python to PATH" during installation
3. Click "Install Now"
4. Verify installation:
```bash
   python --version
```
   Should show: `Python 3.14.0`

#### macOS:
```bash
brew install python@3.14
python3 --version
```

#### Linux (Ubuntu):
```bash
sudo apt update
sudo apt install python3.14 python3-pip
python3 --version
```

### 1.2 Install Node.js 11.6.1

#### Windows & macOS:
1. Download from: https://nodejs.org/
2. Run installer (use default settings)
3. Verify installation:
```bash
   node --version
   npm --version
```
   Should show Node v11.6.1 or higher

#### Linux (Ubuntu):
```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
node --version
```

### 1.3 Install MySQL 8.0

#### Windows:
1. Download MySQL Installer: https://dev.mysql.com/downloads/installer/
2. Choose "Custom" installation
3. Select:
   - MySQL Server 8.0
   - MySQL Workbench 8.0
4. During configuration:
   - Choose "Development Computer"
   - Set root password (remember this!)
   - Keep default port 3306
5. Verify installation:
   - Open MySQL Workbench
   - Click on "Local instance MySQL80"
   - Enter your root password

#### macOS:
```bash
brew install mysql@8.0
brew services start mysql@8.0
mysql_secure_installation
```

#### Linux (Ubuntu):
```bash
sudo apt update
sudo apt install mysql-server
sudo mysql_secure_installation
```

---

## 🗄️ Step 2: Setup Database

### 2.1 Open MySQL Workbench

1. Launch **MySQL Workbench**
2. Click on **"Local instance MySQL80"**
3. Enter your **root password**

### 2.2 Create Database

1. Click **"File"** → **"Open SQL Script"**
2. Navigate to your project folder
3. Select `database/construction_erp_final.sql`
4. Click **"Execute"** (⚡ lightning bolt icon) or press **Ctrl+Shift+Enter**

**Alternative Method (Copy-Paste):**
1. Open `construction_erp_final.sql` in a text editor
2. Copy ALL the content
3. In MySQL Workbench, click **"Create a new SQL tab"**
4. Paste the content
5. Click **"Execute"** (⚡ lightning bolt icon)

### 2.3 Verify Database Creation

Run these commands in MySQL Workbench:
```sql
-- Check if database exists
SHOW DATABASES;

-- You should see 'construction_erp' in the list

-- Switch to the database
USE construction_erp;

-- Check tables
SHOW TABLES;

-- You should see 7 tables:
-- users, projects, tasks, materials, material_requests, attendance, payments

-- Verify sample data
SELECT * FROM users;

-- You should see 3 users (1 manager, 2 foremen)
```

✅ **If you see the tables and sample data, database setup is complete!**

---

## 🐍 Step 3: Setup Backend

### 3.1 Create Backend Folder

Open **Command Prompt** (Windows) or **Terminal** (Mac/Linux):
```bash
# Create project directory
mkdir construction-erp
cd construction-erp

# Create backend folder
mkdir backend
cd backend
```

### 3.2 Create app.py File

1. Open your code editor (VS Code, Sublime, Notepad++, etc.)
2. Create a new file named `app.py`
3. Copy the ENTIRE backend code from the `app.py` file I provided earlier
4. Save it in the `backend` folder

### 3.3 Configure Database Connection

**CRITICAL STEP:**

1. Open `app.py` in your editor
2. Find **line 14** (around line 14):
```python
   'password': 'YOUR_MYSQL_PASSWORD_HERE',  # ← CHANGE THIS!
```
3. Replace `YOUR_MYSQL_PASSWORD_HERE` with your actual MySQL root password
4. Example:
```python
   'password': 'MyPassword123',
```
5. **Save the file** (Ctrl+S or Cmd+S)

### 3.4 Install Python Dependencies

In your terminal/command prompt (make sure you're in the `backend` folder):
```bash
# Verify you're in the backend folder
pwd  # (Mac/Linux) or cd (Windows)

# Should show: /path/to/construction-erp/backend

# Install dependencies
python -m pip install Flask==3.0.0
python -m pip install Flask-CORS==4.0.0
python -m pip install PyMySQL==1.1.0
python -m pip install bcrypt==4.1.2
python -m pip install python-dotenv==1.0.0
python -m pip install Pillow==10.1.0
python -m pip install werkzeug==3.0.1
python -m pip install cryptography==41.0.7
```

**Or install all at once:**
```bash
python -m pip install Flask Flask-CORS PyMySQL bcrypt python-dotenv Pillow werkzeug cryptography
```

### 3.5 Create Uploads Folder
```bash
# Make sure you're in the backend folder
mkdir uploads
cd uploads
mkdir task_proofs
cd ..
```

**Windows (if mkdir doesn't work):**
- Right-click in `backend` folder → New → Folder → Name it "uploads"
- Right-click in `uploads` folder → New → Folder → Name it "task_proofs"

### 3.6 Verify Backend Setup

Check your backend folder structure:
```
backend/
├── app.py
└── uploads/
    └── task_proofs/
```

---

## ⚛️ Step 4: Setup Frontend

### 4.1 Create Frontend Folder

Open a **NEW terminal/command prompt** (keep the backend terminal open):
```bash
# Go to project root
cd construction-erp

# Create frontend folder
mkdir frontend
cd frontend
```

### 4.2 Initialize React Project
```bash
# Initialize Vite project
npm create vite@latest . -- --template react

# When prompted:
# "Current directory is not empty. Remove existing files and continue?"
# Type: y (yes)

# Install dependencies
npm install
```

### 4.3 Install Additional Packages
```bash
npm install axios lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

if not possible
# First, clear npm cache
npm cache clean --force

# Reinstall tailwindcss properly
npm uninstall tailwindcss postcss autoprefixer
npm install -D tailwindcss@latest postcss@latest autoprefixer@latest

# Now initialize tailwind
npx tailwindcss init -p

```

### 4.4 Create Project Files

Now create these files in your frontend folder:

#### File 1: `package.json`
Replace the entire content with:
```json
{
  "name": "construction-erp-frontend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "axios": "^1.6.2",
    "lucide-react": "^0.263.1"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "tailwindcss": "^3.4.0",
    "vite": "^5.0.8"
  }
}
```

#### File 2: `vite.config.js`
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
})
```

#### File 3: `tailwind.config.js`
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
```

#### File 4: `postcss.config.js`
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

#### File 5: `index.html`
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Construction ERP System</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### 4.5 Create src Folder Structure
```bash
# Make sure you're in the frontend folder
cd src

# Windows users: use mkdir for each folder
mkdir utils

# Mac/Linux users:
mkdir -p utils
```

#### File 6: `src/main.jsx`
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

#### File 7: `src/index.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * {
    @apply box-border;
  }
  
  body {
    @apply m-0 p-0 font-sans antialiased;
  }
}

@keyframes particle-float {
  0%, 100% {
    transform: translate(0, 0);
    opacity: 0.3;
  }
  50% {
    transform: translate(50px, -50px);
    opacity: 0.8;
  }
}

.particle {
  animation: particle-float 10s infinite ease-in-out;
}
```

#### File 8: `src/utils/api.js`
Copy the ENTIRE content from the api.js file I provided earlier.

#### File 9: `src/utils/gps.js`
Copy the ENTIRE content from the gps.js file I provided earlier.

#### File 10: `src/App.jsx`
Copy the ENTIRE content from the App.jsx file I provided earlier (all 3 parts combined).

### 4.6 Verify Frontend Setup

Check your frontend folder structure:
```
frontend/
├── node_modules/
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── utils/
│       ├── api.js
│       └── gps.js
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

### 4.7 Install Dependencies Again
```bash
# Make sure you're in the frontend folder
cd frontend

# Install all dependencies
npm install
```

---

## ▶️ Step 5: Run the Application

### 5.1 Start Backend Server

**Terminal/Command Prompt #1:**
```bash
# Navigate to backend folder
cd path/to/construction-erp/backend

# Example for Windows:
# cd C:\Users\YourName\construction-erp\backend

# Example for Mac/Linux:
# cd ~/construction-erp/backend

# Run the backend
python app.py
```

**Expected Output:**
```
 * Running on http://0.0.0.0:5000
 * Debug mode: on
WARNING: This is a development server. Do not use it in a production deployment.
```

✅ **Backend is running!** (Leave this terminal open)

### 5.2 Start Frontend Server

**Terminal/Command Prompt #2** (Open a NEW terminal):
```bash
# Navigate to frontend folder
cd path/to/construction-erp/frontend

# Example for Windows:
# cd C:\Users\YourName\construction-erp\frontend

# Example for Mac/Linux:
# cd ~/construction-erp/frontend

# Run the frontend
npm run dev
```

**Expected Output:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

✅ **Frontend is running!** (Leave this terminal open)

### 5.3 Access the Application

1. Open your web browser (Chrome, Firefox, Edge)
2. Go to: **http://localhost:3000**
3. You should see the landing page! 🎉

---

## ✅ Step 6: Test the System

### 6.1 Test Login

**Manager Account:**
- Username: `admin`
- Password: `password123`

**Foreman Account:**
- Username: `john_foreman`
- Password: `password123`

### 6.2 Test Manager Features

1. **Login as Manager**
2. **Dashboard**: Check if stats are showing
3. **Projects**: 
   - Click "New Project"
   - Fill in the form (use sample GPS: Lat: 40.7128, Lng: -74.0060)
   - Save
   - Verify project appears
4. **Tasks**: View existing tasks
5. **Materials**: Check pending requests (approve one)
6. **Payments**: Check pending payments (approve one)
7. **Attendance**: View foremen attendance

### 6.3 Test Foreman Features

1. **Logout** from manager account
2. **Login as Foreman** (john_foreman / password123)
3. **Dashboard**: Check project summary
4. **My Projects**: View assigned projects
5. **Tasks**:
   - Click "Update" on a task
   - Change status to "In Progress"
   - Try uploading an image (click "Choose File" or "Take Photo")
   - Save
6. **Materials**: Create a new material request
7. **Attendance**:
   - Click "File Attendance"
   - Click "Capture Location" (allow browser permissions)
   - Select a project
   - Submit

### 6.4 Test GPS Validation

**Option 1: Test with Real GPS**
- File attendance from your actual location
- It should reject if you're not near the project site (40.7128, -74.0060)

**Option 2: Test with Fake GPS (for testing)**
- Use browser developer tools to mock GPS location
- Chrome: Press F12 → Three dots menu → More tools → Sensors
- Set custom location: Lat: 40.7128, Lng: -74.0060
- File attendance - should accept ✅

### 6.5 Verify All Features Work

Checklist:
- [ ] Login works for both roles
- [ ] Manager can create projects
- [ ] Manager can approve materials
- [ ] Manager can approve payments
- [ ] Manager can view attendance
- [ ] Foreman can update tasks
- [ ] Foreman can upload images
- [ ] Foreman can request materials
- [ ] Foreman can file attendance
- [ ] GPS validation works

---

## 🔧 Troubleshooting

### Issue 1: Backend won't start

**Error:** `ModuleNotFoundError: No module named 'flask'`

**Solution:**
```bash
python -m pip install --upgrade pip
python -m pip install Flask Flask-CORS PyMySQL bcrypt
```

### Issue 2: Database connection error

**Error:** `Can't connect to MySQL server on 'localhost'`

**Solutions:**
1. Check if MySQL is running:
   - Windows: Open Services → Find "MySQL80" → Start
   - Mac: `brew services start mysql@8.0`
   - Linux: `sudo service mysql start`

2. Verify password in `app.py` line 14

3. Test MySQL connection:
```bash
   mysql -u root -p
   # Enter your password
```

### Issue 3: Frontend shows blank page

**Solution 1:** Check browser console (F12)
- Look for errors
- Common: CORS error → Make sure backend is running

**Solution 2:** Clear cache and reload
```
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)
```

**Solution 3:** Reinstall dependencies
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Issue 4: GPS not working

**Solution:**
1. Grant browser location permissions
2. Use HTTPS in production (or localhost for development)
3. Check browser console for permission errors

### Issue 5: Image upload fails

**Solution:**
1. Verify `backend/uploads/task_proofs/` folder exists
2. Check file size (must be < 16MB)
3. Check file type (PNG, JPG, JPEG, GIF only)

### Issue 6: Port already in use

**Error:** `Port 5000 is already in use`

**Solution:**
```bash
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

**Or change the port:**
In `app.py`, change line (last line):
```python
app.run(host='0.0.0.0', port=5001, debug=True)  # Changed to 5001
```

Then update `frontend/vite.config.js`:
```javascript
target: 'http://localhost:5001',  // Changed to 5001
```

### Issue 7: Session not persisting

**Solution:**
1. Check cookies are enabled in browser
2. Clear cookies for localhost
3. Verify `withCredentials: true` in `src/utils/api.js`

---

## 🎉 Success!

If you can:
- ✅ See the landing page at http://localhost:3000
- ✅ Login as both manager and foreman
- ✅ Create projects and tasks
- ✅ Upload images
- ✅ File attendance with GPS

**CONGRATULATIONS! Your Construction ERP system is running perfectly!** 🎊

---

## 📞 Need Help?

If you're stuck:

1. **Check both terminals** for error messages
2. **Check browser console** (F12 → Console tab)
3. **Verify all files** are in correct locations
4. **Double-check** MySQL password in app.py
5. **Restart both servers** (Ctrl+C then restart)

---

## 🚀 Next Steps

1. **Explore all features** with demo accounts
2. **Customize** the system (colors, logos, etc.)
3. **Add your own data** (create real projects)
4. **Prepare your presentation** using PRESENTATION.md
5. **Deploy to production** (optional)

**Happy coding! 🏗️**