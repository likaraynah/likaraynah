import { contacts, owner } from "../data/site.js";
import SocialIcon from "./SocialIcons.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-copy">
          Designed and built by {owner.name}
          <span> · @{owner.handle}</span>
        </p>
        <p className="footer-note">© 2026 · Thai web apps, built to be used.</p>
        <ul className="footer-social">
          {contacts.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={item.label}
                title={item.label}
              >
                <SocialIcon id={item.id} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
