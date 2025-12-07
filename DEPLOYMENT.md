# 🚀 Deployment Guide

## Preparing for GitHub

### ✅ Security Checklist

Before pushing to GitHub, ensure:

- [ ] `.env` files are in `.gitignore`
- [ ] No API keys in code
- [ ] No AWS credentials committed
- [ ] `.env.example` has placeholder values only
- [ ] Sensitive files excluded

### Files That Are Safe to Commit

✅ **Source Code:**
- All `.js`, `.jsx`, `.css` files
- `package.json` files
- Configuration files (without secrets)

✅ **Documentation:**
- All `.md` files
- README, guides, documentation

✅ **Configuration Templates:**
- `.env.example` (with placeholders)
- Sample files

✅ **Scripts:**
- `.bat` files
- Setup scripts

### Files That Are NEVER Committed

❌ **Secrets & Credentials:**
- `.env` files
- AWS credentials
- API keys
- Any file with "secret" or "key" in name

❌ **Dependencies:**
- `node_modules/`
- `package-lock.json`

❌ **Build Outputs:**
- `dist/`, `build/`
- Compiled files

---

## 📦 Git Repository Setup

### Initialize Git

```bash
# Initialize repository
git init

# Add all files (gitignore will exclude sensitive files)
git add .

# Check what will be committed
git status

# Verify no .env files are staged
git status | findstr ".env"

# Commit
git commit -m "Initial commit: Lazy Recruiter Helper"
```

### Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `lazy-recruiter-helper`
3. Description: "AI-powered resume and job description matching tool"
4. Visibility: Public or Private
5. **Don't** initialize with README (we have one)
6. Click "Create repository"

### Push to GitHub

```bash
# Add remote
git remote add origin https://github.com/YOUR_USERNAME/lazy-recruiter-helper.git

# Push code
git branch -M main
git push -u origin main
```

---

## 🔒 Environment Variables Setup

### For Local Development

1. Copy `.env.example` to `.env`:
```bash
copy backend\.env.example backend\.env
```

2. Edit `backend/.env` with your actual values

3. Never commit `backend/.env`!

### For Production/Deployment

**Option 1: Environment Variables (Recommended)**
- Set via hosting platform (Heroku, AWS, etc.)
- More secure than files

**Option 2: Secrets Management**
- Use AWS Secrets Manager
- Use Azure Key Vault
- Use HashiCorp Vault

---

## 🌐 Deployment Options

### Option 1: AWS Elastic Beanstalk

**Best for:** Production deployment with AWS integration

**Steps:**
1. Install EB CLI: `pip install awsebcli`
2. Initialize: `eb init`
3. Create environment: `eb create lazy-recruiter-prod`
4. Set environment variables: `eb setenv OPENAI_API_KEY=xxx`
5. Deploy: `eb deploy`

**Cost:** ~$10-50/month depending on instance size

### Option 2: Heroku

**Best for:** Quick deployment, easy setup

**Steps:**
1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create lazy-recruiter`
4. Set env vars: `heroku config:set OPENAI_API_KEY=xxx`
5. Deploy: `git push heroku main`

**Cost:** Free tier available, ~$7/month for hobby

### Option 3: Vercel (Frontend) + Railway (Backend)

**Best for:** Serverless frontend, containerized backend

**Frontend (Vercel):**
1. Connect GitHub repo
2. Select `frontend` folder
3. Deploy automatically

**Backend (Railway):**
1. Connect GitHub repo
2. Select `backend` folder
3. Add environment variables
4. Deploy

**Cost:** Free tier available

### Option 4: Docker + Any Cloud

**Best for:** Maximum flexibility

**Create Dockerfile:**
```dockerfile
# Backend Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY backend/package*.json ./
RUN npm install
COPY backend/ ./
EXPOSE 3001
CMD ["npm", "start"]
```

**Deploy to:**
- AWS ECS
- Google Cloud Run
- Azure Container Instances
- DigitalOcean App Platform

---

## 📋 Pre-Deployment Checklist

### Code Quality

- [ ] All features tested locally
- [ ] No console errors
- [ ] API endpoints working
- [ ] File uploads working
- [ ] Dashboard navigation working

### Security

- [ ] Environment variables configured
- [ ] No secrets in code
- [ ] CORS configured properly
- [ ] Input validation in place
- [ ] File size limits set

### Performance

- [ ] File size limits appropriate
- [ ] API response times acceptable
- [ ] Frontend loads quickly
- [ ] No memory leaks

### Documentation

- [ ] README.md complete
- [ ] Setup instructions clear
- [ ] API documented
- [ ] Environment variables documented

---

## 🔧 Production Configuration

### Backend Environment Variables

```env
# Production settings
NODE_ENV=production
PORT=3001

# OpenAI
OPENAI_API_KEY=your_production_key

# AWS (if using)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_S3_BUCKET_NAME=your_bucket
ENABLE_AWS_S3=true
ENABLE_AWS_COMPREHEND=true

# CORS (adjust for your domain)
ALLOWED_ORIGINS=https://your-domain.com
```

### Frontend Environment Variables

```env
# API endpoint
VITE_API_URL=https://your-backend-url.com/api
```

---

## 🚀 Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: |
          cd backend && npm install
          cd ../frontend && npm install
      
      - name: Run tests
        run: npm test
      
      - name: Deploy to production
        run: |
          # Your deployment commands here
```

---

## 📊 Monitoring

### Application Monitoring

**Recommended Tools:**
- **Sentry**: Error tracking
- **LogRocket**: Session replay
- **New Relic**: Performance monitoring

### AWS Monitoring

- **CloudWatch**: Logs and metrics
- **X-Ray**: Request tracing
- **Cost Explorer**: Spending tracking

---

## 🔄 Update Process

### Updating Production

```bash
# 1. Make changes locally
# 2. Test thoroughly
# 3. Commit changes
git add .
git commit -m "Description of changes"

# 4. Push to GitHub
git push origin main

# 5. Deploy (depends on platform)
# Heroku: automatic
# AWS EB: eb deploy
# Manual: ssh and pull
```

---

## 🆘 Rollback Procedure

### If Deployment Fails

**Heroku:**
```bash
heroku rollback
```

**AWS Elastic Beanstalk:**
```bash
eb deploy --version previous-version
```

**Manual:**
```bash
git revert HEAD
git push origin main
```

---

## 📞 Support & Maintenance

### Regular Tasks

**Weekly:**
- [ ] Check error logs
- [ ] Monitor API usage
- [ ] Review AWS costs

**Monthly:**
- [ ] Update dependencies
- [ ] Review security alerts
- [ ] Backup database (if applicable)
- [ ] Rotate API keys

**Quarterly:**
- [ ] Performance audit
- [ ] Security audit
- [ ] Cost optimization review

---

## ✅ Post-Deployment Verification

### Test Checklist

- [ ] Homepage loads
- [ ] Resume upload works
- [ ] Analysis completes successfully
- [ ] Dashboard displays results
- [ ] Cards are clickable
- [ ] Improvements section shows
- [ ] AWS integration working (if enabled)
- [ ] No console errors
- [ ] Mobile responsive

### Performance Checks

- [ ] Page load < 3 seconds
- [ ] API response < 2 seconds
- [ ] File upload < 5 seconds
- [ ] No memory leaks

---

## 🎯 Success Metrics

Track these metrics:

- **Uptime**: Target 99.9%
- **Response Time**: < 2 seconds
- **Error Rate**: < 1%
- **User Satisfaction**: Positive feedback
- **Cost**: Within budget

---

**Ready to deploy?** Follow the steps above and your app will be live! 🚀
