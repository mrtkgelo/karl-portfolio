import {
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/your-username",
    Icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/your-username",
    Icon: Linkedin,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/your-username",
    Icon: Facebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/your-username",
    Icon: Instagram,
  },
];

const verbs = ["BUILD", "TALK", "CREATE", "DESIGN", "CODE"];
const email = "hello@example.com";
const phone = "+00 000 000 0000";

export default function ContactFooter() {
  return (
    <section
      className="contact-section"
      id="contacts"
      aria-labelledby="contact-title"
    >
      <div className="contact-ambience" aria-hidden="true" />
      <div className="contact-panel">
        <div className="contact-main">
          <p className="contact-eyebrow">06 / THE NEXT THING STARTS HERE</p>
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
            Have an idea, a project, or just want to talk? I’m all ears.
          </p>
          <a className="contact-cta" href={`mailto:${email}`}>
            <Mail size={17} strokeWidth={1.8} aria-hidden="true" />
            <span>Let’s talk</span>
          </a>
        </div>

        <div className="contact-footer">
          <div className="contact-footer-content">
            <nav className="contact-social-links" aria-label="Social profiles">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  className="contact-social-link"
                  href={href}
                  key={label}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                </a>
              ))}
            </nav>
            <address className="contact-details">
              <a href={`mailto:${email}`}>
                <Mail size={15} strokeWidth={1.7} aria-hidden="true" />
                <span>{email}</span>
              </a>
              <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
                <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
                <span>{phone}</span>
              </a>
              <span>
                <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
                <span>Your city, Country</span>
              </span>
            </address>
          </div>

          <div className="contact-legal">
            <span>© 2026 Karl Marteja. All rights reserved.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
