import type { CertificationItem, EducationItem } from "@/data/portfolio";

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
      className="border-b border-white/12 py-16 sm:py-20"
    >
      <div className="mb-10">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-violet-400">
          05 / Credentials
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Education & Certifications
        </h2>
      </div>

      {/* DESIGN-SLOT: Adjust two-column split proportions and typographic hierarchy later. */}
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
            Education
          </h3>
          <div className="divide-y divide-white/12 border border-white/12">
            {education.map((edu) => (
              <div key={edu.id} className="space-y-1 p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-medium text-white">{edu.degree}</p>
                  <span className="text-xs font-mono text-violet-300">
                    {edu.period}
                  </span>
                </div>
                <p className="text-sm text-neutral-300">{edu.institution}</p>
                <p className="text-xs font-mono text-neutral-400">
                  {edu.score}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
            Certifications
          </h3>
          <div className="divide-y divide-white/12 border border-white/12">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="flex items-baseline justify-between gap-4 p-5"
              >
                <p className="text-sm font-medium text-white">{cert.title}</p>
                <span className="text-xs font-mono text-neutral-400">
                  {cert.issuer}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
