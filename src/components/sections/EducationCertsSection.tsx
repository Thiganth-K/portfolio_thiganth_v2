import type { CertificationItem, EducationItem } from "@/data/portfolio";
import TechText from "@/components/hero/TechText";
import { CredentialsClient } from "@/components/credentials/CredentialsClient";

interface EducationCertsSectionProps {
  education: EducationItem[];
  certifications: CertificationItem[];
}

export function EducationCertsSection({
  education,
  certifications,
}: EducationCertsSectionProps) {
  return (
    <section
      id="education"
      className="md:sticky md:top-0 relative z-[60] min-h-[100svh] bg-[var(--bg-primary)] text-[var(--text-primary)] border-t border-[var(--border-color)] transition-colors duration-500 overflow-x-clip"
    >
      <div className="w-full px-6 md:px-10 pt-6 pb-10 md:pt-8 md:pb-12 flex flex-col justify-between min-h-[100svh]">
        <div>
          {/* Top 1px hairline rail */}
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-white/60 pb-3 border-b border-white/15">
            <span>05 / CREDENTIALS</span>
            <span>EDUCATION &amp; CERTIFICATIONS · 2023 — 2027</span>
          </div>

          {/* Heading with subtle corner ticks */}
          <div className="mt-4">
            <h2 className="sr-only">Education &amp; Certifications</h2>
            <div className="relative inline-block w-full max-w-[480px]">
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
                  text="Credentials"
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

        <div className="my-auto py-4">
          <CredentialsClient
            education={education}
            certifications={certifications}
          />
        </div>

        <div className="h-2" aria-hidden="true" />
      </div>
    </section>
  );
}
