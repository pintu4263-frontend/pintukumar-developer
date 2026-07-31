import { personalInfo, stats } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-8 md:px-16 pt-32 pb-16 overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 60% 30%, rgba(108,99,255,0.12) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 20% 80%, rgba(56,189,248,0.08) 0%, transparent 60%)",
        }}
      />
      {/* Grid overlay */}
      <div className="absolute inset-0 z-0 hero-grid-bg" />

      <div className="relative z-10 max-w-3xl">
        {/* Badge */}
        <div className="animate-fade-up-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(108,99,255,0.4)] bg-[rgba(108,99,255,0.1)] text-accent-2 text-xs tracking-widest mb-8">
          <span className="badge-pulse w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
          {personalInfo.remoteStatus}
        </div>

        {/* Heading */}
        <h1
          className="animate-fade-up-2 font-syne font-extrabold leading-[1.05] tracking-[-0.03em] mb-4"
          style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)" }}
        >
          Hi, I&apos;m
          <br />
          <span className="grad-text">{personalInfo.name}</span>
        </h1>

        {/* Role */}
        <p
          className="animate-fade-up-3 text-muted font-light mb-6"
          style={{ fontSize: "clamp(1.1rem, 2vw, 1.4rem)" }}
        >
          {personalInfo.role}
        </p>

        {/* Description */}
        <p className="animate-fade-up-4 text-muted text-lg max-w-xl leading-relaxed">
          {personalInfo.description}
        </p>

        {/* Stats */}
        <div className="animate-fade-up-5 flex flex-wrap gap-10 mt-10">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1">
              <span className="font-syne font-extrabold text-4xl grad-text">
                {s.num}
              </span>
              <span className="text-xs text-muted tracking-wide">{s.label}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="animate-fade-up-6 flex flex-wrap gap-4 mt-10">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 grad-bg text-white font-medium px-8 py-3.5 rounded-full hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200"
          >
            View Projects →
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-white/[0.12] text-[#f0f0f5] font-medium px-8 py-3.5 rounded-full hover:border-accent hover:-translate-y-0.5 transition-all duration-200"
          >
            Let&apos;s Talk
          </a>
        </div>
      </div>
    </section>
  );
}
