import express from 'express';
import multer from 'multer';
import { parseResume } from '../services/resumeParser.js';
import { analyzeMatch } from '../services/matchingEngine.js';
import { uploadResumeToS3, extractKeyPhrases, getAWSStatus } from '../services/awsService.js';

const router = express.Router();

// Configure multer for file uploads (store in memory)
const storage = multer.memoryStorage();
const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    // Accept PDF and text files
    if (file.mimetype === 'application/pdf' || file.mimetype === 'text/plain') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF and text files are allowed'));
    }
  }
});

// In-memory storage for recent analyses (in production, use a database)
let recentAnalyses = [];

/**
 * POST /api/analysis/analyze
 * Analyze a single resume against a job description
 */
router.post('/analyze', upload.single('resume'), async (req, res) => {
  try {
    const { jobDescription } = req.body;
    const resumeFile = req.file;

    // Validate inputs
    if (!resumeFile) {
      return res.status(400).json({ error: 'Resume file is required' });
    }
    if (!jobDescription) {
      return res.status(400).json({ error: 'Job description is required' });
    }

    // Upload to S3 if enabled (optional, non-blocking)
    let s3Info = null;
    try {
      s3Info = await uploadResumeToS3(
        resumeFile.buffer,
        resumeFile.originalname,
        resumeFile.mimetype
      );
    } catch (s3Error) {
      console.warn('S3 upload failed, continuing without it:', s3Error.message);
    }

    // Parse the resume
    const resumeData = await parseResume(resumeFile);

    // Extract key phrases using AWS Comprehend if enabled
    let awsKeyPhrases = null;
    try {
      awsKeyPhrases = await extractKeyPhrases(resumeData.rawText);
      if (awsKeyPhrases.enabled && awsKeyPhrases.phrases.length > 0) {
        // Enhance skills with AWS-detected phrases
        const additionalSkills = awsKeyPhrases.phrases
          .filter(phrase => phrase.length < 30) // Filter out long phrases
          .slice(0, 10);
        resumeData.awsEnhancedSkills = additionalSkills;
      }
    } catch (comprehendError) {
      console.warn('Comprehend analysis failed, continuing without it:', comprehendError.message);
    }

    // Analyze the match between resume and job description
    const analysis = await analyzeMatch(resumeData, jobDescription);

    // Store in recent analyses (keep last 10)
    const analysisRecord = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      candidateName: resumeData.name || 'Unknown',
      s3Info: s3Info?.uploaded ? { key: s3Info.s3Key, bucket: s3Info.bucket } : null,
      awsEnhanced: awsKeyPhrases?.enabled || false,
      ...analysis
    };
    
    recentAnalyses.unshift(analysisRecord);
    if (recentAnalyses.length > 10) {
      recentAnalyses = recentAnalyses.slice(0, 10);
    }

    res.json(analysisRecord);
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze resume', 
      message: error.message 
    });
  }
});

/**
 * GET /api/analysis/recent
 * Get recent analyses
 */
router.get('/recent', (req, res) => {
  res.json(recentAnalyses);
});

/**
 * GET /api/analysis/:id
 * Get a specific analysis by ID
 */
router.get('/:id', (req, res) => {
  const analysis = recentAnalyses.find(a => a.id === req.params.id);
  if (!analysis) {
    return res.status(404).json({ error: 'Analysis not found' });
  }
  res.json(analysis);
});

/**
 * POST /api/analysis/batch
 * Analyze multiple resumes against a job description
 */
router.post('/batch', upload.array('resumes', 10), async (req, res) => {
  try {
    const { jobDescription } = req.body;
    const resumeFiles = req.files;

    // Validate inputs
    if (!resumeFiles || resumeFiles.length === 0) {
      return res.status(400).json({ error: 'At least one resume file is required' });
    }
    if (!jobDescription) {
      return res.status(400).json({ error: 'Job description is required' });
    }

    console.log(`📊 Batch analysis started: ${resumeFiles.length} resumes`);

    // Process all resumes
    const results = [];
    
    for (let i = 0; i < resumeFiles.length; i++) {
      const resumeFile = resumeFiles[i];
      
      try {
        console.log(`Processing resume ${i + 1}/${resumeFiles.length}: ${resumeFile.originalname}`);

        // Upload to S3 if enabled (optional, non-blocking)
        let s3Info = null;
        try {
          s3Info = await uploadResumeToS3(
            resumeFile.buffer,
            resumeFile.originalname,
            resumeFile.mimetype
          );
        } catch (s3Error) {
          console.warn(`S3 upload failed for ${resumeFile.originalname}:`, s3Error.message);
        }

        // Parse the resume
        const resumeData = await parseResume(resumeFile);

        // Extract key phrases using AWS Comprehend if enabled
        let awsKeyPhrases = null;
        try {
          awsKeyPhrases = await extractKeyPhrases(resumeData.rawText);
          if (awsKeyPhrases.enabled && awsKeyPhrases.phrases.length > 0) {
            const additionalSkills = awsKeyPhrases.phrases
              .filter(phrase => phrase.length < 30)
              .slice(0, 10);
            resumeData.awsEnhancedSkills = additionalSkills;
          }
        } catch (comprehendError) {
          console.warn(`Comprehend analysis failed for ${resumeFile.originalname}:`, comprehendError.message);
        }

        // Analyze the match
        const analysis = await analyzeMatch(resumeData, jobDescription);

        // Create result record
        const analysisRecord = {
          id: `${Date.now()}-${i}`,
          timestamp: new Date().toISOString(),
          fileName: resumeFile.originalname,
          candidateName: resumeData.name || 'Unknown',
          s3Info: s3Info?.uploaded ? { key: s3Info.s3Key, bucket: s3Info.bucket } : null,
          awsEnhanced: awsKeyPhrases?.enabled || false,
          ...analysis
        };

        results.push(analysisRecord);

        // Also store in recent analyses
        recentAnalyses.unshift(analysisRecord);
        
      } catch (error) {
        console.error(`Error processing ${resumeFile.originalname}:`, error);
        results.push({
          id: `${Date.now()}-${i}`,
          timestamp: new Date().toISOString(),
          fileName: resumeFile.originalname,
          candidateName: 'Error',
          error: true,
          errorMessage: error.message,
          fitScore: 0,
          summary: `Failed to process resume: ${error.message}`,
          matchingSkills: [],
          missingSkills: [],
          strengths: [],
          recommendation: 'ERROR',
          reasoning: 'Resume processing failed',
          improvements: []
        });
      }
    }

    // Keep only last 50 analyses in memory
    if (recentAnalyses.length > 50) {
      recentAnalyses = recentAnalyses.slice(0, 50);
    }

    console.log(`✅ Batch analysis complete: ${results.length} resumes processed`);

    res.json({
      success: true,
      count: results.length,
      results: results,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Batch analysis error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze resumes', 
      message: error.message 
    });
  }
});

/**
 * GET /api/analysis/status/aws
 * Get AWS services status
 */
router.get('/status/aws', (req, res) => {
  const status = getAWSStatus();
  res.json(status);
});

export default router;
