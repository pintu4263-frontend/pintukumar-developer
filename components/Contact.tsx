import { contactLinks } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="relative px-8 md:px-16 py-24 overflow-hidden">
      {/* Glow */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(108,99,255,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-xl">
        <span className="reveal inline-block text-xs tracking-[0.12em] text-accent-2 uppercase font-medium mb-3">
          Get In Touch
        </span>
        <h2
          className="reveal font-syne font-bold leading-tight tracking-[-0.02em] mb-6"
          style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)" }}
        >
          Let&apos;s build something
          <br />
          great together
        </h2>
        <p className="reveal text-muted leading-relaxed mb-10">
          Open to full-time remote roles globally. IST timezone with flexible
          overlap for US and EU teams. Drop me a message — I respond within 24
          hours.
        </p>

        <div className="reveal flex flex-col gap-4">
          {contactLinks.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-card border border-white/[0.07] text-[#f0f0f5] no-underline hover:border-[rgba(108,99,255,0.4)] hover:translate-x-1 transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-xl bg-[rgba(108,99,255,0.12)] flex items-center justify-center text-xl flex-shrink-0">
                {c.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted">{c.label}</p>
                <p className="text-sm font-medium truncate">{c.value}</p>
              </div>
              <span className="text-accent-2 text-xl">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
