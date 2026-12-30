import { SOCIAL_FOOTER_PROFILES } from "@/lib/social-hub";

function InstagramIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" role="img">
      <defs>
        <linearGradient id="footer-ig-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FD5949" />
          <stop offset="45%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="9" fill="url(#footer-ig-gradient)" />
      <rect
        x="9.5"
        y="9.5"
        width="17"
        height="17"
        rx="5"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
      />
      <circle cx="18" cy="18" r="4.2" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="24.2" cy="11.8" r="1.35" fill="#fff" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" role="img">
      <rect width="36" height="36" rx="9" fill="#05191A" />
      <path
        fill="#F3F5F7"
        d="M20.8 10.5h2.6l-5.7 6.5 6.7 8.5h-5.2l-4.1-5.4-4.7 5.4H7.8l6.1-7-6.5-8h5.1l3.7 4.9 4.3-4.9Zm-.9 14.3h1.4L12.6 12.1h-1.5l8.8 12.7Z"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" role="img">
      <rect width="36" height="36" rx="9" fill="#1877F2" />
      <path
        fill="#fff"
        d="M20.2 9.5h3.1c0 1.9-.1 3.8-.1 5.7h3.4l-.3 4.1h-3.1v12.2h-5.1V19.3h-2.4v-4.1h2.4v-2.4c0-2.5 1.2-4.3 4.1-4.3.9 0 2 .1 2.7.3V9.5Z"
      />
    </svg>
  );
}

const ICONS = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  x: XIcon,
} as const;

type FooterSocialLinksProps = {
  followLabel: string;
  socialAria: string;
};

export function FooterSocialLinks({ followLabel, socialAria }: FooterSocialLinksProps) {
  return (
    <nav className="footer-social" aria-label={socialAria}>
      <span className="footer-social__label">{followLabel}</span>
      <div className="footer-social__links">
        {SOCIAL_FOOTER_PROFILES.map(({ href, label, network }) => {
          const Icon = ICONS[network];
          return (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="footer-social__link footer-social__link--brand"
            >
              <Icon />
            </a>
          );
        })}
      </div>
    </nav>
  );
}
