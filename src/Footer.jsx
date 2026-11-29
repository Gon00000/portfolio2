const GITHUB = "https://github.com/Gon00000";
const FACEBOOK = "https://www.facebook.com/share/1N2CgACdyB/";
const INSTAGRAM = "https://www.instagram.com/p54lmer";

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const GithubIcon = () => (
  <svg {...iconProps}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const FacebookIcon = () => (
  <svg {...iconProps}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg {...iconProps}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Footer() {
  const links = [
    { label: "GitHub", href: GITHUB, icon: <GithubIcon /> },
    FACEBOOK && { label: "Facebook", href: FACEBOOK, icon: <FacebookIcon /> },
    INSTAGRAM && { label: "Instagram", href: INSTAGRAM, icon: <InstagramIcon /> },
  ].filter(Boolean);

  return (
    <footer className="site-footer">
      <div className="footer-links">
        {links.map((l) => (
          <a
            key={l.label}
            className="footer-pill"
            href={l.href}
            target="_blank"
            rel="noreferrer"
          >
            {l.icon}
            {l.label}
          </a>
        ))}
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} Psalmer Gon Clarabal</p>
    </footer>
  );
}
