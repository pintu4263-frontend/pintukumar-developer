import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="px-8 md:px-16 py-24">
      <div className="max-w-3xl mx-auto">
        <span className="reveal inline-block text-xs tracking-[0.12em] text-accent-2 uppercase font-medium mb-3">
          Career
        </span>
        <h2
          className="reveal font-syne font-bold leading-tight tracking-[-0.02em] mb-4"
          style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)" }}
        >
          Work Experience
        </h2>
        <p className="reveal text-muted max-w-lg leading-relaxed mb-14">
          Shipping real products with real impact across two companies.
        </p>

        {/* Timeline */}
        <div className="relative pl-8">
          {/* Vertical line */}
          <div
            className="absolute left-0 top-2 bottom-2 w-px"
            style={{
              background: "linear-gradient(to bottom, #6c63ff, transparent)",
            }}
          />

          {experiences.map((exp, idx) => (
            <div key={idx} className="reveal relative mb-12 pl-8">
              {/* Dot */}
              <div
                className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full -translate-x-1/2"
                style={{
                  background: exp.accentColor,
                  boxShadow: `0 0 12px ${exp.glowColor}`,
                }}
              />

              {/* Card */}
              <div className="p-8 rounded-2xl bg-card border border-white/[0.07] hover:border-white/[0.12] transition-colors">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                  <span className="font-syne font-bold text-lg">{exp.role}</span>
                  <span className="text-xs text-muted px-3 py-1.5 rounded-full bg-bg-3 border border-white/[0.12] whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm mb-6" style={{ color: exp.accentColor === "#6c63ff" ? "#a78bfa" : "#38bdf8" }}>
                  {exp.company}
                </p>

                {/* Bullets */}
                <ul className="flex flex-col gap-3">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                      <span className="mt-0.5 flex-shrink-0" style={{ color: exp.accentColor }}>
                        →
                      </span>
                      <span dangerouslySetInnerHTML={{ __html: b.replace(/\d+%/g, (m) => `<strong class="text-emerald-400">${m}</strong>`) }} />
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-[rgba(108,99,255,0.1)] text-accent-2 border border-[rgba(108,99,255,0.25)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
