import { useState } from 'react';
import { motion } from 'motion/react';
import { DiagramStageInfo } from '../types/portfolio';

interface ProjectDiagramProps {
  type:
    | 'leadops'
    | 'buildora'
    | 'astha'
    | 'feedo'
    | 'signlang'
    | 'chatbot'
    | 'aurevia'
    | 'traffic';
  stages: DiagramStageInfo[];
  caption: string;
}

export function ProjectDiagram({
  type,
  stages,
  caption,
}: ProjectDiagramProps) {
  const [activeStageId, setActiveStageId] = useState<string>(
    stages[0]?.id ?? ''
  );

  const activeStage =
    stages.find((s) => s.id === activeStageId) ?? stages[0] ?? null;

  return (
    <figure className="mt-8 border-t border-b border-[#e6e9ec]/14 py-6">
      {type === 'leadops' && (
        <LeadOpsSvg
          stages={stages}
          activeStageId={activeStageId}
          onSelectStage={setActiveStageId}
        />
      )}
      {type === 'buildora' && (
        <BuildoraSvg
          stages={stages}
          activeStageId={activeStageId}
          onSelectStage={setActiveStageId}
        />
      )}
      {type === 'astha' && (
        <AsthaSvg
          stages={stages}
          activeStageId={activeStageId}
          onSelectStage={setActiveStageId}
        />
      )}
      {type === 'feedo' && (
        <FeedoSvg
          stages={stages}
          activeStageId={activeStageId}
          onSelectStage={setActiveStageId}
        />
      )}
      {type === 'signlang' && (
        <SignLangSvg
          stages={stages}
          activeStageId={activeStageId}
          onSelectStage={setActiveStageId}
        />
      )}
      {type === 'chatbot' && (
        <ChatbotSvg
          stages={stages}
          activeStageId={activeStageId}
          onSelectStage={setActiveStageId}
        />
      )}
      {type === 'aurevia' && (
        <AureviaSvg
          stages={stages}
          activeStageId={activeStageId}
          onSelectStage={setActiveStageId}
        />
      )}
      {type === 'traffic' && (
        <TrafficSvg
          stages={stages}
          activeStageId={activeStageId}
          onSelectStage={setActiveStageId}
        />
      )}

      {/* Interactive Stage Selector Bar & Live Detail Panel */}
      <div className="mt-5 pt-4 border-t border-[#e6e9ec]/12 flex flex-col gap-3">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Inspect architecture stage"
        >
          {stages.map((stage, index) => {
            const isActive = stage.id === activeStage?.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStageId(stage.id)}
                className={`px-3 py-1.5 font-mono-tech text-[11px] transition-colors cursor-pointer border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4501b] ${
                  isActive
                    ? 'bg-[#e6e9ec] text-[#0d0f12] border-[#e6e9ec]'
                    : 'bg-transparent text-[#a4aab1] border-[#e6e9ec]/20 hover:border-[#e4501b]/70 hover:text-[#e6e9ec]'
                }`}
              >
                {String(index + 1).padStart(2, '0')} · {stage.label}
              </button>
            );
          })}
        </div>

        {activeStage && (
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="text-[13.5px] leading-[1.55] text-[#a4aab1]"
          >
            <span className="font-mono-tech text-[11.5px] text-[#e4501b] mr-2">
              [{activeStage.label} · {activeStage.sublabel}]
            </span>
            {activeStage.detail}
          </motion.div>
        )}
      </div>

      <figcaption className="mt-4 font-mono-tech text-[11.5px] text-[#7f868e] leading-relaxed">
        {caption}
      </figcaption>
    </figure>
  );
}

interface InternalSvgProps {
  stages: DiagramStageInfo[];
  activeStageId: string;
  onSelectStage: (id: string) => void;
}

function LeadOpsSvg({
  stages,
  activeStageId,
  onSelectStage,
}: InternalSvgProps) {
  const nodes = [
    { id: stages[0]?.id ?? 'discover', x: 16, w: 96, title: 'discover', sub: 'maps · search' },
    { id: stages[1]?.id ?? 'enrich', x: 132, w: 96, title: 'enrich', sub: 'site + pages' },
    { id: stages[2]?.id ?? 'extract', x: 248, w: 102, title: 'extract', sub: 'emails · phones' },
    { id: stages[3]?.id ?? 'qualify', x: 370, w: 112, title: 'qualify', sub: 'Gemini · score' },
    { id: stages[4]?.id ?? 'postgres', x: 502, w: 118, title: 'PostgreSQL', sub: 'state · leads' },
    { id: stages[5]?.id ?? 'approve', x: 640, w: 104, title: 'APPROVE', sub: 'human gate', gate: true },
    { id: stages[6]?.id ?? 'deliver', x: 764, w: 92, title: 'deliver', sub: 'Gmail' },
  ];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 872 252"
        className="w-full min-w-[680px] h-auto select-none"
        role="img"
        aria-label="LeadOps AI architecture: discovery, enrichment, extraction, Gemini qualification, PostgreSQL advisory lock state, human approval gate, and Gmail delivery."
      >
        <text x="16" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          discovery path · n8n
        </text>
        <text x="720" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          self-hosted · Docker
        </text>

        {nodes.slice(0, -1).map((node, i) => {
          const next = nodes[i + 1];
          const x1 = node.x + node.w;
          const x2 = next.x - 4;
          return (
            <g key={node.id}>
              <line
                x1={x1}
                y1="62"
                x2={x2}
                y2="62"
                stroke="#e6e9ec"
                strokeOpacity="0.45"
                strokeWidth="1.1"
              />
              <polygon
                points={`${next.x},62 ${x2 - 2},59 ${x2 - 2},65`}
                fill="#e6e9ec"
                fillOpacity="0.55"
              />
            </g>
          );
        })}

        {nodes.map((node) => {
          const active = activeStageId === node.id;
          return (
            <g
              key={node.id}
              onClick={() => onSelectStage(node.id)}
              className="cursor-pointer"
            >
              <rect
                x={node.x}
                y="38"
                width={node.w}
                height="48"
                fill={node.gate || active ? '#e4501b' : '#13161b'}
                fillOpacity={node.gate ? (active ? 0.18 : 0.1) : active ? 0.12 : 0.9}
                stroke={node.gate || active ? '#e4501b' : '#e6e9ec'}
                strokeOpacity={node.gate || active ? 1 : 0.45}
                strokeWidth={node.gate || active ? 1.5 : 1}
              />
              <text
                x={node.x + 10}
                y="58"
                className="font-mono-tech"
                fontSize="11"
                fill={node.gate || active ? '#e4501b' : '#e6e9ec'}
                fontWeight={node.gate || active ? 600 : 400}
              >
                {node.title}
              </text>
              <text
                x={node.x + 10}
                y="74"
                className="font-mono-tech fill-[#7f868e]"
                fontSize="9.5"
              >
                {node.sub}
              </text>
            </g>
          );
        })}

        <text x="16" y="114" className="font-mono-tech fill-[#7f868e]" fontSize="10.5">
          safeguards
        </text>
        <text x="502" y="106" className="font-mono-tech fill-[#7f868e]" fontSize="10">
          advisory lock · one execution
        </text>

        <line x1="299" y1="86" x2="299" y2="124" stroke="#e6e9ec" strokeOpacity="0.35" />
        <rect x="242" y="124" width="128" height="24" fill="none" stroke="#e6e9ec" strokeOpacity="0.45" />
        <text x="250" y="140" className="font-mono-tech fill-[#e6e9ec]" fontSize="10">
          seen before? skip
        </text>

        <line x1="426" y1="86" x2="426" y2="156" stroke="#e6e9ec" strokeOpacity="0.35" />
        <rect x="374" y="156" width="136" height="24" fill="none" stroke="#e6e9ec" strokeOpacity="0.4" strokeDasharray="3 2" />
        <text x="382" y="172" className="font-mono-tech fill-[#a4aab1]" fontSize="10">
          opt-out? excluded
        </text>

        <line x1="561" y1="86" x2="561" y2="188" stroke="#e6e9ec" strokeOpacity="0.35" />
        <rect x="502" y="188" width="166" height="24" fill="none" stroke="#e6e9ec" strokeOpacity="0.4" strokeDasharray="3 2" />
        <text x="510" y="204" className="font-mono-tech fill-[#a4aab1]" fontSize="10">
          on error → retry ×3
        </text>

        <text x="720" y="136" className="font-mono-tech fill-[#7f868e]" fontSize="10">
          Google Sheets sync
        </text>
        <text x="720" y="152" className="font-mono-tech fill-[#7f868e]" fontSize="10">
          Gmail delivery
        </text>

        <line
          x1="16"
          y1="224"
          x2="856"
          y2="224"
          stroke="#e6e9ec"
          strokeOpacity="0.16"
          strokeDasharray="3 3"
        />
        <text x="16" y="242" className="font-mono-tech fill-[#a4aab1]" fontSize="10">
          PostgreSQL concurrency control · duplicate + opt-out filters
        </text>
        <text
          x="856"
          y="242"
          textAnchor="end"
          className="font-mono-tech fill-[#e4501b]"
          fontSize="10"
        >
          every outbound email waits for manual approval
        </text>
      </svg>
    </div>
  );
}

function BuildoraSvg({
  stages,
  activeStageId,
  onSelectStage,
}: InternalSvgProps) {
  const nodes = [
    { id: stages[0]?.id ?? 'react-ui', x: 112, w: 132, title: 'React UI', sub: '12 pages' },
    { id: stages[1]?.id ?? 'gemini-ai', x: 274, w: 132, title: 'Gemini AI', sub: 'copilot' },
    { id: stages[2]?.id ?? 'validate-json', x: 436, w: 146, title: 'validate JSON', sub: 'schema-checked' },
    { id: stages[3]?.id ?? 'roadmap', x: 612, w: 122, title: 'roadmap', sub: 'execution steps' },
    { id: stages[4]?.id ?? 'firestore', x: 756, w: 100, title: 'Firestore', sub: 'saved ideas' },
  ];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 872 252"
        className="w-full min-w-[680px] h-auto select-none"
        role="img"
        aria-label="Buildora architecture: founder enters React UI with Firebase Auth, invokes Gemini AI copilot, validates structured JSON with repair loop, builds execution roadmap, and persists to Firestore."
      >
        <text x="16" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          application path
        </text>
        <text x="698" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          buildora3-0-2vhb.vercel.app
        </text>

        <circle cx="28" cy="64" r="6" fill="none" stroke="#e6e9ec" strokeOpacity="0.65" strokeWidth="1.2" />
        <text x="42" y="68" className="font-mono-tech fill-[#e6e9ec]" fontSize="11">
          founder
        </text>
        <line x1="92" y1="64" x2="108" y2="64" stroke="#e6e9ec" strokeOpacity="0.45" />
        <polygon points="112,64 106,61 106,67" fill="#e6e9ec" fillOpacity="0.55" />

        {nodes.slice(0, -1).map((node, i) => {
          const next = nodes[i + 1];
          const x1 = node.x + node.w;
          const x2 = next.x - 4;
          return (
            <g key={node.id}>
              <line
                x1={x1}
                y1="64"
                x2={x2}
                y2="64"
                stroke="#e6e9ec"
                strokeOpacity="0.45"
                strokeWidth="1.1"
              />
              <polygon
                points={`${next.x},64 ${x2 - 2},61 ${x2 - 2},67`}
                fill="#e6e9ec"
                fillOpacity="0.55"
              />
            </g>
          );
        })}

        {nodes.map((node) => {
          const active = activeStageId === node.id;
          return (
            <g
              key={node.id}
              onClick={() => onSelectStage(node.id)}
              className="cursor-pointer"
            >
              <rect
                x={node.x}
                y="40"
                width={node.w}
                height="48"
                fill={active ? '#e4501b' : '#13161b'}
                fillOpacity={active ? 0.12 : 0.9}
                stroke={active ? '#e4501b' : '#e6e9ec'}
                strokeOpacity={active ? 1 : 0.45}
                strokeWidth={active ? 1.5 : 1}
              />
              <text
                x={node.x + 11}
                y="60"
                className="font-mono-tech"
                fontSize="11"
                fill={active ? '#e4501b' : '#e6e9ec'}
                fontWeight={active ? 600 : 400}
              >
                {node.title}
              </text>
              <text
                x={node.x + 11}
                y="76"
                className="font-mono-tech fill-[#7f868e]"
                fontSize="9.5"
              >
                {node.sub}
              </text>
            </g>
          );
        })}

        <line x1="178" y1="88" x2="178" y2="122" stroke="#e6e9ec" strokeOpacity="0.35" />
        <rect x="112" y="122" width="132" height="24" fill="none" stroke="#e6e9ec" strokeOpacity="0.45" />
        <text x="122" y="138" className="font-mono-tech fill-[#e6e9ec]" fontSize="10.5">
          Firebase Auth
        </text>
        <text x="112" y="162" className="font-mono-tech fill-[#7f868e]" fontSize="10">
          auth → persistent profiles
        </text>

        <line x1="509" y1="88" x2="509" y2="122" stroke="#e6e9ec" strokeOpacity="0.35" strokeDasharray="3 2" />
        <rect x="436" y="122" width="146" height="24" fill="none" stroke="#e6e9ec" strokeOpacity="0.4" strokeDasharray="3 2" />
        <text x="446" y="138" className="font-mono-tech fill-[#a4aab1]" fontSize="10">
          invalid → repair retry
        </text>
        <path
          d="M 436 134 L 340 134 L 340 92"
          fill="none"
          stroke="#e6e9ec"
          strokeOpacity="0.35"
          strokeDasharray="3 2"
        />
        <polygon points="340,88 337,94 343,94" fill="#e6e9ec" fillOpacity="0.45" />

        <text x="16" y="196" className="font-mono-tech fill-[#7f868e]" fontSize="10">
          compare · saved ideas · search history · roadmap progress tracking
        </text>

        <line
          x1="16"
          y1="210"
          x2="856"
          y2="210"
          stroke="#e6e9ec"
          strokeOpacity="0.16"
          strokeDasharray="3 3"
        />
        <text x="16" y="230" className="font-mono-tech fill-[#a4aab1]" fontSize="10">
          9 curated business opportunities · 12 application pages · 18 reusable components
        </text>
        <text x="572" y="246" className="font-mono-tech fill-[#e4501b]" fontSize="10">
          unstructured AI advice → validated, actionable business roadmaps
        </text>
      </svg>
    </div>
  );
}

function AsthaSvg({ stages, activeStageId, onSelectStage }: InternalSvgProps) {
  const nodes = [
    { id: stages[0]?.id ?? 'telemetry', x: 20, w: 140, title: 'telemetry', sub: 'profile + resume' },
    { id: stages[1]?.id ?? 'parser', x: 188, w: 140, title: 'parser', sub: 'skill-gap matrix' },
    { id: stages[2]?.id ?? 'gemini-coach', x: 356, w: 150, title: 'Gemini Coach', sub: 'AI feedback' },
    { id: stages[3]?.id ?? 'roadmap-gen', x: 534, w: 140, title: 'roadmap', sub: 'milestones' },
    { id: stages[4]?.id ?? 'firebase-sync', x: 702, w: 150, title: 'Firebase', sub: 'persistence' },
  ];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 872 252"
        className="w-full min-w-[680px] h-auto select-none"
        role="img"
        aria-label="Astha architecture: career telemetry ingestion, parser skill-gap matrix, Gemini Coach feedback, roadmap milestones, and Firebase persistence."
      >
        <text x="20" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          astha platform pipeline
        </text>
        <text x="700" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          React · Gemini · Firebase
        </text>

        {nodes.slice(0, -1).map((node, i) => {
          const next = nodes[i + 1];
          const x1 = node.x + node.w;
          const x2 = next.x - 4;
          return (
            <g key={node.id}>
              <line x1={x1} y1="64" x2={x2} y2="64" stroke="#e6e9ec" strokeOpacity="0.45" strokeWidth="1.1" />
              <polygon points={`${next.x},64 ${x2 - 2},61 ${x2 - 2},67`} fill="#e6e9ec" fillOpacity="0.55" />
            </g>
          );
        })}

        {nodes.map((node) => {
          const active = activeStageId === node.id;
          return (
            <g key={node.id} onClick={() => onSelectStage(node.id)} className="cursor-pointer">
              <rect
                x={node.x}
                y="40"
                width={node.w}
                height="48"
                fill={active ? '#e4501b' : '#13161b'}
                fillOpacity={active ? 0.12 : 0.9}
                stroke={active ? '#e4501b' : '#e6e9ec'}
                strokeOpacity={active ? 1 : 0.45}
                strokeWidth={active ? 1.5 : 1}
              />
              <text x={node.x + 12} y="60" className="font-mono-tech" fontSize="11" fill={active ? '#e4501b' : '#e6e9ec'} fontWeight={active ? 600 : 400}>
                {node.title}
              </text>
              <text x={node.x + 12} y="76" className="font-mono-tech fill-[#7f868e]" fontSize="9.5">
                {node.sub}
              </text>
            </g>
          );
        })}

        <text x="20" y="130" className="font-mono-tech fill-[#7f868e]" fontSize="10.5">
          resume analysis · mock interview simulation · weekly milestone tracking
        </text>
        <line x1="20" y1="210" x2="852" y2="210" stroke="#e6e9ec" strokeOpacity="0.16" strokeDasharray="3 3" />
        <text x="20" y="232" className="font-mono-tech fill-[#a4aab1]" fontSize="10">
          AI career co-pilot co-backed by Google Gemini and secure Firebase profiles
        </text>
        <text x="852" y="232" textAnchor="end" className="font-mono-tech fill-[#e4501b]" fontSize="10">
          personalized skill remediation
        </text>
      </svg>
    </div>
  );
}

function FeedoSvg({ stages, activeStageId, onSelectStage }: InternalSvgProps) {
  const nodes = [
    { id: stages[0]?.id ?? 'donor-intake', x: 40, w: 160, title: 'donor intake', sub: 'surplus listing' },
    { id: stages[1]?.id ?? 'geo-match', x: 240, w: 160, title: 'geo-match', sub: 'radius telemetry' },
    { id: stages[2]?.id ?? 'volunteer-dispatch', x: 440, w: 180, title: 'volunteer dispatch', sub: 'routing' },
    { id: stages[3]?.id ?? 'confirmation', x: 660, w: 170, title: 'confirmation', sub: 'delivery audit' },
  ];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 872 252"
        className="w-full min-w-[680px] h-auto select-none"
        role="img"
        aria-label="Feedo architecture: donor intake, geo-spatial radius matching, volunteer dispatch, and delivery confirmation audit."
      >
        <text x="40" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          feedo logistics network
        </text>
        <text x="700" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          Leaflet Maps · PostgreSQL
        </text>

        {nodes.slice(0, -1).map((node, i) => {
          const next = nodes[i + 1];
          const x1 = node.x + node.w;
          const x2 = next.x - 4;
          return (
            <g key={node.id}>
              <line x1={x1} y1="64" x2={x2} y2="64" stroke="#e6e9ec" strokeOpacity="0.45" strokeWidth="1.1" />
              <polygon points={`${next.x},64 ${x2 - 2},61 ${x2 - 2},67`} fill="#e6e9ec" fillOpacity="0.55" />
            </g>
          );
        })}

        {nodes.map((node) => {
          const active = activeStageId === node.id;
          return (
            <g key={node.id} onClick={() => onSelectStage(node.id)} className="cursor-pointer">
              <rect
                x={node.x}
                y="40"
                width={node.w}
                height="48"
                fill={active ? '#e4501b' : '#13161b'}
                fillOpacity={active ? 0.12 : 0.9}
                stroke={active ? '#e4501b' : '#e6e9ec'}
                strokeOpacity={active ? 1 : 0.45}
                strokeWidth={active ? 1.5 : 1}
              />
              <text x={node.x + 12} y="60" className="font-mono-tech" fontSize="11" fill={active ? '#e4501b' : '#e6e9ec'} fontWeight={active ? 600 : 400}>
                {node.title}
              </text>
              <text x={node.x + 12} y="76" className="font-mono-tech fill-[#7f868e]" fontSize="9.5">
                {node.sub}
              </text>
            </g>
          );
        })}

        <text x="40" y="130" className="font-mono-tech fill-[#7f868e]" fontSize="10.5">
          real-time radius matching · surplus food redistribution · impact audit trail
        </text>
        <line x1="40" y1="210" x2="832" y2="210" stroke="#e6e9ec" strokeOpacity="0.16" strokeDasharray="3 3" />
        <text x="40" y="232" className="font-mono-tech fill-[#a4aab1]" fontSize="10">
          connecting surplus food donors with local shelters before spoilage
        </text>
        <text x="832" y="232" textAnchor="end" className="font-mono-tech fill-[#e4501b]" fontSize="10">
          zero waste coordination
        </text>
      </svg>
    </div>
  );
}

function SignLangSvg({ stages, activeStageId, onSelectStage }: InternalSvgProps) {
  const nodes = [
    { id: stages[0]?.id ?? 'capture', x: 40, w: 170, title: 'webcam feed', sub: 'OpenCV capture' },
    { id: stages[1]?.id ?? 'landmark', x: 250, w: 170, title: 'landmark', sub: 'coordinate extraction' },
    { id: stages[2]?.id ?? 'cnn-model', x: 460, w: 170, title: 'CNN classifier', sub: 'TensorFlow model' },
    { id: stages[3]?.id ?? 'text-stream', x: 670, w: 160, title: 'text output', sub: 'sentence stream' },
  ];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 872 252"
        className="w-full min-w-[680px] h-auto select-none"
        role="img"
        aria-label="Sign Language Detection architecture: webcam feed capture, landmark coordinate extraction, CNN classifier, and text output sentence stream."
      >
        <text x="40" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          computer vision pipeline
        </text>
        <text x="700" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          Python · OpenCV · TensorFlow
        </text>

        {nodes.slice(0, -1).map((node, i) => {
          const next = nodes[i + 1];
          const x1 = node.x + node.w;
          const x2 = next.x - 4;
          return (
            <g key={node.id}>
              <line x1={x1} y1="64" x2={x2} y2="64" stroke="#e6e9ec" strokeOpacity="0.45" strokeWidth="1.1" />
              <polygon points={`${next.x},64 ${x2 - 2},61 ${x2 - 2},67`} fill="#e6e9ec" fillOpacity="0.55" />
            </g>
          );
        })}

        {nodes.map((node) => {
          const active = activeStageId === node.id;
          return (
            <g key={node.id} onClick={() => onSelectStage(node.id)} className="cursor-pointer">
              <rect
                x={node.x}
                y="40"
                width={node.w}
                height="48"
                fill={active ? '#e4501b' : '#13161b'}
                fillOpacity={active ? 0.12 : 0.9}
                stroke={active ? '#e4501b' : '#e6e9ec'}
                strokeOpacity={active ? 1 : 0.45}
                strokeWidth={active ? 1.5 : 1}
              />
              <text x={node.x + 12} y="60" className="font-mono-tech" fontSize="11" fill={active ? '#e4501b' : '#e6e9ec'} fontWeight={active ? 600 : 400}>
                {node.title}
              </text>
              <text x={node.x + 12} y="76" className="font-mono-tech fill-[#7f868e]" fontSize="9.5">
                {node.sub}
              </text>
            </g>
          );
        })}

        <text x="40" y="130" className="font-mono-tech fill-[#7f868e]" fontSize="10.5">
          30 FPS inference · hand skeleton feature extraction · ASL translation
        </text>
        <line x1="40" y1="210" x2="830" y2="210" stroke="#e6e9ec" strokeOpacity="0.16" strokeDasharray="3 3" />
        <text x="40" y="232" className="font-mono-tech fill-[#a4aab1]" fontSize="10">
          translating American Sign Language gestures into readable text in real time
        </text>
        <text x="830" y="232" textAnchor="end" className="font-mono-tech fill-[#e4501b]" fontSize="10">
          high accuracy inference
        </text>
      </svg>
    </div>
  );
}

function ChatbotSvg({ stages, activeStageId, onSelectStage }: InternalSvgProps) {
  const nodes = [
    { id: stages[0]?.id ?? 'prompt-intake', x: 40, w: 180, title: 'prompt intake', sub: 'customer query' },
    { id: stages[1]?.id ?? 'intent-parser', x: 260, w: 180, title: 'intent parser', sub: 'Gemini context' },
    { id: stages[2]?.id ?? 'db-query', x: 480, w: 170, title: 'PostgreSQL', sub: 'inventory check' },
    { id: stages[3]?.id ?? 'confirmation', x: 670, w: 170, title: 'confirmation', sub: 'response dispatch' },
  ];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 872 252"
        className="w-full min-w-[680px] h-auto select-none"
        role="img"
        aria-label="AI Restaurant Chatbot architecture: customer prompt intake, Gemini intent parser, PostgreSQL inventory query, and booking confirmation dispatch."
      >
        <text x="40" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          conversational automation pipeline
        </text>
        <text x="700" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          Python · Gemini API · Flask
        </text>

        {nodes.slice(0, -1).map((node, i) => {
          const next = nodes[i + 1];
          const x1 = node.x + node.w;
          const x2 = next.x - 4;
          return (
            <g key={node.id}>
              <line x1={x1} y1="64" x2={x2} y2="64" stroke="#e6e9ec" strokeOpacity="0.45" strokeWidth="1.1" />
              <polygon points={`${next.x},64 ${x2 - 2},61 ${x2 - 2},67`} fill="#e6e9ec" fillOpacity="0.55" />
            </g>
          );
        })}

        {nodes.map((node) => {
          const active = activeStageId === node.id;
          return (
            <g key={node.id} onClick={() => onSelectStage(node.id)} className="cursor-pointer">
              <rect
                x={node.x}
                y="40"
                width={node.w}
                height="48"
                fill={active ? '#e4501b' : '#13161b'}
                fillOpacity={active ? 0.12 : 0.9}
                stroke={active ? '#e4501b' : '#e6e9ec'}
                strokeOpacity={active ? 1 : 0.45}
                strokeWidth={active ? 1.5 : 1}
              />
              <text x={node.x + 12} y="60" className="font-mono-tech" fontSize="11" fill={active ? '#e4501b' : '#e6e9ec'} fontWeight={active ? 600 : 400}>
                {node.title}
              </text>
              <text x={node.x + 12} y="76" className="font-mono-tech fill-[#7f868e]" fontSize="9.5">
                {node.sub}
              </text>
            </g>
          );
        })}

        <text x="40" y="130" className="font-mono-tech fill-[#7f868e]" fontSize="10.5">
          multi-turn dialogue context · real-time seating availability · automated booking
        </text>
        <line x1="40" y1="210" x2="840" y2="210" stroke="#e6e9ec" strokeOpacity="0.16" strokeDasharray="3 3" />
        <text x="40" y="232" className="font-mono-tech fill-[#a4aab1]" fontSize="10">
          handling table reservations and dietary inquiries 24/7 without staff backlog
        </text>
        <text x="840" y="232" textAnchor="end" className="font-mono-tech fill-[#e4501b]" fontSize="10">
          intelligent dialogue handling
        </text>
      </svg>
    </div>
  );
}

function AureviaSvg({ stages, activeStageId, onSelectStage }: InternalSvgProps) {
  const nodes = [
    { id: stages[0]?.id ?? 'patient-intake', x: 40, w: 180, title: 'patient intake', sub: 'telemetry form' },
    { id: stages[1]?.id ?? 'triage-queue', x: 260, w: 180, title: 'triage queue', sub: 'priority sorting' },
    { id: stages[2]?.id ?? 'drf-api', x: 480, w: 170, title: 'Django REST', sub: 'secure endpoints' },
    { id: stages[3]?.id ?? 'secure-storage', x: 670, w: 170, title: 'PostgreSQL', sub: 'encrypted audit' },
  ];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 872 252"
        className="w-full min-w-[680px] h-auto select-none"
        role="img"
        aria-label="Aurevia architecture: patient intake telemetry, triage priority queue, Django REST endpoints, and encrypted PostgreSQL clinical record storage."
      >
        <text x="40" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          clinical workflow pipeline
        </text>
        <text x="700" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          React · Django · PostgreSQL
        </text>

        {nodes.slice(0, -1).map((node, i) => {
          const next = nodes[i + 1];
          const x1 = node.x + node.w;
          const x2 = next.x - 4;
          return (
            <g key={node.id}>
              <line x1={x1} y1="64" x2={x2} y2="64" stroke="#e6e9ec" strokeOpacity="0.45" strokeWidth="1.1" />
              <polygon points={`${next.x},64 ${x2 - 2},61 ${x2 - 2},67`} fill="#e6e9ec" fillOpacity="0.55" />
            </g>
          );
        })}

        {nodes.map((node) => {
          const active = activeStageId === node.id;
          return (
            <g key={node.id} onClick={() => onSelectStage(node.id)} className="cursor-pointer">
              <rect
                x={node.x}
                y="40"
                width={node.w}
                height="48"
                fill={active ? '#e4501b' : '#13161b'}
                fillOpacity={active ? 0.12 : 0.9}
                stroke={active ? '#e4501b' : '#e6e9ec'}
                strokeOpacity={active ? 1 : 0.45}
                strokeWidth={active ? 1.5 : 1}
              />
              <text x={node.x + 12} y="60" className="font-mono-tech" fontSize="11" fill={active ? '#e4501b' : '#e6e9ec'} fontWeight={active ? 600 : 400}>
                {node.title}
              </text>
              <text x={node.x + 12} y="76" className="font-mono-tech fill-[#7f868e]" fontSize="9.5">
                {node.sub}
              </text>
            </g>
          );
        })}

        <text x="40" y="130" className="font-mono-tech fill-[#7f868e]" fontSize="10.5">
          role-based access control · encrypted health records · streamlined appointment intake
        </text>
        <line x1="40" y1="210" x2="840" y2="210" stroke="#e6e9ec" strokeOpacity="0.16" strokeDasharray="3 3" />
        <text x="40" y="232" className="font-mono-tech fill-[#a4aab1]" fontSize="10">
          modernizing clinical practice management with secure backend architecture
        </text>
        <text x="840" y="232" textAnchor="end" className="font-mono-tech fill-[#e4501b]" fontSize="10">
          secure patient data management
        </text>
      </svg>
    </div>
  );
}

function TrafficSvg({ stages, activeStageId, onSelectStage }: InternalSvgProps) {
  const nodes = [
    { id: stages[0]?.id ?? 'stream-ingest', x: 40, w: 180, title: 'stream ingest', sub: 'video capture' },
    { id: stages[1]?.id ?? 'yolo-detect', x: 260, w: 180, title: 'YOLOv8', sub: 'object detection' },
    { id: stages[2]?.id ?? 'color-extract', x: 480, w: 170, title: 'color extract', sub: 'histogram analysis' },
    { id: stages[3]?.id ?? 'analytics-export', x: 670, w: 170, title: 'analytics', sub: 'Pandas export' },
  ];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 872 252"
        className="w-full min-w-[680px] h-auto select-none"
        role="img"
        aria-label="Traffic detection architecture: video stream ingest, YOLOv8 object detection, HSV color histogram extraction, and Pandas analytics export."
      >
        <text x="40" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          computer vision traffic telemetry
        </text>
        <text x="700" y="22" className="font-mono-tech fill-[#7f868e]" fontSize="11">
          Python · OpenCV · YOLOv8
        </text>

        {nodes.slice(0, -1).map((node, i) => {
          const next = nodes[i + 1];
          const x1 = node.x + node.w;
          const x2 = next.x - 4;
          return (
            <g key={node.id}>
              <line x1={x1} y1="64" x2={x2} y2="64" stroke="#e6e9ec" strokeOpacity="0.45" strokeWidth="1.1" />
              <polygon points={`${next.x},64 ${x2 - 2},61 ${x2 - 2},67`} fill="#e6e9ec" fillOpacity="0.55" />
            </g>
          );
        })}

        {nodes.map((node) => {
          const active = activeStageId === node.id;
          return (
            <g key={node.id} onClick={() => onSelectStage(node.id)} className="cursor-pointer">
              <rect
                x={node.x}
                y="40"
                width={node.w}
                height="48"
                fill={active ? '#e4501b' : '#13161b'}
                fillOpacity={active ? 0.12 : 0.9}
                stroke={active ? '#e4501b' : '#e6e9ec'}
                strokeOpacity={active ? 1 : 0.45}
                strokeWidth={active ? 1.5 : 1}
              />
              <text x={node.x + 12} y="60" className="font-mono-tech" fontSize="11" fill={active ? '#e4501b' : '#e6e9ec'} fontWeight={active ? 600 : 400}>
                {node.title}
              </text>
              <text x={node.x + 12} y="76" className="font-mono-tech fill-[#7f868e]" fontSize="9.5">
                {node.sub}
              </text>
            </g>
          );
        })}

        <text x="40" y="130" className="font-mono-tech fill-[#7f868e]" fontSize="10.5">
          vehicle bounding box tracking · HSV color space histograms · CSV analytics logging
        </text>
        <line x1="40" y1="210" x2="840" y2="210" stroke="#e6e9ec" strokeOpacity="0.16" strokeDasharray="3 3" />
        <text x="40" y="232" className="font-mono-tech fill-[#a4aab1]" fontSize="10">
          extracting vehicle volume, type and color composition from urban traffic streams
        </text>
        <text x="840" y="232" textAnchor="end" className="font-mono-tech fill-[#e4501b]" fontSize="10">
          automated traffic telemetry
        </text>
      </svg>
    </div>
  );
}
