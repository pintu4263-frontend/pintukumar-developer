import { credentials } from "@/lib/data";

export default function Credentials() {
  return (
    <section id="certifications" className="bg-bg-2 px-8 md:px-16 py-24">
      <div className="max-w-5xl mx-auto">
        <span className="reveal inline-block text-xs tracking-[0.12em] text-accent-2 uppercase font-medium mb-3">
          Credentials
        </span>
        <h2
          className="reveal font-syne font-bold leading-tight tracking-[-0.02em] mb-4"
          style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)" }}
        >
          Education & Certifications
        </h2>
        <p className="reveal text-muted max-w-lg leading-relaxed mb-14">
          Academic foundation and verified skills.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {credentials.map((c) => (
            <div
              key={c.name}
              className={`reveal flex gap-4 items-start p-6 rounded-2xl bg-card border hover:border-white/[0.12] transition-colors ${
                c.dashed
                  ? "border-dashed border-[rgba(108,99,255,0.3)]"
                  : "border-white/[0.07]"
              }`}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 bg-[rgba(108,99,255,0.1)]">
                {c.icon}
              </div>
              <div>
                <p className="font-medium text-sm leading-snug mb-1">{c.name}</p>
                <p className="text-xs text-muted mb-2">{c.issuer}</p>
                <span
                  className={`inline-block text-xs px-3 py-1 rounded-full border font-medium ${
                    c.badgeStyle === "amber"
                      ? "bg-[rgba(251,191,36,0.1)] text-amber-400 border-[rgba(251,191,36,0.25)]"
                      : "bg-[rgba(108,99,255,0.1)] text-accent-2 border-[rgba(108,99,255,0.25)]"
                  }`}
                >
                  {c.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
