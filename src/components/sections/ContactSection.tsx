import type { ContactData } from "@/data/portfolio";

interface ContactSectionProps {
  contact: ContactData;
}

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mb-8">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-violet-400">
          06 / Contact
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Get in Touch
        </h2>
      </div>

      {/* DESIGN-SLOT: Add copy-to-clipboard micro-interaction or footer colophon later. */}
      <div className="grid gap-4 border border-white/12 p-6 sm:grid-cols-2">
        <div className="space-y-3">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-neutral-500">
              Email
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-1 inline-block text-sm text-neutral-100 underline-offset-4 hover:text-violet-300 hover:underline"
            >
              {contact.email}
            </a>
          </div>
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-neutral-500">
              Phone
            </p>
            <a
              href={`tel:${contact.phone.replace(/\s+/g, "")}`}
              className="mt-1 inline-block text-sm text-neutral-100 underline-offset-4 hover:text-violet-300 hover:underline"
            >
              {contact.phone}
            </a>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-wider text-neutral-500">
            Profiles
          </p>
          <ul className="space-y-2">
            {contact.links.map((link) => (
              <li key={link.label} className="flex items-baseline gap-3 text-sm">
                <span className="w-20 font-mono text-xs text-neutral-500">
                  {link.label}
                </span>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-neutral-200 underline-offset-4 hover:text-violet-300 hover:underline"
                >
                  {link.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
