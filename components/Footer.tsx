"use client";

import { Gamepad2, Github, Facebook } from "lucide-react";

const DISCORD_URL = "https://discord.gg/65CW2m4ZYy";

const socialLinks = [
  {
    label: "Discord",
    href: DISCORD_URL,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/gtstudio",
    icon: <Github className="h-5 w-5" />,
  },
  {
    label: "Facebook",
    href: "https://facebook.com/gtstudio",
    icon: <Facebook className="h-5 w-5" />,
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border-default">
      {/* Gradient top border */}
      <div className="absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Logo & Description */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center gap-2.5 md:justify-start">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple">
                <Gamepad2 className="h-4 w-4 text-white" />
              </div>
              <span className="font-[family-name:var(--font-heading)] text-lg font-bold text-text-primary">
                GT <span className="gradient-text">Studio</span>
              </span>
            </div>
            <p className="mt-2 max-w-sm text-sm text-text-muted">
              Chuyên cung cấp giải pháp Scripts, NUI và Server Sources cho FiveM.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="rounded-lg border border-border-default bg-bg-card/60 p-2.5 text-text-secondary transition-all duration-200 hover:border-neon-cyan/30 hover:bg-bg-elevated hover:text-neon-cyan hover:shadow-lg hover:shadow-neon-cyan/10"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 border-t border-border-default pt-8 text-center">
          <p className="text-sm text-text-muted">
            © 2026 GT Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
