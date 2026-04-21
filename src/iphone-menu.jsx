// ─────────────────────────────────────────────────────────────
// iPhone main menu + leaderboards + score summary
// ─────────────────────────────────────────────────────────────

function IPMenu({ onPickCategory, onLeaderboard, onHelp, userScore = 5880, userRank = 16 }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: T.plate, color: T.ink, overflow: 'auto' }}>
      {/* Top bar */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 5, background: 'linear-gradient(180deg, rgba(5,9,15,0.95) 0%, rgba(5,9,15,0.8) 80%, transparent 100%)',
        backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
        padding: '60px 20px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <LogoMark size={32}/>
          <Wordmark size={19}/>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <IconChip onClick={onHelp}><Glyph name="help" size={18} color={T.ink}/></IconChip>
          <IconChip><div style={{
            width: 28, height: 28, borderRadius: 99,
            background: `linear-gradient(135deg, ${T.mint}, ${T.azure})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: fontSans, fontWeight: 700, fontSize: 12, color: '#0A0F18',
          }}>AV</div></IconChip>
        </div>
      </div>

      {/* Greeting */}
      <div style={{ padding: '6px 20px 18px' }}>
        <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 2.5, color: T.primary, textTransform: 'uppercase' }}>
          ▸ Ready to roll, Avery
        </div>
        <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 28, letterSpacing: -0.6, lineHeight: 1.1, marginTop: 8 }}>
          Pick a category.<br/>
          <span style={{ color: T.dim, fontWeight: 700 }}>Or say it out loud.</span>
        </div>
      </div>

      {/* Your rank card */}
      <div style={{ padding: '0 20px 18px' }}>
        <button onClick={onLeaderboard} style={{
          width: '100%', textAlign: 'left', cursor: 'pointer',
          background: `linear-gradient(135deg, rgba(34,211,238,0.09) 0%, rgba(42,124,240,0.06) 100%)`,
          border: `1px solid ${T.lineHi}`, borderRadius: 16, padding: 14,
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            background: T.brandGrad, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#0A0F18',
          }}>
            <Glyph name="trophy" size={26} color="#0A0F18" strokeWidth={2}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 1.5, color: T.mute, textTransform: 'uppercase' }}>Your rank · Global</div>
            <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 17, marginTop: 2 }}>
              #{userRank} · {userScore.toLocaleString()} pts
            </div>
          </div>
          <Glyph name="chev" size={18} color={T.mute}/>
        </button>
      </div>

      {/* Category tiles */}
      <div style={{ padding: '0 20px 20px' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
        }}>
          {CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => onPickCategory(cat)} style={{
              textAlign: 'left', cursor: 'pointer',
              background: T.panel, border: `1px solid ${T.line}`,
              borderRadius: 18, padding: 14,
              display: 'flex', flexDirection: 'column', gap: 12,
              aspectRatio: 0.95,
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: `radial-gradient(circle at 80% -10%, oklch(0.7 0.18 ${cat.hue} / 0.18) 0%, transparent 55%)`,
                pointerEvents: 'none',
              }}/>
              <CatEmblem cat={cat}/>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', position: 'relative' }}>
                <div style={{ fontFamily: fontMono, fontSize: 9.5, letterSpacing: 1.5, color: T.mute, textTransform: 'uppercase', marginBottom: 4 }}>{cat.tag}</div>
                <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 17, letterSpacing: -0.3, lineHeight: 1.15 }}>{cat.name}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Voice footer */}
      <div style={{ padding: '0 20px 60px' }}>
        <div style={{
          border: `1px dashed ${T.lineHi}`, borderRadius: 14, padding: 14,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            background: `${T.primary}22`, border: `1px solid ${T.primary}66`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Glyph name="mic" size={18} color={T.primary}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 1.5, color: T.primary, textTransform: 'uppercase' }}>Try saying</div>
            <div style={{ fontSize: 13, color: T.dim, marginTop: 2, fontStyle: 'italic' }}>"Play Music" · "Open leaderboard" · "Help"</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconChip({ children, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: 40, height: 40, borderRadius: 99,
      background: T.panel, border: `1px solid ${T.line}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
    }}>{children}</button>
  );
}

// ─── LEADERBOARD ────────────────────────────────────────────
function IPLeaderboard({ onBack, category = null }) {
  const [tab, setTab] = React.useState('global');
  const [cat, setCat] = React.useState(category?.id || 'general');
  const activeCat = CATEGORIES.find(c => c.id === cat);

  return (
    <div style={{ position: 'absolute', inset: 0, background: T.plate, color: T.ink, overflow: 'auto' }}>
      <div style={{ padding: '60px 20px 12px' }}>
        <button onClick={onBack} style={{
          background: 'transparent', border: 'none', color: T.dim, cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 6, padding: 0,
          fontFamily: fontSans, fontSize: 14,
        }}>
          <Glyph name="chev" size={16} color={T.dim} strokeWidth={2.4}/>
          <span style={{ transform: 'scaleX(-1)', display: 'inline-block' }}/>
          <span>Back</span>
        </button>
        <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 30, letterSpacing: -0.7, marginTop: 10 }}>
          Leaderboard
        </div>
        <div style={{ color: T.dim, fontSize: 13, marginTop: 4, fontFamily: fontMono, letterSpacing: 0.5 }}>TOP 25 · UPDATED LIVE</div>
      </div>

      {/* Tabs */}
      <div style={{ padding: '0 20px 12px', display: 'flex', gap: 8 }}>
        {['global', 'category'].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex: 1, padding: '10px 14px', borderRadius: 12, cursor: 'pointer',
            background: tab === t ? T.panelHi : 'transparent',
            border: `1px solid ${tab === t ? T.lineHi : T.line}`,
            color: tab === t ? T.ink : T.dim, fontFamily: fontSans, fontWeight: 600, fontSize: 14,
          }}>{t === 'global' ? 'Global' : 'By category'}</button>
        ))}
      </div>

      {tab === 'category' && (
        <div style={{ padding: '0 20px 12px', display: 'flex', gap: 8, overflowX: 'auto' }}>
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)} style={{
              flexShrink: 0, padding: '8px 12px', borderRadius: 99, cursor: 'pointer',
              background: c.id === cat ? `oklch(0.65 0.18 ${c.hue} / 0.2)` : T.panel,
              border: `1px solid ${c.id === cat ? `oklch(0.7 0.2 ${c.hue})` : T.line}`,
              color: c.id === cat ? `oklch(0.9 0.15 ${c.hue})` : T.dim,
              fontFamily: fontSans, fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap',
            }}>{c.short}</button>
          ))}
        </div>
      )}

      {/* Podium */}
      <div style={{ padding: '8px 20px 16px' }}>
        <Podium entries={LEADERBOARD.slice(0, 3)} accentHue={tab === 'category' ? activeCat.hue : 195}/>
      </div>

      {/* Rows */}
      <div style={{ padding: '0 20px 40px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {LEADERBOARD.slice(3).map((e, k) => {
          const rank = k + 4;
          return (
            <LBRow key={e.id} rank={rank} entry={e} highlight={e.me}
              catScore={tab === 'category' ? Math.round(e.score / 4) : null}/>
          );
        })}
      </div>

      {/* Sticky "You" */}
      <StickyMeRow/>
    </div>
  );
}

function Podium({ entries, accentHue = 195 }) {
  const order = [1, 0, 2]; // 2nd, 1st, 3rd
  const heights = [78, 108, 66];
  return (
    <div style={{
      background: T.panel, border: `1px solid ${T.line}`, borderRadius: 18,
      padding: 14, display: 'flex', alignItems: 'flex-end', gap: 8,
      justifyContent: 'center', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(circle at 50% 110%, oklch(0.7 0.2 ${accentHue} / 0.2) 0%, transparent 60%)`,
      }}/>
      {order.map(i => {
        const e = entries[i];
        const rank = i + 1;
        const medalColor = rank === 1 ? T.primary : rank === 2 ? '#C0D3E4' : '#D08B55';
        return (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, position: 'relative' }}>
            <div style={{
              width: 42, height: 42, borderRadius: 99, background: `linear-gradient(135deg, oklch(0.75 0.15 ${accentHue}), oklch(0.45 0.2 ${accentHue}))`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: fontSans, fontWeight: 800, fontSize: 15, color: '#0A0F18',
              border: `2px solid ${medalColor}`,
            }}>{e.name.slice(0, 2).toUpperCase()}</div>
            <div style={{ fontFamily: fontSans, fontWeight: 700, fontSize: 12, textAlign: 'center', lineHeight: 1.1 }}>
              {e.name.length > 12 ? e.name.slice(0,10) + '…' : e.name}
            </div>
            <div style={{ fontFamily: fontMono, fontSize: 11, color: T.dim }}>{e.score.toLocaleString()}</div>
            <div style={{
              width: '100%', height: heights[order.indexOf(i)] ? heights[i === 0 ? 1 : i === 1 ? 0 : 2] : 80,
              background: rank === 1 ? `linear-gradient(180deg, ${T.primary}, ${T.primary}66)` : rank === 2 ? 'linear-gradient(180deg, #C0D3E4, #C0D3E466)' : 'linear-gradient(180deg, #D08B55, #D08B5566)',
              borderRadius: '8px 8px 0 0',
              display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
              paddingTop: 6, fontFamily: fontSans, fontWeight: 900, fontSize: 20, color: '#0A0F18',
            }}>{rank}</div>
          </div>
        );
      })}
    </div>
  );
}

function LBRow({ rank, entry, highlight, catScore }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 14px', borderRadius: 12,
      background: highlight ? `linear-gradient(90deg, ${T.amber}22 0%, ${T.amber}08 100%)` : T.panel,
      border: highlight ? `1px solid ${T.amber}66` : `1px solid ${T.line}`,
      boxShadow: highlight ? `0 0 20px ${T.amber}22` : 'none',
    }}>
      <div style={{
        fontFamily: fontMono, fontSize: 13, fontWeight: 700,
        width: 28, color: highlight ? T.amber : T.mute,
      }}>#{rank}</div>
      <div style={{
        width: 34, height: 34, borderRadius: 99,
        background: highlight ? T.amber : `linear-gradient(135deg, oklch(0.7 0.12 ${(rank * 47) % 360}), oklch(0.45 0.15 ${(rank * 47) % 360}))`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: fontSans, fontWeight: 700, fontSize: 11, color: '#0A0F18',
      }}>{entry.name.replace(/[^A-Z]/g, '').slice(0, 2) || entry.name.slice(0, 2).toUpperCase()}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: fontSans, fontWeight: highlight ? 800 : 600, fontSize: 14, color: T.ink }}>{entry.name}</div>
        <div style={{ fontFamily: fontMono, fontSize: 10, color: T.mute, marginTop: 2, letterSpacing: 0.5 }}>
          {entry.streak}-WIN STREAK
        </div>
      </div>
      <div style={{
        fontFamily: fontMono, fontSize: 14, fontWeight: 700,
        color: highlight ? T.amber : T.ink,
      }}>{(catScore || entry.score).toLocaleString()}</div>
    </div>
  );
}

function StickyMeRow() {
  const me = LEADERBOARD.find(e => e.me);
  return (
    <div style={{
      position: 'sticky', bottom: 0,
      background: 'linear-gradient(180deg, transparent 0%, rgba(5,9,15,0.95) 40%)',
      padding: '14px 20px 24px', display: 'flex', alignItems: 'center', gap: 10,
    }}>
      <div style={{
        flex: 1, background: T.panelHi, border: `1px solid ${T.primary}`,
        borderRadius: 14, padding: '10px 14px',
        display: 'flex', alignItems: 'center', gap: 10,
        boxShadow: `0 0 32px ${T.primary}33`,
      }}>
        <div style={{ fontFamily: fontMono, fontSize: 11, color: T.primary, fontWeight: 700, width: 28 }}>#16</div>
        <div style={{ flex: 1, fontFamily: fontSans, fontWeight: 700, fontSize: 13 }}>{me.name}</div>
        <div style={{ fontFamily: fontMono, fontSize: 13, fontWeight: 700, color: T.primary }}>{me.score.toLocaleString()}</div>
      </div>
    </div>
  );
}

Object.assign(window, { IPMenu, IPLeaderboard });
