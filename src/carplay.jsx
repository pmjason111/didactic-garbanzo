// ─────────────────────────────────────────────────────────────
// CarPlay screens. 16:10 generic display, no dashboard frame.
// Larger type, simpler layouts, high contrast per Apple's CarPlay HIG.
// ─────────────────────────────────────────────────────────────

// CarPlay status bar — left-time, right-signal/track-hint
function CPStatusBar() {
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: 32,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 18px', color: 'rgba(255,255,255,0.65)',
      fontFamily: fontSans, fontSize: 13, fontWeight: 600, zIndex: 20,
      background: 'linear-gradient(180deg, rgba(0,0,0,0.4), transparent)',
    }}>
      <div>9:41</div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <span style={{ fontFamily: fontMono, fontSize: 11, letterSpacing: 1 }}>4G</span>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="0.5"/>
          <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.5"/>
          <rect x="9" y="3" width="3" height="9" rx="0.5"/>
          <rect x="13.5" y="0" width="2.5" height="12" rx="0.5" opacity="0.4"/>
        </svg>
      </div>
    </div>
  );
}

// Left rail — mimics the CarPlay app dock
function CPRail({ active = 'trivia', onHome }) {
  const items = [
    { id: 'map', name: 'Maps', color: '#2A7CF0', glyph: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 3L3 5v16l6-2 6 2 6-2V3l-6 2-6-2zm0 2.3v13.4M15 5.3v13.4" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinejoin="round"/></svg>
    ) },
    { id: 'music', name: 'Music', color: '#FF3B60', glyph: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>
    ) },
    { id: 'phone', name: 'Phone', color: '#34C759', glyph: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l3-1 2 4-2 2a12 12 0 006 6l2-2 4 2-1 3a2 2 0 01-2 1A16 16 0 013 6a2 2 0 011-2z"/></svg>
    ) },
    { id: 'trivia', name: 'TriviAuto', gradient: true, glyph: <LogoMark size={28}/> },
    { id: 'pod', name: 'Podcasts', color: '#9B4BFF', glyph: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="8" r="3"/><path d="M6 14c0-3 2.7-5 6-5s6 2 6 5"/><circle cx="12" cy="17" r="1.5"/><path d="M12 19v3"/></svg>
    ) },
  ];
  return (
    <div style={{
      width: 64, background: 'rgba(255,255,255,0.04)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '40px 0 16px', gap: 10,
    }}>
      <button onClick={onHome} style={{
        width: 38, height: 38, borderRadius: 10, cursor: 'pointer',
        background: 'rgba(255,255,255,0.1)', border: 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 6,
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M4 6h16v3H4zM4 11h16v2H4zM4 15h16v3H4z"/></svg>
      </button>
      {items.map(it => (
        <div key={it.id} title={it.name} style={{
          width: 44, height: 44, borderRadius: 11,
          background: it.gradient ? T.brandGrad : it.color,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: active === it.id ? `0 0 0 2px ${T.primary}` : '0 2px 6px rgba(0,0,0,0.4)',
          position: 'relative',
        }}>
          {it.glyph}
        </div>
      ))}
    </div>
  );
}

// CarPlay device shell — 16:10 display, generic black bezel
function CPDevice({ children, width = 880, height = 550 }) {
  return (
    <div style={{
      width, height, borderRadius: 18, overflow: 'hidden',
      background: '#000', position: 'relative',
      boxShadow: '0 30px 60px rgba(0,0,0,0.5), 0 0 0 6px #1c1c1e, 0 0 0 7px #333',
      fontFamily: fontSans,
    }}>
      <div style={{ position: 'absolute', inset: 0, background: T.plate, display: 'flex' }}>
        {children}
      </div>
      <CPStatusBar/>
    </div>
  );
}

// ─── CARPLAY MAIN MENU ──────────────────────────────────────
function CPMenu({ onPickCategory, onLeaderboard }) {
  return (
    <CPDevice>
      <CPRail/>
      <div style={{ flex: 1, padding: '40px 30px 20px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div>
            <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 2.5, color: T.primary, textTransform: 'uppercase' }}>
              ▸ Hey Avery
            </div>
            <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 26, letterSpacing: -0.5, marginTop: 4 }}>
              Pick a category — or just say it.
            </div>
          </div>
          <button onClick={onLeaderboard} style={{
            background: T.panel, border: `1px solid ${T.lineHi}`, color: T.ink,
            padding: '10px 16px', borderRadius: 12, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 8,
            fontFamily: fontSans, fontWeight: 700, fontSize: 14,
          }}>
            <Glyph name="trophy" size={18} color={T.primary}/>
            #16 · 5,880
          </button>
        </div>

        {/* Category grid — 3×2, huge tiles */}
        <div style={{
          flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12,
        }}>
          {CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => onPickCategory(cat)} style={{
              cursor: 'pointer', textAlign: 'left',
              background: T.panel, border: `1px solid ${T.line}`,
              borderRadius: 18, padding: 16,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: `radial-gradient(circle at 90% -20%, oklch(0.7 0.2 ${cat.hue} / 0.22) 0%, transparent 55%)`,
                pointerEvents: 'none',
              }}/>
              <CatEmblem cat={cat} size={54}/>
              <div style={{ position: 'relative' }}>
                <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 1.5, color: T.mute, textTransform: 'uppercase', marginBottom: 4 }}>
                  "Play {cat.short}"
                </div>
                <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 22, letterSpacing: -0.4, lineHeight: 1.1 }}>
                  {cat.name}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Voice dock */}
        <div style={{
          marginTop: 12, padding: '10px 16px', borderRadius: 99,
          background: T.panel, border: `1px solid ${T.lineHi}`,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <MicOrb size={32} listening color={T.primary}/>
          <div style={{ fontFamily: fontSans, fontWeight: 600, fontSize: 14, color: T.dim, flex: 1 }}>
            Listening — try <span style={{ color: T.primary, fontStyle: 'italic' }}>"Play Music"</span> or <span style={{ color: T.primary, fontStyle: 'italic' }}>"Leaderboard"</span>
          </div>
          <div style={{
            fontFamily: fontMono, fontSize: 10, letterSpacing: 2, color: T.mint, textTransform: 'uppercase',
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: 99, background: T.mint, animation: 'cp-blink 1.4s infinite' }}/>
            LIVE
          </div>
        </div>
        <style>{`@keyframes cp-blink { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
      </div>
    </CPDevice>
  );
}

// ─── CARPLAY GAMEPLAY ───────────────────────────────────────
function CPQuestion({ category, qIndex = 0, total = 5, question, phase, heard, onSimSay, onConfirmYes, onConfirmNo, errorCount = 0 }) {
  return (
    <CPDevice>
      <CPRail active="trivia"/>
      <div style={{ flex: 1, padding: '40px 30px 20px', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
        <AmbientGlow hue={category.hue} top={-200} opacity={0.25}/>

        {/* HUD row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14, zIndex: 2 }}>
          <CatEmblem cat={category} size={40}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 1.8, color: T.mute, textTransform: 'uppercase' }}>
              {category.name}
            </div>
            <div style={{ fontFamily: fontSans, fontWeight: 700, fontSize: 16, marginTop: 2 }}>
              Question {qIndex + 1} of {total}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 3 }}>
            {Array.from({length: total}).map((_, i) => (
              <div key={i} style={{
                width: 28, height: 4, borderRadius: 2,
                background: i < qIndex ? `oklch(0.7 0.2 ${category.hue})` : i === qIndex ? `oklch(0.7 0.2 ${category.hue} / 0.5)` : 'rgba(255,255,255,0.12)',
              }}/>
            ))}
          </div>
        </div>

        {/* Main split */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 18, zIndex: 2 }}>
          {/* Question + choices */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{
              fontFamily: fontSans, fontWeight: 800, fontSize: 24, lineHeight: 1.2,
              letterSpacing: -0.4, textWrap: 'balance', minHeight: 58,
            }}>{question.q}</div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, flex: 1 }}>
              {question.choices.map((choice, i) => {
                const letter = 'ABCD'[i];
                const isHeard = heard === letter;
                const isCorrect = phase === 'result' && i === question.answer;
                const isWrongPick = phase === 'result' && heard === letter && i !== question.answer;

                let border = T.line, bg = T.panel, lBg = 'rgba(255,255,255,0.06)', lCol = T.dim;
                if (isHeard && phase === 'confirm') { border = T.primary; bg = `${T.primary}14`; lBg = T.primary; lCol = '#0A0F18'; }
                else if (isCorrect) { border = T.green; bg = `${T.green}15`; lBg = T.green; lCol = '#0A0F18'; }
                else if (isWrongPick) { border = T.red; bg = `${T.red}15`; lBg = T.red; lCol = '#0A0F18'; }

                return (
                  <div key={letter} style={{
                    padding: 12, borderRadius: 14,
                    background: bg, border: `1.5px solid ${border}`,
                    display: 'flex', alignItems: 'center', gap: 12,
                    transition: 'all 200ms ease',
                  }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                      background: lBg,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: fontSans, fontWeight: 800, fontSize: 22,
                      color: lCol, letterSpacing: -1,
                    }}>{letter}</div>
                    <div style={{ flex: 1, fontFamily: fontSans, fontWeight: 700, fontSize: 16, letterSpacing: -0.2, lineHeight: 1.2 }}>
                      {choice}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Voice column */}
          <div style={{
            background: 'rgba(138,176,220,0.03)', border: `1px solid ${T.line}`,
            borderRadius: 18, padding: 18, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'space-between', gap: 10,
          }}>
            {phase === 'reading' && (
              <>
                <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 2, color: T.cyan, textTransform: 'uppercase' }}>TriviAuto is reading…</div>
                <Waveform height={80} width={160} color={T.cyan}/>
                <div style={{ fontSize: 13, color: T.dim, textAlign: 'center', fontStyle: 'italic', padding: '0 6px' }}>
                  "Which planet is known as the Red Planet? A: Venus, B: Mars…"
                </div>
              </>
            )}
            {phase === 'listening' && (
              <>
                <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 2, color: T.primary, textTransform: 'uppercase' }}>▸ Listening</div>
                <MicOrb size={140} listening color={T.primary}/>
                <div style={{ fontFamily: fontSans, fontWeight: 700, fontSize: 16, color: T.ink }}>Say A, B, C, or D</div>
              </>
            )}
            {phase === 'confirm' && (
              <>
                <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 2, color: T.primary, textTransform: 'uppercase' }}>Heard: {heard}</div>
                <MicOrb size={140} listening color={T.primary} heard={heard}/>
                <div style={{ fontFamily: fontSans, fontWeight: 700, fontSize: 15, color: T.ink, textAlign: 'center' }}>Is that your answer?<br/><span style={{ color: T.dim, fontWeight: 500, fontSize: 13 }}>Say "yes" or "no"</span></div>
              </>
            )}
            {phase === 'result' && (
              <>
                <Glyph name="check" size={80} color={T.green} strokeWidth={2.4}/>
                <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 22, color: T.green }}>Boom!</div>
                <div style={{ fontSize: 13, color: T.dim }}>+200 points · next up…</div>
              </>
            )}
            {phase === 'error' && (
              <>
                <Glyph name="ear" size={64} color={T.red} strokeWidth={1.8}/>
                <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 18, color: T.red, textAlign: 'center' }}>Didn't catch that</div>
                <div style={{ fontFamily: fontMono, fontSize: 11, color: T.mute, letterSpacing: 1.5 }}>ATTEMPT {Math.min(errorCount,3)}/3</div>
              </>
            )}
          </div>
        </div>

        {/* Bottom sim controls */}
        <div style={{
          marginTop: 14, padding: '8px 12px', borderRadius: 12,
          background: T.panel, border: `1px dashed ${T.lineHi}`,
          display: 'flex', alignItems: 'center', gap: 8, zIndex: 2,
        }}>
          <div style={{ fontFamily: fontMono, fontSize: 9.5, letterSpacing: 1.5, color: T.mute, textTransform: 'uppercase', flexShrink: 0 }}>
            ▸ Sim
          </div>
          {phase === 'listening' && ['A','B','C','D'].map(l => (
            <button key={l} onClick={() => onSimSay(l)} style={{
              flex: 1, padding: '8px 0', borderRadius: 8, cursor: 'pointer',
              background: `${T.primary}14`, border: `1px solid ${T.primary}55`,
              color: T.primary, fontFamily: fontSans, fontWeight: 700, fontSize: 13,
            }}>"{l}"</button>
          ))}
          {phase === 'confirm' && (
            <>
              <button onClick={onConfirmNo} style={{
                flex: 1, padding: '10px 0', borderRadius: 8, cursor: 'pointer',
                background: 'rgba(255,255,255,0.06)', border: `1px solid ${T.line}`,
                color: T.ink, fontFamily: fontSans, fontWeight: 700, fontSize: 13,
              }}>"No"</button>
              <button onClick={onConfirmYes} style={{
                flex: 1, padding: '10px 0', borderRadius: 8, cursor: 'pointer',
                background: T.primary, border: 'none',
                color: '#0A0F18', fontFamily: fontSans, fontWeight: 800, fontSize: 13,
              }}>"Yes"</button>
            </>
          )}
          {(phase === 'reading' || phase === 'result' || phase === 'error') && (
            <div style={{ fontSize: 12, color: T.mute, flex: 1, textAlign: 'center', fontStyle: 'italic' }}>
              {phase === 'error' ? 'App will re-prompt automatically' : 'Waiting for next state…'}
            </div>
          )}
        </div>
      </div>
    </CPDevice>
  );
}

// ─── CARPLAY LEADERBOARD ────────────────────────────────────
function CPLeaderboard({ onBack }) {
  return (
    <CPDevice>
      <CPRail/>
      <div style={{ flex: 1, padding: '40px 30px 20px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div>
            <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 2, color: T.primary, textTransform: 'uppercase' }}>▸ Global · Top 25</div>
            <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 26, letterSpacing: -0.5, marginTop: 4 }}>Leaderboard</div>
          </div>
          <button onClick={onBack} style={{
            background: T.panel, border: `1px solid ${T.lineHi}`, color: T.ink,
            padding: '10px 16px', borderRadius: 12, cursor: 'pointer',
            fontFamily: fontSans, fontWeight: 700, fontSize: 13,
          }}>Back to menu</button>
        </div>

        {/* Your row — sticky top */}
        <div style={{
          padding: '12px 16px', borderRadius: 14,
          background: `linear-gradient(90deg, ${T.primary}1a 0%, ${T.primary}08 100%)`,
          border: `1.5px solid ${T.primary}`,
          display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10,
          boxShadow: `0 0 30px ${T.primary}22`,
        }}>
          <div style={{ fontFamily: fontMono, fontSize: 16, color: T.primary, fontWeight: 800, width: 38 }}>#16</div>
          <div style={{
            width: 36, height: 36, borderRadius: 99, background: T.primary,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: fontSans, fontWeight: 800, fontSize: 13, color: '#0A0F18',
          }}>AV</div>
          <div style={{ flex: 1, fontFamily: fontSans, fontWeight: 800, fontSize: 15 }}>You (Avery)</div>
          <div style={{ fontFamily: fontMono, fontSize: 15, color: T.primary, fontWeight: 800 }}>5,880</div>
        </div>

        {/* Two columns scrolling */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, overflow: 'auto' }}>
          {LEADERBOARD.map((e, i) => {
            if (e.me) return null;
            const rank = i + 1;
            return (
              <div key={e.id} style={{
                padding: '8px 12px', borderRadius: 10,
                background: rank <= 3 ? `${T.primary}0a` : 'rgba(255,255,255,0.02)',
                border: `1px solid ${T.line}`,
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <div style={{
                  fontFamily: fontMono, fontSize: 11, fontWeight: 700,
                  width: 26, color: rank === 1 ? T.primary : rank <= 3 ? T.amberHi : T.mute,
                }}>#{rank}</div>
                <div style={{ flex: 1, fontFamily: fontSans, fontWeight: 600, fontSize: 12, color: T.ink }}>{e.name}</div>
                <div style={{ fontFamily: fontMono, fontSize: 12, color: T.dim, fontWeight: 600 }}>{e.score.toLocaleString()}</div>
              </div>
            );
          })}
        </div>
      </div>
    </CPDevice>
  );
}

// ─── CARPLAY SUMMARY ────────────────────────────────────────
function CPSummary({ category, correct = 4, total = 5, onPlayAgain, onHome }) {
  const pct = Math.round((correct / total) * 100);
  return (
    <CPDevice>
      <CPRail active="trivia"/>
      <div style={{ flex: 1, padding: '40px 30px', display: 'flex', alignItems: 'center', gap: 30, position: 'relative', overflow: 'hidden' }}>
        <AmbientGlow hue={category.hue} top={-100} opacity={0.4}/>

        <div style={{ flex: 1, zIndex: 2 }}>
          <div style={{ fontFamily: fontMono, fontSize: 11, letterSpacing: 2.5, color: T.primary, textTransform: 'uppercase' }}>▸ Round complete</div>
          <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 38, letterSpacing: -1, lineHeight: 1.05, marginTop: 10, textWrap: 'balance' }}>
            {correct === total ? 'Perfect round. You menace.' : correct >= 3 ? 'Nice drive.' : 'Shake it off.'}
          </div>
          <div style={{ fontFamily: fontSans, fontSize: 16, color: T.dim, marginTop: 10, lineHeight: 1.4 }}>
            +{correct * 200 + (correct === total ? 300 : 0)} points added · climbed 2 spots to <span style={{ color: T.mint, fontWeight: 700 }}>#14 global</span>.
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
            <button onClick={onPlayAgain} style={{
              padding: '16px 26px', borderRadius: 14, cursor: 'pointer',
              background: T.primary, color: '#0A0F18', border: 'none',
              fontFamily: fontSans, fontWeight: 800, fontSize: 15,
              boxShadow: `0 10px 30px -6px ${T.primary}66`,
            }}>Play again — same category</button>
            <button onClick={onHome} style={{
              padding: '16px 22px', borderRadius: 14, cursor: 'pointer',
              background: T.panel, color: T.ink, border: `1px solid ${T.lineHi}`,
              fontFamily: fontSans, fontWeight: 700, fontSize: 15,
            }}>Pick another</button>
          </div>
          <div style={{
            marginTop: 18, fontSize: 13, color: T.mute, fontFamily: fontMono, letterSpacing: 1,
          }}>OR SAY "PLAY AGAIN"</div>
        </div>

        <div style={{ zIndex: 2 }}>
          <ScoreRing pct={pct} correct={correct} total={total} hue={category.hue}/>
        </div>
      </div>
    </CPDevice>
  );
}

Object.assign(window, { CPDevice, CPRail, CPMenu, CPQuestion, CPLeaderboard, CPSummary });
