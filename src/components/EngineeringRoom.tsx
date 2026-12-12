import { useState } from 'react';
import { EngineeringDiscipline } from '../types/portfolio';
import { computeAdvisoryLockSchedule } from '../utils/portfolioUtils';
import { TiltSheet } from './TiltSheet';

interface EngineeringRoomProps {
  lead: string;
  disciplines: EngineeringDiscipline[];
}

export function EngineeringRoom({ lead, disciplines }: EngineeringRoomProps) {
  const [triggerPercent, setTriggerPercent] = useState<number>(30);
  const schedule = computeAdvisoryLockSchedule(triggerPercent);

  // Astha interactive resume parser simulation state
  const [resumeProfile, setResumeProfile] = useState<'junior' | 'senior'>('junior');
  const [isParsing, setIsParsing] = useState<boolean>(false);
  const [parseStep, setParseStep] = useState<number>(3); // 0: raw, 1: parse, 2: ats, 3: ready

  // Sign language interactive detection simulation state
  const [selectedGesture, setSelectedGesture] = useState<'hello' | 'thankyou' | 'help' | 'yes'>('hello');
  const [isClassifying, setIsClassifying] = useState<boolean>(false);
  const [confidence, setConfidence] = useState<number>(98.4);

  const runAsthaSimulation = (profile: 'junior' | 'senior') => {
    setResumeProfile(profile);
    setIsParsing(true);
    setParseStep(1);
    setTimeout(() => setParseStep(2), 220);
    setTimeout(() => {
      setParseStep(3);
      setIsParsing(false);
    }, 450);
  };

  const runSignSimulation = (gesture: 'hello' | 'thankyou' | 'help' | 'yes') => {
    setSelectedGesture(gesture);
    setIsClassifying(true);
    const mockConf = gesture === 'hello' ? 98.6 : gesture === 'thankyou' ? 97.9 : gesture === 'help' ? 96.8 : 99.1;
    setTimeout(() => {
      setConfidence(mockConf);
      setIsClassifying(false);
    }, 300);
  };

  const toSvgX = (pct: number) => 120 + (pct / 100) * 660;
  const runAX = toSvgX(schedule.runAStart);
  const runAW = toSvgX(schedule.runAEnd) - runAX;
  const trigX = toSvgX(schedule.triggerB);
  const runBX = toSvgX(schedule.runBStart);
  const runBW = toSvgX(schedule.runBEnd) - runBX;

  return (
    <section
      id="engineering"
      data-room-section="engineering"
      aria-label="Engineering"
      className="bg-[#f1efeb] text-[#141311] border-b border-[#141311]/16"
    >
      <div className="w-full flex flex-col lg:flex-row">
        {/* Left Sticky Rail */}
        <div className="w-full lg:w-[34%] lg:min-w-[340px] lg:max-w-[470px] px-5 md:px-10 py-12 lg:py-[var(--room-pad)] lg:border-r border-[#141311]/16">
          <div data-room-sign className="lg:sticky lg:top-[84px]">
            <h2 className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#141311]">
              Engineering
            </h2>
            <p className="mt-1.5 font-mono-tech text-[11.5px] text-[#69655e]">
              Machine room
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-1 px-5 md:px-10 lg:px-14 py-12 lg:py-[var(--room-pad)]">
          <p
            data-reveal
            className="text-[clamp(1.6rem,3vw,2.35rem)] font-normal tracking-[-0.025em] leading-[1.2] text-[#141311] max-w-[32ch] text-balance"
          >
            {lead}
          </p>

          {/* Fig. 3: Interactive PostgreSQL Advisory Lock Concurrency Diagram */}
          <div data-reveal>
            <TiltSheet dataDepth={-0.02}>
              <figure className="mt-12 border-t border-b border-[#141311]/16 py-6">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <span className="font-mono-tech text-[11.5px] text-[#4a4743]">
                    concurrency · postgresql advisory lock (simulation)
                  </span>
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor="trigger-b-slider"
                      className="font-mono-tech text-[11px] text-[#4a4743]"
                    >
                      trigger B arrival: t={triggerPercent}
                    </label>
                    <input
                      id="trigger-b-slider"
                      type="range"
                      min={18}
                      max={66}
                      value={triggerPercent}
                      onChange={(e) => setTriggerPercent(Number(e.target.value))}
                      className="w-28 accent-[#e4501b] cursor-pointer"
                    />
                  </div>
                </div>

                <div className="w-full overflow-x-auto">
                  <svg
                    viewBox="0 0 840 215"
                    className="w-full min-w-[620px] h-auto select-none"
                    role="img"
                    aria-label="PostgreSQL advisory lock timeline showing run A holding the lock while trigger B waits until run A releases before executing."
                  >
                    <line
                      x1={runAX}
                      y1="30"
                      x2={runAX}
                      y2="165"
                      stroke="#e4501b"
                      strokeOpacity="0.85"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1={runAX + runAW}
                      y1="30"
                      x2={runAX + runAW}
                      y2="165"
                      stroke="#e4501b"
                      strokeOpacity="0.85"
                      strokeDasharray="3 3"
                    />

                    <text
                      x={runAX + 6}
                      y="24"
                      className="font-mono-tech fill-[#e4501b]"
                      fontSize="11"
                    >
                      pg_advisory_lock(run)
                    </text>
                    <text
                      x={runAX + runAW + 8}
                      y="24"
                      className="font-mono-tech fill-[#4a4743]"
                      fontSize="10.5"
                    >
                      {schedule.waitDuration > 0
                        ? 'released → queued run starts'
                        : 'lock already free → runs immediately'}
                    </text>

                    <text x="20" y="64" className="font-mono-tech fill-[#141311]" fontSize="11.5">
                      run A
                    </text>
                    <text x="20" y="108" className="font-mono-tech fill-[#141311]" fontSize="11.5">
                      run B
                    </text>

                    <line x1="78" y1="36" x2="78" y2="165" stroke="#141311" strokeOpacity="0.45" />
                    <line x1="78" y1="165" x2="800" y2="165" stroke="#141311" strokeOpacity="0.45" />
                    <text x="808" y="169" className="font-mono-tech fill-[#4a4743]" fontSize="11">
                      t
                    </text>

                    <rect
                      x={runAX}
                      y="48"
                      width={runAW}
                      height="22"
                      fill="#141311"
                      fillOpacity="0.1"
                      stroke="#141311"
                      strokeOpacity="0.6"
                    />

                    {schedule.waitDuration > 0 && (
                      <g>
                        <rect
                          x={trigX}
                          y="92"
                          width={Math.max(0, runAX + runAW - trigX)}
                          height="22"
                          fill="none"
                          stroke="#4a4743"
                          strokeOpacity="0.65"
                          strokeDasharray="3 3"
                        />
                        <text
                          x={trigX + 8}
                          y="107"
                          className="font-mono-tech fill-[#4a4743]"
                          fontSize="10"
                        >
                          waits ({schedule.waitDuration}ms simulation)
                        </text>
                      </g>
                    )}

                    <text
                      x={trigX - 10}
                      y="132"
                      className="font-mono-tech fill-[#69655e]"
                      fontSize="10"
                    >
                      trigger B
                    </text>

                    <rect
                      x={runBX}
                      y="92"
                      width={runBW}
                      height="22"
                      fill="#e4501b"
                      fillOpacity="0.1"
                      stroke="#141311"
                      strokeOpacity="0.7"
                    />

                    <text x="78" y="190" className="font-mono-tech fill-[#4a4743]" fontSize="10.5">
                      trigger B arrives while run A holds the lock — it waits, then executes
                    </text>
                    <text x="78" y="206" className="font-mono-tech fill-[#69655e]" fontSize="10.5">
                      no overlapping executions · released on completion
                    </text>
                  </svg>
                </div>

                <figcaption className="mt-4 font-mono-tech text-[11.5px] text-[#69655e]">
                  Fig. 3 — Two triggers, one advisory lock: a queued run waits instead of overlapping.
                </figcaption>
              </figure>
            </TiltSheet>
          </div>

          {/* Fig. 4: Astha Document Parsing & ATS Evaluation Simulation */}
          <div data-reveal className="mt-12">
            <TiltSheet dataDepth={-0.02}>
              <figure className="border-t border-b border-[#141311]/16 py-6">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <span className="font-mono-tech text-[11.5px] text-[#4a4743]">
                    document processing · astha resume parser & ATS evaluation (simulation)
                  </span>
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      aria-pressed={resumeProfile === 'junior'}
                      onClick={() => runAsthaSimulation('junior')}
                      className={`px-3 py-1.5 font-mono-tech text-[11px] border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4501b] ${
                        resumeProfile === 'junior'
                          ? 'bg-[#141311] text-[#f1efeb] border-[#141311]'
                          : 'bg-transparent text-[#69655e] border-[#141311]/20 hover:border-[#e4501b]/70 hover:text-[#141311]'
                      }`}
                    >
                      Junior Profile
                    </button>
                    <button
                      type="button"
                      aria-pressed={resumeProfile === 'senior'}
                      onClick={() => runAsthaSimulation('senior')}
                      className={`px-3 py-1.5 font-mono-tech text-[11px] border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4501b] ${
                        resumeProfile === 'senior'
                          ? 'bg-[#141311] text-[#f1efeb] border-[#141311]'
                          : 'bg-transparent text-[#69655e] border-[#141311]/20 hover:border-[#e4501b]/70 hover:text-[#141311]'
                      }`}
                    >
                      Senior Profile
                    </button>
                  </div>
                </div>

                <div className="bg-[#e9e6df] p-4 sm:p-5 border border-[#141311]/14 font-mono-tech text-[12px] text-[#141311] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#141311]/12">
                    <span>Target Role: Full-Stack AI Engineer</span>
                    <span className="text-[#e4501b]">
                      {isParsing ? 'Processing telemetry...' : 'Analysis complete (185ms simulation)'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[11.5px]">
                    <div className="bg-[#f1efeb] p-3 border border-[#141311]/10">
                      <p className="text-[#69655e] uppercase tracking-wider text-[10px]">1. Ingestion</p>
                      <p className="mt-1 font-medium">
                        {resumeProfile === 'junior' ? 'Candidate_Dev_2026.pdf' : 'Lead_Architect_CV.pdf'}
                      </p>
                      <p className="mt-1 text-[#4a4743]">
                        {parseStep >= 1 ? 'Parsed: 4 sections · 420 tokens' : 'Pending ingestion...'}
                      </p>
                    </div>
                    <div className="bg-[#f1efeb] p-3 border border-[#141311]/10">
                      <p className="text-[#69655e] uppercase tracking-wider text-[10px]">2. ATS Scoring</p>
                      <p className="mt-1 font-medium">
                        {resumeProfile === 'junior' ? 'Score: 82 / 100' : 'Score: 96 / 100'}
                      </p>
                      <p className="mt-1 text-[#4a4743]">
                        {parseStep >= 2 ? 'Matched: React, Python, PostgreSQL' : 'Calculating...'}
                      </p>
                    </div>
                    <div className="bg-[#f1efeb] p-3 border border-[#141311]/10">
                      <p className="text-[#69655e] uppercase tracking-wider text-[10px]">3. AI Recommendations</p>
                      <p className="mt-1 font-medium">
                        {resumeProfile === 'junior' ? '3 skill gaps identified' : 'Ready for senior system design round'}
                      </p>
                      <p className="mt-1 text-[#4a4743]">
                        {parseStep >= 3 ? 'Roadmap generated successfully' : 'Synthesizing...'}
                      </p>
                    </div>
                  </div>
                </div>

                <figcaption className="mt-4 font-mono-tech text-[11.5px] text-[#69655e]">
                  Fig. 4 — Astha document parser: extracting candidate telemetry and generating targeted ATS remediation.
                </figcaption>
              </figure>
            </TiltSheet>
          </div>

          {/* Fig. 5: Sign Language Detection Client-Side ML Simulation */}
          <div data-reveal className="mt-12">
            <TiltSheet dataDepth={-0.02}>
              <figure className="border-t border-b border-[#141311]/16 py-6">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <span className="font-mono-tech text-[11.5px] text-[#4a4743]">
                    computer vision · sign language gesture classification (simulation)
                  </span>
                  <div className="flex items-center gap-2 flex-wrap">
                    {(['hello', 'thankyou', 'help', 'yes'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        aria-pressed={selectedGesture === g}
                        onClick={() => runSignSimulation(g)}
                        className={`px-3 py-1.5 font-mono-tech text-[11px] border transition-colors cursor-pointer uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4501b] ${
                          selectedGesture === g
                            ? 'bg-[#141311] text-[#f1efeb] border-[#141311]'
                            : 'bg-transparent text-[#69655e] border-[#141311]/20 hover:border-[#e4501b]/70 hover:text-[#141311]'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-[#e9e6df] p-4 sm:p-5 border border-[#141311]/14 font-mono-tech text-[12px] text-[#141311] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#141311]/12">
                    <span>Model: TensorFlow.js CNN Landmark Classifier (30 FPS)</span>
                    <span className="text-[#e4501b]">
                      {isClassifying ? 'Evaluating joint coordinates...' : `Confidence: ${confidence}%`}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11.5px]">
                    <div className="bg-[#f1efeb] p-3 border border-[#141311]/10 space-y-1">
                      <p className="text-[#69655e] uppercase tracking-wider text-[10px]">Webcam Preprocessing</p>
                      <p className="font-medium">Frame 1080p → ROI Crop → Hand Skeleton Extraction</p>
                      <p className="text-[#4a4743]">21 3D hand joints normalized in real time.</p>
                    </div>
                    <div className="bg-[#f1efeb] p-3 border border-[#141311]/10 space-y-1">
                      <p className="text-[#69655e] uppercase tracking-wider text-[10px]">Classification Stream</p>
                      <p className="font-medium text-[#e4501b]">
                        Detected Gesture: "{selectedGesture.toUpperCase()}"
                      </p>
                      <p className="text-[#4a4743]">Appended to translated sentence buffer.</p>
                    </div>
                  </div>
                </div>

                <figcaption className="mt-4 font-mono-tech text-[11.5px] text-[#69655e]">
                  Fig. 5 — Sign Language Detection: client-side frame preprocessing and CNN landmark classification.
                </figcaption>
              </figure>
            </TiltSheet>
          </div>

          {/* 3-Column Disciplines Specification Table */}
          <ul className="mt-12 divide-y divide-[#141311]/14">
            {disciplines.map((item, idx) => (
              <li
                key={item.id}
                data-reveal
                style={{ '--i': idx % 4 } as React.CSSProperties}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <h3 className="md:col-span-4 text-[19px] font-normal tracking-tight text-[#141311]">
                  {item.title}
                </h3>
                <p className="md:col-span-6 text-[15px] leading-[1.6] text-[#4a4743]">
                  {item.description}
                </p>
                <p className="md:col-span-2 md:text-right font-mono-tech text-[11.5px] text-[#69655e]">
                  {item.reference}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
