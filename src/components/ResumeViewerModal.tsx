import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, ExternalLink, Printer } from 'lucide-react';

interface ResumeViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeViewerModal({ isOpen, onClose }: ResumeViewerModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#0d0f12] text-[#e6e9ec] border border-[#e6e9ec]/20 shadow-2xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Resume — Mohammad Muneer Ahmed"
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e6e9ec]/15 bg-[#13161b]">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#e4501b]">
                  Document Viewer
                </span>
                <span className="text-[#e6e9ec]/40">·</span>
                <span className="text-[13px] text-[#e6e9ec] font-medium hidden sm:inline">
                  Mohammad Muneer Ahmed — Resume
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/Mohammad_Muneer_Ahmed_Resume.pdf"
                  download="Mohammad_Muneer_Ahmed_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-mono-tech bg-[#e4501b] text-white hover:opacity-90 transition-opacity cursor-pointer"
                  title="Download PDF"
                >
                  <Download size={13} />
                  <span>Download PDF</span>
                </a>

                <a
                  href="/Mohammad_Muneer_Ahmed_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-mono-tech border border-[#e6e9ec]/25 text-[#e6e9ec] hover:border-[#e6e9ec] hover:text-white transition-colors cursor-pointer hidden sm:inline-flex"
                  title="Open PDF in new tab"
                >
                  <ExternalLink size={13} />
                  <span>Open PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-mono-tech border border-[#e6e9ec]/25 text-[#e6e9ec] hover:border-[#e6e9ec] hover:text-white transition-colors cursor-pointer hidden md:inline-flex"
                  title="Print resume"
                >
                  <Printer size={13} />
                  <span>Print</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 text-[#a4aab1] hover:text-white transition-colors cursor-pointer border border-transparent hover:border-[#e6e9ec]/20"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable Document Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#fbf9f5] text-[#111111] font-sans selection:bg-[#e4501b] selection:text-white">
              <div className="max-w-[760px] mx-auto bg-white p-6 sm:p-10 shadow-sm border border-neutral-200 text-[13px] leading-relaxed">
                {/* Header */}
                <header className="text-center border-b border-neutral-300 pb-4 mb-4">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
                    Mohammad Muneer Ahmed
                  </h1>
                  <p className="mt-2 text-[11.5px] sm:text-[12px] text-neutral-700 flex flex-wrap justify-center items-center gap-x-2 gap-y-1">
                    <span>Telangana, India</span>
                    <span>·</span>
                    <a
                      href="mailto:muneermohammadahmed@gmail.com"
                      className="text-[#e4501b] hover:underline"
                    >
                      muneermohammadahmed@gmail.com
                    </a>
                    <span>·</span>
                    <span>+91 6281434301</span>
                    <span>·</span>
                    <a
                      href="https://linkedin.com/in/mohammad-muneer-ahmed"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#e4501b] hover:underline"
                    >
                      linkedin.com/in/mohammad-muneer-ahmed
                    </a>
                  </p>
                  <p className="mt-1 text-[11.5px] sm:text-[12px] text-neutral-700 flex flex-wrap justify-center items-center gap-x-2 gap-y-1">
                    <a
                      href="https://github.com/MDMuneerAhmed-creator"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#e4501b] hover:underline"
                    >
                      github.com/MDMuneerAhmed-creator
                    </a>
                    <span>·</span>
                    <a
                      href="https://mdmuneerahmed-creator.github.io/portfolio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#e4501b] hover:underline"
                    >
                      mdmuneerahmed-creator.github.io/portfolio
                    </a>
                    <span>·</span>
                    <a
                      href="https://leetcode.com/u/jg16XK4QMB"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#e4501b] hover:underline"
                    >
                      leetcode.com/u/jg16XK4QMB
                    </a>
                  </p>
                </header>

                {/* Summary */}
                <section className="mb-4">
                  <h2 className="text-[13px] font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-400 pb-0.5 mb-2">
                    Summary
                  </h2>
                  <p className="text-[12.5px] leading-relaxed text-neutral-800 text-justify">
                    Computer Science Engineering student with hands-on experience in full-stack development, Artificial Intelligence, Machine Learning, and AI-powered application development. Proficient in Python, C, SQL, React, and database technologies, with experience building AI-driven applications and automating workflows using modern tools and APIs. Currently working as an Editorial & Content Intern at TrackFuture.ai, coordinating a 12-member team, managing content workflows, and reviewing technology-focused articles. Strong foundation in Data Structures, Algorithms, OOP, DBMS, and problem-solving, with an interest in developing scalable software solutions and exploring emerging technologies.
                  </p>
                </section>

                {/* Experience */}
                <section className="mb-4">
                  <h2 className="text-[13px] font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-400 pb-0.5 mb-2">
                    Experience
                  </h2>
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-bold text-neutral-900 text-[13px]">
                      Editorial & Content Intern — TrackFuture.ai
                    </span>
                    <span className="text-neutral-600 text-[11.5px] font-mono-tech">
                      September 2026 – Present
                    </span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-[12px] text-neutral-800">
                    <li>Lead a team of 12 contributors, assigning content tasks, tracking progress, and ensuring timely article delivery.</li>
                    <li>Review and edit AI, Machine Learning, and emerging-technology articles for quality, accuracy, and editorial standards.</li>
                    <li>Oversee the editorial workflow: reviewing submissions, giving feedback, guiding contributors, and coordinating publication.</li>
                    <li>Research emerging technologies and turn complex developments into clear, accessible articles for readers.</li>
                    <li>Collaborate with the team to track article requirements, revisions, and publishing readiness.</li>
                  </ul>
                </section>

                {/* Projects */}
                <section className="mb-4">
                  <h2 className="text-[13px] font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-400 pb-0.5 mb-2">
                    Projects
                  </h2>

                  {/* LeadOps AI */}
                  <div className="mb-3">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-neutral-900 text-[13px]">
                        LeadOps AI — Intelligent Lead Generation & Outreach Automation
                      </span>
                      <span className="text-neutral-600 text-[11.5px] font-mono-tech">
                        November 2026 – December 2026
                      </span>
                    </div>
                    <p className="text-[11.5px] italic text-neutral-600 mb-1">
                      Personal Project • n8n, Google Gemini, PostgreSQL, REST APIs, Google Sheets, Gmail
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-[12px] text-neutral-800">
                      <li>Engineered three interconnected AI-powered n8n workflows for business discovery, email extraction, lead qualification, and personalized outreach.</li>
                      <li>Implemented human-in-the-loop approval, duplicate prevention, opt-out filtering, and automated error recovery.</li>
                      <li>Designed PostgreSQL-based concurrency control to prevent overlapping executions and duplicate email delivery.</li>
                    </ul>
                  </div>

                  {/* Buildora */}
                  <div>
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-neutral-900 text-[13px]">
                        Buildora — AI-Powered Business Planning Platform
                      </span>
                      <span className="text-neutral-600 text-[11.5px] font-mono-tech">
                        February 2026 – March 2026
                      </span>
                    </div>
                    <p className="text-[11.5px] italic text-neutral-600 mb-1">
                      Personal Project • React, Google Gemini AI, Firebase • buildora3-0-2vhb.vercel.app
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-[12px] text-neutral-800">
                      <li>Developed a full-stack React platform featuring 9 curated business opportunities, 12 application pages, and 18 reusable components for business discovery, comparison, and planning.</li>
                      <li>Integrated Google Gemini to power an AI business copilot and dynamic roadmap generation, with validation and structured JSON responses for business-planning workflows.</li>
                      <li>Implemented Firebase Authentication and Firestore persistence for user profiles, saved ideas, comparisons, search history, and roadmap progress.</li>
                    </ul>
                  </div>
                </section>

                {/* Skills */}
                <section className="mb-4">
                  <h2 className="text-[13px] font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-400 pb-0.5 mb-2">
                    Skills
                  </h2>
                  <div className="space-y-1 text-[12px] text-neutral-800">
                    <p>
                      <strong className="text-neutral-900">Languages:</strong> C, Python, SQL
                    </p>
                    <p>
                      <strong className="text-neutral-900">Frameworks & Libraries:</strong> Django, React, OpenCV
                    </p>
                    <p>
                      <strong className="text-neutral-900">Databases & Tools:</strong> PostgreSQL, MySQL, Firebase, Git, GitHub, VS Code, n8n, Google Sheets
                    </p>
                    <p>
                      <strong className="text-neutral-900">AI & Automation:</strong> Generative AI, AI Agents, Google Gemini, REST APIs, Webhooks, Workflow Automation
                    </p>
                    <p>
                      <strong className="text-neutral-900">Core:</strong> Data Structures & Algorithms, OOP, DBMS, Machine Learning, Computer Vision
                    </p>
                  </div>
                </section>

                {/* Education */}
                <section className="mb-4">
                  <h2 className="text-[13px] font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-400 pb-0.5 mb-2">
                    Education
                  </h2>
                  <div className="space-y-1.5 text-[12px]">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-neutral-900">
                        Bachelor of Technology in Computer Science Engineering — SR University, Warangal, Telangana
                      </span>
                      <span className="text-neutral-600 font-mono-tech text-[11.5px]">2027 • CGPA 8.2/10</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-neutral-900">
                        Intermediate (MPC) — SR EDU Center, Subedari, Warangal, Telangana
                      </span>
                      <span className="text-neutral-600 font-mono-tech text-[11.5px]">2023 • CGPA 8.3/10</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-neutral-900">
                        Secondary School Certificate (SSC) — St. Ann's High School, Kazipet, Warangal, Telangana
                      </span>
                      <span className="text-neutral-600 font-mono-tech text-[11.5px]">2021 • CGPA 10/10</span>
                    </div>
                  </div>
                </section>

                {/* Certifications */}
                <section className="mb-4">
                  <h2 className="text-[13px] font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-400 pb-0.5 mb-2">
                    Certifications
                  </h2>
                  <div className="space-y-1 text-[12px] text-neutral-800">
                    <div className="flex justify-between items-baseline">
                      <span>Microsoft Certified: Fabric Data Engineer Associate (DP-700) — Microsoft</span>
                      <span className="font-mono-tech text-neutral-600 text-[11.5px]">2026</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span>Oracle Agentic AI Foundations Associate (1Z0-1157-26) — Oracle</span>
                      <span className="font-mono-tech text-neutral-600 text-[11.5px]">2026</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span>MongoDB Associate Developer — MongoDB</span>
                      <span className="font-mono-tech text-neutral-600 text-[11.5px]">2026</span>
                    </div>
                  </div>
                </section>

                {/* Awards & Honors */}
                <section>
                  <h2 className="text-[13px] font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-400 pb-0.5 mb-2">
                    Awards & Honors
                  </h2>
                  <div className="space-y-1 text-[12px] text-neutral-800">
                    <div className="flex justify-between items-baseline">
                      <span>9th place among 1,282 teams — ELEVATE 2026 National Hackathon, organized by IdeaKode</span>
                      <span className="font-mono-tech text-neutral-600 text-[11.5px]">2026</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span>HackerRank Campus Ambassador — HackerRank</span>
                      <span className="font-mono-tech text-neutral-600 text-[11.5px]">2026</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span>Certificate of Appreciation for Academic Excellence — SR University</span>
                      <span className="font-mono-tech text-neutral-600 text-[11.5px]">2025</span>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
