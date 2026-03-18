import { FOOTER_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border-dark bg-bg-dark">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-20">
        {/* Top: logo + tagline */}
        <div className="mb-12">
          <p className="text-lg font-semibold text-text-light-primary">Medoo</p>
          <p className="mt-2 max-w-xs text-sm text-text-light-secondary">
            Smarter meditation for a calmer, more focused life. Start your
            journey today.
          </p>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {FOOTER_LINKS.map((group) => (
            <div key={group.heading}>
              <p className="mb-4 text-xs font-medium tracking-[0.12em] uppercase text-text-light-muted">
                {group.heading}
              </p>
              <ul className="flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-text-light-secondary transition-colors hover:text-text-light-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom copyright */}
        <div className="mt-16 border-t border-border-dark pt-8">
          <p className="text-xs text-text-light-muted">
            &copy; {new Date().getFullYear()} Medoo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
