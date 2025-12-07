# 🔑 How to Get Your OpenAI API Key

Follow these steps to enable AI-powered analysis in Lazy Recruiter Helper:

## Step 1: Create OpenAI Account

1. Go to **https://platform.openai.com/**
2. Click **"Sign Up"** (or "Log In" if you have an account)
3. Complete the registration process
4. Verify your email address

## Step 2: Add Payment Method (Required)

⚠️ **Important**: OpenAI requires a payment method to use the API

1. Go to **https://platform.openai.com/account/billing**
2. Click **"Add payment method"**
3. Enter your credit/debit card information
4. Add initial credits (minimum $5 recommended)

**Cost Info:**
- GPT-3.5-turbo costs approximately **$0.002 per analysis**
- $5 credit = ~2,500 resume analyses
- Very affordable for most use cases!

## Step 3: Generate API Key

1. Go to **https://platform.openai.com/api-keys**
2. Click **"Create new secret key"**
3. Give it a name (e.g., "Lazy Recruiter Helper")
4. Click **"Create secret key"**
5. **COPY THE KEY IMMEDIATELY** (you won't see it again!)
   - It looks like: `sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

## Step 4: Add Key to Your Application

### Option 1: Manual Edit
1. Open `backend/.env` in a text editor
2. Replace `your_openai_api_key_here` with your actual key:
   ```
   OPENAI_API_KEY=sk-proj-your-actual-key-here
   PORT=3001
   ```
3. Save the file

### Option 2: Use PowerShell (Quick)
Run this command (replace with your actual key):
```powershell
(Get-Content backend\.env) -replace 'your_openai_api_key_here', 'sk-proj-YOUR-ACTUAL-KEY' | Set-Content backend\.env
```

## Step 5: Restart Backend

Stop the backend server (Ctrl+C in the terminal) and restart it:
```bash
start-backend.bat
```

Or if running manually:
```bash
cd backend
npm start
```

## Step 6: Verify AI is Working

1. Open the application at http://localhost:5173
2. Upload a resume and analyze it
3. Check the backend terminal - you should see:
   - ✅ No "Using fallback analysis" message
   - ✅ More detailed, intelligent analysis results
   - ✅ Better candidate summaries

## 🔒 Security Tips

⚠️ **Keep Your API Key Secret!**

- ❌ Never commit `.env` file to Git (already in `.gitignore`)
- ❌ Never share your API key publicly
- ❌ Never post it in forums or chat
- ✅ Store it securely
- ✅ Regenerate if compromised

## 💰 Monitor Usage

Track your API usage and costs:
1. Go to **https://platform.openai.com/usage**
2. View daily/monthly usage
3. Set up usage limits if needed

## 🆓 Free Alternative

If you don't want to use OpenAI:
- The app works perfectly with **fallback analysis** (rule-based)
- No API key needed
- Still provides:
  - Fit scores
  - Skill matching
  - Recommendations
  - All core features

The AI just makes the analysis more intelligent and nuanced!

## ❓ Troubleshooting

### "Invalid API Key" Error
- Double-check you copied the entire key
- Make sure there are no extra spaces
- Verify the key starts with `sk-`

### "Insufficient Credits" Error
- Add more credits at https://platform.openai.com/account/billing
- Minimum $5 recommended

### Still Using Fallback
- Verify `.env` file was saved
- Restart the backend server
- Check for typos in the key

## 📞 Need Help?

- OpenAI Documentation: https://platform.openai.com/docs
- OpenAI Support: https://help.openai.com/
- Check backend terminal for error messages

---

**Once configured, your Lazy Recruiter Helper will use advanced AI to provide even better candidate analysis!** 🚀
