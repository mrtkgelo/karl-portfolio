"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import type { Certificate } from "@/data/certifications";

export default function CertificatePreviewDialog({
  certificate,
  onClose,
}: {
  certificate: Certificate | null;
  onClose: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && certificate && !dialog.open) dialog.showModal();
  }, [certificate]);

  return (
    <dialog
      className="certification-dialog"
      ref={dialogRef}
      aria-label={certificate ? `${certificate.title} certificate` : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <AnimatePresence
        onExitComplete={() => {
          if (dialogRef.current?.open) dialogRef.current.close();
        }}
      >
        {certificate && (
          <motion.article
            className="certification-dialog-content"
            key={certificate.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
          >
            <div className="certification-dialog-topline">
              <span>Certificate preview</span>
              <button
                className="certification-dialog-close"
                type="button"
                aria-label="Close certificate preview"
                onClick={onClose}
              >
                <X size={18} strokeWidth={1.7} aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
            <div className="certification-dialog-image">
              {certificate.image && (
                <Image
                  src={certificate.image}
                  alt={certificate.alt}
                  fill
                  sizes="(max-width: 760px) 94vw, 80vw"
                  unoptimized
                />
              )}
            </div>
            <h2>{certificate.title}</h2>
            <p>
              {certificate.issuer} · {certificate.date}
            </p>
          </motion.article>
        )}
      </AnimatePresence>
    </dialog>
  );
}
