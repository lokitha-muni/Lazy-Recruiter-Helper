# Design Document - Lazy Recruiter Helper

## Overview
A premium web application that automates resume analysis against job descriptions using AI and AWS cloud services.

## Design Philosophy

### Visual Design
- **Aesthetic:** Minimal black & white theme
- **Icons:** Thin line-art style
- **Layout:** Card-based with rounded corners
- **Shadows:** Soft, subtle shadows
- **Animations:** Smooth transitions (300ms)
- **Typography:** Clean, readable fonts

### User Experience
- **Intuitive:** Self-explanatory interface
- **Fast:** Quick analysis and navigation
- **Responsive:** Works on all devices
- **Accessible:** Keyboard and screen reader support
- **Forgiving:** Clear error messages and recovery

## Architecture

### Frontend (React + Vite)
```
frontend/
├── src/
│   ├── components/
│   │   ├── Layout.jsx           # Main layout wrapper
│   │   ├── UploadZone.jsx       # File upload component
│   │   ├── BatchFileManager.jsx # Batch file management
│   │   └── ResultCard.jsx       # Analysis results display
│   ├── pages/
│   │   ├── HomePage.jsx         # Single analysis
│   │   ├── BatchAnalysisPage.jsx # Batch analysis
│   │   ├── DashboardPage.jsx    # Recent analyses
│   │   └── ResultPage.jsx       # Full result view
│   └── services/
│       └── api.js               # API client
```

### Backend (Node.js + Express)
```
backend/
├── src/
│   ├── routes/
│   │   └── analysis.js          # API endpoints
│   ├── services/
│   │   ├── resumeParser.js      # Resume parsing
│   │   ├── matchingEngine.js    # Analysis logic
│   │   └── awsService.js        # AWS integration
│   └── server.js                # Express server
```

## Component Design

### 1. UploadZone
**Purpose:** Single file upload with drag & drop
**Features:**
- Drag & drop support
- Click to browse
- File type validation (PDF, TXT)
- Size limit (5MB)
- Visual feedback

### 2. BatchFileManager
**Purpose:** Multiple file management
**Features:**
- Upload multiple files
- "Add More Files" button
- Individual file removal
- File count display (X of 10)
- Drag & drop for adding more
- Visual file cards

### 3. ResultCard
**Purpose:** Display analysis results
**Features:**
- Fit score with color coding
- Candidate summary
- Matching/missing skills
- Strengths
- Recommendations
- Resume improvements

### 4. Dashboard
**Purpose:** View all analyses
**Features:**
- Card-based layout
- Clickable cards
- Hover effects
- Score previews
- Timestamps

## Color System

### Primary Colors
- **Background:** #ffffff (white)
- **Surface:** #f9fafb (light gray)
- **Border:** #e5e7eb (gray)
- **Text:** #111827 (near black)
- **Text Secondary:** #6b7280 (gray)

### Accent Colors
- **Primary:** #000000 (black)
- **Hover:** #f3f4f6 (light gray)
- **Success:** #22c55e (green)
- **Warning:** #f59e0b (orange)
- **Error:** #ef4444 (red)
- **Info:** #3b82f6 (blue)

### Score Colors
- **90-100:** #22c55e (green) - Excellent
- **80-89:** #3b82f6 (blue) - Strong
- **60-79:** #f59e0b (orange) - Moderate
- **0-59:** #ef4444 (red) - Weak

## Typography

### Font Family
- **Primary:** -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
- **Monospace:** 'Courier New', monospace (for code)

### Font Sizes
- **Hero:** 2.5rem (40px)
- **H1:** 2rem (32px)
- **H2:** 1.5rem (24px)
- **H3:** 1.25rem (20px)
- **Body:** 1rem (16px)
- **Small:** 0.875rem (14px)
- **Tiny:** 0.75rem (12px)

### Font Weights
- **Regular:** 400
- **Medium:** 500
- **Semibold:** 600
- **Bold:** 700

## Spacing System

### Base Unit: 0.25rem (4px)
- **xs:** 0.5rem (8px)
- **sm:** 0.75rem (12px)
- **md:** 1rem (16px)
- **lg:** 1.5rem (24px)
- **xl:** 2rem (32px)
- **2xl:** 3rem (48px)

## Layout

### Container
- **Max Width:** 1200px
- **Padding:** 2rem (32px)
- **Margin:** 0 auto (centered)

### Cards
- **Border Radius:** 12px
- **Padding:** 1.5rem (24px)
- **Shadow:** 0 1px 3px rgba(0,0,0,0.1)
- **Hover Shadow:** 0 4px 6px rgba(0,0,0,0.1)

### Buttons
- **Border Radius:** 8px
- **Padding:** 0.75rem 1.5rem
- **Font Weight:** 600
- **Transition:** 300ms

## Animations

### Transitions
- **Duration:** 300ms
- **Easing:** cubic-bezier(0.4, 0, 0.2, 1)
- **Properties:** all, transform, opacity, box-shadow

### Hover Effects
- **Cards:** Lift 2px, add shadow
- **Buttons:** Darken background
- **Links:** Underline

## Responsive Breakpoints

- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

### Mobile Adjustments
- Stack cards vertically
- Reduce padding
- Larger touch targets
- Simplified navigation

## AWS Integration Design

### S3 Storage
- **Bucket Structure:** /resumes/{userId}/{timestamp}-{filename}
- **Encryption:** AES-256
- **Access:** Private with signed URLs
- **Lifecycle:** Auto-delete after 30 days (optional)

### Comprehend Analysis
- **Entity Recognition:** Extract skills, companies, roles
- **Key Phrases:** Important resume highlights
- **Sentiment:** Confidence level analysis
- **Language:** Auto-detect resume language

## API Design

### Endpoints
```
POST /api/analysis/analyze
- Body: { resumeFile, jobDescription }
- Response: { fitScore, summary, skills, ... }

POST /api/analysis/batch
- Body: { resumeFiles[], jobDescription }
- Response: { results: [...] }

GET /api/analysis/recent
- Response: { analyses: [...] }

GET /api/analysis/:id
- Response: { analysis: {...} }

GET /api/analysis/status/aws
- Response: { s3: boolean, comprehend: boolean }
```

## Security Design

### File Upload
- **Validation:** Type, size, content
- **Sanitization:** Remove scripts, malicious content
- **Storage:** Temporary local, permanent S3
- **Access:** Authenticated users only

### API Security
- **CORS:** Configured for frontend domain
- **Rate Limiting:** 100 requests/minute
- **Input Validation:** All inputs sanitized
- **Error Handling:** No sensitive data in errors

### AWS Security
- **IAM:** Least privilege access
- **Encryption:** At rest and in transit
- **Credentials:** Environment variables only
- **Audit:** CloudTrail logging

## Performance Design

### Frontend
- **Code Splitting:** Route-based
- **Lazy Loading:** Images, components
- **Caching:** API responses
- **Optimization:** Minified, compressed

### Backend
- **Async Processing:** Non-blocking operations
- **Caching:** Frequent queries
- **Connection Pooling:** Database connections
- **Compression:** Gzip responses

## Accessibility Design

### WCAG 2.1 AA Compliance
- **Color Contrast:** 4.5:1 minimum
- **Keyboard Navigation:** Full support
- **Screen Readers:** ARIA labels
- **Focus Indicators:** Visible outlines
- **Alt Text:** All images

### Keyboard Shortcuts
- **Tab:** Navigate forward
- **Shift+Tab:** Navigate backward
- **Enter:** Activate buttons
- **Esc:** Close modals

## Error Handling Design

### User-Facing Errors
- **Clear Messages:** What went wrong
- **Actionable:** How to fix it
- **Friendly Tone:** Not technical jargon
- **Recovery:** Easy retry options

### Developer Errors
- **Logging:** All errors logged
- **Stack Traces:** In development only
- **Monitoring:** Error tracking service
- **Alerts:** Critical errors notify team

## Testing Strategy

### Unit Tests
- Components in isolation
- Service functions
- Utility functions

### Integration Tests
- API endpoints
- Database operations
- AWS services

### E2E Tests
- User workflows
- Critical paths
- Cross-browser

## Deployment Design

### Development
- **Frontend:** Vite dev server (port 5173)
- **Backend:** Node.js (port 3001)
- **Hot Reload:** Enabled

### Production
- **Frontend:** Static hosting (Vercel, Netlify, GitHub Pages)
- **Backend:** Node.js server (Heroku, AWS EC2, Railway)
- **Database:** PostgreSQL or MongoDB (if needed)
- **CDN:** CloudFront for assets

## Future Enhancements

### Phase 2
- [ ] User authentication
- [ ] Save analyses to database
- [ ] Export results to PDF
- [ ] Email notifications
- [ ] Team collaboration

### Phase 3
- [ ] Advanced analytics
- [ ] Custom scoring models
- [ ] Integration with ATS systems
- [ ] Mobile app
- [ ] Multi-language support

---

**Design Version:** 1.0.0  
**Last Updated:** December 7, 2025  
**Status:** Production Ready
