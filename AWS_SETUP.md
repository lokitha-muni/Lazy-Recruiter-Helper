# 🚀 AWS Integration Guide

## Overview

Lazy Recruiter Helper integrates with AWS services to provide enhanced features:

- **AWS S3**: Secure resume storage with encryption
- **AWS Comprehend**: AI-powered text analysis for better skill extraction

**Note:** AWS integration is **optional**. The app works perfectly without it!

---

## 🎯 Benefits of AWS Integration

### AWS S3 (Simple Storage Service)
- **Secure Storage**: Resumes encrypted at rest (AES-256)
- **Scalability**: Handle unlimited resume uploads
- **Durability**: 99.999999999% durability
- **Compliance**: Meet data retention requirements
- **Cost**: ~$0.023 per GB/month (very affordable)

### AWS Comprehend
- **Enhanced Skill Extraction**: AI detects skills not in predefined list
- **Key Phrase Detection**: Identifies important resume content
- **Better Matching**: More accurate candidate analysis
- **Cost**: ~$0.0001 per 100 characters (extremely cheap)

---

## 📋 Prerequisites

1. **AWS Account** (free tier available)
2. **AWS Access Keys** (IAM user credentials)
3. **S3 Bucket** (for resume storage)
4. **Comprehend Access** (enabled by default)

---

## 🔧 Setup Instructions

### Step 1: Create AWS Account

1. Go to https://aws.amazon.com/
2. Click "Create an AWS Account"
3. Follow the registration process
4. Verify your email and payment method

**Free Tier Benefits:**
- S3: 5 GB storage free for 12 months
- Comprehend: 50,000 units free per month for 12 months

### Step 2: Create IAM User

**Why IAM?** Never use root credentials. IAM provides secure, limited access.

1. **Go to IAM Console:**
   - https://console.aws.amazon.com/iam/

2. **Create User:**
   - Click "Users" → "Add users"
   - Username: `lazy-recruiter-app`
   - Access type: ✅ Programmatic access
   - Click "Next: Permissions"

3. **Attach Policies:**
   - Click "Attach existing policies directly"
   - Search and select:
     - ✅ `AmazonS3FullAccess` (for resume storage)
     - ✅ `ComprehendFullAccess` (for text analysis)
   - Click "Next: Tags" → "Next: Review" → "Create user"

4. **Save Credentials:**
   - ⚠️ **IMPORTANT**: Copy and save:
     - Access Key ID
     - Secret Access Key
   - You won't see the secret key again!

### Step 3: Create S3 Bucket

1. **Go to S3 Console:**
   - https://s3.console.aws.amazon.com/

2. **Create Bucket:**
   - Click "Create bucket"
   - Bucket name: `lazy-recruiter-resumes-[your-unique-id]`
     - Example: `lazy-recruiter-resumes-prod-2024`
     - Must be globally unique
   - Region: Choose closest to you (e.g., `us-east-1`)

3. **Configure Settings:**
   - ✅ Block all public access (keep resumes private)
   - ✅ Enable versioning (optional, for backup)
   - ✅ Enable default encryption (AES-256)
   - Click "Create bucket"

4. **Note Your Bucket Name** for configuration

### Step 4: Configure Application

1. **Open `backend/.env` file**

2. **Add AWS Configuration:**
```env
# AWS Configuration
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_S3_BUCKET_NAME=lazy-recruiter-resumes-prod-2024

# Enable AWS Features
ENABLE_AWS_S3=true
ENABLE_AWS_COMPREHEND=true
```

3. **Replace with your actual values:**
   - `AWS_REGION`: Your chosen region
   - `AWS_ACCESS_KEY_ID`: From IAM user creation
   - `AWS_SECRET_ACCESS_KEY`: From IAM user creation
   - `AWS_S3_BUCKET_NAME`: Your bucket name

4. **Save the file**

### Step 5: Install AWS Dependencies

```bash
cd backend
npm install
```

This installs:
- `@aws-sdk/client-s3` - S3 operations
- `@aws-sdk/client-comprehend` - Text analysis
- `@aws-sdk/lib-storage` - Multipart uploads

### Step 6: Restart Application

```bash
# Stop current process (Ctrl+C)
npm start
```

Look for confirmation:
```
✅ AWS services initialized
🚀 Server running on port 3001
```

---

## ✅ Verify AWS Integration

### Check AWS Status

**API Endpoint:**
```bash
curl http://localhost:3001/api/analysis/status/aws
```

**Expected Response:**
```json
{
  "s3Enabled": true,
  "comprehendEnabled": true,
  "region": "us-east-1",
  "configured": true
}
```

### Test Resume Upload

1. Upload a resume through the app
2. Check backend logs for:
   ```
   ✅ Resume uploaded to S3: resumes/1234567890-abc123-resume.pdf
   ✅ Extracted 15 key phrases from text
   ```

3. Verify in S3 Console:
   - Go to your bucket
   - See uploaded resume files

---

## 💰 Cost Estimation

### S3 Storage Costs

**Pricing (us-east-1):**
- Storage: $0.023 per GB/month
- PUT requests: $0.005 per 1,000 requests
- GET requests: $0.0004 per 1,000 requests

**Example Usage:**
- 1,000 resumes/month (avg 500 KB each)
- Storage: 500 MB = **$0.01/month**
- Uploads: 1,000 PUTs = **$0.005/month**
- **Total: ~$0.02/month** (negligible!)

### Comprehend Costs

**Pricing:**
- $0.0001 per 100 characters
- Average resume: 5,000 characters = $0.005

**Example Usage:**
- 1,000 resumes/month
- **Total: ~$5/month**

### Combined Monthly Cost

- **Light usage** (100 resumes): ~$0.50/month
- **Medium usage** (1,000 resumes): ~$5/month
- **Heavy usage** (10,000 resumes): ~$50/month

**Free Tier:** First 12 months mostly free!

---

## 🔒 Security Best Practices

### ✅ DO:

1. **Use IAM Users** (not root account)
2. **Enable MFA** on AWS account
3. **Rotate Access Keys** regularly (every 90 days)
4. **Use Environment Variables** for credentials
5. **Enable S3 Encryption** (AES-256)
6. **Block Public Access** on S3 bucket
7. **Monitor AWS CloudTrail** for audit logs
8. **Set up Billing Alerts** to avoid surprises

### ❌ DON'T:

1. **Never commit `.env` file** to Git
2. **Never share access keys** publicly
3. **Never use root credentials** in app
4. **Never make S3 bucket public**
5. **Never hardcode credentials** in code

---

## 🔧 Troubleshooting

### "AWS services not initialized"

**Cause:** Missing or invalid credentials

**Solution:**
1. Check `backend/.env` has correct values
2. Verify IAM user has required permissions
3. Ensure access keys are active in IAM console

### "Access Denied" errors

**Cause:** Insufficient IAM permissions

**Solution:**
1. Go to IAM Console
2. Find your user
3. Verify policies attached:
   - `AmazonS3FullAccess`
   - `ComprehendFullAccess`

### "Bucket does not exist"

**Cause:** Incorrect bucket name or region

**Solution:**
1. Verify bucket name in S3 console
2. Check bucket region matches `AWS_REGION` in `.env`
3. Ensure bucket name is exact (case-sensitive)

### "Rate limit exceeded"

**Cause:** Too many requests to AWS

**Solution:**
1. Implement request throttling
2. Use AWS SDK retry logic (built-in)
3. Consider caching results

---

## 🎯 Feature Flags

Control AWS features independently:

```env
# Enable/disable S3 storage
ENABLE_AWS_S3=true

# Enable/disable Comprehend analysis
ENABLE_AWS_COMPREHEND=true
```

**Use Cases:**
- Development: Disable AWS to save costs
- Production: Enable all features
- Testing: Enable S3 only, disable Comprehend

---

## 📊 Monitoring & Logs

### Application Logs

Watch for AWS activity:
```bash
# Backend logs show:
✅ AWS services initialized
✅ Resume uploaded to S3: resumes/...
✅ Extracted 15 key phrases from text
```

### AWS CloudWatch

Monitor AWS usage:
1. Go to CloudWatch Console
2. View metrics for:
   - S3 bucket requests
   - Comprehend API calls
   - Error rates

### Cost Monitoring

Track spending:
1. Go to AWS Billing Dashboard
2. Set up billing alerts
3. Monitor daily costs

---

## 🚀 Advanced Configuration

### S3 Lifecycle Policies

Auto-delete old resumes:

1. Go to S3 bucket → Management → Lifecycle rules
2. Create rule:
   - Name: "Delete old resumes"
   - Scope: All objects
   - Action: Expire current versions after 90 days
3. Save rule

**Benefit:** Automatic cleanup, reduced costs

### S3 Versioning

Keep resume history:

1. Go to S3 bucket → Properties
2. Enable versioning
3. Access previous versions if needed

**Benefit:** Recover accidentally deleted files

### Cross-Region Replication

Backup to another region:

1. Create second bucket in different region
2. Enable replication
3. Automatic backup of all uploads

**Benefit:** Disaster recovery, compliance

---

## 🔄 Disabling AWS Integration

To run without AWS:

1. **Edit `backend/.env`:**
```env
ENABLE_AWS_S3=false
ENABLE_AWS_COMPREHEND=false
```

2. **Restart application**

3. **App continues working** with local processing only

**No AWS account needed!**

---

## 📚 Additional Resources

- **AWS Free Tier:** https://aws.amazon.com/free/
- **S3 Documentation:** https://docs.aws.amazon.com/s3/
- **Comprehend Documentation:** https://docs.aws.amazon.com/comprehend/
- **IAM Best Practices:** https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- **AWS Pricing Calculator:** https://calculator.aws/

---

## ✨ Summary

**AWS integration adds:**
- ✅ Secure resume storage (S3)
- ✅ Enhanced skill extraction (Comprehend)
- ✅ Scalable architecture
- ✅ Enterprise-ready features

**Cost:** ~$5/month for 1,000 resumes

**Setup time:** 15-20 minutes

**Optional:** App works great without AWS!

---

**Ready to enable AWS?** Follow the setup steps above! 🚀
