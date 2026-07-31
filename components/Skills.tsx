import { skillCategories } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="bg-bg-2 px-8 md:px-16 py-24">
      <div className="max-w-5xl mx-auto">
        <span className="reveal inline-block text-xs tracking-[0.12em] text-accent-2 uppercase font-medium mb-3">
          Tech Stack
        </span>
        <h2
          className="reveal font-syne font-bold leading-tight tracking-[-0.02em] mb-4"
          style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)" }}
        >
          What I work with daily
        </h2>
        <p className="reveal text-muted max-w-lg leading-relaxed mb-14">
          A curated set of tools and technologies I use to build production-grade
          web applications.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skillCategories.map((cat) => (
            <div
              key={cat.name}
              className="reveal p-7 rounded-2xl bg-card border border-white/[0.07] hover:border-white/[0.12] hover:-translate-y-0.5 transition-all duration-200"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ background: cat.color }}
                >
                  {cat.icon}
                </div>
                <span className="font-syne font-bold text-base">{cat.name}</span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full text-sm border border-white/[0.12] bg-bg-3 text-[#f0f0f5] hover:bg-[rgba(108,99,255,0.15)] hover:border-[rgba(108,99,255,0.4)] transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
