// ─────────────────────────────────────────────────────────────
// TriviAuto — design tokens + primitives
//
// Visual DNA: "dashboard dark" — inky navy plate, high-contrast
// white. Primary accent is the logo's cyan; the mint→cyan→azure
// ramp drives all brand moments. Amber is demoted to warning-only.
// ─────────────────────────────────────────────────────────────

const T = {
  // surfaces
  bg:       '#05090F',                      // deepest, behind everything
  plate:    '#0B121C',                      // primary screen background
  panel:    '#121B2A',                      // raised card
  panelHi:  '#1A2638',                      // raised card hover / selected
  line:     'rgba(138, 176, 220, 0.10)',    // hairlines
  lineHi:   'rgba(138, 176, 220, 0.22)',

  // text
  ink:      '#F2F6FA',
  dim:      'rgba(220, 234, 250, 0.70)',
  mute:     'rgba(220, 234, 250, 0.42)',

  // brand / logo ramp
  mint:     '#30E0A1',   // logo tall bar
  cyan:     '#22D3EE',   // signature
  azure:    '#2A7CF0',   // steering wheel blue
  brandGrad: 'linear-gradient(135deg, #30E0A1 0%, #22D3EE 45%, #2A7CF0 100%)',

  // dashboard accents — amber is now reserved for "you" highlight + warnings
  amber:    '#FFB020',
  amberHi:  '#FFD27A',
  red:      '#FF5A5F',
  green:    '#30E0A1',   // correct — matches logo mint

  // semantic aliases (so existing call sites snap to brand colors)
  primary:  '#22D3EE',   // was amber — confirm, CTA, "listening"
  live:     '#30E0A1',   // breathing live/mint indicator
  rank:     '#2A7CF0',   // azure — rank/score highlights on panels
};

// Typography — Helvetica Neue as the base (it's web-safe, avoids the
// "Inter is everywhere" cliché), with JetBrains Mono for the HUD/readouts.
const fontSans = `'Helvetica Neue', Helvetica, Arial, sans-serif`;
const fontMono = `'JetBrains Mono', ui-monospace, 'SF Mono', monospace`;

// ─────────────────────────────────────────────────────────────
// Glyphs — simple, stroke-based category icons (no emoji)
// ─────────────────────────────────────────────────────────────
function Glyph({ name, size = 28, color = 'currentColor', strokeWidth = 1.8 }) {
  const s = { width: size, height: size, stroke: color, strokeWidth, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'globe':
      return (<svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 010 18M12 3a13 13 0 000 18"/></svg>);
    case 'music':
      return (<svg viewBox="0 0 24 24" {...s}><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>);
    case 'clapper':
      return (<svg viewBox="0 0 24 24" {...s}><rect x="3" y="8" width="18" height="12" rx="1"/><path d="M3 8l3-4h3l-2 4M9 8l3-4h3l-2 4M15 8l3-4h3l-2 4"/></svg>);
    case 'whistle':
      return (<svg viewBox="0 0 24 24" {...s}><path d="M3 13a6 6 0 0012 0v-3h7l-3 3 3 3h-7v-3"/><circle cx="9" cy="13" r="1.2" fill={color} stroke="none"/></svg>);
    case 'sparkle':
      return (<svg viewBox="0 0 24 24" {...s}><path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/></svg>);
    case 'flask':
      return (<svg viewBox="0 0 24 24" {...s}><path d="M9 3h6M10 3v6l-5 10a2 2 0 002 3h10a2 2 0 002-3l-5-10V3"/><path d="M7.5 15h9"/></svg>);
    case 'mic':
      return (<svg viewBox="0 0 24 24" {...s}><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3M8 21h8"/></svg>);
    case 'trophy':
      return (<svg viewBox="0 0 24 24" {...s}><path d="M7 4h10v4a5 5 0 01-10 0V4zM17 6h3v2a3 3 0 01-3 3M7 6H4v2a3 3 0 003 3M9 20h6M12 13v7"/></svg>);
    case 'steering':
      return (<svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 14v7M10.5 13l-7 4M13.5 13l7 4"/></svg>);
    case 'play':
      return (<svg viewBox="0 0 24 24" style={{ ...s, fill: color }}><path d="M7 4l13 8-13 8z"/></svg>);
    case 'pause':
      return (<svg viewBox="0 0 24 24" {...s}><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>);
    case 'check':
      return (<svg viewBox="0 0 24 24" {...s}><path d="M4 12l5 5L20 6"/></svg>);
    case 'x':
      return (<svg viewBox="0 0 24 24" {...s}><path d="M6 6l12 12M18 6l-12 12"/></svg>);
    case 'help':
      return (<svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 4M12 17.5v.01"/></svg>);
    case 'chev':
      return (<svg viewBox="0 0 24 24" {...s}><path d="M9 6l6 6-6 6"/></svg>);
    case 'ear':
      return (<svg viewBox="0 0 24 24" {...s}><path d="M6 9a6 6 0 0112 0c0 4-3 4-3 7a3 3 0 01-6 0M9 10a3 3 0 116 0"/></svg>);
    case 'volume':
      return (<svg viewBox="0 0 24 24" {...s}><path d="M4 9v6h4l5 4V5L8 9H4zM16 9a4 4 0 010 6M19 6a8 8 0 010 12"/></svg>);
    default:
      return null;
  }
}

// ─────────────────────────────────────────────────────────────
// Category tile — gradient ring driven by hue
// ─────────────────────────────────────────────────────────────
function CatEmblem({ cat, size = 56, active = false }) {
  const { hue, glyph } = cat;
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.28,
      position: 'relative', flexShrink: 0,
      background: `linear-gradient(135deg,
        oklch(0.78 0.18 ${hue}) 0%,
        oklch(0.58 0.18 ${hue}) 100%)`,
      boxShadow: active ? `0 0 0 2px rgba(255,255,255,0.8), 0 0 22px oklch(0.7 0.2 ${hue} / 0.55)` : '0 4px 14px rgba(0,0,0,0.35)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#0A0F18',
    }}>
      <Glyph name={glyph} size={size * 0.52} strokeWidth={2} color="#0A0F18" />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Logo — inline SVG so it colors + crispens at any size.
// Matches the uploaded PNG (waveform + steering wheel) with the
// same green→cyan→blue gradient.
// ─────────────────────────────────────────────────────────────
function LogoMark({ size = 64 }) {
  return (
    <img src="assets/logo.png" alt="TriviAuto" width={size} height={size}
      style={{ display: 'block', width: size, height: size, objectFit: 'contain' }}/>
  );
}

function Wordmark({ size = 22, color = '#F2F6FA' }) {
  return (
    <div style={{
      fontFamily: fontSans, fontWeight: 800,
      fontSize: size, color, letterSpacing: -0.4,
    }}>
      Trivi<span style={{
        background: 'linear-gradient(135deg, #30E0A1 0%, #22D3EE 55%, #2A7CF0 100%)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}>Auto</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Buttons
// ─────────────────────────────────────────────────────────────
function Btn({ kind = 'primary', children, onClick, block = false, size = 'md', style = {}, icon }) {
  const sizes = {
    sm: { pad: '8px 14px', fs: 13, h: 34 },
    md: { pad: '14px 22px', fs: 15, h: 48 },
    lg: { pad: '18px 26px', fs: 17, h: 60 },
  }[size];
  const kinds = {
    primary: { bg: T.primary, color: '#05121A', border: '1px solid rgba(255,255,255,0.25)', shadow: '0 10px 24px -6px rgba(34,211,238,0.55), inset 0 1px 0 rgba(255,255,255,0.3)' },
    brand:   { bg: 'linear-gradient(135deg, #30E0A1 0%, #22D3EE 55%, #2A7CF0 100%)', color: '#0A0F18', border: '1px solid rgba(255,255,255,0.2)', shadow: '0 10px 24px -6px rgba(34,211,238,0.45)' },
    ghost:   { bg: 'transparent', color: T.ink, border: `1px solid ${T.lineHi}`, shadow: 'none' },
    panel:   { bg: T.panel, color: T.ink, border: `1px solid ${T.line}`, shadow: 'none' },
    danger:  { bg: 'rgba(255,90,95,0.12)', color: T.red, border: `1px solid rgba(255,90,95,0.35)`, shadow: 'none' },
  }[kind];
  return (
    <button onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
      padding: sizes.pad, height: sizes.h,
      fontFamily: fontSans, fontWeight: 700, fontSize: sizes.fs, letterSpacing: -0.1,
      borderRadius: 14, cursor: 'pointer',
      background: kinds.bg, color: kinds.color, border: kinds.border, boxShadow: kinds.shadow,
      width: block ? '100%' : 'auto',
      transition: 'transform 120ms ease, filter 120ms ease',
      ...style,
    }}
      onMouseDown={e => e.currentTarget.style.transform = 'scale(0.98)'}
      onMouseUp={e => e.currentTarget.style.transform = ''}
      onMouseLeave={e => e.currentTarget.style.transform = ''}
    >
      {icon}{children}
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
// Mic orb — pulsing waveform, used by both iPhone + CarPlay
// ─────────────────────────────────────────────────────────────
function MicOrb({ size = 180, listening = true, level = 0.6, heard, color = T.primary }) {
  // level: 0..1 visualization intensity
  // heard: optional letter (A/B/C/D) to display mid-orb
  const pulse = `tr-pulse-${size}`;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {/* outer halos */}
      {listening && [0, 1, 2].map(i => (
        <div key={i} style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          border: `1.5px solid ${color}`, opacity: 0.35,
          animation: `${pulse} 2200ms ${i * 700}ms cubic-bezier(.2,.8,.2,1) infinite`,
        }}/>
      ))}
      {/* solid core */}
      <div style={{
        width: size * 0.62, height: size * 0.62, borderRadius: '50%',
        background: `radial-gradient(circle at 35% 30%, ${color} 0%, ${color}99 55%, ${color}33 100%)`,
        boxShadow: `0 0 ${size * 0.4}px ${color}55, inset 0 -6px 20px rgba(0,0,0,0.25)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        {heard ? (
          <div style={{
            fontFamily: fontSans, fontWeight: 800, fontSize: size * 0.34,
            color: '#0A0F18', letterSpacing: -2,
          }}>{heard}</div>
        ) : (
          <Waveform height={size * 0.28} width={size * 0.44} level={level} color="#0A0F18"/>
        )}
      </div>
      <style>{`
        @keyframes ${pulse} {
          0%   { transform: scale(0.62); opacity: 0.65; }
          70%  { opacity: 0.08; }
          100% { transform: scale(1.05); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function Waveform({ height = 40, width = 80, level = 0.6, bars = 5, color = T.ink }) {
  // animated bars — CSS-only
  const id = React.useId().replace(/:/g, '');
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      gap: width * 0.04, height, width,
    }}>
      {Array.from({ length: bars }).map((_, i) => (
        <div key={i} style={{
          width: width / (bars * 1.8), height: '100%',
          borderRadius: 99, background: color,
          animation: `wf-${id} ${700 + i * 110}ms ${i * 80}ms ease-in-out infinite alternate`,
          transformOrigin: 'center',
        }}/>
      ))}
      <style>{`
        @keyframes wf-${id} {
          0%   { transform: scaleY(${0.25 + level * 0.05}); }
          100% { transform: scaleY(${0.45 + level * 0.55}); }
        }
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Transcript line — "TriviAuto said:" / "You said:" captions
// ─────────────────────────────────────────────────────────────
function Caption({ who, text, accent, mono = false }) {
  return (
    <div style={{
      padding: '10px 14px',
      border: `1px solid ${T.line}`,
      background: 'rgba(138,176,220,0.04)',
      borderRadius: 14,
      display: 'flex', gap: 12, alignItems: 'flex-start',
    }}>
      <div style={{
        fontFamily: fontMono, fontSize: 10, letterSpacing: 1.5,
        color: accent || T.mute, textTransform: 'uppercase',
        paddingTop: 3, flexShrink: 0, width: 56,
      }}>{who}</div>
      <div style={{
        fontFamily: mono ? fontMono : fontSans,
        fontSize: 14, lineHeight: 1.45, color: T.ink,
      }}>{text}</div>
    </div>
  );
}

Object.assign(window, { T, fontSans, fontMono, Glyph, CatEmblem, LogoMark, Wordmark, Btn, MicOrb, Waveform, Caption });
