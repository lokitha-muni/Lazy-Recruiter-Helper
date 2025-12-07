# Quick Start Guide - Lazy Recruiter Helper

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
# Run the setup script (Windows)
setup.bat

# Or manually:
cd backend
npm install
cd ../frontend
npm install
```

### Step 2: Configure API Key (Optional)

**The app works great without an API key!** It uses smart fallback analysis.

**To enable AI-powered analysis:**

**Quick Method:**
```bash
add-api-key.bat
```

**Manual Method:**
1. Get API key from: https://platform.openai.com/api-keys
2. Open `backend/.env`
3. Replace `your_openai_api_key_here` with your actual key

📖 **See detailed guide:** `ENABLE_AI_GUIDE.md`

### Step 3: Start the Application

**🚀 Single Command (Easiest):**
```bash
npm start
```
This starts both backend and frontend together!

**Or use the script:**
```bash
start.bat
```

**Or start separately:**
```bash
# Terminal 1 - Backend
start-backend.bat

# Terminal 2 - Frontend
start-frontend.bat
```

### Step 4: Use the App
1. Open your browser to `http://localhost:5173`
2. Upload a resume (PDF or TXT)
3. Paste a job description
4. Click "Analyze Match"
5. View results and recommendations

## 📋 Features

✅ **Resume Upload**: Drag & drop or click to upload PDF/TXT files
✅ **AI Analysis**: Intelligent matching using OpenAI GPT-3.5
✅ **Fit Score**: 0-100 score with color-coded recommendations
✅ **Skill Matching**: See matching and missing skills
✅ **Dashboard**: View recent analyses
✅ **Beautiful UI**: Clean black & white minimal design

## 🎨 UI Highlights

- **Modern Design**: Black & white aesthetic with line-art icons
- **Smooth Animations**: Subtle transitions and hover effects
- **Responsive**: Works on desktop and mobile
- **Intuitive**: Easy-to-use interface for recruiters

## 🔧 Troubleshooting

### Backend won't start
- Check if port 3001 is available
- Verify Node.js is installed: `node --version`
- Check for errors in terminal

### Frontend won't start
- Check if port 5173 is available
- Clear node_modules and reinstall: `npm install`

### API errors
- Verify OpenAI API key in `backend/.env`
- Check API key has credits
- Review backend terminal for error messages

### File upload fails
- Ensure file is PDF or TXT format
- Check file size is under 5MB
- Verify backend is running

## 📁 Project Structure

```
lazy-recruiter-helper/
├── backend/          # Express API server
│   ├── src/
│   │   ├── routes/   # API endpoints
│   │   ├── services/ # Business logic
│   │   └── server.js
│   └── .env          # Configuration
│
├── frontend/         # React application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Page components
│   │   └── services/   # API client
│   └── vite.config.js
│
└── README.md         # Full documentation
```

## 🌟 Usage Tips

1. **Best Results**: Use detailed job descriptions with clear requirements
2. **Resume Format**: Well-structured resumes with clear sections work best
3. **Multiple Analyses**: Compare different candidates from the dashboard
4. **Skill Keywords**: Include specific technical skills in job descriptions

## 📞 Need Help?

- Check `README.md` for detailed documentation
- Review `PROJECT_STRUCTURE.md` for architecture details
- Inspect browser console for frontend errors
- Check backend terminal for API errors

## 🎯 Next Steps

After setup, try:
1. Analyze a sample resume
2. View results in the dashboard
3. Customize the UI colors in `frontend/src/index.css`
4. Add more skill keywords in `backend/src/services/resumeParser.js`
5. Adjust scoring logic in `backend/src/services/matchingEngine.js`

---

**Happy Recruiting! 🎉**
