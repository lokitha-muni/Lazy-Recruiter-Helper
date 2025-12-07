# 🔒 Security Guide

## Overview

This document outlines security best practices for the Lazy Recruiter Helper application.

---

## 🚨 Critical: Never Commit Secrets!

### Files That Must NEVER Be Committed

❌ **Environment Files:**
- `backend/.env`
- `backend/.env.local`
- `backend/.env.production`
- Any file ending in `.env`

❌ **Credentials:**
- AWS credentials files
- API key files
- Any file with "secret", "key", or "credentials" in the name

❌ **Dependencies:**
- `node_modules/`
- `package-lock.json` (optional, but can cause conflicts)

### ✅ What's Safe to Commit

✅ **Source Code:**
- All `.js`, `.jsx`, `.css` files
- Configuration files (without secrets)

✅ **Templates:**
- `.env.example` (with placeholder values ONLY)

✅ **Documentation:**
- All `.md` files

✅ **Project Settings:**
- `.kiro/` folder (IDE settings, no secrets)

---

## 🛡️ Security Checklist

### Before Pushing to GitHub

- [ ] Run `prepare-for-github.bat` script
- [ ] Verify `.env` is in `.gitignore`
- [ ] Check `git status` shows no `.env` files
- [ ] Confirm `.env.example` has placeholders only
- [ ] Review all files being committed
- [ ] No API keys in code
- [ ] No AWS credentials in code
- [ ] No hardcoded secrets

### After Pushing to GitHub

- [ ] Check GitHub repo for exposed secrets
- [ ] Verify `.env` files not visible
- [ ] Confirm no API keys in commit history
- [ ] Review public files

---

## 🔑 API Key Management

### OpenAI API Key

**Storage:**
- Store in `backend/.env` only
- Never hardcode in source files
- Use environment variables

**Rotation:**
- Rotate every 90 days
- Rotate immediately if exposed
- Generate new key at: https://platform.openai.com/api-keys

**If Exposed:**
1. Immediately revoke key in OpenAI dashboard
2. Generate new key
3. Update `backend/.env`
4. Restart application
5. Review usage logs for unauthorized access

### AWS Credentials

**Storage:**
- Store in `backend/.env` only
- Never commit to Git
- Use IAM users, not root credentials

**Best Practices:**
- Use least privilege principle
- Enable MFA on AWS account
- Rotate access keys every 90 days
- Monitor CloudTrail for suspicious activity

**If Exposed:**
1. Immediately deactivate keys in IAM console
2. Generate new access keys
3. Update `backend/.env`
4. Review CloudTrail logs
5. Check for unauthorized resource creation
6. Consider rotating all credentials

---

## 🔐 Environment Variables

### Development (.env)

```env
# OpenAI Configuration
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx  # Real key

# AWS Configuration
AWS_ACCESS_KEY_ID=AKIAxxxxxxxxxxxxx   # Real key
AWS_SECRET_ACCESS_KEY=xxxxxxxxxxxxxxx # Real secret
```

**Security:**
- File is in `.gitignore`
- Never commit this file
- Keep local only

### Template (.env.example)

```env
# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here  # Placeholder

# AWS Configuration
AWS_ACCESS_KEY_ID=your_aws_access_key_here      # Placeholder
AWS_SECRET_ACCESS_KEY=your_aws_secret_key_here  # Placeholder
```

**Security:**
- Safe to commit
- Contains placeholders only
- No real values

---

## 🚪 Access Control

### Application Level

**File Uploads:**
- Max size: 5MB
- Allowed types: PDF, TXT only
- Validate file type server-side
- Scan for malware (if production)

**API Endpoints:**
- Rate limiting (if production)
- Input validation
- Error handling (don't expose internals)

### AWS Level

**S3 Bucket:**
- Block all public access
- Enable encryption at rest (AES-256)
- Enable versioning (optional)
- Use bucket policies for access control

**IAM User:**
- Least privilege permissions
- No root account usage
- MFA enabled
- Regular key rotation

---

## 🔍 Monitoring & Auditing

### Application Logs

**What to Log:**
- API requests (without sensitive data)
- Errors and exceptions
- File uploads (metadata only)
- Authentication attempts

**What NOT to Log:**
- API keys
- Passwords
- AWS credentials
- Full file contents
- Personal information

### AWS CloudTrail

**Enable for:**
- S3 bucket access
- IAM changes
- API calls
- Resource creation/deletion

**Review regularly for:**
- Unauthorized access
- Unusual activity patterns
- Failed authentication attempts
- Resource modifications

---

## 🚨 Incident Response

### If Secrets Are Exposed

**Immediate Actions:**
1. **Revoke compromised credentials**
   - OpenAI: Delete API key
   - AWS: Deactivate access keys

2. **Generate new credentials**
   - Create new API keys
   - Update `.env` file
   - Restart application

3. **Assess damage**
   - Check usage logs
   - Review unauthorized access
   - Identify affected resources

4. **Clean up**
   - Remove secrets from Git history (if committed)
   - Update all environments
   - Notify team members

### Git History Cleanup

If secrets were committed:

```bash
# WARNING: This rewrites history!
# Coordinate with team before running

# Remove file from all commits
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch backend/.env" \
  --prune-empty --tag-name-filter cat -- --all

# Force push (dangerous!)
git push origin --force --all
```

**Better approach:** Delete repository and recreate with clean history.

---

## 🛠️ Security Tools

### Recommended Tools

**Secret Scanning:**
- GitHub Secret Scanning (automatic)
- GitGuardian
- TruffleHog

**Dependency Scanning:**
- npm audit
- Snyk
- Dependabot

**Code Analysis:**
- ESLint with security plugins
- SonarQube
- CodeQL

### Running Security Checks

```bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Check for secrets (manual)
git log -p | grep -i "api_key\|secret\|password"
```

---

## 📋 Security Best Practices

### Development

1. **Never hardcode secrets**
   - Use environment variables
   - Use configuration files (not committed)

2. **Validate all inputs**
   - File types
   - File sizes
   - User input

3. **Handle errors securely**
   - Don't expose stack traces
   - Log errors server-side
   - Show generic messages to users

4. **Use HTTPS in production**
   - Encrypt data in transit
   - Use SSL/TLS certificates

### Deployment

1. **Use environment variables**
   - Set via hosting platform
   - Never commit production secrets

2. **Enable security headers**
   - CORS configuration
   - Content Security Policy
   - X-Frame-Options

3. **Regular updates**
   - Update dependencies
   - Patch security vulnerabilities
   - Monitor security advisories

### AWS

1. **Principle of least privilege**
   - Minimal IAM permissions
   - Separate users for different purposes

2. **Enable encryption**
   - S3 encryption at rest
   - SSL/TLS in transit

3. **Monitor and audit**
   - CloudTrail logging
   - CloudWatch alarms
   - Regular security reviews

---

## ✅ Security Verification

### Pre-Deployment Checklist

- [ ] All secrets in environment variables
- [ ] `.gitignore` configured correctly
- [ ] No secrets in Git history
- [ ] Input validation implemented
- [ ] Error handling secure
- [ ] HTTPS enabled (production)
- [ ] AWS encryption enabled
- [ ] IAM permissions minimal
- [ ] Monitoring configured
- [ ] Backup strategy in place

### Regular Security Audits

**Monthly:**
- [ ] Review access logs
- [ ] Check for failed login attempts
- [ ] Verify no exposed secrets
- [ ] Update dependencies

**Quarterly:**
- [ ] Rotate API keys
- [ ] Rotate AWS credentials
- [ ] Security vulnerability scan
- [ ] Review IAM permissions
- [ ] Audit CloudTrail logs

**Annually:**
- [ ] Full security audit
- [ ] Penetration testing
- [ ] Compliance review
- [ ] Disaster recovery test

---

## 📞 Reporting Security Issues

If you discover a security vulnerability:

1. **Do NOT** open a public GitHub issue
2. Email: [your-security-email@example.com]
3. Include:
   - Description of vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

We will respond within 48 hours.

---

## 📚 Additional Resources

- **OWASP Top 10:** https://owasp.org/www-project-top-ten/
- **AWS Security Best Practices:** https://aws.amazon.com/security/best-practices/
- **Node.js Security Checklist:** https://nodejs.org/en/docs/guides/security/
- **GitHub Security:** https://docs.github.com/en/code-security

---

## ✨ Summary

**Key Takeaways:**
1. ❌ Never commit `.env` files
2. ✅ Use `.env.example` with placeholders
3. 🔑 Rotate credentials regularly
4. 🔍 Monitor for suspicious activity
5. 🚨 Have incident response plan

**Remember:** Security is everyone's responsibility!

---

**Stay secure! 🔒**
