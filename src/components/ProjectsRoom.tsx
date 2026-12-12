import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { ProjectDiagram } from './ProjectDiagrams';
import { TiltSheet } from './TiltSheet';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsRoomProps {
  projects: ProjectItem[];
  onScrollToProject?: (projectId: string) => void;
}

export function ProjectsRoom({
  projects,
  onScrollToProject,
}: ProjectsRoomProps) {
  const [activeProjectId, setActiveProjectId] = useState<string>(
    projects[0]?.id ?? ''
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      projects.forEach((project) => {
        const el = document.getElementById(project.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 48%',
          end: 'bottom 36%',
          onEnter: () => setActiveProjectId(project.id),
          onEnterBack: () => setActiveProjectId(project.id),
        });
      });
    });

    return () => ctx.revert();
  }, [projects]);

  const scrollToProject = (id: string) => {
    setActiveProjectId(id);
    if (onScrollToProject) {
      onScrollToProject(id);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Group projects by collection
  const collectionMap = new Map<string, ProjectItem[]>();
  projects.forEach((p) => {
    const col = p.collection || 'Selected Work';
    if (!collectionMap.has(col)) {
      collectionMap.set(col, []);
    }
    collectionMap.get(col)!.push(p);
  });
  const collectionEntries = Array.from(collectionMap.entries());

  return (
    <section
      id="work"
      data-room-section="work"
      aria-label="Projects"
      className="bg-[#0d0f12] text-[#e6e9ec] border-b border-[#e6e9ec]/14"
    >
      <div className="w-full flex flex-col lg:flex-row">
        {/* Left Sticky Rail */}
        <div className="w-full lg:w-[34%] lg:min-w-[340px] lg:max-w-[470px] px-5 md:px-10 py-12 lg:py-[var(--room-pad)] lg:border-r border-[#e6e9ec]/14">
          <div data-room-sign className="lg:sticky lg:top-[84px]">
            <h2 className="sr-only">Projects</h2>
            <div className="space-y-8">
              {collectionEntries.map(([collectionName, colProjects]) => (
                <div key={collectionName}>
                  <h3 className="font-mono-tech text-[12px] uppercase tracking-[0.06em] text-[#7f868e] mb-4">
                    {collectionName}
                  </h3>
                  <ul className="space-y-3.5">
                    {colProjects.map((project) => {
                      const globalIdx = projects.findIndex(
                        (p) => p.id === project.id
                      );
                      const isActive = activeProjectId === project.id;
                      return (
                        <li key={project.id}>
                          <a
                            href={`#${project.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              scrollToProject(project.id);
                            }}
                            className={`group inline-flex items-baseline gap-3 text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4501b] ${
                              isActive
                                ? 'text-white font-medium'
                                : 'text-[#e6e9ec] hover:text-white'
                            }`}
                          >
                            <span
                              className="font-mono-tech text-[13px] tabular-nums text-[#e4501b] shrink-0 font-normal"
                            >
                              {String(globalIdx + 1).padStart(2, '0')}
                            </span>
                            <span className="tracking-[-0.01em]">{project.title}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Project Monographs grouped by Collection */}
        <div className="flex-1 px-5 md:px-10 lg:px-14 py-12 lg:py-[var(--room-pad)] space-y-24">
          {collectionEntries.map(([collectionName, colProjects], colIdx) => {
            const sample = colProjects[0];
            const colNum = sample?.collectionNumber || '01';
            const colSub = sample?.collectionSubtitle || '';

            return (
              <div
                key={collectionName}
                className={`space-y-16 ${
                  colIdx > 0 ? 'border-t border-[#e6e9ec]/20 pt-16' : ''
                }`}
              >
                {/* Collection Entrance Header */}
                <div className="pb-6 border-b border-[#e6e9ec]/14 space-y-2.5">
                  <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.18em] text-[#e4501b]">
                    COLLECTION {colNum}
                  </span>
                  <h3 className="text-[clamp(1.85rem,3.5vw,3rem)] font-normal tracking-[-0.03em] leading-[1.05] text-[#e6e9ec]">
                    {collectionName}
                  </h3>
                  <p className="text-[16px] text-[#a4aab1] max-w-[65ch]">
                    {colSub}
                  </p>
                </div>

              {colProjects.map((project) => {
                const globalIdx = projects.findIndex((p) => p.id === project.id);
                return (
                  <article
                    key={project.id}
                    id={project.id}
                    className="scroll-mt-[84px] pt-10 border-t border-[#e6e9ec]/14 first:pt-0 first:border-t-0"
                  >
                    {/* Monograph Header */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                      <div className="md:col-span-6 space-y-2">
                        <p className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#e4501b]">
                          Exhibit {String(globalIdx + 1).padStart(2, '0')}
                        </p>
                        <h4
                          data-reveal
                          className="text-[clamp(2rem,4vw,3.4rem)] font-normal tracking-[-0.03em] leading-[1.05] text-[#e6e9ec]"
                        >
                          {project.title}
                        </h4>
                      </div>
                      <div className="md:col-span-6 space-y-3">
                      <p
                        data-reveal
                        style={{ '--i': 1 } as React.CSSProperties}
                        className="text-[16.5px] leading-[1.55] text-[#e6e9ec]"
                      >
                        {project.summary}
                      </p>
                      <p
                        data-reveal
                        style={{ '--i': 2 } as React.CSSProperties}
                        className="font-mono-tech text-[12px] text-[#7f868e]"
                      >
                        {project.stack}
                      </p>
                      <div
                        data-reveal
                        style={{ '--i': 3 } as React.CSSProperties}
                        className="flex items-center gap-5 pt-1"
                      >
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="museum-ext inline-flex items-center gap-1 text-[13.5px] text-[#e6e9ec] border-b border-[#e6e9ec]/45 pb-0.5 transition-colors hover:border-[#e4501b] hover:text-[#e4501b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4501b]"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight size={13} />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="museum-ext inline-flex items-center gap-1 text-[13.5px] text-[#e6e9ec] border-b border-[#e6e9ec]/45 pb-0.5 transition-colors hover:border-[#e4501b] hover:text-[#e4501b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4501b]"
                          >
                            <span>Live demo</span>
                            <ArrowUpRight size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Interactive SVG Architecture Figure with 3D tilt + scroll parallax */}
                  <div data-reveal>
                    <TiltSheet dataDepth={-0.02}>
                      <ProjectDiagram
                        type={project.diagramType}
                        stages={project.diagramStages}
                        caption={project.figureCaption}
                      />
                    </TiltSheet>
                  </div>

                  {/* 4-Part Definition Grid */}
                  <dl className="mt-10 divide-y divide-[#e6e9ec]/14">
                    <div
                      data-reveal
                      className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4"
                    >
                      <dt className="md:col-span-4 font-mono-tech text-[11.5px] uppercase tracking-[0.1em] text-[#7f868e]">
                        Problem
                      </dt>
                      <dd className="md:col-span-8 text-[15.5px] leading-[1.65] text-[#e6e9ec]">
                        {project.problem}
                      </dd>
                    </div>

                    <div
                      data-reveal
                      className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4"
                    >
                      <dt className="md:col-span-4 font-mono-tech text-[11.5px] uppercase tracking-[0.1em] text-[#7f868e]">
                        What I built
                      </dt>
                      <dd className="md:col-span-8">
                        <ul className="space-y-2.5 text-[15.5px] leading-[1.6] text-[#e6e9ec]">
                          {project.whatIBuilt.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-[9px] w-1.5 h-[1px] bg-[#7f868e] shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>

                    <div
                      data-reveal
                      className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4"
                    >
                      <dt className="md:col-span-4 font-mono-tech text-[11.5px] uppercase tracking-[0.1em] text-[#7f868e]">
                        The decision
                      </dt>
                      <dd className="md:col-span-8 space-y-2.5">
                        <p className="text-[16px] font-medium text-[#e6e9ec]">
                          {project.decisionTitle}
                        </p>
                        <p className="text-[15.5px] leading-[1.65] text-[#a4aab1]">
                          {project.decisionBody}
                        </p>
                      </dd>
                    </div>

                    <div
                      data-reveal
                      className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4"
                    >
                      <dt className="md:col-span-4 font-mono-tech text-[11.5px] uppercase tracking-[0.1em] text-[#7f868e]">
                        Outcome
                      </dt>
                      <dd className="md:col-span-8 space-y-4">
                        {project.outcomeSummary && (
                          <p className="text-[15.5px] leading-[1.6] text-[#e6e9ec]">
                            {project.outcomeSummary}
                          </p>
                        )}
                        <table className="w-full text-left border-collapse">
                          <tbody className="divide-y divide-[#e6e9ec]/12">
                            {project.outcomes.map((row) => (
                              <tr key={row.label}>
                                <td className="py-2.5 pr-6 font-mono-tech text-[16px] font-medium text-[#e6e9ec] tabular-nums whitespace-nowrap">
                                  {row.value}
                                </td>
                                <td className="py-2.5 text-[14.5px] text-[#a4aab1]">
                                  {row.label}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </dd>
                    </div>
                  </dl>

                  {/* Planned Development Callout */}
                  {project.planned && (
                    <div
                      data-reveal
                      className="mt-6 border-l-2 border-[#e4501b] bg-[#13161b] pl-6 pr-6 py-5"
                    >
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#e4501b]">
                        {project.planned.eyebrow}
                      </p>
                      <h5 className="mt-2 text-[19px] font-normal tracking-tight text-[#e6e9ec]">
                        {project.planned.title}
                      </h5>
                      <p className="mt-2 text-[15px] leading-[1.6] text-[#a4aab1] max-w-[65ch]">
                        {project.planned.description}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        );
      })}
        </div>
      </div>
    </section>
  );
}
