"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  ContactRound,
  GraduationCap,
  Layers3,
  LogOut,
  Monitor,
  Moon,
  Plus,
  Save,
  Sun,
  Trash2,
} from "lucide-react";
import { useActionState, useEffect, useState } from "react";
import { savePortfolioAction, signOutAction } from "@/app/studio/actions";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import type {
  EducationStage,
  Experience,
  ExperienceGroup,
  PortfolioContent,
  StackGroup,
} from "@/lib/portfolio-content";
import type { Project } from "@/data/portfolio";

type Section =
  | "profile"
  | "experience"
  | "education"
  | "projects"
  | "stack"
  | "certifications"
  | "contact";
type StudioMode = "dev" | "offline";
type StudioTheme = "system" | "light" | "dark";

const themeStorageKey = "portfolio-studio-theme";
const themeChangeEvent = "portfolio-studio-theme-change";

function getStoredStudioTheme(): StudioTheme {
  const savedTheme = window.localStorage.getItem(themeStorageKey);
  return savedTheme === "light" || savedTheme === "dark" ? savedTheme : "system";
}

function subscribeToStudioTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(themeChangeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(themeChangeEvent, onChange);
  };
}

function setStoredStudioTheme(theme: StudioTheme) {
  window.localStorage.setItem(themeStorageKey, theme);
  window.dispatchEvent(new Event(themeChangeEvent));
}

const sections: { id: Section; label: string; Icon: typeof Layers3 }[] = [
  { id: "profile", label: "Profile", Icon: ContactRound },
  { id: "experience", label: "Experience", Icon: BriefcaseBusiness },
  { id: "education", label: "Education", Icon: GraduationCap },
  { id: "projects", label: "Projects", Icon: Layers3 },
  { id: "stack", label: "Tech stack", Icon: Layers3 },
  { id: "certifications", label: "Certifications", Icon: Award },
  { id: "contact", label: "Contact & links", Icon: ContactRound },
];

const createId = (prefix: string) =>
  `${prefix}-${crypto.randomUUID().slice(0, 8)}`;

function Field({
  label,
  value,
  onChange,
  multiline = false,
  type = "text",
  placeholder,
  wide = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  type?: string;
  placeholder?: string;
  wide?: boolean;
}) {
  return (
    <label className={`studio-field${wide ? " studio-field--wide" : ""}`}>
      <span>{label}</span>
      {multiline ? (
        <textarea
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          rows={4}
        />
      ) : (
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </label>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  onAdd,
  addLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  onAdd?: () => void;
  addLabel?: string;
}) {
  return (
    <header className="studio-section-heading">
      <div>
        <p className="studio-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p className="studio-muted">{description}</p>
      </div>
      {onAdd && (
        <button className="studio-secondary-button" type="button" onClick={onAdd}>
          <Plus size={16} aria-hidden="true" />
          {addLabel}
        </button>
      )}
    </header>
  );
}

function RemoveButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      className="studio-icon-button studio-remove-button"
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      <Trash2 size={16} aria-hidden="true" />
    </button>
  );
}

export default function StudioEditor({
  initialContent,
  email,
}: {
  initialContent: PortfolioContent;
  email: string;
}) {
  const [content, setContent] = useState(initialContent);
  const [activeSection, setActiveSection] = useState<Section>("profile");
  const [studioMode, setStudioMode] = useState<StudioMode>("dev");
  const [studioTheme, setStudioTheme] = useState<StudioTheme>("system");
  const [uploading, setUploading] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [saveState, saveAction, isSaving] = useActionState(savePortfolioAction, {
    ok: false,
    message: "",
  });

  useEffect(() => {
    const syncTheme = () => setStudioTheme(getStoredStudioTheme());
    const unsubscribe = subscribeToStudioTheme(syncTheme);
    syncTheme();
    return unsubscribe;
  }, []);

  const updateProject = (index: number, patch: Partial<Project>) => {
    setContent((current) => ({
      ...current,
      projects: current.projects.map((project, itemIndex) =>
        itemIndex === index ? { ...project, ...patch } : project,
      ),
    }));
  };

  const updateExperience = (
    groupIndex: number,
    entryIndex: number,
    patch: Partial<Experience>,
  ) => {
    setContent((current) => ({
      ...current,
      experienceGroups: current.experienceGroups.map((group, index) =>
        index === groupIndex
          ? {
              ...group,
              experiences: group.experiences.map((experience, itemIndex) =>
                itemIndex === entryIndex
                  ? { ...experience, ...patch }
                  : experience,
              ),
            }
          : group,
      ),
    }));
  };

  const updateExperienceGroup = (
    index: number,
    patch: Partial<ExperienceGroup>,
  ) => {
    setContent((current) => ({
      ...current,
      experienceGroups: current.experienceGroups.map((group, itemIndex) =>
        itemIndex === index ? { ...group, ...patch } : group,
      ),
    }));
  };

  const updateEducation = (index: number, patch: Partial<EducationStage>) => {
    setContent((current) => ({
      ...current,
      educationStages: current.educationStages.map((stage, itemIndex) =>
        itemIndex === index ? { ...stage, ...patch } : stage,
      ),
    }));
  };

  const updateStack = (index: number, patch: Partial<StackGroup>) => {
    setContent((current) => ({
      ...current,
      stackGroups: current.stackGroups.map((group, itemIndex) =>
        itemIndex === index ? { ...group, ...patch } : group,
      ),
    }));
  };

  const addCertificate = (folderIndex: number) => {
    setContent((current) => ({
      ...current,
      certificationFolders: current.certificationFolders.map((folder, index) =>
        index === folderIndex
          ? {
              ...folder,
              certificates: [
                ...folder.certificates,
                {
                  id: createId("certificate"),
                  title: "",
                  issuer: "",
                  date: "",
                  image: "",
                  alt: "",
                },
              ],
            }
          : folder,
      ),
    }));
  };

  const updateCertificate = (
    folderIndex: number,
    certificateIndex: number,
    patch: Partial<PortfolioContent["certificationFolders"][number]["certificates"][number]>,
  ) => {
    setContent((current) => ({
      ...current,
      certificationFolders: current.certificationFolders.map((folder, index) =>
        index === folderIndex
          ? {
              ...folder,
              certificates: folder.certificates.map((certificate, itemIndex) =>
                itemIndex === certificateIndex
                  ? { ...certificate, ...patch }
                  : certificate,
              ),
            }
          : folder,
      ),
    }));
  };

  const uploadImage = async (
    file: File,
    imageType:
      | "certificates"
      | "education-logos"
      | "experience-logos"
      | "projects"
      | "stack-logos",
    uploadId: string,
  ): Promise<string | null> => {
    setUploadError(null);
    if (!file.type.startsWith("image/")) {
      setUploadError("Choose an image file.");
      return null;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError("Images must be 10 MB or smaller.");
      return null;
    }

    setUploading(uploadId);
    try {
      const supabase = createSupabaseBrowserClient();
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
      const path = `${imageType}/${crypto.randomUUID()}-${safeName}`;
      const { error } = await supabase.storage
        .from("portfolio-assets")
        .upload(path, file, {
          cacheControl: "3600",
          contentType: file.type,
          upsert: false,
        });

      if (error) {
        setUploadError(`Upload failed: ${error.message}`);
        return null;
      }

      const { data } = supabase.storage
        .from("portfolio-assets")
        .getPublicUrl(path);
      return data.publicUrl;
    } catch (error) {
      setUploadError(
        error instanceof Error ? error.message : "Image upload failed.",
      );
      return null;
    } finally {
      setUploading(null);
    }
  };

  const uploadCertificate = async (
    folderIndex: number,
    certificateIndex: number,
    file: File,
    uploadId: string,
  ) => {
    const image = await uploadImage(file, "certificates", uploadId);
    if (image) updateCertificate(folderIndex, certificateIndex, { image });
  };

  const uploadExperienceLogo = async (
    groupIndex: number,
    entryIndex: number,
    file: File,
    uploadId: string,
  ) => {
    const logo = await uploadImage(file, "experience-logos", uploadId);
    if (logo) updateExperience(groupIndex, entryIndex, { logo });
  };

  const uploadEducationLogo = async (
    stageIndex: number,
    file: File,
    uploadId: string,
  ) => {
    const logo = await uploadImage(file, "education-logos", uploadId);
    if (logo) updateEducation(stageIndex, { logo });
  };

  const uploadStackLogo = async (
    groupIndex: number,
    technologyIndex: number,
    file: File,
    uploadId: string,
  ) => {
    const logo = await uploadImage(file, "stack-logos", uploadId);
    if (!logo) return;

    const group = content.stackGroups[groupIndex];
    updateStack(groupIndex, {
      technologies: group.technologies.map((technology, index) =>
        index === technologyIndex ? { ...technology, logo } : technology,
      ),
    });
  };

  const uploadProjectImage = async (
    projectIndex: number,
    file: File,
    uploadId: string,
  ) => {
    const image = await uploadImage(file, "projects", uploadId);
    if (image) updateProject(projectIndex, { image });
  };

  const addProject = () => {
    setContent((current) => ({
      ...current,
      projects: [
        ...current.projects,
        {
          slug: createId("project"),
          title: "",
          category: "",
          date: new Date().getFullYear().toString(),
          image: "",
          description: "",
          technologies: [],
          githubUrl: null,
          liveUrl: null,
          featured: false,
          isPlaceholder: false,
        },
      ],
    }));
  };

  const removeProject = (index: number) => {
    setContent((current) => ({
      ...current,
      projects: current.projects.filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const addExperience = (groupIndex: number) => {
    const experience: Experience = {
      id: createId("experience"),
      companyName: "",
      title: "",
      place: "",
      dateRange: "",
      description: "",
      logo: "",
    };
    updateExperienceGroup(groupIndex, {
      experiences: [
        ...content.experienceGroups[groupIndex].experiences,
        experience,
      ],
    });
  };

  const addEducation = () => {
    const stage: EducationStage = {
      id: createId("education"),
      label: "",
      institution: "",
      logo: "",
      program: "",
      dates: "",
      location: "",
      description: "",
    };
    setContent((current) => ({
      ...current,
      educationStages: [...current.educationStages, stage],
    }));
  };

  const removeEducation = (index: number) => {
    setContent((current) => ({
      ...current,
      educationStages: current.educationStages.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }));
  };

  const addTechnology = (groupIndex: number) => {
    const group = content.stackGroups[groupIndex];
    updateStack(groupIndex, {
      technologies: [
        ...group.technologies,
        { name: "", logo: "" },
      ],
    });
  };

  const addFolder = () => {
    setContent((current) => ({
      ...current,
      certificationFolders: [
        ...current.certificationFolders,
        {
          id: createId("folder"),
          title: "",
          status: "Certificate collection",
          description: "",
          certificates: [],
        },
      ],
    }));
  };

  const addExperienceGroup = () => {
    setContent((current) => ({
      ...current,
      experienceGroups: [
        ...current.experienceGroups,
        {
          id: createId("experience-group"),
          title: "",
          emptyMessage: "No experience added yet.",
          experiences: [],
        },
      ],
    }));
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case "profile":
        return (
          <>
            <SectionHeading
              eyebrow="01 / IDENTITY"
              title="Profile"
              description="Update the name displayed across your portfolio."
            />
            <div className="studio-form-grid">
              <Field
                label="Display name"
                value={content.displayName}
                onChange={(displayName) =>
                  setContent((current) => ({ ...current, displayName }))
                }
                placeholder="Your name"
              />
            </div>
            <div className="studio-tip">
              This updates the portfolio brand wordmark and copyright line.
            </div>
          </>
        );
      case "experience":
        return (
          <>
            <SectionHeading
              eyebrow="02 / CAREER"
              title="Experience"
              description="Add roles, volunteering, freelance work, and leadership."
              onAdd={addExperienceGroup}
              addLabel="Add group"
            />
            <div className="studio-record-list">
              {content.experienceGroups.map((group, groupIndex) => (
                <article className="studio-record" key={group.id}>
                  <div className="studio-record-heading">
                    <span>GROUP {String(groupIndex + 1).padStart(2, "0")}</span>
                    <RemoveButton
                      label={`Remove ${group.title || "experience group"}`}
                      onClick={() =>
                        setContent((current) => ({
                          ...current,
                          experienceGroups: current.experienceGroups.filter(
                            (_, index) => index !== groupIndex,
                          ),
                        }))
                      }
                    />
                  </div>
                  <div className="studio-form-grid studio-form-grid--three">
                    <Field
                      label="Group title"
                      value={group.title}
                      onChange={(title) =>
                        updateExperienceGroup(groupIndex, { title })
                      }
                    />
                    <Field
                      label="Empty-state message"
                      value={group.emptyMessage}
                      onChange={(emptyMessage) =>
                        updateExperienceGroup(groupIndex, { emptyMessage })
                      }
                    />
                  </div>
                  {group.experiences.map((experience, entryIndex) => (
                    <div className="studio-nested-record" key={experience.id}>
                      <div className="studio-record-heading">
                        <span>ROLE {String(entryIndex + 1).padStart(2, "0")}</span>
                        <RemoveButton
                          label={`Remove ${experience.title || "experience"}`}
                          onClick={() =>
                            updateExperienceGroup(groupIndex, {
                              experiences: group.experiences.filter(
                                (_, index) => index !== entryIndex,
                              ),
                            })
                          }
                        />
                      </div>
                      <div className="studio-form-grid studio-form-grid--three">
                        <Field
                          label="Company name"
                          value={experience.companyName}
                          onChange={(companyName) =>
                            updateExperience(groupIndex, entryIndex, {
                              companyName,
                            })
                          }
                        />
                        <Field
                          label="Role / title"
                          value={experience.title}
                          onChange={(title) =>
                            updateExperience(groupIndex, entryIndex, { title })
                          }
                        />
                        <Field
                          label="Date range"
                          value={experience.dateRange}
                          onChange={(dateRange) =>
                            updateExperience(groupIndex, entryIndex, {
                              dateRange,
                            })
                          }
                        />
                        <Field
                          label="Location"
                          value={experience.place}
                          onChange={(place) =>
                            updateExperience(groupIndex, entryIndex, { place })
                          }
                        />
                        <Field
                          label="Description"
                          value={experience.description}
                          multiline
                          wide
                          onChange={(description) =>
                            updateExperience(groupIndex, entryIndex, {
                              description,
                            })
                          }
                        />
                        <label className="studio-upload-field">
                          <span>Logo (optional)</span>
                          <input
                            accept="image/*"
                            type="file"
                            disabled={
                              uploading ===
                              `experience:${groupIndex}:${entryIndex}`
                            }
                            onChange={(event) => {
                              const file = event.target.files?.[0];
                              if (file) {
                                void uploadExperienceLogo(
                                  groupIndex,
                                  entryIndex,
                                  file,
                                  `experience:${groupIndex}:${entryIndex}`,
                                );
                              }
                              event.currentTarget.value = "";
                            }}
                          />
                          <small>
                            {uploading ===
                            `experience:${groupIndex}:${entryIndex}`
                              ? "Uploading…"
                              : "Choose an image, up to 10 MB"}
                          </small>
                        </label>
                      </div>
                      {experience.logo && (
                        <div className="studio-logo-preview">
                          <Image
                            src={experience.logo}
                            alt="Experience logo"
                            width={56}
                            height={56}
                            unoptimized
                          />
                          <button
                            className="studio-secondary-button"
                            type="button"
                            onClick={() =>
                              updateExperience(groupIndex, entryIndex, {
                                logo: "",
                              })
                            }
                          >
                            <Trash2 size={15} aria-hidden="true" />
                            Remove logo
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                  <button
                    className="studio-add-inline"
                    type="button"
                    onClick={() => addExperience(groupIndex)}
                  >
                    <Plus size={15} aria-hidden="true" /> Add role
                  </button>
                </article>
              ))}
            </div>
          </>
        );
      case "education":
        return (
          <>
            <SectionHeading
              eyebrow="03 / LEARNING"
              title="Education"
              description="Manage schools, programs, dates, locations, and descriptions shown in your education journey."
              onAdd={addEducation}
              addLabel="Add education"
            />
            {uploadError && (
              <p className="studio-form-error" role="alert">
                {uploadError}
              </p>
            )}
            <div className="studio-record-list">
              {content.educationStages.map((stage, index) => (
                <article className="studio-record" key={stage.id}>
                  <div className="studio-record-heading">
                    <span>STAGE {String(index + 1).padStart(2, "0")}</span>
                    <RemoveButton
                      label={`Remove ${stage.label || "education stage"}`}
                      onClick={() => removeEducation(index)}
                    />
                  </div>
                  <div className="studio-form-grid studio-form-grid--three">
                    <Field
                      label="Stage name"
                      value={stage.label}
                      onChange={(label) => updateEducation(index, { label })}
                    />
                    <Field
                      label="Institution"
                      value={stage.institution}
                      onChange={(institution) =>
                        updateEducation(index, { institution })
                      }
                    />
                    <Field
                      label="Program / strand"
                      value={stage.program}
                      onChange={(program) => updateEducation(index, { program })}
                    />
                    <Field
                      label="Years attended"
                      value={stage.dates}
                      onChange={(dates) => updateEducation(index, { dates })}
                    />
                    <Field
                      label="School location"
                      value={stage.location}
                      onChange={(location) =>
                        updateEducation(index, { location })
                      }
                    />
                    <Field
                      label="Description"
                      value={stage.description}
                      onChange={(description) =>
                        updateEducation(index, { description })
                      }
                      multiline
                      wide
                    />
                  </div>
                  <label className="studio-upload-field">
                    <span>School logo (optional)</span>
                    <input
                      accept="image/*"
                      type="file"
                      disabled={uploading === `education:${index}`}
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) {
                          void uploadEducationLogo(
                            index,
                            file,
                            `education:${index}`,
                          );
                        }
                        event.currentTarget.value = "";
                      }}
                    />
                    <small>
                      {uploading === `education:${index}`
                        ? "Uploading…"
                        : "Choose an image, up to 10 MB. It will be center-cropped to a square."}
                    </small>
                  </label>
                  {stage.logo && (
                    <div className="studio-logo-preview">
                      <Image
                        src={stage.logo}
                        alt=""
                        width={56}
                        height={56}
                        unoptimized
                      />
                      <button
                        className="studio-secondary-button"
                        type="button"
                        onClick={() => updateEducation(index, { logo: "" })}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                        Remove logo
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </>
        );
      case "projects":
        return (
          <>
            <SectionHeading
              eyebrow="04 / SELECTED WORK"
              title="Projects"
              description="Manage project details, screenshots, links, and technology tags."
              onAdd={addProject}
              addLabel="Add project"
            />
            <div className="studio-record-list">
              {content.projects.map((project, index) => (
                <article className="studio-record" key={`${project.slug}-${index}`}>
                  <div className="studio-record-heading">
                    <span>PROJECT {String(index + 1).padStart(2, "0")}</span>
                    <RemoveButton
                      label={`Remove ${project.title || project.slug}`}
                      onClick={() => removeProject(index)}
                    />
                  </div>
                  <div className="studio-form-grid studio-form-grid--three">
                    <Field
                      label="Title"
                      value={project.title ?? ""}
                      onChange={(title) => updateProject(index, { title })}
                    />
                    <Field
                      label="Category"
                      value={project.category ?? ""}
                      onChange={(category) =>
                        updateProject(index, { category })
                      }
                    />
                    <Field
                      label="Date"
                      value={project.date ?? ""}
                      onChange={(date) => updateProject(index, { date })}
                    />
                    <Field
                      label="Description"
                      value={project.description ?? ""}
                      multiline
                      wide
                      onChange={(description) =>
                        updateProject(index, { description })
                      }
                    />
                    <Field
                      label="Technologies (comma separated)"
                      value={project.technologies?.join(", ") ?? ""}
                      onChange={(value) =>
                        updateProject(index, {
                          technologies: value
                            .split(",")
                            .map((item) => item.trim())
                            .filter(Boolean),
                        })
                      }
                    />
                    <div className="studio-upload-field studio-field--wide">
                      <span>Upload system screenshot</span>
                      <input
                        aria-label="Upload system screenshot"
                        accept="image/*"
                        type="file"
                        disabled={uploading === `project:${index}`}
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (file) {
                            void uploadProjectImage(
                              index,
                              file,
                              `project:${index}`,
                            );
                          }
                          event.currentTarget.value = "";
                        }}
                      />
                      <small>
                        {uploading === `project:${index}`
                          ? "Uploading…"
                          : "Any image format (max 10 MB). Landscape images work best."}
                      </small>
                      {project.image && (
                        <div className="studio-project-image-preview">
                          <Image
                            src={project.image}
                            alt="Project screenshot preview"
                            width={720}
                            height={405}
                            unoptimized
                          />
                          <button
                            className="studio-secondary-button"
                            type="button"
                            onClick={() => updateProject(index, { image: "" })}
                          >
                            <Trash2 size={15} aria-hidden="true" />
                            Remove image
                          </button>
                        </div>
                      )}
                    </div>
                    <Field
                      label="GitHub URL"
                      value={project.githubUrl ?? ""}
                      onChange={(githubUrl) =>
                        updateProject(index, { githubUrl: githubUrl || null })
                      }
                      type="url"
                      placeholder="https://github.com/..."
                    />
                    <Field
                      label="Live project URL"
                      value={project.liveUrl ?? ""}
                      onChange={(liveUrl) =>
                        updateProject(index, { liveUrl: liveUrl || null })
                      }
                      type="url"
                      placeholder="https://..."
                    />
                    <label className="studio-checkbox">
                      <input
                        type="checkbox"
                        checked={project.featured ?? false}
                        onChange={(event) =>
                          updateProject(index, {
                            featured: event.target.checked,
                          })
                        }
                      />
                      <span>Feature this project</span>
                    </label>
                  </div>
                </article>
              ))}
            </div>
            {uploadError && (
              <p className="studio-form-error" role="alert">
                {uploadError}
              </p>
            )}
          </>
        );
      case "stack":
        return (
          <>
            <SectionHeading
              eyebrow="05 / TOOLKIT"
              title="Tech stack"
              description="Update orbit groups and select icon files already in public/stack."
            />
            <div className="studio-tip">
              Icon slugs match the existing logo filenames (for example
              <code> javascript</code>, <code>php</code>, or <code>mysql</code>).
              Add custom SVGs to <code>public/stack</code> before referencing them.
            </div>
            <div className="studio-record-list">
              {content.stackGroups.map((group, groupIndex) => (
                <article className="studio-record" key={`${group.title}-${groupIndex}`}>
                  <div className="studio-record-heading">
                    <span>ORBIT {String(groupIndex + 1).padStart(2, "0")}</span>
                  </div>
                  <Field
                    label="Group title"
                    value={group.title}
                    onChange={(title) => updateStack(groupIndex, { title })}
                  />
                  {group.technologies.map((technology, index) => (
                    <div className="studio-inline-row" key={`${technology.name}-${index}`}>
                      <Field
                        label="Technology"
                        value={technology.name}
                        onChange={(name) =>
                          updateStack(groupIndex, {
                            technologies: group.technologies.map(
                              (item, itemIndex) =>
                                itemIndex === index ? { ...item, name } : item,
                            ),
                          })
                        }
                      />
                      <label className="studio-upload-field">
                        <span>Logo image</span>
                        <input
                          accept="image/*"
                          type="file"
                          disabled={
                            uploading === `stack:${groupIndex}:${index}`
                          }
                          onChange={(event) => {
                            const file = event.target.files?.[0];
                            if (file) {
                              void uploadStackLogo(
                                groupIndex,
                                index,
                                file,
                                `stack:${groupIndex}:${index}`,
                              );
                            }
                            event.currentTarget.value = "";
                          }}
                        />
                        <small>
                          {uploading === `stack:${groupIndex}:${index}`
                            ? "Uploading…"
                            : "Choose an image, up to 10 MB"}
                        </small>
                      </label>
                      {technology.logo && (
                        <Image
                          className="studio-inline-logo"
                          src={technology.logo}
                          alt={`${technology.name} logo`}
                          width={40}
                          height={40}
                          unoptimized
                        />
                      )}
                      <RemoveButton
                        label={`Remove ${technology.name || "technology"}`}
                        onClick={() =>
                          updateStack(groupIndex, {
                            technologies: group.technologies.filter(
                              (_, itemIndex) => itemIndex !== index,
                            ),
                          })
                        }
                      />
                    </div>
                  ))}
                  <button
                    className="studio-add-inline"
                    type="button"
                    onClick={() => addTechnology(groupIndex)}
                  >
                    <Plus size={15} aria-hidden="true" /> Add technology
                  </button>
                </article>
              ))}
            </div>
          </>
        );
      case "certifications":
        return (
          <>
            <SectionHeading
              eyebrow="06 / CREDENTIALS"
              title="Certifications"
              description="Create folders and add certificate details with an uploaded scan."
              onAdd={addFolder}
              addLabel="Add folder"
            />
            {uploadError && (
              <p className="studio-form-error" role="alert">
                {uploadError}
              </p>
            )}
            <div className="studio-record-list">
              {content.certificationFolders.map((folder, folderIndex) => (
                <article className="studio-record" key={folder.id}>
                  <div className="studio-record-heading">
                    <span>FOLDER {String(folderIndex + 1).padStart(2, "0")}</span>
                    <RemoveButton
                      label={`Remove ${folder.title || "certificate folder"}`}
                      onClick={() =>
                        setContent((current) => ({
                          ...current,
                          certificationFolders:
                            current.certificationFolders.filter(
                              (_, index) => index !== folderIndex,
                            ),
                        }))
                      }
                    />
                  </div>
                  <div className="studio-form-grid studio-form-grid--three">
                    <Field
                      label="Folder name"
                      value={folder.title}
                      onChange={(title) =>
                        setContent((current) => ({
                          ...current,
                          certificationFolders:
                            current.certificationFolders.map((item, index) =>
                              index === folderIndex ? { ...item, title } : item,
                            ),
                        }))
                      }
                    />
                    <Field
                      label="URL slug"
                      value={folder.id}
                      onChange={(id) =>
                        setContent((current) => ({
                          ...current,
                          certificationFolders:
                            current.certificationFolders.map((item, index) =>
                              index === folderIndex ? { ...item, id } : item,
                            ),
                        }))
                      }
                    />
                    <Field
                      label="Status"
                      value={folder.status}
                      onChange={(status) =>
                        setContent((current) => ({
                          ...current,
                          certificationFolders:
                            current.certificationFolders.map((item, index) =>
                              index === folderIndex
                                ? { ...item, status }
                                : item,
                            ),
                        }))
                      }
                    />
                    <Field
                      label="Description"
                      value={folder.description}
                      multiline
                      onChange={(description) =>
                        setContent((current) => ({
                          ...current,
                          certificationFolders:
                            current.certificationFolders.map((item, index) =>
                              index === folderIndex
                                ? { ...item, description }
                                : item,
                            ),
                        }))
                      }
                    />
                  </div>
                  <div className="studio-nested-heading">
                    <span>{folder.certificates.length} certificate(s)</span>
                    <button
                      className="studio-add-inline"
                      type="button"
                      onClick={() => addCertificate(folderIndex)}
                    >
                      <Plus size={15} aria-hidden="true" /> Add certificate
                    </button>
                  </div>
                  {folder.certificates.map((certificate, certificateIndex) => {
                    const uploadId = `${folderIndex}:${certificateIndex}`;
                    return (
                      <div className="studio-nested-record" key={certificate.id}>
                        <div className="studio-record-heading">
                          <span>
                            CERTIFICATE{" "}
                            {String(certificateIndex + 1).padStart(2, "0")}
                          </span>
                          <RemoveButton
                            label={`Remove ${certificate.title || "certificate"}`}
                            onClick={() =>
                              setContent((current) => ({
                                ...current,
                                certificationFolders:
                                  current.certificationFolders.map(
                                    (item, index) =>
                                      index === folderIndex
                                        ? {
                                            ...item,
                                            certificates:
                                              item.certificates.filter(
                                                (_, certificateIndexInFolder) =>
                                                  certificateIndexInFolder !==
                                                  certificateIndex,
                                              ),
                                          }
                                        : item,
                                  ),
                              }))
                            }
                          />
                        </div>
                        <div className="studio-form-grid studio-form-grid--three">
                          <Field
                            label="Certificate name"
                            value={certificate.title}
                            onChange={(title) =>
                              updateCertificate(folderIndex, certificateIndex, {
                                title,
                              })
                            }
                          />
                          <Field
                            label="Issuer"
                            value={certificate.issuer}
                            onChange={(issuer) =>
                              updateCertificate(folderIndex, certificateIndex, {
                                issuer,
                              })
                            }
                          />
                          <Field
                            label="Date earned"
                            value={certificate.date}
                            onChange={(date) =>
                              updateCertificate(folderIndex, certificateIndex, {
                                date,
                              })
                            }
                          />
                          <Field
                            label="Image URL"
                            value={certificate.image}
                            onChange={(image) =>
                              updateCertificate(folderIndex, certificateIndex, {
                                image,
                              })
                            }
                            placeholder="Upload a scan or paste a public image URL"
                            type="text"
                          />
                          <Field
                            label="Image alt text"
                            value={certificate.alt}
                            onChange={(alt) =>
                              updateCertificate(folderIndex, certificateIndex, {
                                alt,
                              })
                            }
                          />
                          <label className="studio-upload-field">
                            <span>Upload certificate scan</span>
                            <input
                              accept="image/*"
                              type="file"
                              disabled={uploading === uploadId}
                              onChange={(event) => {
                                const file = event.target.files?.[0];
                                if (file) {
                                  void uploadCertificate(
                                    folderIndex,
                                    certificateIndex,
                                    file,
                                    uploadId,
                                  );
                                }
                                event.currentTarget.value = "";
                              }}
                            />
                            <small>
                              {uploading === uploadId
                                ? "Uploading…"
                                : "JPG, PNG, WebP or another image (max 10 MB)"}
                            </small>
                          </label>
                        </div>
                        {certificate.image && (
                          <div className="studio-image-preview">
                            <Image
                              src={certificate.image}
                              alt={certificate.alt || certificate.title}
                              width={480}
                              height={300}
                              unoptimized
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </article>
              ))}
            </div>
          </>
        );
      case "contact":
        return (
          <>
            <SectionHeading
              eyebrow="07 / SAY HELLO"
              title="Contact & links"
              description="Update your contact details and public social profiles."
            />
            <div className="studio-form-grid studio-form-grid--two">
              <Field
                label="Email"
                value={content.contact.email}
                type="email"
                onChange={(email) =>
                  setContent((current) => ({
                    ...current,
                    contact: { ...current.contact, email },
                  }))
                }
              />
              <Field
                label="Phone"
                value={content.contact.phone}
                onChange={(phone) =>
                  setContent((current) => ({
                    ...current,
                    contact: { ...current.contact, phone },
                  }))
                }
              />
              <Field
                label="Location"
                value={content.contact.location}
                onChange={(location) =>
                  setContent((current) => ({
                    ...current,
                    contact: { ...current.contact, location },
                  }))
                }
              />
              <Field
                label="Contact invitation"
                value={content.contact.invitation}
                onChange={(invitation) =>
                  setContent((current) => ({
                    ...current,
                    contact: { ...current.contact, invitation },
                  }))
                }
              />
            </div>
            <div className="studio-links-heading">
              <div>
                <h3>Social profiles</h3>
                <p className="studio-muted">Only links you add are displayed.</p>
              </div>
              <button
                className="studio-secondary-button"
                type="button"
                onClick={() =>
                  setContent((current) => ({
                    ...current,
                    contact: {
                      ...current.contact,
                      socialLinks: [
                        ...current.contact.socialLinks,
                        { label: "", href: "" },
                      ],
                    },
                  }))
                }
              >
                <Plus size={16} aria-hidden="true" /> Add link
              </button>
            </div>
            <div className="studio-record-list">
              {content.contact.socialLinks.map((social, index) => (
                <div className="studio-inline-row" key={`social-${index}`}>
                  <Field
                    label="Network"
                    value={social.label}
                    onChange={(label) =>
                      setContent((current) => ({
                        ...current,
                        contact: {
                          ...current.contact,
                          socialLinks: current.contact.socialLinks.map(
                            (item, itemIndex) =>
                              itemIndex === index ? { ...item, label } : item,
                          ),
                        },
                      }))
                    }
                  />
                  <Field
                    label="Profile URL"
                    value={social.href}
                    type="url"
                    onChange={(href) =>
                      setContent((current) => ({
                        ...current,
                        contact: {
                          ...current.contact,
                          socialLinks: current.contact.socialLinks.map(
                            (item, itemIndex) =>
                              itemIndex === index ? { ...item, href } : item,
                          ),
                        },
                      }))
                    }
                  />
                  <RemoveButton
                    label={`Remove ${social.label || "social link"}`}
                    onClick={() =>
                      setContent((current) => ({
                        ...current,
                        contact: {
                          ...current.contact,
                          socialLinks: current.contact.socialLinks.filter(
                            (_, itemIndex) => itemIndex !== index,
                          ),
                        },
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          </>
        );
    }
  };

  const certificateCount = content.certificationFolders.reduce(
    (count, folder) => count + folder.certificates.length,
    0,
  );

  return (
    <div className="studio-dashboard" data-theme={studioTheme}>
      <form action={saveAction} className="studio-dashboard-form">
        <input
          type="hidden"
          name="content"
          value={JSON.stringify(content)}
          readOnly
        />
        <aside className="studio-sidebar">
          <Link className="studio-brand" href="/">
            <span className="studio-brand-mark">k.</span>
            <span>
              <strong>PORTFOLIO</strong>
              <small>CONTENT STUDIO</small>
            </span>
          </Link>
          <div className="studio-sidebar-label">WORKSPACE</div>
          <nav className="studio-section-nav" aria-label="Portfolio content">
            {sections.map(({ id, label, Icon }, index) => (
              <button
                className={`studio-nav-item${activeSection === id ? " is-active" : ""}`}
                key={id}
                type="button"
                disabled={studioMode === "offline"}
                onClick={() => setActiveSection(id)}
              >
                <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                <span>{label}</span>
                <small>{String(index + 1).padStart(2, "0")}</small>
              </button>
            ))}
          </nav>
          <div className="studio-sidebar-bottom">
            <div className="studio-user">
              <span className="studio-user-dot" />
              <span>
                <strong>{email}</strong>
                <small>OWNER ACCESS</small>
              </span>
            </div>
            <button
              className="studio-logout"
              formAction={signOutAction}
              type="submit"
            >
              <LogOut size={15} aria-hidden="true" /> Sign out
            </button>
          </div>
        </aside>

        <main className="studio-main">
          <header className="studio-topbar">
            <div className="studio-breadcrumb">
              <span>CONTENT</span>
              <span>/</span>
              <strong>
                {sections.find((section) => section.id === activeSection)?.label}
              </strong>
            </div>
            <div className="studio-topbar-actions">
              <div className="studio-mode-switch" role="group" aria-label="Portfolio mode">
                <button
                  type="button"
                  aria-pressed={studioMode === "dev"}
                  className={studioMode === "dev" ? "is-active" : ""}
                  onClick={() => setStudioMode("dev")}
                >
                  Dev Mode
                </button>
                <button
                  type="button"
                  aria-pressed={studioMode === "offline"}
                  className={studioMode === "offline" ? "is-active" : ""}
                  onClick={() => setStudioMode("offline")}
                >
                  Life Offline
                </button>
              </div>
              <div className="studio-theme-switch" role="group" aria-label="Editor color theme">
                {(
                  [
                    ["system", Monitor, "System"],
                    ["light", Sun, "Light"],
                    ["dark", Moon, "Dark"],
                  ] as const
                ).map(([theme, Icon, label]) => (
                  <button
                    key={theme}
                    type="button"
                    aria-label={`${label} color theme`}
                    aria-pressed={studioTheme === theme}
                    title={`${label} theme`}
                    className={studioTheme === theme ? "is-active" : ""}
                    onClick={() => setStoredStudioTheme(theme)}
                  >
                    <Icon size={15} aria-hidden="true" />
                  </button>
                ))}
              </div>
              <Link className="studio-view-site" href="/" target="_blank">
                View live site <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              {studioMode === "dev" && (
                <button
                  className="studio-save-button"
                  type="submit"
                  disabled={isSaving}
                >
                  <Save size={16} aria-hidden="true" />
                  {isSaving ? "Saving…" : "Save changes"}
                </button>
              )}
            </div>
          </header>
          <section className="studio-content">
            <div className="studio-welcome">
              <div>
                <p className="studio-eyebrow">YOUR PORTFOLIO, YOUR WORDS</p>
                <h1>Make it yours<span>.</span></h1>
                <p>
                  Edit your profile, work, credentials, and contact details.
                  Saved changes appear on the public portfolio.
                </p>
              </div>
              <div className="studio-content-stats">
                <span>
                  <strong>{content.projects.length}</strong> projects
                </span>
                <span>
                  <strong>{certificateCount}</strong> certificates
                </span>
              </div>
            </div>
            {saveState.message && (
              <p
                className={
                  saveState.ok ? "studio-save-success" : "studio-form-error"
                }
                role={saveState.ok ? "status" : "alert"}
              >
                {saveState.message}
              </p>
            )}
            <div className="studio-editor-panel">
              {studioMode === "dev" ? (
                renderActiveSection()
              ) : (
                <div className="studio-offline-panel">
                  <h2>Life Offline</h2>
                  <p>Offline content controls will be added next.</p>
                </div>
              )}
            </div>
          </section>
        </main>
      </form>
    </div>
  );
}
