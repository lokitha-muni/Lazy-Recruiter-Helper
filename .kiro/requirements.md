# Requirements Document - Lazy Recruiter Helper

## Project Overview

**Name:** Lazy Recruiter Helper  
**Version:** 1.0.0  
**Purpose:** Automate resume analysis against job descriptions using AI and AWS cloud services  
**Target Users:** Recruiters, HR professionals, hiring managers

## Business Requirements

### BR-1: Resume Analysis
**Priority:** High  
**Description:** System must analyze resumes against job descriptions and provide fit scores  
**Acceptance Criteria:**
- Accept PDF and TXT resume files
- Parse resume content accurately
- Compare against job description
- Generate fit score (0-100)
- Provide detailed analysis

### BR-2: Batch Processing
**Priority:** High  
**Description:** System must support analyzing multiple resumes simultaneously  
**Acceptance Criteria:**
- Upload up to 10 resumes at once
- Process all resumes against same job description
- Display results for each candidate
- Allow navigation between results
- Compare candidates side-by-side

### BR-3: AI-Powered Analysis
**Priority:** Medium  
**Description:** System should use AI for intelligent analysis when available  
**Acceptance Criteria:**
- Integrate with OpenAI GPT-3.5
- Generate contextual recommendations
- Provide resume improvement suggestions
- Fallback to rule-based analysis if AI unavailable

### BR-4: AWS Cloud Integration
**Priority:** Medium  
**Description:** System should leverage AWS services for enhanced capabilities  
**Acceptance Criteria:**
- Store resumes securely in AWS S3
- Use AWS Comprehend for skill extraction
- Encrypt all stored data
- Optional feature (works without AWS)

### BR-5: User Dashboard
**Priority:** High  
**Description:** System must provide dashboard to view past analyses  
**Acceptance Criteria:**
- Display recent analyses
- Show fit scores and timestamps
- Allow clicking to view full details
- Maintain analysis history

## Functional Requirements

### FR-1: File Upload
**Priority:** High  
**Description:** Users must be able to upload resume files  
**Requirements:**
- Support PDF format
- Support TXT format
- Maximum file size: 5MB
- Drag and drop support
- Click to browse support
- File type validation
- Size validation
- Visual feedback during upload

### FR-2: Job Description Input
**Priority:** High  
**Description:** Users must be able to input job descriptions  
**Requirements:**
- Multi-line text area
- Minimum 50 characters
- Maximum 10,000 characters
- Paste support
- Clear button
- Character count display

### FR-3: Resume Parsing
**Priority:** High  
**Description:** System must extract information from resumes  
**Requirements:**
- Extract candidate name
- Extract email address
- Extract phone number
- Extract skills
- Extract experience
- Extract education
- Handle various resume formats
- Error handling for unparseable content

### FR-4: Matching Engine
**Priority:** High  
**Description:** System must compare resume against job description  
**Requirements:**
- Calculate fit score (0-100)
- Identify matching skills
- Identify missing skills
- Generate candidate summary
- List key strengths
- Provide hiring recommendation
- Generate improvement suggestions

### FR-5: Batch File Management
**Priority:** High  
**Description:** Users must be able to manage multiple files  
**Requirements:**
- Upload multiple files at once
- "Add More Files" button to add incrementally
- Display file list with details
- Show file name, size, type
- Remove individual files
- Display file count (X of 10)
- Enforce 10 file limit
- Drag and drop to add more

### FR-6: Results Display
**Priority:** High  
**Description:** System must display analysis results clearly  
**Requirements:**
- Show fit score prominently
- Color-code score (green/blue/orange/red)
- Display candidate summary
- List matching skills
- List missing skills
- Show key strengths
- Display recommendation
- Show improvement suggestions
- Print-friendly format

### FR-7: Batch Results Navigation
**Priority:** High  
**Description:** Users must navigate between batch results  
**Requirements:**
- Previous button
- Next button
- Result counter (X of Y)
- Candidate overview grid
- Click candidate to view details
- Highlight active candidate
- Smooth transitions

### FR-8: Dashboard
**Priority:** High  
**Description:** Users must view past analyses  
**Requirements:**
- Display recent analyses (last 20)
- Show fit score on card
- Show candidate name
- Show timestamp
- Clickable cards
- Hover effects
- Navigate to full results
- Back to dashboard button

### FR-9: AWS S3 Integration
**Priority:** Medium  
**Description:** System should store resumes in AWS S3  
**Requirements:**
- Upload to S3 bucket
- AES-256 encryption
- Generate unique file names
- Organize by date/user
- Signed URLs for access
- Auto-delete after 30 days (optional)
- Error handling
- Fallback to local storage

### FR-10: AWS Comprehend Integration
**Priority:** Medium  
**Description:** System should use AWS Comprehend for analysis  
**Requirements:**
- Entity recognition
- Key phrase extraction
- Sentiment analysis
- Language detection
- Merge with parsed data
- Error handling
- Fallback to basic parsing

## Non-Functional Requirements

### NFR-1: Performance
**Priority:** High  
**Requirements:**
- Page load time < 2 seconds
- Single analysis < 5 seconds
- Batch analysis < 30 seconds (10 resumes)
- API response time < 1 second
- Smooth animations (60fps)

### NFR-2: Scalability
**Priority:** Medium  
**Requirements:**
- Handle 100 concurrent users
- Process 1,000 resumes/day
- Store unlimited resumes (with AWS)
- Auto-scale with demand

### NFR-3: Security
**Priority:** High  
**Requirements:**
- HTTPS only in production
- Encrypt data at rest (AWS)
- Encrypt data in transit (TLS)
- Validate all inputs
- Sanitize file uploads
- No SQL injection vulnerabilities
- No XSS vulnerabilities
- Secure API keys in environment variables
- IAM least privilege access (AWS)

### NFR-4: Reliability
**Priority:** High  
**Requirements:**
- 99.9% uptime
- Graceful error handling
- Automatic retry on failures
- Data backup (AWS)
- Disaster recovery plan

### NFR-5: Usability
**Priority:** High  
**Requirements:**
- Intuitive interface
- No training required
- Clear error messages
- Responsive design
- Mobile-friendly
- Accessible (WCAG 2.1 AA)
- Fast user workflows

### NFR-6: Maintainability
**Priority:** Medium  
**Requirements:**
- Clean, documented code
- Modular architecture
- Easy to update
- Version control (Git)
- Automated testing
- CI/CD pipeline

### NFR-7: Compatibility
**Priority:** High  
**Requirements:**
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers
- Node.js 16+

### NFR-8: Accessibility
**Priority:** High  
**Requirements:**
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support
- High contrast mode
- Focus indicators
- Alt text for images
- ARIA labels

## Technical Requirements

### TR-1: Frontend Stack
**Requirements:**
- React 18
- Vite build tool
- React Router for navigation
- Axios for API calls
- Custom CSS (no frameworks)
- Responsive design

### TR-2: Backend Stack
**Requirements:**
- Node.js 16+
- Express.js framework
- Multer for file uploads
- pdf-parse for PDF parsing
- OpenAI API integration
- AWS SDK for JavaScript

### TR-3: AWS Services
**Requirements:**
- AWS S3 for storage
- AWS Comprehend for NLP
- AWS IAM for access control
- AWS CloudWatch for monitoring (optional)

### TR-4: Development Tools
**Requirements:**
- Git for version control
- npm for package management
- ESLint for code quality
- Prettier for formatting

### TR-5: Deployment
**Requirements:**
- Frontend: Static hosting (Vercel, Netlify, GitHub Pages)
- Backend: Node.js hosting (Heroku, Railway, AWS EC2)
- Environment variables for configuration
- HTTPS in production

## Data Requirements

### DR-1: Resume Data
**Storage:**
- Temporary: Local file system during processing
- Permanent: AWS S3 (optional)
- Format: Original file + parsed JSON

**Fields:**
- Candidate name
- Email
- Phone
- Skills array
- Experience array
- Education array
- Raw text

### DR-2: Analysis Data
**Storage:**
- In-memory during session
- Optional: Database for persistence

**Fields:**
- Analysis ID
- Timestamp
- Resume file name
- Job description
- Fit score
- Summary
- Matching skills
- Missing skills
- Strengths
- Recommendation
- Improvements

### DR-3: Configuration Data
**Storage:**
- Environment variables (.env)

**Fields:**
- OpenAI API key
- AWS credentials
- AWS region
- S3 bucket name
- Feature flags

## Integration Requirements

### IR-1: OpenAI API
**Purpose:** AI-powered analysis  
**Requirements:**
- API key authentication
- GPT-3.5-turbo model
- Error handling
- Rate limiting
- Fallback mechanism

### IR-2: AWS S3
**Purpose:** Resume storage  
**Requirements:**
- IAM credentials
- Bucket configuration
- Encryption enabled
- CORS configuration
- Lifecycle policies

### IR-3: AWS Comprehend
**Purpose:** Text analysis  
**Requirements:**
- IAM credentials
- Region configuration
- Entity recognition API
- Key phrase extraction API
- Error handling

## Compliance Requirements

### CR-1: Data Privacy
**Requirements:**
- GDPR compliance (if EU users)
- Data retention policies
- User consent for storage
- Right to deletion
- Data encryption

### CR-2: Security Standards
**Requirements:**
- OWASP Top 10 compliance
- Secure coding practices
- Regular security audits
- Vulnerability scanning

### CR-3: Accessibility Standards
**Requirements:**
- WCAG 2.1 AA compliance
- Section 508 compliance
- Keyboard accessibility
- Screen reader compatibility

## Testing Requirements

### TR-1: Unit Testing
**Coverage:** 80% minimum  
**Requirements:**
- Test all service functions
- Test utility functions
- Test API endpoints
- Mock external dependencies

### TR-2: Integration Testing
**Requirements:**
- Test API integration
- Test AWS integration
- Test file upload flow
- Test analysis workflow

### TR-3: E2E Testing
**Requirements:**
- Test complete user workflows
- Test single analysis
- Test batch analysis
- Test dashboard navigation
- Cross-browser testing

### TR-4: Performance Testing
**Requirements:**
- Load testing (100 concurrent users)
- Stress testing (peak load)
- Response time testing
- Memory leak testing

## Documentation Requirements

### DR-1: User Documentation
**Requirements:**
- README with quick start
- Setup instructions
- Usage guide
- Troubleshooting guide
- FAQ

### DR-2: Developer Documentation
**Requirements:**
- Architecture overview
- API documentation
- Code comments
- Setup guide
- Deployment guide

### DR-3: AWS Documentation
**Requirements:**
- AWS setup guide
- IAM configuration
- S3 bucket setup
- Comprehend setup
- Cost estimation

## Success Criteria

### SC-1: Functionality
- [ ] All features implemented
- [ ] All tests passing
- [ ] No critical bugs
- [ ] Performance targets met

### SC-2: Quality
- [ ] Code review completed
- [ ] Security audit passed
- [ ] Accessibility audit passed
- [ ] Documentation complete

### SC-3: User Acceptance
- [ ] User testing completed
- [ ] Feedback incorporated
- [ ] Intuitive to use
- [ ] Meets user needs

### SC-4: Deployment
- [ ] Production deployment successful
- [ ] Monitoring in place
- [ ] Backup strategy implemented
- [ ] Rollback plan ready

## Constraints

### Technical Constraints
- Must use Node.js 16+
- Must support modern browsers only
- File size limit: 5MB
- Batch limit: 10 files

### Business Constraints
- Free tier AWS usage preferred
- OpenAI API costs < $50/month
- No user authentication (v1.0)
- No database (v1.0)

### Time Constraints
- Development: 2 weeks
- Testing: 3 days
- Deployment: 1 day
- Total: 3 weeks

## Assumptions

- Users have modern browsers
- Users have stable internet connection
- Resumes are in English (primarily)
- Job descriptions are well-written
- AWS free tier is sufficient initially
- OpenAI API is available

## Dependencies

### External Dependencies
- OpenAI API availability
- AWS service availability
- npm package availability
- Browser compatibility

### Internal Dependencies
- Frontend depends on backend API
- Backend depends on OpenAI API (optional)
- Backend depends on AWS services (optional)

## Risks

### Technical Risks
- **Risk:** OpenAI API rate limits  
  **Mitigation:** Implement fallback analysis

- **Risk:** AWS costs exceed budget  
  **Mitigation:** Monitor usage, set billing alerts

- **Risk:** Resume parsing accuracy  
  **Mitigation:** Use AWS Comprehend, improve regex

### Business Risks
- **Risk:** Low user adoption  
  **Mitigation:** User testing, feedback incorporation

- **Risk:** Competition  
  **Mitigation:** Unique features, better UX

## Version History

- **v1.0.0** (Dec 2025) - Initial release
  - Single resume analysis
  - Batch analysis
  - AWS integration
  - Dashboard
  - Resume improvements

---

**Requirements Version:** 1.0.0  
**Last Updated:** December 7, 2025  
**Status:** Complete  
**Sign-off:** Ready for implementation
