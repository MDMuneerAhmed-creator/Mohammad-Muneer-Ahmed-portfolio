import { jsPDF } from 'jspdf';
import fs from 'fs';

const doc = new jsPDF({ unit: 'pt', format: 'letter' });
const margin = 36;
const pageWidth = doc.internal.pageSize.getWidth();
const contentWidth = pageWidth - margin * 2;
let y = 36;

doc.setFont('helvetica', 'bold');
doc.setFontSize(18);
doc.text('Mohammad Muneer Ahmed', pageWidth / 2, y, { align: 'center' });
y += 15;

doc.setFont('helvetica', 'normal');
doc.setFontSize(8.5);
doc.text(
  'Telangana, India  |  muneermohammadahmed@gmail.com  |  +91 6281434301  |  linkedin.com/in/mohammad-muneer-ahmed',
  pageWidth / 2,
  y,
  { align: 'center' }
);
y += 11;
doc.text(
  'github.com/MDMuneerAhmed-creator  |  mdmuneerahmed-creator.github.io/portfolio  |  leetcode.com/u/jg16XK4QMB',
  pageWidth / 2,
  y,
  { align: 'center' }
);
y += 12;

function drawSection(title) {
  y += 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(20, 20, 20);
  doc.text(title, margin, y);
  y += 3;
  doc.setDrawColor(40, 40, 40);
  doc.setLineWidth(0.75);
  doc.line(margin, y, pageWidth - margin, y);
  y += 10;
}

drawSection('Summary');
doc.setFont('helvetica', 'normal');
doc.setFontSize(9);
doc.setTextColor(30, 30, 30);
const summaryText =
  'Computer Science Engineering student with hands-on experience in full-stack development, Artificial Intelligence, Machine Learning, and AI-powered application development. Proficient in Python, C, SQL, React, and database technologies, with experience building AI-driven applications and automating workflows using modern tools and APIs. Currently working as an Editorial & Content Intern at TrackFuture.ai, coordinating a 12-member team, managing content workflows, and reviewing technology-focused articles. Strong foundation in Data Structures, Algorithms, OOP, DBMS, and problem-solving, with an interest in developing scalable software solutions and exploring emerging technologies.';
const splitSummary = doc.splitTextToSize(summaryText, contentWidth);
doc.text(splitSummary, margin, y);
y += splitSummary.length * 11 + 4;

drawSection('Experience');
doc.setFont('helvetica', 'bold');
doc.setFontSize(9.5);
doc.text('Editorial & Content Intern — TrackFuture.ai', margin, y);
doc.setFont('helvetica', 'normal');
doc.setFontSize(9);
doc.text('September 2026 – Present', pageWidth - margin, y, {
  align: 'right',
});
y += 11;

const expBullets = [
  'Lead a team of 12 contributors, assigning content tasks, tracking progress, and ensuring timely article delivery.',
  'Review and edit AI, Machine Learning, and emerging-technology articles for quality, accuracy, and editorial standards.',
  'Oversee the editorial workflow: reviewing submissions, giving feedback, guiding contributors, and coordinating publication.',
  'Research emerging technologies and turn complex developments into clear, accessible articles for readers.',
  'Collaborate with the team to track article requirements, revisions, and publishing readiness.',
];

expBullets.forEach((b) => {
  const lines = doc.splitTextToSize('• ' + b, contentWidth - 10);
  doc.text(lines, margin + 8, y);
  y += lines.length * 10.5;
});
y += 4;

drawSection('Projects');
doc.setFont('helvetica', 'bold');
doc.setFontSize(9.5);
doc.text(
  'LeadOps AI — Intelligent Lead Generation & Outreach Automation',
  margin,
  y
);
doc.setFont('helvetica', 'normal');
doc.setFontSize(9);
doc.text('November 2026 – December 2026', pageWidth - margin, y, {
  align: 'right',
});
y += 10;
doc.setFont('helvetica', 'italic');
doc.setFontSize(8.5);
doc.text(
  'Personal Project • n8n, Google Gemini, PostgreSQL, REST APIs, Google Sheets, Gmail',
  margin,
  y
);
y += 10;
doc.setFont('helvetica', 'normal');
doc.setFontSize(9);
[
  'Engineered three interconnected AI-powered n8n workflows for business discovery, email extraction, lead qualification, and personalized outreach.',
  'Implemented human-in-the-loop approval, duplicate prevention, opt-out filtering, and automated error recovery.',
  'Designed PostgreSQL-based concurrency control to prevent overlapping executions and duplicate email delivery.',
].forEach((b) => {
  const lines = doc.splitTextToSize('• ' + b, contentWidth - 10);
  doc.text(lines, margin + 8, y);
  y += lines.length * 10.5;
});
y += 5;

doc.setFont('helvetica', 'bold');
doc.setFontSize(9.5);
doc.text('Buildora — AI-Powered Business Planning Platform', margin, y);
doc.setFont('helvetica', 'normal');
doc.setFontSize(9);
doc.text('February 2026 – March 2026', pageWidth - margin, y, {
  align: 'right',
});
y += 10;
doc.setFont('helvetica', 'italic');
doc.setFontSize(8.5);
doc.text(
  'Personal Project • React, Google Gemini AI, Firebase • buildora3-0-2vhb.vercel.app',
  margin,
  y
);
y += 10;
doc.setFont('helvetica', 'normal');
doc.setFontSize(9);
[
  'Developed a full-stack React platform featuring 9 curated business opportunities, 12 application pages, and 18 reusable components for business discovery, comparison, and planning.',
  'Integrated Google Gemini to power an AI business copilot and dynamic roadmap generation, with validation and structured JSON responses for business-planning workflows.',
  'Implemented Firebase Authentication and Firestore persistence for user profiles, saved ideas, comparisons, search history, and roadmap progress.',
].forEach((b) => {
  const lines = doc.splitTextToSize('• ' + b, contentWidth - 10);
  doc.text(lines, margin + 8, y);
  y += lines.length * 10.5;
});
y += 4;

drawSection('Skills');
doc.setFont('helvetica', 'bold');
doc.setFontSize(9);
const skills = [
  ['Languages:', 'C, Python, SQL'],
  ['Frameworks & Libraries:', 'Django, React, OpenCV'],
  [
    'Databases & Tools:',
    'PostgreSQL, MySQL, Firebase, Git, GitHub, VS Code, n8n, Google Sheets',
  ],
  [
    'AI & Automation:',
    'Generative AI, AI Agents, Google Gemini, REST APIs, Webhooks, Workflow Automation',
  ],
  [
    'Core:',
    'Data Structures & Algorithms, OOP, DBMS, Machine Learning, Computer Vision',
  ],
];
skills.forEach(([cat, val]) => {
  doc.setFont('helvetica', 'bold');
  doc.text(cat, margin, y);
  const w = doc.getTextWidth(cat) + 5;
  doc.setFont('helvetica', 'normal');
  doc.text(val, margin + w, y);
  y += 10.5;
});
y += 4;

drawSection('Education');
[
  [
    'Bachelor of Technology in Computer Science Engineering — SR University, Warangal, Telangana',
    '2027 • CGPA 8.2/10',
  ],
  [
    'Intermediate (MPC) — SR EDU Center, Subedari, Warangal, Telangana',
    '2023 • CGPA 8.3/10',
  ],
  [
    "Secondary School Certificate (SSC) — St. Ann's High School, Kazipet, Warangal, Telangana",
    '2021 • CGPA 10/10',
  ],
].forEach(([deg, meta]) => {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text(deg, margin, y);
  doc.setFont('helvetica', 'normal');
  doc.text(meta, pageWidth - margin, y, { align: 'right' });
  y += 11;
});
y += 4;

drawSection('Certifications');
[
  [
    'Microsoft Certified: Fabric Data Engineer Associate (DP-700) — Microsoft',
    '2026',
  ],
  ['Oracle Agentic AI Foundations Associate (1Z0-1157-26) — Oracle', '2026'],
  ['MongoDB Associate Developer — MongoDB', '2026'],
].forEach(([c, yr]) => {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(c, margin, y);
  doc.text(yr, pageWidth - margin, y, { align: 'right' });
  y += 10.5;
});
y += 4;

drawSection('Awards & Honors');
[
  [
    '9th place among 1,282 teams — ELEVATE 2026 National Hackathon, organized by IdeaKode',
    '2026',
  ],
  ['HackerRank Campus Ambassador — HackerRank', '2026'],
  [
    'Certificate of Appreciation for Academic Excellence — SR University',
    '2025',
  ],
].forEach(([a, yr]) => {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(a, margin, y);
  doc.text(yr, pageWidth - margin, y, { align: 'right' });
  y += 10.5;
});

const pdfBytes = doc.output('arraybuffer');
fs.writeFileSync(
  'public/Mohammad_Muneer_Ahmed_Resume.pdf',
  Buffer.from(pdfBytes)
);
console.log('Resume PDF updated successfully.');
