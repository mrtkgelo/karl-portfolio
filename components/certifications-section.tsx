"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FolderOpen } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import CertificatePreviewDialog from "@/components/certificate-preview-dialog";
import {
  certificationFolders,
  type Certificate,
} from "@/data/certifications";

const previewLimit = 3;
const emptyPreviewSheets = [0, 1, 2];

export default function CertificationsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredFolderId, setHoveredFolderId] = useState<string | null>(null);
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);
  const activeFolderId = hoveredFolderId ?? selectedFolderId;
  const certificateCount = certificationFolders.reduce(
    (count, folder) => count + folder.certificates.length,
    0,
  );

  return (
    <>
      <section
        className="next-section certifications-section-shell"
        id="certification"
        aria-labelledby="certifications-title"
      >
        <div className="experience-glow" aria-hidden="true" />
        <div className="certifications-inner">
          <motion.header
            className="certifications-heading"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              ease: "easeOut",
            }}
          >
            <div>
              <p className="experience-eyebrow">05 / Learning in practice</p>
              <h2 className="next-section-title" id="certifications-title">
                Certifications<span>.</span>
              </h2>
            </div>
            <p className="experience-intro">
              A growing archive of leadership, networking, and computer
              science certificates. Hover to preview a folder, or open it to
              view every certificate inside.
            </p>
          </motion.header>

          <div className="certifications-count">
            <span>
              <strong>{certificateCount.toString().padStart(2, "0")}</strong>{" "}
              {certificateCount === 1 ? "certificate" : "certificates"}
            </span>
            <span>
              {certificationFolders.length.toString().padStart(2, "0")} FOLDERS
            </span>
          </div>

          <div className="certification-folders">
            {certificationFolders.map((folder, folderIndex) => {
              const isOpen = activeFolderId === folder.id;
              const visibleCertificates = folder.certificates.slice(
                0,
                previewLimit,
              );
              const filesId = `certification-files-${folder.id}`;
              const showEmptySheets = folder.certificates.length === 0;

              return (
                <motion.article
                  className={`certification-folder-row${isOpen ? " is-open" : ""}${folder.certificates.length > previewLimit ? " has-more" : ""}`}
                  key={folder.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.48,
                    delay: shouldReduceMotion ? 0 : folderIndex * 0.08,
                    ease: "easeOut",
                  }}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") {
                      setHoveredFolderId(folder.id);
                    }
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse") {
                      setHoveredFolderId(null);
                    }
                  }}
                  onFocusCapture={() => setHoveredFolderId(folder.id)}
                  onBlurCapture={(event) => {
                    const nextTarget = event.relatedTarget;
                    if (
                      !(nextTarget instanceof Node) ||
                      !event.currentTarget.contains(nextTarget)
                    ) {
                      setHoveredFolderId(null);
                    }
                  }}
                >
                  <Link
                    className="certification-folder"
                    href={`/certifications/${folder.id}`}
                    aria-label={`Open ${folder.title} certificate folder`}
                  >
                    <span className="certification-folder-tab" aria-hidden="true" />
                    <span className="certification-folder-topline">
                      <FolderOpen
                        size={20}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span>{folder.status}</span>
                    </span>
                    <span className="certification-folder-title">
                      {folder.title}
                    </span>
                    <span className="certification-folder-bottom">
                      <span>
                        {folder.certificates.length
                          .toString()
                          .padStart(2, "0")}{" "}
                        {folder.certificates.length === 1
                          ? "CERTIFICATE"
                          : "CERTIFICATES"}
                      </span>
                      <span>{isOpen ? "PREVIEW" : "OPEN FOLDER"}</span>
                    </span>
                  </Link>

                  <div
                    className="certification-files"
                    id={filesId}
                    aria-label={`${folder.title} certificate previews`}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                  >
                    {showEmptySheets
                      ? emptyPreviewSheets.map((sheet) => (
                          <div
                            className={`certification-empty-file certification-empty-file--${sheet + 1}`}
                            key={sheet}
                            aria-hidden="true"
                          >
                            <span>Add certificate scan</span>
                          </div>
                        ))
                      : visibleCertificates.map((certificate, fileIndex) => (
                          <button
                            className={`certification-file certification-file--${fileIndex + 1}`}
                            key={certificate.id}
                            type="button"
                            aria-label={`View ${certificate.title}`}
                            onClick={() => {
                              setSelectedFolderId(folder.id);
                              setSelectedCertificate(certificate);
                            }}
                          >
                            <Image
                              src={certificate.image}
                              alt={certificate.alt}
                              fill
                              sizes="(max-width: 760px) 85vw, 25vw"
                            />
                            <span className="certification-file-title">
                              {certificate.title}
                            </span>
                          </button>
                        ))}
                  </div>

                  {folder.certificates.length > previewLimit && (
                    <Link
                      className="certification-view-all"
                      href={`/certifications/${folder.id}`}
                      aria-label={`View all ${folder.certificates.length} ${folder.title} certificates`}
                    >
                      View all {folder.certificates.length}
                      <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
                    </Link>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <CertificatePreviewDialog
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </>
  );
}
