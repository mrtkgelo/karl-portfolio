import {
  ArrowUpRight,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import type { ContactContent } from "@/lib/portfolio-content";

const socialIcons: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  facebook: Facebook,
  instagram: Instagram,
};

const verbs = ["BUILD", "TALK", "CREATE", "DESIGN", "CODE"];

export default function ContactFooter({
  contact,
  displayName,
}: {
  contact: ContactContent;
  displayName: string;
}) {
  return (
    <section
      className="contact-section"
      id="contacts"
      aria-labelledby="contact-title"
    >
      <div className="contact-ambience" aria-hidden="true" />
      <div className="contact-panel">
        <div className="contact-main">
          <h2 className="contact-title" id="contact-title">
            <span className="contact-sr-only">Build with me.</span>
            <span className="contact-verb" aria-hidden="true">
              {verbs.map((verb) => (
                <span className="contact-verb-word" key={verb}>
                  {verb}
                </span>
              ))}
            </span>
            <span className="contact-title-rest" aria-hidden="true">
              WITH ME<span>.</span>
            </span>
          </h2>
          <p className="contact-invitation">
            {contact.invitation}
          </p>
          <a className="contact-cta" href={`mailto:${contact.email}`}>
            <Mail size={17} strokeWidth={1.8} aria-hidden="true" />
            <span>Let’s talk</span>
          </a>
        </div>

        <div className="contact-footer">
          <div className="contact-footer-content">
            <nav className="contact-social-links" aria-label="Social profiles">
              {contact.socialLinks.map(({ label, href }, index) => {
                const Icon = socialIcons[label.toLowerCase()] ?? ArrowUpRight;
                return (
                <a
                  className="contact-social-link"
                  href={href}
                  key={`${label}-${index}`}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                </a>
                );
              })}
            </nav>
            <address className="contact-details">
              <a href={`mailto:${contact.email}`}>
                <Mail size={15} strokeWidth={1.7} aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
              {contact.phone && (
                <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>
                  <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
                  <span>{contact.phone}</span>
                </a>
              )}
              {contact.location && (
                <span>
                  <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
                  <span>{contact.location}</span>
                </span>
              )}
            </address>
          </div>

          <div className="contact-legal">
            <span>
              © {new Date().getFullYear()} {displayName}. All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
