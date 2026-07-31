import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="bg-bg-2 px-8 md:px-16 py-24">
      <span className="reveal inline-block text-xs tracking-[0.12em] text-accent-2 uppercase font-medium mb-3">
        Portfolio
      </span>
      <h2
        className="reveal font-syne font-bold leading-tight tracking-[-0.02em] mb-4"
        style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)" }}
      >
        Featured Projects
      </h2>
      <p className="reveal text-muted max-w-lg leading-relaxed mb-14">
        A selection of projects I&apos;ve built — each solving a real problem with
        clean code and measurable results.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <div
            key={p.name}
            className="reveal flex flex-col rounded-2xl bg-card border border-white/[0.07] overflow-hidden hover:border-white/[0.12] hover:-translate-y-1 transition-all duration-200"
          >
            {/* Thumbnail */}
            <div
              className="h-44 flex items-center justify-center text-5xl"
              style={{ background: p.thumbGradient }}
            >
              {p.emoji}
            </div>

            {/* Body */}
            <div className="flex flex-col flex-1 p-6">
              <h3 className="font-syne font-bold text-lg mb-2">{p.name}</h3>
              <p className="text-sm text-muted leading-relaxed flex-1">
                {p.description}
              </p>

              {/* Metric badge */}
              <span className="inline-block mt-3 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[rgba(52,211,153,0.1)] text-emerald-400 border border-[rgba(52,211,153,0.25)] w-fit">
                {p.metric}
              </span>

              {/* Footer */}
              <div className="flex items-center justify-between mt-5 flex-wrap gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2.5 py-1 rounded-full bg-bg-3 border border-white/[0.12] text-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      className="text-xs font-medium text-accent-2 hover:text-accent transition-colors"
                    >
                      Live →
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
