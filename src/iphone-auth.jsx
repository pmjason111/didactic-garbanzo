// ─────────────────────────────────────────────────────────────
// iPhone screens for TriviAuto
//
// Each Screen component renders inside a ~402×874 iOS device.
// We use dark=true on IOSDevice + our own plate background.
// ─────────────────────────────────────────────────────────────

const Screen = ({ children, pad = 20, style = {} }) => (
  <div style={{
    background: T.plate, minHeight: '100%',
    color: T.ink, padding: pad, boxSizing: 'border-box',
    ...style,
  }}>{children}</div>
);

// Ambient gradient glow used on hero screens
const AmbientGlow = ({ hue = 180, top = -120, opacity = 0.35 }) => (
  <div style={{
    position: 'absolute', top, left: '50%', transform: 'translateX(-50%)',
    width: 500, height: 500, borderRadius: '50%',
    background: `radial-gradient(closest-side, oklch(0.65 0.2 ${hue} / ${opacity}) 0%, transparent 70%)`,
    pointerEvents: 'none', filter: 'blur(20px)',
  }}/>
);

// ─── SPLASH ─────────────────────────────────────────────────
function IPSplash() {
  return (
    <div style={{
      position: 'absolute', inset: 0, background: T.plate,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>
      <AmbientGlow hue={180} top={180} opacity={0.45}/>
      <div style={{ zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <LogoMark size={120}/>
        <Wordmark size={36}/>
        <div style={{
          fontFamily: fontMono, fontSize: 11, color: T.mute,
          letterSpacing: 3, textTransform: 'uppercase', marginTop: 4,
        }}>HANDS FREE · EYES ON THE ROAD</div>
      </div>
      {/* loader dots */}
      <div style={{
        position: 'absolute', bottom: 80, display: 'flex', gap: 6,
      }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            width: 6, height: 6, borderRadius: 99, background: T.cyan,
            opacity: 0.5,
            animation: `ip-splash-dot 1200ms ${i * 160}ms ease-in-out infinite`,
          }}/>
        ))}
        <style>{`@keyframes ip-splash-dot { 0%,100% { opacity: 0.2; transform: translateY(0) } 50% { opacity: 1; transform: translateY(-3px) } }`}</style>
      </div>
    </div>
  );
}

// ─── SIGN-IN ────────────────────────────────────────────────
function IPSignIn({ onContinue }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, background: T.plate,
      display: 'flex', flexDirection: 'column', padding: '80px 24px 40px',
      overflow: 'hidden',
    }}>
      <AmbientGlow hue={200} top={-80}/>
      <div style={{ zIndex: 2, marginTop: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <LogoMark size={76}/>
        <Wordmark size={28}/>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', zIndex: 2 }}>
        <div style={{
          fontFamily: fontSans, fontWeight: 800, fontSize: 34, lineHeight: 1.1,
          letterSpacing: -1, marginBottom: 12, textWrap: 'balance',
        }}>
          Trivia,<br/>
          <span style={{
            background: T.brandGrad, WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>shout it out.</span>
        </div>
        <div style={{
          fontSize: 15, color: T.dim, marginBottom: 30, lineHeight: 1.45,
        }}>Voice-first quiz nights for the open road. Pick a category, yell your answer, take the W.</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button onClick={onContinue} style={{
            height: 54, borderRadius: 14, border: 'none', cursor: 'pointer',
            background: '#fff', color: '#000',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            fontFamily: fontSans, fontWeight: 600, fontSize: 16,
          }}>
            <svg width="18" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 12.5c0-3 2.5-4.5 2.6-4.6-1.4-2-3.6-2.3-4.4-2.3-1.9-.2-3.6 1.1-4.6 1.1-.9 0-2.4-1.1-4-1.1-2 0-4 1.2-5 3-2.1 3.7-.5 9.2 1.6 12.2 1 1.5 2.2 3.1 3.9 3.1 1.6-.1 2.1-1 4-1s2.4 1 4 1 2.7-1.5 3.7-3c1.2-1.7 1.6-3.3 1.7-3.4-.1 0-3.3-1.3-3.5-5zM15.5 3.7c.8-1 1.4-2.4 1.3-3.7-1.1 0-2.5.8-3.3 1.7-.7.9-1.4 2.3-1.2 3.6 1.3.1 2.5-.6 3.2-1.6z"/></svg>
            Continue with Apple
          </button>
          <button onClick={onContinue} style={{
            height: 54, borderRadius: 14, cursor: 'pointer',
            background: T.panel, color: T.ink, border: `1px solid ${T.lineHi}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            fontFamily: fontSans, fontWeight: 600, fontSize: 16,
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h5.9c-.3 1.4-1 2.5-2.2 3.3v2.7h3.5c2-1.9 3.3-4.7 3.3-8.2z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.6l-3.5-2.7c-1 .6-2.2 1-3.8 1-2.9 0-5.4-2-6.3-4.6H2v2.8C3.8 20.5 7.6 23 12 23z"/><path fill="#FBBC05" d="M5.7 14.1c-.2-.6-.3-1.3-.3-2.1s.1-1.5.3-2.1V7.1H2C1.3 8.6 1 10.2 1 12s.3 3.4 1 4.9l3.7-2.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.1-3.1C17.5 2 15 1 12 1 7.6 1 3.8 3.5 2 7.1l3.7 2.8C6.6 7.4 9.1 5.4 12 5.4z"/></svg>
            Continue with Google
          </button>
        </div>
        <div style={{
          fontFamily: fontMono, fontSize: 10, color: T.mute, textAlign: 'center',
          marginTop: 20, letterSpacing: 0.3,
        }}>By continuing you agree to the Terms + our <u>Voice Data Policy</u>.</div>
      </div>
    </div>
  );
}

// ─── MIC PERMISSION ─────────────────────────────────────────
function IPMic({ onGrant, onDeny }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, background: T.plate,
      display: 'flex', flexDirection: 'column', padding: '80px 24px 40px',
      overflow: 'hidden',
    }}>
      <AmbientGlow hue={40} top={40} opacity={0.4}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, zIndex: 2 }}>
        <MicOrb size={180} listening={true} color={T.primary}/>
        <div style={{ textAlign: 'center', padding: '0 10px' }}>
          <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 28, letterSpacing: -0.6, lineHeight: 1.15 }}>
            TriviAuto needs<br/>your microphone.
          </div>
          <div style={{ color: T.dim, fontSize: 15, marginTop: 12, lineHeight: 1.5 }}>
            So you can shout "B!" at the steering wheel like a champion, instead of tapping at it like a heathen.
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, zIndex: 2 }}>
        <Btn kind="primary" block size="lg" onClick={onGrant}>Allow microphone</Btn>
        <Btn kind="ghost" block onClick={onDeny}>Not now</Btn>
      </div>
    </div>
  );
}

// ─── ONBOARDING (3 slides) ──────────────────────────────────
const ONBOARD_SLIDES = [
  {
    id: 1,
    kicker: 'Hands free',
    title: 'Drive, don\'t swipe.',
    body: 'TriviAuto reads each question aloud. You just talk back. No touching, no squinting, no lane drifting.',
    accent: T.mint, art: 'hands',
  },
  {
    id: 2,
    kicker: 'Four simple words',
    title: 'Say A, B, C, or D.',
    body: 'That\'s the whole vocabulary. We\'ll even read the options twice if you hit the mic button. Easy.',
    accent: T.cyan, art: 'abcd',
  },
  {
    id: 3,
    kicker: 'Safety first',
    title: 'Eyes on the road, genius.',
    body: 'Paired with CarPlay, we lock the screen during play. Need help? Say "help" anytime, we\'ll walk you through.',
    accent: T.primary, art: 'safety',
  },
];

function IPOnboard({ onDone }) {
  const [i, setI] = React.useState(0);
  const slide = ONBOARD_SLIDES[i];
  return (
    <div style={{
      position: 'absolute', inset: 0, background: T.plate,
      display: 'flex', flexDirection: 'column', padding: '70px 24px 30px',
      overflow: 'hidden',
    }}>
      <AmbientGlow hue={{mint:160, cyan:195, amber:50}[slide.accent === T.mint?'mint':slide.accent === T.cyan?'cyan':'amber']} top={-50}/>

      {/* progress */}
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', zIndex: 2 }}>
        {ONBOARD_SLIDES.map((_, k) => (
          <div key={k} style={{
            height: 4, flex: 1, borderRadius: 2,
            background: k <= i ? slide.accent : 'rgba(255,255,255,0.12)',
            transition: 'background 300ms ease',
          }}/>
        ))}
      </div>

      {/* art */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
        <OnboardArt kind={slide.art} accent={slide.accent}/>
      </div>

      {/* copy */}
      <div style={{ padding: '0 4px', zIndex: 2 }}>
        <div style={{
          fontFamily: fontMono, fontSize: 11, letterSpacing: 2,
          color: slide.accent, textTransform: 'uppercase', marginBottom: 10,
        }}>{slide.kicker}</div>
        <div style={{
          fontFamily: fontSans, fontWeight: 800, fontSize: 32, lineHeight: 1.1,
          letterSpacing: -0.8, marginBottom: 14,
        }}>{slide.title}</div>
        <div style={{ color: T.dim, fontSize: 15, lineHeight: 1.5, marginBottom: 24, minHeight: 66 }}>
          {slide.body}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Btn kind="ghost" onClick={onDone} style={{ flex: 1 }}>Skip</Btn>
          <Btn kind="primary" onClick={() => i < 2 ? setI(i + 1) : onDone()} style={{ flex: 2 }}>
            {i < 2 ? 'Next' : 'Start playing'}
          </Btn>
        </div>
      </div>
    </div>
  );
}

function OnboardArt({ kind, accent }) {
  if (kind === 'hands') {
    // Steering wheel with waveform bursting from it
    return (
      <div style={{ position: 'relative', width: 240, height: 240 }}>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: 180, height: 180, borderRadius: '50%',
            border: `3px solid ${accent}`, position: 'relative',
          }}>
            <div style={{
              position: 'absolute', inset: 40, borderRadius: '50%',
              border: `2px solid ${accent}66`,
            }}/>
            <div style={{
              position: 'absolute', left: '50%', top: '50%',
              width: 22, height: 22, background: accent,
              transform: 'translate(-50%, -50%)', borderRadius: '50%',
            }}/>
            {/* spokes */}
            <div style={{ position: 'absolute', left: '50%', top: '50%', width: 3, height: 70, background: accent, transform: 'translate(-50%, 0)' }}/>
            <div style={{ position: 'absolute', left: '50%', top: '50%', width: 70, height: 3, background: accent, transform: 'translate(-100%, -50%) rotate(30deg)', transformOrigin: 'right center' }}/>
            <div style={{ position: 'absolute', left: '50%', top: '50%', width: 70, height: 3, background: accent, transform: 'translate(0%, -50%) rotate(-30deg)', transformOrigin: 'left center' }}/>
          </div>
        </div>
        {/* waveform arcing overhead */}
        <div style={{ position: 'absolute', top: 10, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 6 }}>
          {[22, 40, 58, 40, 22].map((h, k) => (
            <div key={k} style={{
              width: 8, height: h, borderRadius: 4, background: accent, opacity: 0.7,
              animation: `ob-bar 1400ms ${k * 160}ms ease-in-out infinite alternate`,
            }}/>
          ))}
          <style>{`@keyframes ob-bar { 0% { transform: scaleY(0.4) } 100% { transform: scaleY(1.1) } }`}</style>
        </div>
      </div>
    );
  }
  if (kind === 'abcd') {
    return (
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
        width: 240,
      }}>
        {['A','B','C','D'].map((l, k) => (
          <div key={l} style={{
            aspectRatio: '1.3',
            borderRadius: 18, border: `1.5px solid ${k === 1 ? accent : T.lineHi}`,
            background: k === 1 ? `${accent}15` : 'rgba(255,255,255,0.02)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: fontSans, fontWeight: 800, fontSize: 50,
            color: k === 1 ? accent : T.ink, letterSpacing: -2,
            boxShadow: k === 1 ? `0 0 40px ${accent}55` : 'none',
          }}>{l}</div>
        ))}
      </div>
    );
  }
  // 'safety'
  return (
    <div style={{
      width: 220, height: 220, borderRadius: '50%',
      background: `conic-gradient(from 180deg at 50% 50%, ${accent}00, ${accent} 50%, ${accent}00)`,
      padding: 3, boxSizing: 'border-box',
    }}>
      <div style={{
        width: '100%', height: '100%', borderRadius: '50%',
        background: T.plate, display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: 10, color: accent,
      }}>
        <Glyph name="steering" size={80} color={accent} strokeWidth={1.5}/>
        <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 2, color: T.dim }}>EYES UP</div>
      </div>
    </div>
  );
}

Object.assign(window, { Screen, AmbientGlow, IPSplash, IPSignIn, IPMic, IPOnboard });
