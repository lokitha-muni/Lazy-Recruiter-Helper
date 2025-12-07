import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { ComprehendClient, DetectKeyPhrasesCommand, DetectSentimentCommand } from '@aws-sdk/client-comprehend';
import { Upload } from '@aws-sdk/lib-storage';
import crypto from 'crypto';

// Check if AWS is enabled
const AWS_ENABLED = process.env.ENABLE_AWS_S3 === 'true' || process.env.ENABLE_AWS_COMPREHEND === 'true';

// Initialize AWS clients only if credentials are provided
let s3Client = null;
let comprehendClient = null;

if (AWS_ENABLED && process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY) {
  try {
    s3Client = new S3Client({
      region: process.env.AWS_REGION || 'us-east-1',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
      }
    });

    comprehendClient = new ComprehendClient({
      region: process.env.AWS_REGION || 'us-east-1',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
      }
    });

    console.log('✅ AWS services initialized');
  } catch (error) {
    console.warn('⚠️  AWS initialization failed:', error.message);
  }
}

/**
 * Upload resume file to S3
 * @param {Buffer} fileBuffer - File buffer
 * @param {String} fileName - Original file name
 * @param {String} mimeType - File MIME type
 * @returns {Promise<Object>} Upload result with S3 key
 */
export async function uploadResumeToS3(fileBuffer, fileName, mimeType) {
  if (!s3Client || process.env.ENABLE_AWS_S3 !== 'true') {
    return { uploaded: false, message: 'S3 not enabled' };
  }

  try {
    // Generate unique file key
    const fileKey = `resumes/${Date.now()}-${crypto.randomBytes(8).toString('hex')}-${fileName}`;

    const upload = new Upload({
      client: s3Client,
      params: {
        Bucket: process.env.AWS_S3_BUCKET_NAME,
        Key: fileKey,
        Body: fileBuffer,
        ContentType: mimeType,
        ServerSideEncryption: 'AES256', // Encrypt at rest
        Metadata: {
          uploadedAt: new Date().toISOString(),
          originalName: fileName
        }
      }
    });

    await upload.done();

    console.log(`✅ Resume uploaded to S3: ${fileKey}`);

    return {
      uploaded: true,
      s3Key: fileKey,
      bucket: process.env.AWS_S3_BUCKET_NAME,
      region: process.env.AWS_REGION
    };
  } catch (error) {
    console.error('❌ S3 upload error:', error);
    return { uploaded: false, error: error.message };
  }
}

/**
 * Get resume from S3
 * @param {String} s3Key - S3 object key
 * @returns {Promise<Buffer>} File buffer
 */
export async function getResumeFromS3(s3Key) {
  if (!s3Client || process.env.ENABLE_AWS_S3 !== 'true') {
    throw new Error('S3 not enabled');
  }

  try {
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: s3Key
    });

    const response = await s3Client.send(command);
    const chunks = [];
    
    for await (const chunk of response.Body) {
      chunks.push(chunk);
    }

    return Buffer.concat(chunks);
  } catch (error) {
    console.error('❌ S3 download error:', error);
    throw error;
  }
}

/**
 * Extract key phrases from text using AWS Comprehend
 * @param {String} text - Text to analyze
 * @returns {Promise<Array>} Array of key phrases
 */
export async function extractKeyPhrases(text) {
  if (!comprehendClient || process.env.ENABLE_AWS_COMPREHEND !== 'true') {
    return { enabled: false, phrases: [] };
  }

  try {
    // Comprehend has a 5000 byte limit
    const truncatedText = text.substring(0, 4900);

    const command = new DetectKeyPhrasesCommand({
      Text: truncatedText,
      LanguageCode: 'en'
    });

    const response = await comprehendClient.send(command);
    
    const phrases = response.KeyPhrases
      .filter(phrase => phrase.Score > 0.8) // High confidence only
      .map(phrase => phrase.Text)
      .slice(0, 20); // Top 20 phrases

    console.log(`✅ Extracted ${phrases.length} key phrases from text`);

    return {
      enabled: true,
      phrases,
      count: phrases.length
    };
  } catch (error) {
    console.error('❌ Comprehend key phrases error:', error);
    return { enabled: false, error: error.message, phrases: [] };
  }
}

/**
 * Analyze sentiment of text using AWS Comprehend
 * @param {String} text - Text to analyze
 * @returns {Promise<Object>} Sentiment analysis result
 */
export async function analyzeSentiment(text) {
  if (!comprehendClient || process.env.ENABLE_AWS_COMPREHEND !== 'true') {
    return { enabled: false };
  }

  try {
    const truncatedText = text.substring(0, 4900);

    const command = new DetectSentimentCommand({
      Text: truncatedText,
      LanguageCode: 'en'
    });

    const response = await comprehendClient.send(command);

    console.log(`✅ Sentiment analysis: ${response.Sentiment}`);

    return {
      enabled: true,
      sentiment: response.Sentiment,
      scores: response.SentimentScore
    };
  } catch (error) {
    console.error('❌ Comprehend sentiment error:', error);
    return { enabled: false, error: error.message };
  }
}

/**
 * Check if AWS services are available
 * @returns {Object} Status of AWS services
 */
export function getAWSStatus() {
  return {
    s3Enabled: process.env.ENABLE_AWS_S3 === 'true' && s3Client !== null,
    comprehendEnabled: process.env.ENABLE_AWS_COMPREHEND === 'true' && comprehendClient !== null,
    region: process.env.AWS_REGION || 'us-east-1',
    configured: AWS_ENABLED
  };
}
