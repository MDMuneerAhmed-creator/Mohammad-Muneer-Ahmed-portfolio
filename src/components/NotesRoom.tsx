import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EngineeringNote } from '../types/portfolio';

interface NotesRoomProps {
  intro: string;
  notes: EngineeringNote[];
}

export function NotesRoom({ intro, notes }: NotesRoomProps) {
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

  return (
    <section
      id="notes"
      data-room-section="notes"
      aria-label="Notes"
      className="bg-[#0d0f12] text-[#e6e9ec] border-b border-[#e6e9ec]/14"
    >
      <div className="w-full flex flex-col lg:flex-row">
        {/* Left Sticky Rail */}
        <div className="w-full lg:w-[34%] lg:min-w-[340px] lg:max-w-[470px] px-5 md:px-10 py-12 lg:py-[var(--room-pad)] lg:border-r border-[#e6e9ec]/14">
          <div data-room-sign className="lg:sticky lg:top-[84px]">
            <h2 className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#e6e9ec]">
              Notes
            </h2>
            <p className="mt-1.5 font-mono-tech text-[11.5px] text-[#7f868e]">
              Reading room
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-1 px-5 md:px-10 lg:px-14 py-12 lg:py-[var(--room-pad)]">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
            <p
              data-reveal
              className="text-[17px] leading-[1.6] text-[#e6e9ec] max-w-[44ch]"
            >
              {intro}
            </p>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#7f868e]">
              Index · {String(notes.length).padStart(2, '0')} entries
            </span>
          </div>

          <ul className="divide-y divide-[#e6e9ec]/14 border-t border-b border-[#e6e9ec]/14">
            {notes.map((note, idx) => {
              const isSelected = selectedNoteId === note.id;
              const entryNum = String(idx + 1).padStart(2, '0');
              return (
                <li
                  key={note.id}
                  data-reveal
                  style={{ '--i': idx % 4 } as React.CSSProperties}
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelectedNoteId((prev) =>
                        prev === note.id ? null : note.id
                      )
                    }
                    className={`group w-full py-7 text-left grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline cursor-pointer transition-colors hover:bg-[#e6e9ec]/[0.04] px-3 -mx-3 border-l-2 focus-visible:outline-2 focus-visible:outline-[#e4501b] ${
                      isSelected
                        ? 'bg-[#e6e9ec]/[0.04] border-[#e4501b]'
                        : 'border-transparent hover:border-[#e4501b]/50'
                    }`}
                  >
                    <div className="md:col-span-3 flex items-baseline gap-3 font-mono-tech text-[11.5px] text-[#7f868e]">
                      <span className="tabular-nums text-[#e4501b] shrink-0">
                        {entryNum}
                      </span>
                      <div>
                        <span className="block text-[#a4aab1] uppercase tracking-[0.06em]">
                          {note.topic}
                        </span>
                        <span className="block mt-0.5 text-[#7f868e]">
                          {note.status}
                        </span>
                      </div>
                    </div>
                    <div className="md:col-span-5">
                      <h3
                        className={`text-[19px] font-normal tracking-tight leading-[1.25] transition-colors inline-flex items-baseline gap-1.5 group-hover:text-[#e4501b] ${
                          isSelected ? 'text-[#e4501b]' : 'text-[#e6e9ec]'
                        }`}
                      >
                        <span>{note.title}</span>
                        <ArrowUpRight
                          size={14}
                          className={`transition-opacity shrink-0 group-hover:opacity-100 ${
                            isSelected ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </h3>
                    </div>
                    <p className="md:col-span-4 text-[14.5px] leading-[1.6] text-[#a4aab1]">
                      {note.excerpt}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
