# 🎯 Lazy Recruiter Helper

<div align="center">

![Status](https://img.shields.io/badge/status-ready-brightgreen) 
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-blue)
![Node](https://img.shields.io/badge/node-%3E%3D16-brightgreen)
![AWS](https://img.shields.io/badge/AWS-S3%20%7C%20Comprehend-orange)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--3.5-green)

**A premium web application powered by AI and AWS cloud services that helps recruiters speed up hiring by automatically analyzing resumes against job descriptions.**

**🚀 [Live Demo](https://lokitha-muni.github.io/Lazy-Recruiter-Helper/)** | [Features](#-features) | [Quick Start](#-quick-start) | [Documentation](#-documentation)

---

### ☁️ Powered by AWS Cloud Services

This application leverages **Amazon Web Services (AWS)** for enterprise-grade features:

- **🗄️ AWS S3** - Secure resume storage with AES-256 encryption
- **🧠 AWS Comprehend** - Advanced AI-powered skill extraction and text analysis
- **🔒 IAM** - Secure access management and permissions
- **📊 CloudWatch** - Monitoring and logging (optional)

> **Note:** AWS features are optional. The app works perfectly without AWS using local storage and built-in parsing.

</div>

---

## 📸 Screenshots

<div align="center">

### 🏠 Home Page - Single Resume Analysis
![Home Page](docs/screenshots/home-page.png)
*Upload a resume, paste job description, get instant AI-powered analysis*

### 📊 Analysis Results
![Analysis Results](docs/screenshots/single-analysis-results.png)
*Comprehensive fit score, skills matching, and personalized recommendations*

### 📋 Dashboard
![Dashboard](docs/screenshots/dashboard.png)
*View all your analyses with clickable cards and quick comparison*

### 📦 Batch Analysis - File Upload
![Batch Upload](docs/screenshots/batch-upload.png)
*Upload multiple resumes with "Add More Files" functionality*

### 🔄 Batch Results - Navigation
![Batch Results](docs/screenshots/batch-results.png)
*Navigate between candidates with detailed analysis for each*

### 📈 Candidate Comparison
![Candidate Comparison](docs/screenshots/batch-comparison.png)
*Compare all candidates at a glance with color-coded scores*

</div>

> 📖 **See full visual guide:** [docs/VISUAL_GUIDE.md](docs/VISUAL_GUIDE.md)  
> 📸 **How to capture screenshots:** [docs/SCREENSHOT_GUIDE.md](docs/SCREENSHOT_GUIDE.md)

---

## ✨ Features

### ☁️ AWS Cloud Integration (Optional)
- **AWS S3** - Secure, encrypted resume storage in the cloud
- **AWS Comprehend** - Advanced NLP for enhanced skill extraction
- **Scalable Architecture** - Handle thousands of resumes efficiently
- **Enterprise Security** - AES-256 encryption, IAM access control
- **Cost-Effective** - Pay only for what you use (~$5/month for 1,000 resumes)
- **Free Tier Available** - 12 months free for new AWS accounts

> 💡 **Flexible Deployment:** Works with or without AWS. Use local storage for development, AWS for production.

### 📄 Resume Upload & Parsing
- Accept **PDF** and **text** files
- Drag & drop interface
- Extract skills, experience, education, and keywords
- Smart parsing with fallback logic
- **AWS Comprehend integration** for enhanced accuracy (optional)

### 🤖 AI-Powered Matching
- **OpenAI GPT-3.5** integration for intelligent analysis
- Generates comprehensive candidate assessments
- Fallback rule-based matching when AI unavailable
- Produces:
  - **Fit Score** (0-100)
  - **Candidate Summary**
  - **Matching Skills**
  - **Missing Skills**
  - **Key Strengths**
  - **Hiring Recommendation**
  - **Resume Improvements** (actionable suggestions)

### 📦 Batch Analysis (NEW!)
- Upload and analyze **up to 10 resumes** at once
- **"Add More Files"** functionality - add files incrementally
- **Individual file removal** - remove any file with X button
- Navigate between candidates with Previous/Next
- Compare all candidates in overview grid
- Color-coded scores for quick assessment

### 📊 Recruiter Dashboard
- View recent analyses at a glance
- **Clickable cards** - click any card to view full details
- Beautiful card-based layout
- Quick score previews
- Timestamp tracking
- Hover effects and smooth animations

### 🎨 Beautiful UI
- **Black & white** minimal aesthetic
- **Line-art icons** with thin strokes
- **Rounded cards** with soft shadows
- **Smooth transitions** and animations
- **Responsive design** for all devices
- **Accessible** - keyboard navigation and screen reader friendly

---

## ☁️ Why AWS?

This application integrates with **Amazon Web Services** to provide enterprise-grade capabilities:

### 🗄️ AWS S3 - Secure Resume Storage
- **Encrypted Storage:** All resumes encrypted with AES-256
- **Scalable:** Store unlimited resumes without local storage limits
- **Durable:** 99.999999999% (11 9's) durability
- **Compliant:** Meets GDPR, HIPAA, and other compliance standards
- **Versioning:** Keep track of resume versions automatically

### 🧠 AWS Comprehend - Advanced Text Analysis
- **Entity Recognition:** Automatically identify skills, companies, roles
- **Key Phrase Extraction:** Extract important phrases from resumes
- **Sentiment Analysis:** Understand tone and confidence in resumes
- **Language Detection:** Support for multiple languages
- **Higher Accuracy:** Better than basic regex parsing

### 💰 Cost-Effective
- **Free Tier:** 5 GB storage + 50,000 Comprehend requests/month (12 months)
- **Pay-as-you-go:** Only pay for what you use
- **Estimated Cost:** ~$5/month for 1,000 resume analyses
- **No Upfront Costs:** No servers to buy or maintain

### 🔒 Security & Compliance
- **IAM Access Control:** Fine-grained permissions
- **Encryption at Rest:** AES-256 encryption
- **Encryption in Transit:** TLS/SSL
- **Audit Logging:** Track all access with CloudTrail
- **Compliance:** SOC, PCI-DSS, ISO certified

### 🚀 Performance Benefits
- **Fast Access:** Low-latency resume retrieval
- **Global CDN:** Serve resumes from edge locations
- **Auto-Scaling:** Handle traffic spikes automatically
- **High Availability:** 99.99% uptime SLA

> **📖 Full AWS Setup Guide:** See [AWS_SETUP.md](AWS_SETUP.md) for detailed configuration instructions.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)
- **OpenAI API key** (optional - works without it)

### Installation (Windows)

**Automated Setup:**
```bash
setup.bat
```

**Manual Setup:**
```bash
cd backend && npm install
cd ../frontend && npm install
```

### Configuration

#### 1. OpenAI API (Optional - AI Power)

**The app works great without an API key using fallback analysis!**

**Quick Method:**
```bash
add-api-key.bat
```

**Manual Method:**
1. Get API key from https://platform.openai.com/api-keys
2. Edit `backend/.env`:
```env
OPENAI_API_KEY=sk-proj-your-actual-key-here
PORT=3001
```

📖 **Detailed guide:** See `GET_API_KEY.md`  
📊 **AI vs Fallback:** See `AI_VS_FALLBACK.md`

#### 2. AWS Integration (Optional - Enhanced Features)

**Optional but recommended for production!**

AWS adds:
- **S3**: Secure resume storage with encryption
- **Comprehend**: Enhanced skill extraction with AI

**Setup:**
1. Create AWS account (free tier available)
2. Configure IAM user and S3 bucket
3. Add credentials to `backend/.env`:
```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_S3_BUCKET_NAME=your_bucket
ENABLE_AWS_S3=true
ENABLE_AWS_COMPREHEND=true
```

📖 **Complete AWS guide:** See `AWS_SETUP.md`  
💰 **Cost:** ~$5/month for 1,000 resumes (free tier available)

### Running the Application

**Option 1 - Start Both Together (Recommended):**
```bash
npm start
```
or
```bash
start.bat
```

**Option 2 - Start Separately:**
```bash
# Terminal 1 - Backend
start-backend.bat

# Terminal 2 - Frontend  
start-frontend.bat
```

### Access the App
Open: **http://localhost:5173**

---

## 📖 Usage

### Single Resume Analysis
1. **Upload Resume**: Drag & drop or click to upload PDF/TXT
2. **Paste Job Description**: Copy and paste job requirements
3. **Analyze**: Click "Analyze Match" button
4. **View Results**: See comprehensive analysis
5. **Dashboard**: Check recent analyses

### Batch Analysis (Multiple Resumes) ⭐ NEW!
1. **Go to Batch**: Click "Batch" in navigation
2. **Upload Multiple**: Select up to 10 resumes at once
3. **Paste Job Description**: Same JD for all candidates
4. **Analyze All**: Process all resumes together
5. **Compare Results**: Navigate between candidates easily

**Try the sample files:**
- `sample-resume.txt`
- `sample-job-description.txt`

📖 **Batch Analysis Guide:** See `BATCH_ANALYSIS_GUIDE.md`

---

## 🏗️ Project Structure

```
lazy-recruiter-helper/
├── backend/              # Node.js + Express API
│   ├── src/
│   │   ├── routes/      # API endpoints
│   │   ├── services/    # Business logic
│   │   └── server.js    # Express server
│   └── .env             # Configuration
│
├── frontend/            # React + Vite UI
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   └── services/    # API client
│   └── vite.config.js
│
└── Documentation files
```

---

## 🛠️ Technology Stack

**Backend:** Node.js, Express, Multer, pdf-parse, OpenAI API, AWS SDK  
**Frontend:** React 18, Vite, React Router, Axios, Custom CSS  
**Cloud (Optional):** AWS S3 (storage), AWS Comprehend (text analysis)

---

## 🔌 API Endpoints

- `POST /api/analysis/analyze` - Analyze single resume vs job description
- `POST /api/analysis/batch` - Analyze multiple resumes at once ⭐ NEW!
- `GET /api/analysis/recent` - Get recent analyses
- `GET /api/analysis/:id` - Get specific analysis
- `GET /api/analysis/status/aws` - Check AWS services status

---

## 📚 Documentation

### Getting Started
- **[QUICK_START.md](QUICK_START.md)** - Fast 3-step setup
- **[COMMANDS.md](COMMANDS.md)** - All available commands
- **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - One-page reference

### Features & Design
- **[FEATURES_CHECKLIST.md](FEATURES_CHECKLIST.md)** - Complete feature list
- **[NEW_FEATURES.md](NEW_FEATURES.md)** - Latest features guide
- **[BATCH_ANALYSIS_GUIDE.md](BATCH_ANALYSIS_GUIDE.md)** - Batch analysis ⭐ NEW!
- **[UI_DESIGN_GUIDE.md](UI_DESIGN_GUIDE.md)** - Design system
- **[DEMO_GUIDE.md](DEMO_GUIDE.md)** - Demo instructions

### Configuration
- **[GET_API_KEY.md](GET_API_KEY.md)** - OpenAI setup
- **[ENABLE_AI_GUIDE.md](ENABLE_AI_GUIDE.md)** - AI configuration
- **[AI_VS_FALLBACK.md](AI_VS_FALLBACK.md)** - AI comparison
- **[AWS_SETUP.md](AWS_SETUP.md)** - AWS integration ⭐ NEW!

### Deployment & Production
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Production deployment ⭐ NEW!
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Architecture
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Overview

---

## 🔧 Troubleshooting

**Backend won't start:** Check port 3001, verify Node.js installed  
**Frontend won't start:** Check port 5173, reinstall dependencies  
**API errors:** Verify OpenAI API key, check backend logs  
**Upload fails:** Ensure PDF/TXT format, max 5MB

---

## 📄 License

MIT License

---

**Made with ❤️ for recruiters. Ready to start? Run `setup.bat`!** 🚀
