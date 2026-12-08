import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { EngineeringNote } from '../types/portfolio';

interface NotesRoomProps {
  intro: string;
  notes: EngineeringNote[];
}

export function NotesRoom({ intro, notes }: NotesRoomProps) {
  const [selectedNote, setSelectedNote] = useState<EngineeringNote | null>(null);

  useEffect(() => {
    if (!selectedNote) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedNote(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNote]);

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
          <p
            data-reveal
            className="text-[17px] leading-[1.6] text-[#e6e9ec] max-w-[44ch] mb-10"
          >
            {intro}
          </p>

          <ul className="divide-y divide-[#e6e9ec]/14 border-t border-b border-[#e6e9ec]/14">
            {notes.map((note, idx) => (
              <li
                key={note.id}
                data-reveal
                style={{ '--i': idx % 4 } as React.CSSProperties}
              >
                <button
                  type="button"
                  onClick={() => setSelectedNote(note)}
                  className="group w-full py-7 text-left grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline cursor-pointer transition-colors hover:bg-[#e6e9ec]/[0.04] px-2 -mx-2 focus-visible:outline-2 focus-visible:outline-[#e4501b]"
                >
                  <div className="md:col-span-3 font-mono-tech text-[11.5px] text-[#7f868e]">
                    <span className="block text-[#a4aab1]">{note.topic}</span>
                    <span className="block mt-0.5">{note.status}</span>
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="text-[19px] font-normal tracking-tight leading-[1.25] text-[#e6e9ec] group-hover:text-[#e4501b] transition-colors inline-flex items-baseline gap-1.5">
                      <span>{note.title}</span>
                      <ArrowUpRight
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                      />
                    </h3>
                  </div>
                  <p className="md:col-span-4 text-[14.5px] leading-[1.6] text-[#a4aab1]">
                    {note.excerpt}
                  </p>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Reading Room Outline Modal */}
      <AnimatePresence>
        {selectedNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0d0f12]/75 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedNote(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="note-dialog-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-[#13161b] text-[#e6e9ec] border border-[#e6e9ec]/20 p-6 md:p-9 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="font-mono-tech text-[11.5px] text-[#7f868e]">
                  <span>{selectedNote.topic}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#e4501b]">{selectedNote.status}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedNote(null)}
                  aria-label="Close reading note"
                  className="p-1.5 text-[#a4aab1] hover:text-[#e6e9ec] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e4501b]"
                >
                  <X size={18} />
                </button>
              </div>

              <h3
                id="note-dialog-title"
                className="mt-4 text-[26px] font-normal tracking-tight leading-[1.2]"
              >
                {selectedNote.title}
              </h3>

              <p className="mt-3 text-[15px] leading-[1.6] text-[#a4aab1]">
                {selectedNote.excerpt}
              </p>

              <div className="mt-6 pt-5 border-t border-[#e6e9ec]/14">
                <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#7f868e] mb-3">
                  Working outline
                </h4>
                <ul className="space-y-2.5 text-[14.5px] leading-[1.55] text-[#e6e9ec]">
                  {selectedNote.outline.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#e6e9ec]/14">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#e4501b] block mb-1">
                  Core thesis
                </span>
                <p className="text-[14.5px] leading-[1.6] text-[#e6e9ec]">
                  {selectedNote.keyTakeaway}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
