# ✅ GitHub Push Checklist

## Before Pushing to GitHub

### 1. Security Check ⚠️

Run the preparation script:
```bash
prepare-for-github.bat
```

This verifies:
- ✅ `.env` files are in `.gitignore`
- ✅ No real API keys in `.env.example`
- ✅ No AWS credentials exposed
- ✅ All sensitive files excluded

### 2. Manual Verification

```bash
# Check what will be committed
git status

# Verify no .env files
git status | findstr ".env"
# Should show nothing!

# Check for secrets
git status | findstr "secret\|key\|credential"
# Should show only .env.example
```

### 3. Files That WILL Be Committed

✅ **Source Code:**
- `backend/src/**/*.js`
- `frontend/src/**/*.jsx`
- `frontend/src/**/*.css`

✅ **Configuration:**
- `package.json` files
- `vite.config.js`
- `.gitignore`
- `.env.example` (placeholders only!)

✅ **Documentation:**
- All `.md` files
- `README.md`
- Setup guides

✅ **Scripts:**
- `.bat` files
- Setup scripts

✅ **Project Settings:**
- `.kiro/` folder (IDE settings)

### 4. Files That Will NOT Be Committed

❌ **Secrets:**
- `backend/.env` (contains real keys!)
- Any file with real credentials

❌ **Dependencies:**
- `node_modules/`
- `package-lock.json`

❌ **Build Outputs:**
- `dist/`
- `build/`

---

## Git Commands

### Initialize Repository

```bash
# Initialize Git
git init

# Add all files (gitignore will exclude sensitive files)
git add .

# Verify what's staged
git status

# Commit
git commit -m "Initial commit: Lazy Recruiter Helper with AWS integration"
```

### Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `lazy-recruiter-helper`
3. Description: "AI-powered resume and job description matching tool with AWS integration"
4. Visibility: **Public** or **Private** (your choice)
5. **Don't** initialize with README (we have one)
6. Click "Create repository"

### Push to GitHub

```bash
# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/lazy-recruiter-helper.git

# Push code
git branch -M main
git push -u origin main
```

---

## Post-Push Verification

### 1. Check GitHub Repository

Visit your repository and verify:
- ✅ README.md displays correctly
- ✅ No `.env` files visible
- ✅ `.env.example` has placeholders only
- ✅ All documentation present
- ✅ Source code uploaded

### 2. Search for Secrets

On GitHub, use the search bar:
```
OPENAI_API_KEY
AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY
```

**Should only find `.env.example` with placeholders!**

### 3. Check .gitignore

Verify `.gitignore` is working:
- No `node_modules/` folder
- No `.env` files
- No `package-lock.json`

---

## Setting Up on Another Machine

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/lazy-recruiter-helper.git
cd lazy-recruiter-helper
```

### Setup

```bash
# Install dependencies
setup.bat

# Copy environment template
copy backend\.env.example backend\.env

# Edit backend/.env with your keys
notepad backend\.env

# Start application
npm start
```

---

## Updating Repository

### Make Changes

```bash
# Make your changes
# Test locally

# Stage changes
git add .

# Commit
git commit -m "Description of changes"

# Push
git push origin main
```

---

## Common Issues

### "Permission denied" when pushing

**Solution:**
```bash
# Use HTTPS with token
git remote set-url origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/lazy-recruiter-helper.git

# Or use SSH
git remote set-url origin git@github.com:YOUR_USERNAME/lazy-recruiter-helper.git
```

### Accidentally committed .env file

**Solution:**
```bash
# Remove from Git (keeps local file)
git rm --cached backend/.env

# Commit the removal
git commit -m "Remove .env from Git"

# Push
git push origin main

# Verify .gitignore includes .env
```

### Want to remove file from history

**Solution:**
```bash
# WARNING: Rewrites history!
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch backend/.env" \
  --prune-empty --tag-name-filter cat -- --all

# Force push (coordinate with team first!)
git push origin --force --all
```

**Better:** Delete repo and recreate with clean history.

---

## Repository Settings

### Recommended Settings

**Security:**
- ✅ Enable Dependabot alerts
- ✅ Enable secret scanning
- ✅ Enable vulnerability alerts

**Branches:**
- ✅ Protect main branch
- ✅ Require pull request reviews (for teams)
- ✅ Require status checks

**Actions:**
- ✅ Enable GitHub Actions (for CI/CD)

---

## README Badge (Optional)

Add to your README.md:

```markdown
![Status](https://img.shields.io/badge/status-active-success)
![License](https://img.shields.io/badge/license-MIT-blue)
![Node](https://img.shields.io/badge/node-%3E%3D16-brightgreen)
```

---

## License

Add a LICENSE file (MIT recommended):

```
MIT License

Copyright (c) 2024 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## Final Checklist

Before pushing:
- [ ] Run `prepare-for-github.bat`
- [ ] Verify no `.env` files staged
- [ ] Check `.env.example` has placeholders
- [ ] Test application locally
- [ ] All features working
- [ ] Documentation complete
- [ ] README.md updated

After pushing:
- [ ] Verify repository on GitHub
- [ ] Check no secrets visible
- [ ] Test clone on another machine
- [ ] Enable security features
- [ ] Add collaborators (if team)

---

**You're ready to push to GitHub! 🚀**

Run `prepare-for-github.bat` to verify everything is secure!
