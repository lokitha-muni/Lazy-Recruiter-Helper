# 📋 Command Reference - Lazy Recruiter Helper

Quick reference for all available commands.

---

## 🚀 Starting the Application

### Start Both Servers Together (Recommended)

```bash
npm start
```
**What it does:** Starts both backend (port 3001) and frontend (port 5173) in one terminal

**Or use the script:**
```bash
start.bat
```

**To stop:** Press `Ctrl + C` in the terminal

---

### Start Servers Separately

**Backend only:**
```bash
start-backend.bat
```
or
```bash
cd backend
npm start
```

**Frontend only:**
```bash
start-frontend.bat
```
or
```bash
cd frontend
npm run dev
```

---

## 📦 Installation Commands

### Initial Setup

```bash
setup.bat
```
**What it does:** Installs all dependencies for root, backend, and frontend

**Manual installation:**
```bash
npm install                # Root dependencies
cd backend && npm install  # Backend dependencies
cd ../frontend && npm install  # Frontend dependencies
```

---

## 🔑 API Key Management

### Add OpenAI API Key (Interactive)

```bash
add-api-key.bat
```
**What it does:** Prompts you to paste your API key and updates backend/.env

### Verify Setup

```bash
verify-setup.bat
```
**What it does:** Checks if Node.js, npm, and all folders are properly configured

---

## 🛠️ Development Commands

### Backend Development

```bash
cd backend
npm start          # Start backend server
```

**Backend runs on:** http://localhost:3001

**API endpoints:**
- Health check: http://localhost:3001/api/health
- Analyze: POST http://localhost:3001/api/analysis/analyze
- Recent: GET http://localhost:3001/api/analysis/recent

---

### Frontend Development

```bash
cd frontend
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
```

**Frontend runs on:** http://localhost:5173

---

## 📊 Useful Commands

### Check Node.js Version
```bash
node --version
```

### Check npm Version
```bash
npm --version
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Reinstall Dependencies
```bash
# Root
npm install

# Backend
cd backend
rmdir /s /q node_modules
npm install

# Frontend
cd frontend
rmdir /s /q node_modules
npm install
```

---

## 🔍 Testing & Debugging

### Test Backend API
```bash
# In PowerShell or browser
curl http://localhost:3001/api/health
```

### View Backend Logs
Backend logs appear in the terminal where you ran `npm start` or `start-backend.bat`

### View Frontend Logs
Frontend logs appear in:
- Terminal where you ran the frontend
- Browser console (F12 → Console tab)

---

## 📝 File Operations

### Edit Environment Variables
```bash
notepad backend\.env
```

### View Project Structure
```bash
tree /F /A
```

### Count Files
```bash
Get-ChildItem -Recurse -File | Measure-Object
```

---

## 🎯 Common Workflows

### First Time Setup
```bash
1. setup.bat                    # Install dependencies
2. add-api-key.bat             # Add API key (optional)
3. npm start                   # Start application
4. Open http://localhost:5173  # Use the app
```

### Daily Development
```bash
npm start                      # Start both servers
# Make changes to code
# Servers auto-reload
Ctrl + C                       # Stop when done
```

### After Pulling Updates
```bash
npm install                    # Update root dependencies
cd backend && npm install      # Update backend
cd ../frontend && npm install  # Update frontend
npm start                      # Start application
```

---

## 🔄 Restart Commands

### Restart Everything
```bash
# Stop current process (Ctrl + C)
npm start
```

### Restart Backend Only
```bash
# Stop backend (Ctrl + C in backend terminal)
start-backend.bat
```

### Restart Frontend Only
```bash
# Stop frontend (Ctrl + C in frontend terminal)
start-frontend.bat
```

---

## 🐛 Troubleshooting Commands

### Port Already in Use

**Check what's using port 3001:**
```bash
netstat -ano | findstr :3001
```

**Check what's using port 5173:**
```bash
netstat -ano | findstr :5173
```

**Kill process by PID:**
```bash
taskkill /PID <process_id> /F
```

### Clear Everything and Start Fresh
```bash
# Stop all running processes (Ctrl + C)

# Delete node_modules
rmdir /s /q node_modules
rmdir /s /q backend\node_modules
rmdir /s /q frontend\node_modules

# Reinstall
setup.bat

# Start
npm start
```

---

## 📚 Package Scripts Reference

### Root (package.json)
```json
"start": "concurrently \"npm run backend\" \"npm run frontend\""
"backend": "cd backend && npm start"
"frontend": "cd frontend && npm run dev"
"install-all": "npm install && cd backend && npm install && cd ../frontend && npm install"
```

### Backend (backend/package.json)
```json
"start": "node src/server.js"
"dev": "node --watch src/server.js"
```

### Frontend (frontend/package.json)
```json
"dev": "vite"
"build": "vite build"
"preview": "vite preview"
```

---

## 🎨 Quick Tips

**💡 Tip 1:** Use `npm start` for the easiest experience - it runs everything!

**💡 Tip 2:** Keep the terminal open to see logs and errors

**💡 Tip 3:** Use `Ctrl + C` to stop servers gracefully

**💡 Tip 4:** Backend auto-restarts on code changes (with --watch flag)

**💡 Tip 5:** Frontend auto-reloads in browser on code changes

---

## 🔗 Quick Links

- **Application:** http://localhost:5173
- **Backend API:** http://localhost:3001/api
- **Health Check:** http://localhost:3001/api/health
- **OpenAI Keys:** https://platform.openai.com/api-keys
- **OpenAI Usage:** https://platform.openai.com/usage

---

**Most Common Command:** `npm start` - That's all you need! 🚀
