# 🚀 Quick Guide: Enable AI-Powered Analysis

## Current Status
✅ Your app is **running and working** with fallback analysis  
🔄 Follow these steps to enable **AI-powered analysis**

---

## 🎯 3 Simple Steps

### Step 1: Get Your API Key (5 minutes)

1. **Visit:** https://platform.openai.com/api-keys
2. **Sign up/Login** to OpenAI
3. **Add payment method** (required - costs ~$0.002 per analysis)
4. **Click:** "Create new secret key"
5. **Copy the key** (starts with `sk-proj-` or `sk-`)

💡 **Tip:** Add $5 credit = ~2,500 analyses

---

### Step 2: Add Key to Your App

**🎯 EASIEST METHOD - Run this script:**
```bash
add-api-key.bat
```
Then paste your key when prompted!

**OR Manual Method:**
1. Open `backend/.env` in any text editor
2. Replace this line:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```
   With your actual key:
   ```
   OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx
   ```
3. Save the file

---

### Step 3: Restart Backend

1. Go to the terminal running the backend
2. Press `Ctrl + C` to stop it
3. Run: `start-backend.bat`

**That's it!** 🎉

---

## ✅ How to Verify AI is Working

After restarting, check the backend terminal:
- ❌ If you see: `"Using fallback analysis"` → AI not active
- ✅ If you DON'T see that message → AI is active!

**Test it:**
1. Upload a resume
2. Analyze it
3. You'll get more detailed, intelligent results!

---

## 📊 What Changes with AI?

### Before (Fallback):
```
Summary: "John has 7 years experience with JavaScript, React..."
Fit Score: 75
```

### After (AI):
```
Summary: "John is a seasoned full-stack developer with 7 years 
of progressive experience. His expertise in React and Node.js, 
combined with AWS cloud experience, aligns well with the senior 
role requirements. His leadership experience is a strong asset."
Fit Score: 85
+ More detailed reasoning
+ Better skill matching
+ Context-aware analysis
```

---

## 💰 Cost Information

**Very Affordable:**
- ~$0.002 per analysis
- $5 = ~2,500 analyses
- $10 = ~5,000 analyses

**Monitor usage:** https://platform.openai.com/usage

---

## 🔒 Security Reminder

⚠️ **Keep your API key secret!**
- Already protected in `.gitignore`
- Never share publicly
- Regenerate if compromised

---

## ❓ Troubleshooting

### "Invalid API Key" Error
- Check you copied the entire key
- No extra spaces
- Key starts with `sk-`

### Still Using Fallback
- Verify `.env` file saved
- Restart backend completely
- Check for typos

### "Insufficient Credits"
- Add credits at: https://platform.openai.com/account/billing

---

## 🎯 Quick Commands

**Add API Key:**
```bash
add-api-key.bat
```

**Restart Backend:**
```bash
start-backend.bat
```

**Check if Running:**
- Backend: http://localhost:3001/api/health
- Frontend: http://localhost:5173

---

## 📚 More Information

- **Detailed Setup:** `GET_API_KEY.md`
- **AI vs Fallback Comparison:** `AI_VS_FALLBACK.md`
- **Full Documentation:** `README.md`

---

## 🎉 Ready to Enable AI?

**Option 1 (Recommended):**
```bash
add-api-key.bat
```

**Option 2 (Manual):**
1. Get key from https://platform.openai.com/api-keys
2. Edit `backend/.env`
3. Restart backend

**That's all!** Your Lazy Recruiter Helper will now use advanced AI! 🚀

---

**Note:** The app works perfectly without AI too! Fallback mode is fast, free, and effective for basic matching.
