import { personalInfo, highlights } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="px-8 md:px-16 py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Visual */}
        <div className="reveal relative w-full aspect-square max-w-md">
          {/* Glow */}
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(108,99,255,0.15) 0%, transparent 70%)",
            }}
          />
          {/* Avatar box */}
          <div className="w-full h-full rounded-3xl bg-card border border-white/[0.12] flex items-center justify-center overflow-hidden">
            <span
              className="font-syne font-extrabold grad-text"
              style={{ fontSize: "6rem" }}
            >
              PK
            </span>
          </div>

          {/* Float card top right */}
          <div className="absolute -top-4 -right-5 px-4 py-3 rounded-2xl bg-bg-3 border border-white/[0.12] text-sm whitespace-nowrap">
            <span className="block font-syne font-extrabold text-2xl grad-text">
              45%
            </span>
            <span className="text-muted text-xs">Page speed boost</span>
          </div>

          {/* Float card bottom left */}
          <div className="absolute -bottom-4 -left-5 px-4 py-3 rounded-2xl bg-bg-3 border border-white/[0.12] text-sm whitespace-nowrap">
            <span className="block font-syne font-extrabold text-2xl grad-text">
              100%
            </span>
            <span className="text-muted text-xs">Reusable codebase</span>
          </div>
        </div>

        {/* Text */}
        <div className="reveal">
          <span className="inline-block text-xs tracking-[0.12em] text-accent-2 uppercase font-medium mb-3">
            About Me
          </span>
          <h2
            className="font-syne font-bold leading-tight tracking-[-0.02em] mb-6"
            style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)" }}
          >
            Building the web,
            <br />
            one commit at a time
          </h2>

          {personalInfo.about.map((para, i) => (
            <p key={i} className="text-muted leading-relaxed mb-5">
              {para}
            </p>
          ))}

          {/* Highlights grid */}
          <div className="grid grid-cols-2 gap-3 mt-6">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="flex items-start gap-3 p-4 rounded-xl bg-bg-3 border border-white/[0.07] hover:border-white/[0.12] transition-colors"
              >
                <span className="text-xl flex-shrink-0 mt-0.5">{h.icon}</span>
                <div>
                  <strong className="block text-sm font-medium mb-0.5">
                    {h.title}
                  </strong>
                  <span className="text-xs text-muted">{h.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
