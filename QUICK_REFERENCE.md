# 🚀 Quick Reference - Lazy Recruiter Helper

## 📋 Essential Commands

```bash
npm start              # Start both backend & frontend
Ctrl + C              # Stop servers
setup.bat             # Install dependencies
add-api-key.bat       # Add OpenAI API key
verify-setup.bat      # Verify installation
```

## 🌐 URLs

- **Application:** http://localhost:5173
- **Backend API:** http://localhost:3001
- **Dashboard:** http://localhost:5173/dashboard

## ✨ New Features

### 1. Clickable Dashboard Cards
- **Hover** over card → See arrow & lift effect
- **Click** card → View full analysis
- **Click** "Back to Dashboard" → Return

### 2. Resume Improvements
- After analysis → Scroll to bottom
- See "Recommended Resume Improvements"
- Get 3-5 actionable suggestions
- Apply to resume → Re-analyze

## 🎯 Quick Workflow

```
1. Upload resume (PDF/TXT)
2. Paste job description
3. Click "Analyze Match"
4. View results + improvements ⭐ NEW!
5. Go to Dashboard
6. Click any card to review ⭐ NEW!
```

## 📊 Analysis Sections

1. **Fit Score** - 0-100 with color coding
2. **Summary** - Candidate overview
3. **Matching Skills** - Green tags
4. **Missing Skills** - Red tags
5. **Strengths** - Key advantages
6. **Reasoning** - Recommendation explanation
7. **Improvements** - Resume suggestions ⭐ NEW!

## 🎨 Visual Indicators

- **Green** (80-100) - Strong Fit
- **Blue** (60-79) - Good Fit
- **Orange** (40-59) - Moderate Fit
- **Red** (0-39) - Weak Fit

## 📚 Documentation

- `README.md` - Main guide
- `QUICK_START.md` - Setup guide
- `NEW_FEATURES.md` - Feature details
- `DEMO_GUIDE.md` - Demo instructions
- `COMMANDS.md` - All commands

## 💡 Pro Tips

- Use sample files for testing
- Dashboard saves last 10 analyses
- AI mode costs ~$0.002 per analysis
- Fallback mode is free and works great
- Click cards to review past analyses
- Use improvements to guide candidates

## 🔧 Troubleshooting

**Port in use:**
```bash
netstat -ano | findstr :3001
netstat -ano | findstr :5173
```

**Restart everything:**
```bash
Ctrl + C
npm start
```

**Clear and reinstall:**
```bash
setup.bat
```

## ✅ Status Check

- Backend running? → http://localhost:3001/api/health
- Frontend running? → http://localhost:5173
- Both running? → `npm start` output shows both

---

**Everything you need on one page!** 🎉
