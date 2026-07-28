
const SAMPLE_RESUME = `ALEX JOHNSON
San Francisco, CA | alex.johnson@email.com | (555) 987-6543
linkedin.com/in/alexjohnson | github.com/alexjohnson

SUMMARY
Results-driven Full Stack Software Engineer with 5+ years of experience designing and building scalable web applications. Passionate about delivering exceptional user experiences and writing clean, maintainable code. Proven ability to lead cross-functional teams and drive technical initiatives from concept to deployment.

WORK EXPERIENCE

Senior Software Engineer - TechCorp Inc., San Francisco, CA
January 2022  Present
• Led the architecture and development of a microservices platform that increased system uptime by 99.9% and reduced deployment time by 40%
• Mentored a team of 4 junior developers, conducting weekly code reviews and improving team velocity by 25%
• Implemented a CI/CD pipeline using GitHub Actions and Docker, reducing release cycles from 2 weeks to 2 days
• Optimized database queries using PostgreSQL indexing and caching strategies, improving API response times by 60%
• Collaborated with product managers and UX designers to translate requirements into scalable technical solutions

Software Engineer - InnovateLab, Oakland, CA
June 2019  December 2021
• Built and maintained 12+ RESTful APIs using Node.js and Express, serving 50,000+ daily active users
• Developed responsive React front-end components, achieving a 95% Lighthouse performance score
• Reduced cloud infrastructure costs by 30% through serverless architecture migration to AWS Lambda
• Integrated third-party payment systems (Stripe, PayPal) processing $2M+ in annual transactions
• Participated in agile ceremonies and contributed to sprint planning, retrospectives, and backlog grooming

Junior Software Developer - StartupXYZ, Berkeley, CA
August 2017  May 2019
• Developed full-stack features using React and Python Django for the company's SaaS platform
• Wrote unit and integration tests with 85% code coverage using Jest and Pytest
• Reduced page load times by 45% through code splitting and lazy loading optimizations
• Collaborated in a team of 8 engineers following agile/scrum methodology

EDUCATION

Bachelor of Science in Computer Science — University of California, Berkeley
Graduated: May 2017 | GPA: 3.7/4.0
Relevant Coursework: Data Structures, Algorithms, Software Engineering, Machine Learning, Database Systems

TECHNICAL SKILLS
Languages: JavaScript, TypeScript, Python, Java, SQL, HTML, CSS
Frameworks: React, Next.js, Node.js, Express, Django, Flask
Databases: PostgreSQL, MongoDB, Redis, MySQL
Cloud & DevOps: AWS (EC2, S3, Lambda, RDS), Docker, Kubernetes, GitHub Actions, CI/CD
Tools: Git, Jira, Figma, VS Code, Postman, Webpack

CERTIFICATIONS
• AWS Certified Solutions Architect – Associate (2023)
• Google Professional Cloud Developer (2022)

PROJECTS
Open Source Contribution — React Component Library
• Created a reusable UI component library with 2,000+ GitHub stars and 50+ contributors
• Published as an NPM package with comprehensive documentation and Storybook demos`;

//  Keyword Databases 
const TECH_KEYWORDS = [
  'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'go', 'rust', 'ruby', 'swift',
  'react', 'angular', 'vue', 'next.js', 'node.js', 'express', 'django', 'flask', 'spring',
  'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'ci/cd', 'devops', 'git',
  'sql', 'postgresql', 'mongodb', 'redis', 'mysql', 'graphql', 'rest', 'api',
  'html', 'css', 'sass', 'tailwind', 'webpack', 'vite',
  'machine learning', 'deep learning', 'ai', 'data science', 'tensorflow', 'pytorch',
  'agile', 'scrum', 'jira', 'figma', 'microservices', 'serverless',
  'testing', 'jest', 'cypress', 'selenium', 'unit test', 'integration test',
  'linux', 'nginx', 'terraform', 'ansible', 'jenkins', 'github actions'
];

const ACTION_VERBS = [
  'achieved', 'accelerated', 'accomplished', 'administered', 'advanced', 'analyzed',
  'architected', 'automated', 'boosted', 'built', 'championed', 'collaborated',
  'configured', 'consolidated', 'contributed', 'coordinated', 'created', 'customized',
  'decreased', 'delivered', 'deployed', 'designed', 'developed', 'directed',
  'drove', 'eliminated', 'enabled', 'engineered', 'enhanced', 'established',
  'exceeded', 'executed', 'expanded', 'expedited', 'facilitated', 'formulated',
  'generated', 'grew', 'headed', 'identified', 'implemented', 'improved',
  'increased', 'influenced', 'initiated', 'innovated', 'integrated', 'introduced',
  'launched', 'led', 'leveraged', 'managed', 'maximized', 'mentored',
  'migrated', 'modernized', 'monitored', 'negotiated', 'optimized', 'orchestrated',
  'organized', 'oversaw', 'partnered', 'performed', 'pioneered', 'planned',
  'presented', 'prioritized', 'produced', 'programmed', 'proposed', 'published',
  'rebuilt', 'recommended', 'redesigned', 'reduced', 'refactored', 'reformed',
  'resolved', 'restructured', 'revamped', 'scaled', 'secured', 'simplified',
  'spearheaded', 'standardized', 'streamlined', 'strengthened', 'supervised',
  'supported', 'surpassed', 'tested', 'trained', 'transformed', 'troubleshot',
  'unified', 'upgraded', 'utilized', 'validated', 'wrote'
];

const SUGGESTED_KEYWORDS = [
  'leadership', 'communication', 'problem-solving', 'teamwork', 'analytical',
  'project management', 'cross-functional', 'stakeholder', 'budget', 'deadline',
  'scalable', 'performance', 'security', 'compliance', 'documentation',
  'customer', 'revenue', 'growth', 'strategy', 'innovation',
  'certification', 'training', 'mentoring', 'presentation', 'research'
];

const SECTION_HEADERS = [
  'summary', 'objective', 'profile', 'about',
  'experience', 'work experience', 'employment', 'professional experience', 'work history',
  'education', 'academic', 'qualifications',
  'skills', 'technical skills', 'competencies', 'proficiencies', 'technologies',
  'projects', 'portfolio', 'personal projects',
  'certifications', 'certificates', 'licenses',
  'awards', 'honors', 'achievements',
  'volunteer', 'community', 'extracurricular',
  'publications', 'research', 'papers',
  'references', 'interests', 'hobbies', 'languages'
];

//  State 
let currentFile = null;
let resumeText = '';
let analysisResult = null;

//  DOM References 
const tabUpload = document.getElementById('tab-upload');
const tabPaste = document.getElementById('tab-paste');
const dropZone = document.getElementById('drop-zone');
const pasteZone = document.getElementById('paste-zone');
const fileInput = document.getElementById('file-input');
const browseTrigger = document.getElementById('browse-trigger');
const fileInfo = document.getElementById('file-info');
const fileName = document.getElementById('file-name');
const fileSize = document.getElementById('file-size');
const fileRemove = document.getElementById('file-remove');
const pasteTextarea = document.getElementById('paste-textarea');
const charCount = document.getElementById('char-count');
const sampleBtn = document.getElementById('sample-btn');
const analyzeBtn = document.getElementById('analyze-btn');
const resultsSection = document.getElementById('results');
const heroSection = document.getElementById('hero');
const uploadSection = document.getElementById('upload-section');
const newAnalysisBtn = document.getElementById('new-analysis-btn');
const exportBtn = document.getElementById('export-btn');
const toast = document.getElementById('toast');
const navUpload = document.getElementById('nav-upload');
const navAbout = document.getElementById('nav-about');

// ── Initialize ──
function init() {
  bindEvents();
}

// ── Bind Events ──
function bindEvents() {
  // Tabs
  tabUpload.addEventListener('click', () => switchTab('upload'));
  tabPaste.addEventListener('click', () => switchTab('paste'));

  // Drag & Drop
  dropZone.addEventListener('dragover', handleDragOver);
  dropZone.addEventListener('dragleave', handleDragLeave);
  dropZone.addEventListener('drop', handleDrop);
  dropZone.addEventListener('click', () => fileInput.click());
  browseTrigger.addEventListener('click', (e) => { e.stopPropagation(); fileInput.click(); });
  fileInput.addEventListener('change', handleFileSelect);

  // File remove
  fileRemove.addEventListener('click', removeFile);

  // Paste
  pasteTextarea.addEventListener('input', handlePasteInput);

  // Sample
  sampleBtn.addEventListener('click', loadSampleResume);

  // Analyze
  analyzeBtn.addEventListener('click', runAnalysis);

  // Results actions
  newAnalysisBtn.addEventListener('click', showUpload);
  exportBtn.addEventListener('click', exportReport);

  // Nav
  navUpload.addEventListener('click', (e) => { e.preventDefault(); showUpload(); });
  navAbout.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('💡 Upload a resume or paste text, then hit Analyze!');
  });

  // Logo
  document.getElementById('logo').addEventListener('click', showUpload);
}

// ── Tab Switching ──
function switchTab(tab) {
  if (tab === 'upload') {
    tabUpload.classList.add('active');
    tabPaste.classList.remove('active');
    dropZone.style.display = 'block';
    pasteZone.classList.remove('active');

    if (currentFile) {
      fileInfo.classList.add('visible');
    }
  } else {
    tabPaste.classList.add('active');
    tabUpload.classList.remove('active');
    dropZone.style.display = 'none';
    fileInfo.classList.remove('visible');
    pasteZone.classList.add('active');
  }
  updateAnalyzeBtn();
}

// ── Drag & Drop Handlers ──
function handleDragOver(e) {
  e.preventDefault();
  dropZone.classList.add('drag-over');
}

function handleDragLeave(e) {
  e.preventDefault();
  dropZone.classList.remove('drag-over');
}

function handleDrop(e) {
  e.preventDefault();
  dropZone.classList.remove('drag-over');
  const files = e.dataTransfer.files;
  if (files.length > 0) {
    processFile(files[0]);
  }
}

function handleFileSelect(e) {
  if (e.target.files.length > 0) {
    processFile(e.target.files[0]);
  }
}

// ── File Processing ──
async function processFile(file) {
  const ext = file.name.split('.').pop().toLowerCase();
  if (!['pdf', 'txt'].includes(ext)) {
    showToast('⚠️ Please upload a PDF or TXT file');
    return;
  }

  currentFile = file;
  fileName.textContent = file.name;
  fileSize.textContent = formatFileSize(file.size);
  fileInfo.classList.add('visible');

  if (ext === 'pdf') {
    try {
      resumeText = await extractPDFText(file);
      showToast('✅ PDF loaded successfully');
    } catch (err) {
      showToast('⚠️ Could not read PDF. Try pasting text instead.');
      console.error('PDF extraction error:', err);
      resumeText = '';
    }
  } else {
    resumeText = await file.text();
    showToast('✅ File loaded successfully');
  }

  updateAnalyzeBtn();
}

async function extractPDFText(file) {
  const arrayBuffer = await file.arrayBuffer();

  // Try PDF.js first if available
  if (typeof pdfjsLib !== 'undefined') {
    try {
      if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
        try {
          const workerUrl = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          const blob = new Blob([`importScripts("${workerUrl}");`], { type: 'text/javascript' });
          pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(blob);
        } catch (e) {
          pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        }
      }

      const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
      const pdf = await loadingTask.promise;
      let text = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const pageText = content.items.map(item => item.str).join(' ');
        text += pageText + '\n';
      }
      if (text.trim().length > 10) {
        return text;
      }
    } catch (err) {
      console.warn('PDF.js extraction failed or blocked in file:// context. Attempting fallback parser...', err);
    }
  }

  // Fallback PDF text stream parser (works offline and in file:// without worker restrictions)
  const fallbackText = fallbackExtractPDFText(arrayBuffer);
  if (fallbackText.trim().length > 10) {
    return fallbackText;
  }

  throw new Error('Could not extract readable text from PDF.');
}

function fallbackExtractPDFText(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  const chunkSize = 8192;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }

  const textPieces = [];

  // Match parenthesized text literals in PDF operators e.g. (Text) Tj or [(Text1) (Text2)] TJ
  const tjRegex = /\(([^)]+)\)\s*(?:Tj|TJ|'|")/g;
  let match;
  while ((match = tjRegex.exec(binary)) !== null) {
    if (match[1]) {
      let decoded = match[1]
        .replace(/\\([()])/g, '$1')
        .replace(/\\r/g, ' ')
        .replace(/\\n/g, ' ')
        .replace(/\\t/g, ' ');
      textPieces.push(decoded);
    }
  }

  // If Tj matching extracted less than 30 chars, search inside BT ... ET text blocks
  if (textPieces.join(' ').trim().length < 30) {
    const btBlocks = binary.match(/BT[\s\S]*?ET/g) || [];
    for (const block of btBlocks) {
      const strings = block.match(/\(([^)]+)\)/g) || [];
      for (const s of strings) {
        if (s.length > 2) {
          textPieces.push(s.slice(1, -1).replace(/\\([()])/g, '$1'));
        }
      }
    }
  }

  let text = textPieces.join(' ')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return text;
}

function removeFile() {
  currentFile = null;
  resumeText = '';
  fileInput.value = '';
  fileInfo.classList.remove('visible');
  updateAnalyzeBtn();
}

// ── Paste Handling ──
function handlePasteInput() {
  const text = pasteTextarea.value;
  charCount.textContent = `${text.length.toLocaleString()} characters`;
  if (tabPaste.classList.contains('active')) {
    resumeText = text;
  }
  updateAnalyzeBtn();
}

// ── Sample Resume ──
function loadSampleResume() {
  switchTab('paste');
  pasteTextarea.value = SAMPLE_RESUME;
  resumeText = SAMPLE_RESUME;
  charCount.textContent = `${SAMPLE_RESUME.length.toLocaleString()} characters`;
  updateAnalyzeBtn();
  showToast('🧪 Sample resume loaded!');
}

// ── UI Helpers ──
function updateAnalyzeBtn() {
  const hasContent = tabPaste.classList.contains('active')
    ? pasteTextarea.value.trim().length > 30
    : resumeText.trim().length > 30;
  analyzeBtn.disabled = !hasContent;
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('visible');
  setTimeout(() => toast.classList.remove('visible'), 3000);
}


// Analysis Engine


async function runAnalysis() {
  // Update text from paste tab if active
  if (tabPaste.classList.contains('active')) {
    resumeText = pasteTextarea.value;
  }

  if (resumeText.trim().length < 30) {
    showToast('⚠️ Please provide more resume content');
    return;
  }

  analyzeBtn.classList.add('loading');

  // Simulate analysis processing
  await new Promise(resolve => setTimeout(resolve, 1800));

  analysisResult = analyzeResume(resumeText);

  analyzeBtn.classList.remove('loading');
  showResults();
}

function analyzeResume(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  const lowerText = text.toLowerCase();
  const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;

  const contact = analyzeContact(text, lowerText);
  const experience = analyzeExperience(text, lowerText, lines);
  const education = analyzeEducation(text, lowerText, lines);
  const skills = analyzeSkills(text, lowerText, lines);
  const formatting = analyzeFormatting(text, lines, wordCount);
  const ats = analyzeATS(text, lowerText, lines);

  const categories = { contact, experience, education, skills, formatting, ats };

  // Overall score: weighted average
  const weights = { contact: 0.1, experience: 0.3, education: 0.15, skills: 0.2, formatting: 0.1, ats: 0.15 };
  let overall = 0;
  for (const key in weights) {
    overall += categories[key].score * weights[key];
  }
  overall = Math.round(overall);

  // Collect all suggestions
  const suggestions = [];
  for (const key in categories) {
    suggestions.push(...categories[key].suggestions);
  }
  suggestions.sort((a, b) => {
    const order = { critical: 0, warning: 1, tip: 2 };
    return order[a.severity] - order[b.severity];
  });

  // Keyword analysis
  const keywords = analyzeKeywords(lowerText);

  return { overall, categories, suggestions, keywords, wordCount };
}

// ── Contact Analysis ──
function analyzeContact(text, lowerText) {
  const checks = [];
  let score = 0;

  // Email
  const hasEmail = /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/.test(text);
  checks.push({ label: 'Email address', status: hasEmail ? 'pass' : 'fail' });
  if (hasEmail) score += 25;

  // Phone
  const hasPhone = /(\+?\d{1,3}[-.\s]?)?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}/.test(text);
  checks.push({ label: 'Phone number', status: hasPhone ? 'pass' : 'fail' });
  if (hasPhone) score += 20;

  // LinkedIn
  const hasLinkedIn = /linkedin\.com/i.test(text);
  checks.push({ label: 'LinkedIn profile', status: hasLinkedIn ? 'pass' : 'warn' });
  if (hasLinkedIn) score += 20;

  // GitHub / Portfolio
  const hasGitHub = /github\.com/i.test(text);
  const hasPortfolio = /portfolio|website|\.com|\.io/i.test(text) && !hasLinkedIn && !hasGitHub;
  checks.push({ label: 'GitHub / Portfolio', status: (hasGitHub || hasPortfolio) ? 'pass' : 'warn' });
  if (hasGitHub || hasPortfolio) score += 15;

  // Location
  const hasLocation = /[A-Z][a-z]+,\s*[A-Z]{2}/.test(text) ||
    /[A-Z][a-z]+,\s*[A-Z][a-z]+/.test(text) ||
    lowerText.includes('remote');
  checks.push({ label: 'Location', status: hasLocation ? 'pass' : 'warn' });
  if (hasLocation) score += 10;

  // Name (first line usually)
  const firstLines = text.split('\n').filter(l => l.trim().length > 0).slice(0, 3);
  const hasName = firstLines.some(l => {
    const words = l.trim().split(/\s+/);
    return words.length >= 2 && words.length <= 5 && words.every(w => /^[A-Z]/.test(w));
  });
  checks.push({ label: 'Full name', status: hasName ? 'pass' : 'warn' });
  if (hasName) score += 10;

  const suggestions = [];
  if (!hasEmail) suggestions.push({ severity: 'critical', title: 'Add your email address', desc: 'An email is essential for recruiters to contact you. Include a professional email address prominently in your header.', category: 'Contact' });
  if (!hasPhone) suggestions.push({ severity: 'warning', title: 'Add a phone number', desc: 'Most employers prefer to have a phone number on file. Include one with the correct area code.', category: 'Contact' });
  if (!hasLinkedIn) suggestions.push({ severity: 'warning', title: 'Add your LinkedIn profile', desc: '87% of recruiters use LinkedIn. Add your profile URL to increase visibility.', category: 'Contact' });
  if (!hasGitHub && !hasPortfolio) suggestions.push({ severity: 'tip', title: 'Consider adding a portfolio or GitHub link', desc: 'Showcasing your work helps demonstrate your capabilities beyond what a resume can describe.', category: 'Contact' });

  return { score: Math.min(score, 100), checks, suggestions };
}

// ── Experience Analysis ──
function analyzeExperience(text, lowerText, lines) {
  const checks = [];
  let score = 0;

  // Check for experience section
  const hasExpSection = SECTION_HEADERS.some(h =>
    (h.includes('experience') || h.includes('employment') || h.includes('work')) &&
    lowerText.includes(h)
  );
  checks.push({ label: 'Experience section present', status: hasExpSection ? 'pass' : 'fail' });
  if (hasExpSection) score += 15;

  // Date patterns (e.g., Jan 2020, 2020-2023, Jan 2020 – Present)
  const datePattern = /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|january|february|march|april|may|june|july|august|september|october|november|december)\s*\d{4}|20\d{2}\s*[-–—]\s*(20\d{2}|present|current)|19\d{2}\s*[-–—]\s*(19\d{2}|20\d{2}|present|current)/gi;
  const dateMatches = text.match(datePattern) || [];
  const hasDateRanges = dateMatches.length >= 2;
  checks.push({ label: 'Date ranges included', status: hasDateRanges ? 'pass' : dateMatches.length > 0 ? 'warn' : 'fail' });
  if (hasDateRanges) score += 15;
  else if (dateMatches.length > 0) score += 8;

  // Action verbs
  const usedVerbs = ACTION_VERBS.filter(v => {
    const regex = new RegExp(`\\b${v}\\b`, 'i');
    return regex.test(text);
  });
  const hasStrongVerbs = usedVerbs.length >= 5;
  checks.push({ label: `Strong action verbs (${usedVerbs.length} found)`, status: hasStrongVerbs ? 'pass' : usedVerbs.length >= 2 ? 'warn' : 'fail' });
  if (hasStrongVerbs) score += 20;
  else if (usedVerbs.length >= 2) score += 10;

  // Quantified achievements (numbers, percentages, dollar amounts)
  const quantPattern = /\d+%|\$[\d,]+|\d+\+?\s*(users|customers|clients|employees|team|members|projects|applications|apis|endpoints)|increased.*\d|reduced.*\d|improved.*\d|grew.*\d|saved.*\d/gi;
  const quantMatches = text.match(quantPattern) || [];
  const hasQuantified = quantMatches.length >= 3;
  checks.push({ label: `Quantified achievements (${quantMatches.length} found)`, status: hasQuantified ? 'pass' : quantMatches.length > 0 ? 'warn' : 'fail' });
  if (hasQuantified) score += 20;
  else if (quantMatches.length > 0) score += 10;

  // Bullet points
  const bulletLines = lines.filter(l => /^[•\-\*▪▸]/.test(l) || /^\d+\./.test(l));
  const hasBullets = bulletLines.length >= 4;
  checks.push({ label: `Bullet points used (${bulletLines.length} found)`, status: hasBullets ? 'pass' : 'warn' });
  if (hasBullets) score += 15;
  else if (bulletLines.length > 0) score += 8;

  // Job titles / Company names
  const titlePatterns = /\b(engineer|developer|manager|director|analyst|designer|architect|lead|intern|coordinator|specialist|consultant|associate|executive|officer|head|vp|president|founder)\b/gi;
  const titleMatches = text.match(titlePatterns) || [];
  const hasTitles = titleMatches.length >= 1;
  checks.push({ label: 'Job titles identified', status: hasTitles ? 'pass' : 'fail' });
  if (hasTitles) score += 15;

  const suggestions = [];
  if (!hasExpSection) suggestions.push({ severity: 'critical', title: 'Add a Work Experience section', desc: 'Work experience is the most important section of your resume. Include your relevant positions with company names, titles, dates, and accomplishments.', category: 'Experience' });
  if (!hasStrongVerbs) suggestions.push({ severity: 'warning', title: 'Use stronger action verbs', desc: 'Start your bullet points with powerful action verbs like "architected", "optimized", "spearheaded", or "implemented" instead of passive language.', category: 'Experience' });
  if (!hasQuantified) suggestions.push({ severity: 'critical', title: 'Add quantified achievements', desc: 'Recruiters love numbers. Include metrics like "increased revenue by 25%", "managed a team of 12", or "reduced load time by 40%".', category: 'Experience' });
  if (!hasBullets) suggestions.push({ severity: 'warning', title: 'Use bullet points for achievements', desc: 'Bullet points improve readability and allow recruiters to quickly scan your accomplishments.', category: 'Experience' });

  return { score: Math.min(score, 100), checks, suggestions };
}

// ── Education Analysis ──
function analyzeEducation(text, lowerText, lines) {
  const checks = [];
  let score = 0;

  // Education section
  const hasEduSection = SECTION_HEADERS.some(h =>
    (h.includes('education') || h.includes('academic') || h.includes('qualification')) &&
    lowerText.includes(h)
  );
  checks.push({ label: 'Education section present', status: hasEduSection ? 'pass' : 'fail' });
  if (hasEduSection) score += 25;

  // Degree
  const degreePatterns = /\b(bachelor|master|phd|doctorate|associate|b\.s\.|b\.a\.|m\.s\.|m\.a\.|m\.b\.a\.|mba|bs|ba|ms|ma|bsc|msc|b\.sc|m\.sc|b\.tech|m\.tech)\b/i;
  const hasDegree = degreePatterns.test(text);
  checks.push({ label: 'Degree mentioned', status: hasDegree ? 'pass' : 'warn' });
  if (hasDegree) score += 25;

  // University / Institution
  const uniPatterns = /\b(university|college|institute|school|academy)\b/i;
  const hasInstitution = uniPatterns.test(text);
  checks.push({ label: 'Institution name', status: hasInstitution ? 'pass' : 'warn' });
  if (hasInstitution) score += 20;

  // GPA
  const gpaPattern = /\b(gpa|grade|cgpa)\s*:?\s*\d+\.?\d*/i;
  const hasGPA = gpaPattern.test(text);
  checks.push({ label: 'GPA included', status: hasGPA ? 'pass' : 'warn' });
  if (hasGPA) score += 15;

  // Graduation year
  const gradYear = /\b(20[0-2]\d|19\d{2})\b/.test(text) && hasEduSection;
  checks.push({ label: 'Graduation year', status: gradYear ? 'pass' : 'warn' });
  if (gradYear) score += 15;

  const suggestions = [];
  if (!hasEduSection) suggestions.push({ severity: 'warning', title: 'Add an Education section', desc: 'Include your educational background with degree, institution, and graduation date.', category: 'Education' });
  if (!hasDegree && hasEduSection) suggestions.push({ severity: 'tip', title: 'Specify your degree type', desc: 'Clearly state your degree (e.g., B.S. in Computer Science) to help recruiters and ATS systems.', category: 'Education' });
  if (hasEduSection && !hasGPA) suggestions.push({ severity: 'tip', title: 'Consider adding your GPA', desc: 'If your GPA is 3.0 or higher, including it can strengthen your education section.', category: 'Education' });

  return { score: Math.min(score, 100), checks, suggestions };
}

// ── Skills Analysis ──
function analyzeSkills(text, lowerText, lines) {
  const checks = [];
  let score = 0;

  // Skills section
  const hasSkillsSection = SECTION_HEADERS.some(h =>
    (h.includes('skills') || h.includes('competencies') || h.includes('technologies') || h.includes('proficiencies')) &&
    lowerText.includes(h)
  );
  checks.push({ label: 'Skills section present', status: hasSkillsSection ? 'pass' : 'fail' });
  if (hasSkillsSection) score += 20;

  // Technical skills detected
  const detectedTechSkills = TECH_KEYWORDS.filter(k => {
    const regex = new RegExp(`\\b${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    return regex.test(text);
  });
  const hasTechSkills = detectedTechSkills.length >= 5;
  checks.push({ label: `Technical skills (${detectedTechSkills.length} found)`, status: hasTechSkills ? 'pass' : detectedTechSkills.length >= 2 ? 'warn' : 'fail' });
  if (hasTechSkills) score += 25;
  else if (detectedTechSkills.length >= 2) score += 12;

  // Skill organization (categories like "Languages:", "Frameworks:", etc.)
  const skillCategories = /(languages|frameworks|tools|databases|platforms|methodologies|libraries|technologies)\s*:/i;
  const hasOrganized = skillCategories.test(text);
  checks.push({ label: 'Skills categorized', status: hasOrganized ? 'pass' : 'warn' });
  if (hasOrganized) score += 20;

  // Certifications
  const hasCerts = /\b(certified|certification|certificate|aws certified|google certified|pmp|scrum master|cka|ckad)\b/i.test(text);
  checks.push({ label: 'Certifications mentioned', status: hasCerts ? 'pass' : 'warn' });
  if (hasCerts) score += 20;

  // Soft skills
  const softSkills = ['leadership', 'communication', 'teamwork', 'problem-solving', 'analytical', 'creative', 'adaptable', 'collaborative', 'mentoring', 'detail-oriented'];
  const detectedSoft = softSkills.filter(s => lowerText.includes(s));
  const hasSoftSkills = detectedSoft.length >= 2;
  checks.push({ label: `Soft skills (${detectedSoft.length} found)`, status: hasSoftSkills ? 'pass' : 'warn' });
  if (hasSoftSkills) score += 15;
  else if (detectedSoft.length > 0) score += 7;

  const suggestions = [];
  if (!hasSkillsSection) suggestions.push({ severity: 'critical', title: 'Add a Skills section', desc: 'A dedicated skills section makes it easy for recruiters and ATS to identify your capabilities.', category: 'Skills' });
  if (!hasOrganized && hasSkillsSection) suggestions.push({ severity: 'tip', title: 'Organize skills by category', desc: 'Group your skills into categories (e.g., Languages, Frameworks, Tools) for better readability.', category: 'Skills' });
  if (!hasCerts) suggestions.push({ severity: 'tip', title: 'Add relevant certifications', desc: 'Industry certifications can set you apart. Consider listing any professional certifications you hold.', category: 'Skills' });
  if (detectedTechSkills.length < 5) suggestions.push({ severity: 'warning', title: 'Add more technical keywords', desc: 'Include specific technologies, languages, and tools you are proficient in to improve ATS matching.', category: 'Skills' });

  return { score: Math.min(score, 100), checks, suggestions };
}

// ── Formatting Analysis ──
function analyzeFormatting(text, lines, wordCount) {
  const checks = [];
  let score = 0;

  // Length check (ideal: 400-1000 words for 1-2 pages)
  const goodLength = wordCount >= 250 && wordCount <= 1200;
  const acceptableLength = wordCount >= 100 && wordCount <= 1500;
  checks.push({ label: `Word count: ${wordCount}`, status: goodLength ? 'pass' : acceptableLength ? 'warn' : 'fail' });
  if (goodLength) score += 20;
  else if (acceptableLength) score += 10;

  // Section headers
  const detectedSections = SECTION_HEADERS.filter(h => {
    const regex = new RegExp(`^${h}$|^${h}\\s*$|^${h}[:\\s]`, 'im');
    return regex.test(text);
  });
  const hasSections = detectedSections.length >= 3;
  checks.push({ label: `Section headings (${detectedSections.length} found)`, status: hasSections ? 'pass' : detectedSections.length >= 1 ? 'warn' : 'fail' });
  if (hasSections) score += 20;
  else if (detectedSections.length >= 1) score += 10;

  // Consistent formatting (bullet usage)
  const bulletLines = lines.filter(l => /^[•\-\*▪▸]/.test(l));
  const hasBullets = bulletLines.length >= 3;
  checks.push({ label: 'Consistent bullet formatting', status: hasBullets ? 'pass' : 'warn' });
  if (hasBullets) score += 20;

  // No excessive whitespace
  const excessiveWhitespace = /\n{4,}/.test(text);
  checks.push({ label: 'Clean whitespace', status: !excessiveWhitespace ? 'pass' : 'warn' });
  if (!excessiveWhitespace) score += 15;

  // Line length (check for very long paragraphs)
  const longParagraphs = lines.filter(l => l.length > 200).length;
  checks.push({ label: 'Readable line lengths', status: longParagraphs === 0 ? 'pass' : 'warn' });
  if (longParagraphs === 0) score += 15;
  else score += 8;

  // No typo indicators (repeated characters, etc.)
  const hasRepeatedChars = /(.)\1{4,}/i.test(text);
  checks.push({ label: 'No obvious formatting issues', status: !hasRepeatedChars ? 'pass' : 'fail' });
  if (!hasRepeatedChars) score += 10;

  const suggestions = [];
  if (wordCount < 250) suggestions.push({ severity: 'critical', title: 'Resume is too short', desc: `Your resume has only ${wordCount} words. Aim for 400-800 words to adequately describe your experience and qualifications.`, category: 'Formatting' });
  if (wordCount > 1200) suggestions.push({ severity: 'warning', title: 'Resume may be too long', desc: `At ${wordCount} words, your resume might exceed 2 pages. Try to be more concise and focus on your most relevant achievements.`, category: 'Formatting' });
  if (!hasSections) suggestions.push({ severity: 'warning', title: 'Add clear section headings', desc: 'Use distinct headings like "Work Experience", "Education", and "Skills" to organize your resume.', category: 'Formatting' });

  return { score: Math.min(score, 100), checks, suggestions };
}

// ── ATS Compatibility Analysis ──
function analyzeATS(text, lowerText, lines) {
  const checks = [];
  let score = 0;

  // Standard section names
  const standardSections = ['experience', 'education', 'skills'];
  const hasStandardSections = standardSections.filter(s => lowerText.includes(s)).length;
  checks.push({ label: `Standard section names (${hasStandardSections}/3)`, status: hasStandardSections >= 2 ? 'pass' : hasStandardSections >= 1 ? 'warn' : 'fail' });
  if (hasStandardSections >= 2) score += 20;
  else if (hasStandardSections >= 1) score += 10;

  // No special characters that break ATS
  const specialChars = /[★☆►▶◆◇■□●○✦✧❖❯❮]/.test(text);
  checks.push({ label: 'ATS-safe characters', status: !specialChars ? 'pass' : 'warn' });
  if (!specialChars) score += 15;
  else score += 8;

  // Plain text parsable
  const hasSimpleStructure = lines.length >= 10;
  checks.push({ label: 'Parsable text structure', status: hasSimpleStructure ? 'pass' : 'warn' });
  if (hasSimpleStructure) score += 15;

  // Keywords density
  const detectedKeywords = TECH_KEYWORDS.filter(k => {
    const regex = new RegExp(`\\b${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    return regex.test(text);
  });
  const goodKeywordDensity = detectedKeywords.length >= 8;
  checks.push({ label: `Industry keywords (${detectedKeywords.length} found)`, status: goodKeywordDensity ? 'pass' : detectedKeywords.length >= 3 ? 'warn' : 'fail' });
  if (goodKeywordDensity) score += 20;
  else if (detectedKeywords.length >= 3) score += 10;

  // Contact info at the top
  const firstFewLines = lines.slice(0, 5).join(' ');
  const contactAtTop = /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/.test(firstFewLines) ||
    /\d{3}[-.\s]?\d{3,4}[-.\s]?\d{4}/.test(firstFewLines);
  checks.push({ label: 'Contact info at top', status: contactAtTop ? 'pass' : 'warn' });
  if (contactAtTop) score += 15;

  // No tables/columns indication
  const possibleTable = /\t{2,}/.test(text) || /\|.*\|/.test(text);
  checks.push({ label: 'No complex tables', status: !possibleTable ? 'pass' : 'warn' });
  if (!possibleTable) score += 15;

  const suggestions = [];
  if (hasStandardSections < 2) suggestions.push({ severity: 'critical', title: 'Use ATS-friendly section names', desc: 'Many ATS systems look for standard headings like "Work Experience", "Education", and "Skills". Avoid creative names like "My Journey" or "Toolbox".', category: 'ATS' });
  if (specialChars) suggestions.push({ severity: 'warning', title: 'Remove special Unicode characters', desc: 'Special characters like ★, ►, or ◆ may not render correctly in ATS parsers. Use standard bullets (•) or dashes (-) instead.', category: 'ATS' });
  if (detectedKeywords.length < 8) suggestions.push({ severity: 'warning', title: 'Add more industry-specific keywords', desc: 'Include relevant technologies, tools, and methodologies from the job descriptions you are targeting.', category: 'ATS' });
  if (!contactAtTop) suggestions.push({ severity: 'tip', title: 'Place contact info at the very top', desc: 'ATS systems typically scan the top of the resume first. Ensure your name, email, and phone are in the first few lines.', category: 'ATS' });

  return { score: Math.min(score, 100), checks, suggestions };
}

// ── Keyword Analysis ──
function analyzeKeywords(lowerText) {
  const found = [];
  const missing = [];

  // Check tech keywords
  TECH_KEYWORDS.forEach(keyword => {
    const regex = new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (regex.test(lowerText)) {
      found.push(keyword);
    }
  });

  // Check action verbs
  const usedVerbs = ACTION_VERBS.filter(v => {
    const regex = new RegExp(`\\b${v}\\b`, 'i');
    return regex.test(lowerText);
  });

  // Check suggested keywords
  SUGGESTED_KEYWORDS.forEach(keyword => {
    if (lowerText.includes(keyword)) {
      if (!found.includes(keyword)) found.push(keyword);
    } else {
      missing.push(keyword);
    }
  });

  // Add some missing tech keywords as suggestions
  const missingTech = TECH_KEYWORDS.filter(k => !found.includes(k))
    .sort(() => Math.random() - 0.5)
    .slice(0, 8);
  missing.push(...missingTech.filter(k => !missing.includes(k)));

  return {
    found: found.slice(0, 25),
    missing: missing.slice(0, 15),
    actionVerbs: usedVerbs
  };
}


// Results Rendering


function showResults() {
  heroSection.style.display = 'none';
  uploadSection.style.display = 'none';
  resultsSection.style.display = 'block';
  navUpload.classList.remove('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  renderOverallScore();
  renderCategories();
  renderSuggestions();
  renderKeywords();
}

function showUpload() {
  resultsSection.style.display = 'none';
  heroSection.style.display = 'block';
  uploadSection.style.display = 'block';
  navUpload.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderOverallScore() {
  const { overall, suggestions, wordCount } = analysisResult;
  const scoreValue = document.getElementById('score-value');
  const scoreGrade = document.getElementById('score-grade');
  const scoreDesc = document.getElementById('score-description');
  const scoreProgress = document.getElementById('score-ring-progress');
  const quickStats = document.getElementById('score-quick-stats');

  // Animate score value
  let current = 0;
  const target = overall;
  const duration = 1500;
  const start = performance.now();

  function animateScore(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    current = Math.round(target * eased);
    scoreValue.textContent = current;
    if (progress < 1) requestAnimationFrame(animateScore);
  }
  requestAnimationFrame(animateScore);

  // Animate ring
  const circumference = 2 * Math.PI * 80; // r=80
  const offset = circumference - (overall / 100) * circumference;
  setTimeout(() => {
    scoreProgress.style.strokeDashoffset = offset;
  }, 100);

  // Grade
  let grade, desc;
  if (overall >= 85) {
    grade = '🌟 Excellent Resume';
    desc = 'Your resume is outstanding! It has strong structure, clear achievements, and excellent keyword coverage. Fine-tune the suggestions below for perfection.';
  } else if (overall >= 70) {
    grade = '✅ Good Resume';
    desc = 'Your resume is solid with a good foundation. Address the suggestions below to push it from good to great and increase your interview chances.';
  } else if (overall >= 50) {
    grade = '⚡ Needs Improvement';
    desc = 'Your resume has potential but needs significant improvements in key areas. Focus on the critical suggestions below to strengthen your application.';
  } else {
    grade = '🔧 Major Revision Needed';
    desc = 'Your resume needs substantial work across multiple areas. Start with the critical suggestions and build up each section systematically.';
  }
  scoreGrade.textContent = grade;
  scoreDesc.textContent = desc;

  // Quick stats
  const criticalCount = suggestions.filter(s => s.severity === 'critical').length;
  const warningCount = suggestions.filter(s => s.severity === 'warning').length;
  const tipCount = suggestions.filter(s => s.severity === 'tip').length;

  quickStats.innerHTML = `
    <div class="quick-stat">
      <span class="quick-stat-dot critical"></span>
      <span class="quick-stat-text"><span class="quick-stat-count">${criticalCount}</span> Critical</span>
    </div>
    <div class="quick-stat">
      <span class="quick-stat-dot warning"></span>
      <span class="quick-stat-text"><span class="quick-stat-count">${warningCount}</span> Warnings</span>
    </div>
    <div class="quick-stat">
      <span class="quick-stat-dot good"></span>
      <span class="quick-stat-text"><span class="quick-stat-count">${tipCount}</span> Tips</span>
    </div>
  `;
}

function renderCategories() {
  const grid = document.getElementById('categories-grid');
  const { categories } = analysisResult;

  const categoryMeta = {
    contact: { icon: '👤', label: 'Contact Info' },
    experience: { icon: '💼', label: 'Work Experience' },
    education: { icon: '🎓', label: 'Education' },
    skills: { icon: '⚡', label: 'Skills' },
    formatting: { icon: '📐', label: 'Formatting' },
    ats: { icon: '🤖', label: 'ATS Compatibility' }
  };

  grid.innerHTML = Object.entries(categories).map(([key, data]) => {
    const meta = categoryMeta[key];
    const checksHTML = data.checks.map(c => `
      <li class="category-detail">
        <span class="detail-status ${c.status}">${c.status === 'pass' ? '✓' : c.status === 'warn' ? '!' : '✗'}</span>
        <span>${c.label}</span>
      </li>
    `).join('');

    return `
      <div class="category-card glass-card" data-category="${key}">
        <div class="category-header">
          <div class="category-info">
            <div class="category-icon">${meta.icon}</div>
            <div class="category-name">${meta.label}</div>
          </div>
          <div class="category-score">${data.score}</div>
        </div>
        <div class="category-progress">
          <div class="category-progress-fill" data-width="${data.score}"></div>
        </div>
        <ul class="category-details">${checksHTML}</ul>
      </div>
    `;
  }).join('');

  // Animate progress bars
  setTimeout(() => {
    grid.querySelectorAll('.category-progress-fill').forEach(bar => {
      bar.style.width = bar.dataset.width + '%';
    });
  }, 200);
}

function renderSuggestions() {
  const list = document.getElementById('suggestions-list');
  const { suggestions } = analysisResult;

  const severityIcons = { critical: '🚨', warning: '⚠️', tip: '💡' };

  list.innerHTML = suggestions.map((s, i) => `
    <div class="suggestion-card ${s.severity}" style="animation-delay: ${i * 0.06}s">
      <div class="suggestion-severity">${severityIcons[s.severity]}</div>
      <div class="suggestion-content">
        <div class="suggestion-title">${s.title}</div>
        <div class="suggestion-desc">${s.desc}</div>
        <span class="suggestion-tag">${s.category} · ${s.severity}</span>
      </div>
    </div>
  `).join('');
}

function renderKeywords() {
  const foundEl = document.getElementById('keywords-found');
  const missingEl = document.getElementById('keywords-missing');
  const { keywords } = analysisResult;

  foundEl.innerHTML = keywords.found.map((k, i) =>
    `<span class="keyword-chip found" style="animation-delay: ${i * 0.03}s">${k}</span>`
  ).join('');

  missingEl.innerHTML = keywords.missing.map((k, i) =>
    `<span class="keyword-chip missing" style="animation-delay: ${i * 0.03}s">${k}</span>`
  ).join('');
}

// ── Export Report ──
function exportReport() {
  if (!analysisResult) return;

  const { overall, categories, suggestions, keywords, wordCount } = analysisResult;

  const categoryMeta = {
    contact: 'Contact Info',
    experience: 'Work Experience',
    education: 'Education',
    skills: 'Skills',
    formatting: 'Formatting',
    ats: 'ATS Compatibility'
  };

  let report = `═══════════════════════════════════════════
  RESUMEIQ — AI RESUME ANALYSIS REPORT
═══════════════════════════════════════════
Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

OVERALL SCORE: ${overall}/100
Word Count: ${wordCount}

`;

  // Category scores
  report += `────────────────────────────────
CATEGORY BREAKDOWN
────────────────────────────────\n`;
  for (const [key, data] of Object.entries(categories)) {
    report += `\n${categoryMeta[key]}: ${data.score}/100\n`;
    data.checks.forEach(c => {
      const icon = c.status === 'pass' ? '✓' : c.status === 'warn' ? '!' : '✗';
      report += `  ${icon} ${c.label}\n`;
    });
  }

  // Suggestions
  report += `\n────────────────────────────────
IMPROVEMENT SUGGESTIONS
────────────────────────────────\n`;
  suggestions.forEach((s, i) => {
    const icon = s.severity === 'critical' ? '🚨' : s.severity === 'warning' ? '⚠️' : '💡';
    report += `\n${i + 1}. ${icon} [${s.severity.toUpperCase()}] ${s.title}\n   ${s.desc}\n`;
  });

  // Keywords
  report += `\n────────────────────────────────
KEYWORDS
────────────────────────────────\n`;
  report += `\nDetected: ${keywords.found.join(', ')}\n`;
  report += `\nConsider Adding: ${keywords.missing.join(', ')}\n`;

  report += `\n═══════════════════════════════════════════
  Report generated by ResumeIQ
═══════════════════════════════════════════`;

  const blob = new Blob([report], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ResumeIQ_Analysis_Report.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast('📥 Report downloaded!');
}

// ── Init ──
init();
