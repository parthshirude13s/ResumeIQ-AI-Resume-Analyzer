# ResumeIQ — AI Resume Analyzer 📄✨

**ResumeIQ** is a web-based, AI-powered resume analysis tool designed to help job seekers evaluate, score, and optimize their resumes for Applicant Tracking Systems (ATS) and human recruiters alike. 

Built with pure Vanilla JavaScript, CSS3 glassmorphism design, and dual-layer client-side PDF text extraction (`pdf.js` with pure JS fallback parser), ResumeIQ provides instant feedback, multi-category scoring, keyword analysis, and actionable improvement recommendations without requiring any backend installation or server dependencies.

---

## 🌟 Key Features

- **📄 Flexible Resume Input**:
  - **PDF & TXT Support**: Upload `.pdf` or `.txt` resume files with resilient client-side text extraction (works seamlessly even when opened directly as a local `file://` HTML document).
  - **Direct Text Paste**: Paste resume text directly with dynamic character counting.
  - **One-Click Sample Resume**: Try the app instantly using a built-in realistic sample resume.

- **📊 Comprehensive Scoring Engine**:
  - **Overall Score**: Dynamic SVG ring gauge with score classification (Excellent, Good, Needs Improvement, etc.).
  - **Multi-Category Breakdown**: Evaluates key dimensions:
    - 🎯 *Impact & Measurable Content* (action verbs, metrics, numbers, percentages)
    - 📏 *Length & Structure* (word count, section breakdown)
    - ⚡ *Action Verb Strength* (strong leadership and impact verbs vs. passive phrasing)
    - 🤖 *ATS Compatibility* (standard headings, clear structure, clean text parsing)
    - 🎨 *Style, Tone & Formatting* (clarity, concise bullet points, readability)

- **🔑 Keyword & ATS Analysis**:
  - **Detected Keywords**: Highlights industry standard skills and tools present in the resume.
  - **Suggested Keywords**: Identifies missing high-value keywords to boost ATS match scores.

- **💡 Actionable Feedback & Recommendations**:
  - Provides categorized, high-impact suggestions to enhance section structure, quantify achievements, and eliminate weak phrasing.

- **📥 Export Options**:
  - Export a formatted text or JSON analysis report summarizing your resume score and breakdown.

- **💎 Modern Aesthetic**:
  - Dark mode glassmorphism UI with smooth animations, ambient glowing background orbs, and interactive micro-transitions.

---

## 🚀 Getting Started

ResumeIQ runs 100% in your web browser. No backend server, Node.js, or complex dependencies are needed.

### Option 1: Direct Local Launch (Simplest)
1. Download or clone this folder.
2. Double-click `index.html` to open it in any web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari).
3. Start analyzing your resume immediately!

### Option 2: Local Web Server
If you prefer running via a local development server:
- Run `python -m http.server 3000` or `npx serve` in the project directory.
- Open `http://localhost:3000` in your browser.

---

## 📂 Project Structure

```
AI resume analyzer app/
├── index.html     # Semantic HTML5 layout & components
├── index.css      # Custom styling, CSS variables, glassmorphism & responsive layout
├── app.js         # Text extraction engine (PDF.js + JS fallback), scoring algorithms & UI logic
└── README.md      # Project documentation
```

---

## 🛠️ Built With

- **HTML5 & CSS3**: Custom CSS tokens, flexbox/grid layout, CSS variables, and glassmorphism styling.
- **JavaScript (ES6+)**: Modular client-side logic for text extraction, pattern detection, and DOM updates.
- **[PDF.js](https://mozilla.github.io/pdf.js/) + Native JS Stream Fallback**: Dual-layer client-side text extraction engine engineered for full compatibility with `file://` protocols and offline environments.
- **Google Fonts**: Inter & Outfit font families.

---

## 💡 How the Analysis Works

1. **Extraction**: The file or pasted text is ingested and sanitized into plain text blocks using PDF.js or native stream parsing.
2. **Pattern Matching**: The analyzer uses regular expressions and natural language patterns to detect metrics (numbers, `$`, `%`), active verbs (`managed`, `engineered`, `scaled`), standard section headers, and core technical/soft skill keywords.
3. **Algorithm Scoring**: Scores are dynamically computed across 5 core criteria and aggregated into an overall score out of 100.
4. **Insight Generation**: Suggestions are filtered and prioritized based on detected missing elements.

---

