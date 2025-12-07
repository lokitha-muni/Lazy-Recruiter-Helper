import pdfParse from 'pdf-parse';

/**
 * Parse resume file and extract text content
 * @param {Object} file - Multer file object
 * @returns {Object} Parsed resume data
 */
export async function parseResume(file) {
  let text = '';

  try {
    // Handle PDF files
    if (file.mimetype === 'application/pdf') {
      const pdfData = await pdfParse(file.buffer);
      text = pdfData.text;
    } 
    // Handle text files
    else if (file.mimetype === 'text/plain') {
      text = file.buffer.toString('utf-8');
    }

    // Extract basic information using simple patterns
    const resumeData = {
      rawText: text,
      name: extractName(text),
      email: extractEmail(text),
      phone: extractPhone(text),
      skills: extractSkills(text),
      experience: extractExperience(text),
      education: extractEducation(text)
    };

    return resumeData;
  } catch (error) {
    console.error('Resume parsing error:', error);
    throw new Error('Failed to parse resume file');
  }
}

/**
 * Extract name from resume text (simple heuristic)
 */
function extractName(text) {
  const lines = text.split('\n').filter(line => line.trim());
  // Assume name is in the first few lines
  for (let i = 0; i < Math.min(3, lines.length); i++) {
    const line = lines[i].trim();
    // Look for a line with 2-4 words, likely a name
    const words = line.split(/\s+/);
    if (words.length >= 2 && words.length <= 4 && line.length < 50) {
      return line;
    }
  }
  return null;
}

/**
 * Extract email from resume text
 */
function extractEmail(text) {
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  const match = text.match(emailRegex);
  return match ? match[0] : null;
}

/**
 * Extract phone number from resume text
 */
function extractPhone(text) {
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
  const match = text.match(phoneRegex);
  return match ? match[0] : null;
}

/**
 * Extract skills from resume text
 */
function extractSkills(text) {
  const skillKeywords = [
    'JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'Angular', 'Vue',
    'SQL', 'MongoDB', 'PostgreSQL', 'AWS', 'Azure', 'Docker', 'Kubernetes',
    'Git', 'Agile', 'Scrum', 'REST', 'API', 'HTML', 'CSS', 'TypeScript',
    'Machine Learning', 'AI', 'Data Analysis', 'Leadership', 'Communication'
  ];

  const foundSkills = [];
  const lowerText = text.toLowerCase();

  skillKeywords.forEach(skill => {
    if (lowerText.includes(skill.toLowerCase())) {
      foundSkills.push(skill);
    }
  });

  return foundSkills;
}

/**
 * Extract experience information
 */
function extractExperience(text) {
  // Look for years of experience
  const yearsRegex = /(\d+)\+?\s*(years?|yrs?)\s*(of)?\s*(experience|exp)/i;
  const match = text.match(yearsRegex);
  
  return {
    years: match ? parseInt(match[1]) : null,
    description: text.substring(0, 500) // First 500 chars as summary
  };
}

/**
 * Extract education information
 */
function extractEducation(text) {
  const degrees = ['PhD', 'Ph.D', 'Master', 'Bachelor', 'MBA', 'BS', 'BA', 'MS', 'MA'];
  const foundDegrees = [];

  degrees.forEach(degree => {
    if (text.toLowerCase().includes(degree.toLowerCase())) {
      foundDegrees.push(degree);
    }
  });

  return foundDegrees;
}
