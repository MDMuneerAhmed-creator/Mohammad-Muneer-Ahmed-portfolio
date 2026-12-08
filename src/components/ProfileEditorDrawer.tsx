import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RotateCcw, Save, X } from 'lucide-react';
import { PortfolioProfile } from '../types/portfolio';
import { validatePortfolioProfile } from '../utils/portfolioUtils';

interface ProfileEditorDrawerProps {
  isOpen: boolean;
  profile: PortfolioProfile;
  onClose: () => void;
  onSave: (updated: PortfolioProfile) => void;
  onReset: () => void;
}

export function ProfileEditorDrawer({
  isOpen,
  profile,
  onClose,
  onSave,
  onReset,
}: ProfileEditorDrawerProps) {
  const [draft, setDraft] = useState<PortfolioProfile>(profile);
  const [errors, setErrors] = useState<{
    firstName?: string;
    lastName?: string;
    role?: string;
    email?: string;
  }>({});

  useEffect(() => {
    if (isOpen) {
      setDraft(profile);
      setErrors({});
    }
  }, [isOpen, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validatePortfolioProfile(draft);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }
    onSave(draft);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#141311]/60 backdrop-blur-xs flex justify-end"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="editor-drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg h-full bg-[#f1efeb] text-[#141311] border-l border-[#141311]/20 flex flex-col"
          >
            <div className="px-6 py-5 border-b border-[#141311]/16 flex items-center justify-between">
              <div>
                <h2
                  id="editor-drawer-title"
                  className="text-[17px] font-medium tracking-tight"
                >
                  Edit Portfolio Info
                </h2>
                <p className="font-mono-tech text-[11px] text-[#69655e] mt-0.5">
                  Changes persist locally in your browser
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close editor"
                className="p-2 text-[#4a4743] hover:text-[#141311] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e4501b]"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex-1 overflow-y-auto px-6 py-6 space-y-5"
            >
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="edit-firstName"
                    className="block font-mono-tech text-[11px] text-[#4a4743] mb-1"
                  >
                    First name
                  </label>
                  <input
                    id="edit-firstName"
                    type="text"
                    value={draft.firstName}
                    onChange={(e) =>
                      setDraft({ ...draft, firstName: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white border border-[#141311]/25 text-[14px] focus:outline-none focus:border-[#e4501b]"
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-[11px] text-[#e4501b]">
                      {errors.firstName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="edit-middleName"
                    className="block font-mono-tech text-[11px] text-[#4a4743] mb-1"
                  >
                    Middle name
                  </label>
                  <input
                    id="edit-middleName"
                    type="text"
                    value={draft.middleName}
                    onChange={(e) =>
                      setDraft({ ...draft, middleName: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white border border-[#141311]/25 text-[14px] focus:outline-none focus:border-[#e4501b]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-lastName"
                    className="block font-mono-tech text-[11px] text-[#4a4743] mb-1"
                  >
                    Last name
                  </label>
                  <input
                    id="edit-lastName"
                    type="text"
                    value={draft.lastName}
                    onChange={(e) =>
                      setDraft({ ...draft, lastName: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white border border-[#141311]/25 text-[14px] focus:outline-none focus:border-[#e4501b]"
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-[11px] text-[#e4501b]">
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-role"
                  className="block font-mono-tech text-[11px] text-[#4a4743] mb-1"
                >
                  Role headline
                </label>
                <input
                  id="edit-role"
                  type="text"
                  value={draft.role}
                  onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#141311]/25 text-[14px] focus:outline-none focus:border-[#e4501b]"
                />
                {errors.role && (
                  <p className="mt-1 text-[11px] text-[#e4501b]">{errors.role}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="edit-meta"
                  className="block font-mono-tech text-[11px] text-[#4a4743] mb-1"
                >
                  Location &amp; degree line
                </label>
                <input
                  id="edit-meta"
                  type="text"
                  value={draft.metaLine}
                  onChange={(e) =>
                    setDraft({ ...draft, metaLine: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-white border border-[#141311]/25 text-[14px] focus:outline-none focus:border-[#e4501b]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-summary"
                  className="block font-mono-tech text-[11px] text-[#4a4743] mb-1"
                >
                  Hero statement
                </label>
                <textarea
                  id="edit-summary"
                  rows={3}
                  value={draft.heroSummary}
                  onChange={(e) =>
                    setDraft({ ...draft, heroSummary: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-white border border-[#141311]/25 text-[14px] focus:outline-none focus:border-[#e4501b]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="edit-email"
                    className="block font-mono-tech text-[11px] text-[#4a4743] mb-1"
                  >
                    Email
                  </label>
                  <input
                    id="edit-email"
                    type="email"
                    value={draft.email}
                    onChange={(e) =>
                      setDraft({ ...draft, email: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white border border-[#141311]/25 text-[14px] focus:outline-none focus:border-[#e4501b]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-[11px] text-[#e4501b]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="edit-github"
                    className="block font-mono-tech text-[11px] text-[#4a4743] mb-1"
                  >
                    GitHub URL
                  </label>
                  <input
                    id="edit-github"
                    type="url"
                    value={draft.githubUrl}
                    onChange={(e) =>
                      setDraft({ ...draft, githubUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white border border-[#141311]/25 text-[14px] focus:outline-none focus:border-[#e4501b]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-linkedin"
                  className="block font-mono-tech text-[11px] text-[#4a4743] mb-1"
                >
                  LinkedIn URL
                </label>
                <input
                  id="edit-linkedin"
                  type="url"
                  value={draft.linkedinUrl}
                  onChange={(e) =>
                    setDraft({ ...draft, linkedinUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-white border border-[#141311]/25 text-[14px] focus:outline-none focus:border-[#e4501b]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-contact-headline"
                  className="block font-mono-tech text-[11px] text-[#4a4743] mb-1"
                >
                  Contact headline
                </label>
                <input
                  id="edit-contact-headline"
                  type="text"
                  value={draft.contactHeadline}
                  onChange={(e) =>
                    setDraft({ ...draft, contactHeadline: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-white border border-[#141311]/25 text-[14px] focus:outline-none focus:border-[#e4501b]"
                />
              </div>

              <div className="pt-4 border-t border-[#141311]/16 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[12.5px] font-mono-tech text-[#4a4743] hover:text-[#141311] cursor-pointer"
                >
                  <RotateCcw size={13} />
                  <span>Reset defaults</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141311] text-[#f1efeb] text-[13px] font-medium hover:bg-[#e4501b] transition-colors cursor-pointer"
                >
                  <Save size={14} />
                  <span>Save changes</span>
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
