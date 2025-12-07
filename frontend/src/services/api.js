import axios from 'axios';

const API_BASE_URL = '/api';

/**
 * Analyze a resume against a job description
 * @param {File} resumeFile - Resume file (PDF or text)
 * @param {string} jobDescription - Job description text
 * @returns {Promise<Object>} Analysis results
 */
export async function analyzeResume(resumeFile, jobDescription) {
  try {
    const formData = new FormData();
    formData.append('resume', resumeFile);
    formData.append('jobDescription', jobDescription);

    const response = await axios.post(`${API_BASE_URL}/analysis/analyze`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });

    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(
      error.response?.data?.message || 
      error.response?.data?.error || 
      'Failed to analyze resume'
    );
  }
}

/**
 * Get recent analyses
 * @returns {Promise<Array>} List of recent analyses
 */
export async function getRecentAnalyses() {
  try {
    const response = await axios.get(`${API_BASE_URL}/analysis/recent`);
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error('Failed to fetch recent analyses');
  }
}

/**
 * Get a specific analysis by ID
 * @param {string} id - Analysis ID
 * @returns {Promise<Object>} Analysis data
 */
export async function getAnalysisById(id) {
  try {
    const response = await axios.get(`${API_BASE_URL}/analysis/${id}`);
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error('Failed to fetch analysis');
  }
}

/**
 * Analyze multiple resumes against a job description
 * @param {Array<File>} resumeFiles - Array of resume files (PDF or text)
 * @param {string} jobDescription - Job description text
 * @returns {Promise<Object>} Batch analysis results
 */
export async function analyzeBatchResumes(resumeFiles, jobDescription) {
  try {
    const formData = new FormData();
    
    // Append all resume files
    resumeFiles.forEach(file => {
      formData.append('resumes', file);
    });
    
    formData.append('jobDescription', jobDescription);

    const response = await axios.post(`${API_BASE_URL}/analysis/batch`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });

    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error(
      error.response?.data?.message || 
      error.response?.data?.error || 
      'Failed to analyze resumes'
    );
  }
}
