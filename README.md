# ResumeIQ — AI Resume Analyzer 📄✨

**ResumeIQ** is a web-based, AI-powered resume analysis tool designed to help job seekers evaluate, score, and optimize their resumes for Applicant Tracking Systems (ATS) and human recruiters alike. 

Built with pure Vanilla JavaScript, CSS3 glassmorphism design, and `pdf.js`, ResumeIQ provides instant feedback, multi-category scoring, keyword analysis, and actionable improvement recommendations without requiring any backend installation.

---

## 🌟 Key Features

- **📄 Flexible Resume Input**:
  - **PDF & TXT Support**: Upload `.pdf` or `.txt` resume files with client-side text extraction using `pdf.js`.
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

ResumeIQ runs entirely in the browser without complex server setups or dependencies.

### Option 1: Direct File Launch
1. Clone or download this repository to your local machine.
2. Double-click `index.html` to open it in any modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari).

### Option 2: Live Server / Local Web Server
For the best experience (e.g., using VS Code Live Server):
1. Open the project folder in VS Code.
2. Right-click `index.html` and select **Open with Live Server** (or run `npx serve .` in your terminal).
3. Access the application at `http://localhost:5000` or `http://127.0.0.1:5500`.

---

## 📂 Project Structure

```
AI resume analyzer app/
├── index.html     # Semantic HTML5 layout & components
├── index.css      # Custom styling, CSS variables, glassmorphism & responsive layout
├── app.js         # Text extraction, scoring algorithms, keyword engine & UI logic
└── README.md      # Project documentation
```

---

## 🛠️ Built With

- **HTML5 & CSS3**: Custom CSS tokens, flexbox/grid layout, CSS variables, and glassmorphism styling.
- **JavaScript (ES6+)**: Modular client-side logic for text processing and DOM manipulation.
- **[PDF.js](https://mozilla.github.io/pdf.js/)**: CDN integration for extracting plain text from PDF documents inside the browser.
- **Google Fonts**: Inter & Outfit font families.

---

## 💡 How the Analysis Works

1. **Extraction**: The file or pasted text is ingested and sanitized into plain text blocks.
2. **Pattern Matching**: The analyzer uses regular expressions and natural language patterns to detect metrics (numbers, `$`, `%`), active verbs (`managed`, `engineered`, `scaled`), standard section headers, and core technical/soft skill keywords.
3. **Algorithm Scoring**: Scores are dynamically computed across 5 core criteria and aggregated into an overall score out of 100.
4. **Insight Generation**: Suggestions are filtered and prioritized based on detected missing elements.

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).
