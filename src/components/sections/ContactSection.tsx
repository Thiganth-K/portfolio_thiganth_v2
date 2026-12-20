import type { ContactData } from "@/data/portfolio";
import TechText from "@/components/hero/TechText";
import { ContactSectionClient } from "@/components/contact/ContactSectionClient";

interface ContactSectionProps {
  contact: ContactData;
}

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative z-[70] min-h-[100svh] bg-[var(--bg-primary)] text-[var(--text-primary)] border-t border-[var(--border-color)] transition-colors duration-500 overflow-x-clip"
    >
      <div className="w-full px-6 md:px-10 pt-5 pb-2 md:pt-6 md:pb-3 flex flex-col justify-between min-h-[100svh]">
        <div>
          {/* Top 1px hairline rail */}
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-white/60 pb-3 border-b border-white/15">
            <span>06 / CONTACT</span>
            <span>OPEN TO FULL STACK &amp; AI ROLES · 2026</span>
          </div>

          {/* Heading with subtle corner ticks */}
          <div className="mt-4">
            <h2 className="sr-only">Get in Touch</h2>
            <div className="relative inline-block w-full max-w-[460px]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 -left-2 text-[10px] font-mono leading-none text-white/30"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 -left-2 text-[10px] font-mono leading-none text-white/30"
              >
                +
              </span>
              <div className="relative h-[56px] sm:h-[68px] md:h-[74px] w-full">
                <TechText
                  text="Get in Touch"
                  align="left"
                  fontWeight={600}
                  fontSize={46}
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="none"
                  introDuration={2}
                  clickKick
                  guides={false}
                />
              </div>
            </div>
          </div>
        </div>

        <ContactSectionClient contact={contact} />
      </div>
    </section>
  );
}
