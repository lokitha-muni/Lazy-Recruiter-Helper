# Lazy Recruiter Helper - Project Structure

## Overview
Complete web application for automated resume and job description matching with AI-powered analysis.

## Directory Structure

```
lazy-recruiter-helper/
│
├── backend/                      # Node.js + Express backend
│   ├── src/
│   │   ├── routes/
│   │   │   └── analysis.js      # API routes for resume analysis
│   │   ├── services/
│   │   │   ├── resumeParser.js  # Resume parsing logic (PDF/text)
│   │   │   └── matchingEngine.js # AI-powered matching engine
│   │   └── server.js            # Express server setup
│   ├── .env                     # Environment variables (API keys)
│   ├── .env.example             # Example environment file
│   └── package.json             # Backend dependencies
│
├── frontend/                     # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx       # Main layout with navigation
│   │   │   ├── Layout.css
│   │   │   ├── UploadZone.jsx   # Drag & drop file upload
│   │   │   ├── UploadZone.css
│   │   │   ├── ResultCard.jsx   # Analysis results display
│   │   │   └── ResultCard.css
│   │   ├── pages/
│   │   │   ├── HomePage.jsx     # Main analysis page
│   │   │   ├── HomePage.css
│   │   │   ├── DashboardPage.jsx # Recent analyses dashboard
│   │   │   ├── DashboardPage.css
│   │   │   ├── ResultPage.jsx   # Individual result view
│   │   │   └── ResultPage.css
│   │   ├── services/
│   │   │   └── api.js           # API client functions
│   │   ├── App.jsx              # Main app component with routing
│   │   ├── main.jsx             # React entry point
│   │   └── index.css            # Global styles
│   ├── index.html               # HTML template
│   ├── vite.config.js           # Vite configuration
│   └── package.json             # Frontend dependencies
│
├── .gitignore                   # Git ignore rules
├── README.md                    # Project documentation
├── PROJECT_STRUCTURE.md         # This file
├── setup.bat                    # Windows setup script
├── start-backend.bat            # Start backend server
└── start-frontend.bat           # Start frontend dev server
```

## Key Features Implementation

### 1. Resume Upload & Parsing
- **File**: `backend/src/services/resumeParser.js`
- Accepts PDF and text files
- Extracts: name, email, phone, skills, experience, education
- Uses pdf-parse library for PDF processing

### 2. Job Description Input
- **File**: `frontend/src/pages/HomePage.jsx`
- Simple textarea for job description
- Real-time validation

### 3. AI Matching Engine
- **File**: `backend/src/services/matchingEngine.js`
- OpenAI GPT-3.5 integration for intelligent analysis
- Fallback rule-based logic when AI unavailable
- Generates:
  - Fit score (0-100)
  - Candidate summary
  - Matching skills
  - Missing skills
  - Key strengths
  - Hiring recommendation

### 4. Results Display
- **File**: `frontend/src/components/ResultCard.jsx`
- Beautiful card layout with:
  - Circular score indicator
  - Color-coded recommendations
  - Skill tags (matching/missing)
  - Strengths list
  - Reasoning explanation

### 5. Dashboard
- **File**: `frontend/src/pages/DashboardPage.jsx`
- Grid layout of recent analyses
- Quick view of scores and recommendations
- Timestamp tracking

## Design System

### Color Palette
- Background: `#ffffff` (white)
- Surface: `#fafafa` (light gray)
- Border: `#e5e5e5` (gray)
- Text: `#1a1a1a` (near black)
- Text Secondary: `#666666` (gray)
- Accent: `#000000` (black)

### Typography
- Font: System font stack (SF Pro, Segoe UI, Roboto)
- Headings: 600 weight
- Body: 400 weight
- Line height: 1.6

### Components
- Border radius: 12px
- Shadows: Subtle layered shadows
- Transitions: 0.3s cubic-bezier
- Icons: Line-art style (1.5px stroke)

## API Endpoints

### POST /api/analysis/analyze
Analyze resume against job description
- Body: FormData with `resume` file and `jobDescription` text
- Returns: Analysis object with scores and recommendations

### GET /api/analysis/recent
Get recent analyses
- Returns: Array of analysis objects

### GET /api/analysis/:id
Get specific analysis by ID
- Returns: Single analysis object

## Technology Stack

### Backend
- Node.js
- Express.js
- Multer (file uploads)
- pdf-parse (PDF processing)
- OpenAI API (AI analysis)
- dotenv (environment variables)

### Frontend
- React 18
- React Router (navigation)
- Vite (build tool)
- Axios (HTTP client)
- CSS (custom styling)

## Environment Variables

Required in `backend/.env`:
```
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
```

## Development Workflow

1. Install dependencies: Run `setup.bat`
2. Configure API key in `backend/.env`
3. Start backend: Run `start-backend.bat` (port 3001)
4. Start frontend: Run `start-frontend.bat` (port 5173)
5. Access app at `http://localhost:5173`

## Code Comments

All files include comprehensive comments explaining:
- Function purposes
- Parameter types
- Return values
- Logic flow
- Component behavior
