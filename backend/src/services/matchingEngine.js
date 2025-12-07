import OpenAI from 'openai';

// Initialize OpenAI client (only if API key is provided)
let openai = null;
if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
  try {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  } catch (error) {
    console.warn('OpenAI initialization failed, using fallback analysis');
  }
}

/**
 * Analyze match between resume and job description using AI
 * @param {Object} resumeData - Parsed resume data
 * @param {String} jobDescription - Job description text
 * @returns {Object} Analysis results
 */
export async function analyzeMatch(resumeData, jobDescription) {
  try {
    // If OpenAI client is not initialized, use fallback logic
    if (!openai) {
      console.log('Using fallback analysis (OpenAI not configured)');
      return fallbackAnalysis(resumeData, jobDescription);
    }

    // Create a prompt for GPT to analyze the match
    const prompt = `You are an expert recruiter. Analyze the following resume against the job description and provide a detailed assessment.

RESUME:
Name: ${resumeData.name || 'Not provided'}
Email: ${resumeData.email || 'Not provided'}
Skills: ${resumeData.skills.join(', ') || 'Not provided'}
Education: ${resumeData.education.join(', ') || 'Not provided'}
Experience: ${resumeData.experience.years ? resumeData.experience.years + ' years' : 'Not specified'}

Full Resume Text:
${resumeData.rawText.substring(0, 2000)}

JOB DESCRIPTION:
${jobDescription}

Please provide a JSON response with the following structure:
{
  "fitScore": <number 0-100>,
  "summary": "<brief 2-3 sentence candidate summary>",
  "matchingSkills": ["skill1", "skill2", ...],
  "missingSkills": ["skill1", "skill2", ...],
  "strengths": ["strength1", "strength2", ...],
  "recommendation": "<STRONG_FIT | GOOD_FIT | MODERATE_FIT | WEAK_FIT>",
  "reasoning": "<explanation of the recommendation>",
  "improvements": ["improvement1", "improvement2", "improvement3", ...]
}

For improvements, provide 3-5 specific, actionable suggestions on how the candidate can improve their resume to better match this job description and increase their fit score.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { 
          role: "system", 
          content: "You are an expert recruiter who analyzes resumes. Always respond with valid JSON only." 
        },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    const responseText = completion.choices[0].message.content.trim();
    
    // Parse JSON response
    let analysis;
    try {
      // Remove markdown code blocks if present
      const jsonText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      analysis = JSON.parse(jsonText);
    } catch (parseError) {
      console.error('Failed to parse AI response:', responseText);
      return fallbackAnalysis(resumeData, jobDescription);
    }

    return analysis;
  } catch (error) {
    console.error('OpenAI API error:', error);
    // Fallback to rule-based analysis if AI fails
    return fallbackAnalysis(resumeData, jobDescription);
  }
}

/**
 * Fallback analysis using rule-based logic (when AI is unavailable)
 */
function fallbackAnalysis(resumeData, jobDescription) {
  const jdLower = jobDescription.toLowerCase();
  const resumeSkills = resumeData.skills.map(s => s.toLowerCase());
  
  // Extract required skills from job description
  const commonSkills = [
    'javascript', 'python', 'java', 'react', 'node', 'sql', 'aws', 
    'docker', 'kubernetes', 'git', 'agile', 'api', 'html', 'css'
  ];
  
  const requiredSkills = commonSkills.filter(skill => jdLower.includes(skill));
  const matchingSkills = resumeSkills.filter(skill => 
    requiredSkills.some(req => skill.includes(req) || req.includes(skill))
  );
  const missingSkills = requiredSkills.filter(skill => 
    !resumeSkills.some(rs => rs.includes(skill) || skill.includes(rs))
  );

  // Calculate fit score
  const skillMatchRate = requiredSkills.length > 0 
    ? (matchingSkills.length / requiredSkills.length) * 100 
    : 50;
  
  const experienceBonus = resumeData.experience.years 
    ? Math.min(resumeData.experience.years * 5, 20) 
    : 0;
  
  const educationBonus = resumeData.education.length > 0 ? 10 : 0;
  
  const fitScore = Math.min(
    Math.round(skillMatchRate * 0.7 + experienceBonus + educationBonus),
    100
  );

  // Determine recommendation
  let recommendation, reasoning;
  if (fitScore >= 80) {
    recommendation = 'STRONG_FIT';
    reasoning = 'Candidate has excellent skill match and qualifications for this role.';
  } else if (fitScore >= 60) {
    recommendation = 'GOOD_FIT';
    reasoning = 'Candidate has good qualifications with some skill gaps that can be addressed.';
  } else if (fitScore >= 40) {
    recommendation = 'MODERATE_FIT';
    reasoning = 'Candidate shows potential but has several missing skills or experience gaps.';
  } else {
    recommendation = 'WEAK_FIT';
    reasoning = 'Candidate does not meet most of the key requirements for this position.';
  }

  // Generate improvement suggestions
  const improvements = [];
  
  if (missingSkills.length > 0) {
    improvements.push(`Add ${missingSkills.slice(0, 2).join(' and ')} to your skill set - these are key requirements for this role`);
  }
  
  if (fitScore < 80) {
    improvements.push('Highlight specific projects or achievements that demonstrate your technical expertise');
  }
  
  if (!resumeData.experience.years || resumeData.experience.years < 3) {
    improvements.push('Emphasize relevant experience and quantify your accomplishments with metrics');
  }
  
  if (missingSkills.length > 2) {
    improvements.push(`Consider taking courses or certifications in ${missingSkills[0]} to strengthen your profile`);
  }
  
  improvements.push('Tailor your resume summary to directly address the key requirements mentioned in the job description');
  
  if (resumeData.skills.length < 8) {
    improvements.push('Expand your skills section to include related technologies and methodologies');
  }

  return {
    fitScore,
    summary: `${resumeData.name || 'Candidate'} has ${resumeData.experience.years || 'unspecified'} years of experience with skills in ${resumeSkills.slice(0, 5).join(', ')}.`,
    matchingSkills: matchingSkills.map(s => s.charAt(0).toUpperCase() + s.slice(1)),
    missingSkills: missingSkills.map(s => s.charAt(0).toUpperCase() + s.slice(1)),
    strengths: [
      resumeData.skills.length > 5 ? 'Diverse skill set' : 'Focused expertise',
      resumeData.education.length > 0 ? 'Strong educational background' : 'Practical experience',
      matchingSkills.length > 0 ? 'Relevant technical skills' : 'Transferable skills'
    ],
    recommendation,
    reasoning,
    improvements: improvements.slice(0, 5) // Return top 5 improvements
  };
}
