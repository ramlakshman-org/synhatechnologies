import type { CSSProperties } from "react";

interface HeroServiceIconsProps {
  /** Style applied to the whole icon layer — used for cursor parallax. */
  style?: CSSProperties;
}

/**
 * Outline icons representing SYNHA's core services (website, WhatsApp,
 * GMB, AI, automation, full-stack, and more), each drifting on its own
 * independent animation loop. Purely decorative — hidden from screen
 * readers and non-interactive.
 */
export function HeroServiceIcons({ style }: HeroServiceIconsProps) {
  return (
    <div className="absolute inset-0" style={style} aria-hidden="true">
      {/* 1. Website / browser */}
      <div className="hero-icon f1" style={{ top: "16%", left: "20%", width: 46, height: 32 }}>
        <svg width="46" height="32" viewBox="0 0 46 32">
          <rect x="0" y="0" width="46" height="32" rx="4" strokeWidth={2} />
          <line x1="0" y1="8.5" x2="46" y2="8.5" strokeWidth={2} />
          <circle cx="6" cy="4.2" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      </div>

      {/* 2. WhatsApp bubble */}
      <div className="hero-icon accent f2" style={{ top: "64%", left: "16%", width: 38, height: 41 }}>
        <svg width="38" height="41" viewBox="0 0 40 43">
          <path
            d="M0 20 C0 8 9 0 20 0 C31 0 40 8 40 20 C40 27 35 33 29 36 L31 43 L22 38 C13 38 0 31 0 20 Z"
            strokeWidth={2}
          />
        </svg>
      </div>

      {/* 3. GMB pin */}
      <div className="hero-icon f3" style={{ top: "12%", left: "66%", width: 34, height: 42 }}>
        <svg width="34" height="42" viewBox="0 0 36 44">
          <path d="M18 0 C8 0 0 8 0 18 C0 30 18 44 18 44 C18 44 36 30 36 18 C36 8 28 0 18 0 Z" strokeWidth={2} />
          <circle cx="18" cy="17" r="6" strokeWidth={2} />
        </svg>
      </div>

      {/* 4. AI / network */}
      <div className="hero-icon accent f4" style={{ top: "66%", left: "70%", width: 42, height: 33 }}>
        <svg width="42" height="33" viewBox="0 0 44 35">
          <circle cx="22" cy="5" r="4.5" strokeWidth={2} />
          <circle cx="4" cy="30" r="4.5" strokeWidth={2} />
          <circle cx="40" cy="30" r="4.5" strokeWidth={2} />
          <line x1="22" y1="9.5" x2="4" y2="25.5" strokeWidth={2} />
          <line x1="22" y1="9.5" x2="40" y2="25.5" strokeWidth={2} />
        </svg>
      </div>

      {/* 5. Automation gear */}
      <div className="hero-icon f5" style={{ top: "34%", left: "86%", width: 30, height: 30 }}>
        <svg width="30" height="30" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="7" strokeWidth={2} />
          <circle cx="16" cy="16" r="14" strokeWidth={1.4} strokeDasharray="4 5" />
        </svg>
      </div>

      {/* 6. Full-stack brackets */}
      <div className="hero-icon accent f6" style={{ top: "46%", left: "4%", width: 32, height: 34 }}>
        <svg width="32" height="34" viewBox="0 0 34 36">
          <path d="M12 0 L2 18 L12 36" strokeWidth={2} />
          <path d="M22 0 L32 18 L22 36" strokeWidth={2} />
        </svg>
      </div>

      {/* 7. Cloud */}
      <div className="hero-icon f7" style={{ top: "8%", left: "42%", width: 44, height: 28 }}>
        <svg width="44" height="28" viewBox="0 0 44 28">
          <path
            d="M10 24 C4 24 0 20 0 15 C0 10 4 6 9 6 C10 2 14 0 19 0 C25 0 30 4 31 9 C37 9 44 13 44 19 C44 24 39 24 36 24 Z"
            strokeWidth={2}
          />
        </svg>
      </div>

      {/* 8. Analytics chart */}
      <div className="hero-icon accent f8" style={{ top: "80%", left: "42%", width: 40, height: 32 }}>
        <svg width="40" height="32" viewBox="0 0 40 32">
          <line x1="0" y1="32" x2="40" y2="32" strokeWidth={2} />
          <rect x="2" y="18" width="7" height="14" strokeWidth={2} />
          <rect x="16" y="8" width="7" height="24" strokeWidth={2} />
          <rect x="30" y="0" width="7" height="32" strokeWidth={2} />
        </svg>
      </div>

      {/* 9. Search / SEO */}
      <div className="hero-icon f9" style={{ top: "26%", left: "6%", width: 34, height: 34 }}>
        <svg width="34" height="34" viewBox="0 0 34 34">
          <circle cx="14" cy="14" r="12" strokeWidth={2} />
          <line x1="23" y1="23" x2="33" y2="33" strokeWidth={2} />
        </svg>
      </div>

      {/* 10. Rocket */}
      <div className="hero-icon accent f10" style={{ top: "6%", left: "82%", width: 30, height: 42 }}>
        <svg width="30" height="42" viewBox="0 0 30 42">
          <path d="M15 0 C22 6 24 16 22 26 L8 26 C6 16 8 6 15 0 Z" strokeWidth={2} />
          <circle cx="15" cy="14" r="3" strokeWidth={1.6} />
          <path d="M8 26 L3 34 L10 31 Z" strokeWidth={1.6} />
          <path d="M22 26 L27 34 L20 31 Z" strokeWidth={1.6} />
          <line x1="12" y1="26" x2="10" y2="38" strokeWidth={1.6} />
          <line x1="18" y1="26" x2="20" y2="38" strokeWidth={1.6} />
        </svg>
      </div>

      {/* 11. Shield / security */}
      <div className="hero-icon f11" style={{ top: "84%", left: "76%", width: 32, height: 38 }}>
        <svg width="32" height="38" viewBox="0 0 32 38">
          <path d="M16 0 L32 6 L32 18 C32 28 25 34 16 38 C7 34 0 28 0 18 L0 6 Z" strokeWidth={2} />
          <path d="M9 19 L14 24 L23 12" strokeWidth={2} />
        </svg>
      </div>

      {/* 12. Mobile app */}
      <div className="hero-icon accent f12" style={{ top: "50%", left: "92%", width: 24, height: 40 }}>
        <svg width="24" height="40" viewBox="0 0 24 40">
          <rect x="0" y="0" width="24" height="40" rx="4" strokeWidth={2} />
          <line x1="8" y1="34" x2="16" y2="34" strokeWidth={2} />
        </svg>
      </div>

      {/* 13. Email */}
      <div className="hero-icon f13" style={{ top: "88%", left: "24%", width: 40, height: 28 }}>
        <svg width="40" height="28" viewBox="0 0 40 28">
          <rect x="0" y="0" width="40" height="28" rx="3" strokeWidth={2} />
          <path d="M2 3 L20 17 L38 3" strokeWidth={2} />
        </svg>
      </div>

      {/* 14. Star / review */}
      <div className="hero-icon accent f14" style={{ top: "4%", left: "58%", width: 30, height: 30 }}>
        <svg width="30" height="30" viewBox="0 0 30 30">
          <path d="M15 0 L19 10 L30 11 L21 18 L24 29 L15 22 L6 29 L9 18 L0 11 L11 10 Z" strokeWidth={2} />
        </svg>
      </div>
    </div>
  );
}
