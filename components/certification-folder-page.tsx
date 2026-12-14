"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileImage, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import CertificatePreviewDialog from "@/components/certificate-preview-dialog";
import type { Certificate, CertificationFolder } from "@/data/certifications";

export default function CertificationFolderPage({
  folder,
}: {
  folder: CertificationFolder;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);

  return (
    <>
      <main className="certification-page">
        <div className="certification-page-toolbar">
          <Link
            className="certification-page-back"
            href="/#certification"
            aria-label="Close folder and return to certifications"
          >
            <X size={19} strokeWidth={1.7} aria-hidden="true" />
            <span>Close</span>
          </Link>
        </div>
        <section
          className="certification-page-content"
          aria-labelledby="certification-page-title"
        >
          <motion.header
            className="certification-page-heading"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
          >
            <p className="experience-eyebrow">{folder.status}</p>
            <h1 id="certification-page-title">{folder.title}</h1>
            <p>{folder.description}</p>
          </motion.header>

          <div className="certification-page-count">
            <span>
              <strong>{folder.certificates.length.toString().padStart(2, "0")}</strong>{" "}
              {folder.certificates.length === 1 ? "certificate" : "certificates"}
            </span>
            <span>FOLDER / {folder.id.toUpperCase()}</span>
          </div>

          {folder.certificates.length > 0 ? (
            <div className="certification-gallery">
              {folder.certificates.map((certificate, index) => (
                <motion.button
                  className="certification-gallery-card"
                  key={certificate.id}
                  type="button"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.42,
                    delay: shouldReduceMotion ? 0 : Math.min(index, 4) * 0.06,
                  }}
                  onClick={() => setSelectedCertificate(certificate)}
                >
                  <span className="certification-gallery-image">
                    {certificate.image ? (
                      <Image
                        src={certificate.image}
                        alt={certificate.alt}
                        fill
                        sizes="(max-width: 760px) 90vw, 40vw"
                        unoptimized
                      />
                    ) : (
                      <span className="certification-page-empty">
                        Scan not uploaded.
                      </span>
                    )}
                    <ArrowUpRight
                      className="certification-gallery-open"
                      size={18}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="certification-gallery-caption">
                    <strong>{certificate.title}</strong>
                    <span>
                      {certificate.issuer} · {certificate.date}
                    </span>
                  </span>
                </motion.button>
              ))}
            </div>
          ) : (
            <div className="certification-page-empty">
              <FileImage size={26} strokeWidth={1.5} aria-hidden="true" />
              <strong>
                {folder.id === "computer-science"
                  ? "This folder is on the way."
                  : "No certificate scans added yet."}
              </strong>
              <span>
                Landscape certificate images will appear here when they&apos;re
                added.
              </span>
            </div>
          )}
        </section>
      </main>
      <CertificatePreviewDialog
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </>
  );
}
