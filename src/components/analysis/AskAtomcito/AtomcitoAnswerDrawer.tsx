import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { AtomcitoAnswerDrawerProps } from "../../../types/types";

export default function AtomcitoAnswerDrawer({
  open,
  onClose,
  title,
  content,
}: AtomcitoAnswerDrawerProps) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div key="atomcito-answer" className="fixed inset-0 z-100 flex justify-end">
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Respuesta de Atomcito"
            className="relative flex h-full w-full max-w-xl flex-col border-l border-[#CDE8E5] bg-white
                       dark:border-[#3E432E]/70 dark:bg-linear-to-b dark:from-[#3E432E]/25 dark:to-black dark:bg-black"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#CDE8E5] p-5 dark:border-[#3E432E]/60">
              <div className="min-w-0">
                <h2 className="font-bold text-slate-900 dark:text-white">
                  Respuesta de Atomcito
                </h2>

                {title && (
                  <p className="mt-1 wrap-break-word text-sm text-slate-500 dark:text-gray-400">
                    {title}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#CDE8E5] text-slate-600 transition hover:border-[#4D869C] hover:text-[#4D869C] dark:border-[#3E432E] dark:text-gray-300 dark:hover:border-[#A7D129] dark:hover:text-[#A7D129]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-5">
              <p className="whitespace-pre-wrap wrap-break-word text-sm leading-6 text-slate-700 dark:text-gray-200">
                {content}
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}