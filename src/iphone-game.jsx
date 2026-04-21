// ─────────────────────────────────────────────────────────────
// iPhone gameplay screens: question, confirm, result, summary,
// help overlay, error recovery.
// ─────────────────────────────────────────────────────────────

// Phases inside a round:
//   reading   — app is reading question/choices aloud
//   listening — mic open, waiting for A/B/C/D
//   confirm   — "you said X, is that right? yes/no"
//   result    — show correct/wrong, move on
//   error     — voice failed, retry / skip / safe exit

function IPQuestion({ category, qIndex = 0, total = 5, question, phase = 'reading',
                     heard, onSimSay, onConfirmYes, onConfirmNo, onRetry, onSkip, onExit, onHelp,
                     errorCount = 0 }) {
  const accent = `oklch(0.7 0.2 ${category.hue})`;
  const progress = ((qIndex) / total) * 100;

  return (
    <div style={{ position: 'absolute', inset: 0, background: T.plate, color: T.ink, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <AmbientGlow hue={category.hue} top={-120} opacity={0.3}/>

      {/* Top HUD */}
      <div style={{ padding: '60px 20px 10px', display: 'flex', alignItems: 'center', gap: 10, zIndex: 2 }}>
        <CatEmblem cat={category} size={34}/>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 1.5, color: T.mute, textTransform: 'uppercase' }}>
            {category.name}
          </div>
          <div style={{ fontFamily: fontSans, fontWeight: 700, fontSize: 14, color: T.ink }}>
            Question {qIndex + 1} of {total}
          </div>
        </div>
        <IconChip onClick={onHelp}><Glyph name="help" size={18} color={T.ink}/></IconChip>
      </div>

      {/* Progress */}
      <div style={{ padding: '0 20px 18px', display: 'flex', gap: 4, zIndex: 2 }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 3, borderRadius: 2,
            background: i < qIndex ? accent : i === qIndex ? `${accent}66` : 'rgba(255,255,255,0.08)',
            transition: 'background 300ms ease',
          }}/>
        ))}
      </div>

      {/* Question */}
      <div style={{ padding: '0 20px', zIndex: 2 }}>
        <div style={{
          fontFamily: fontSans, fontWeight: 800, fontSize: 22, lineHeight: 1.2,
          letterSpacing: -0.4, textWrap: 'balance', color: T.ink, minHeight: 80,
        }}>{question.q}</div>
      </div>

      {/* Answers */}
      <div style={{ padding: '16px 20px 10px', display: 'flex', flexDirection: 'column', gap: 8, zIndex: 2 }}>
        {question.choices.map((choice, i) => {
          const letter = 'ABCD'[i];
          const isHeard = heard === letter;
          const isCorrect = phase === 'result' && i === question.answer;
          const isWrongPick = phase === 'result' && heard === letter && i !== question.answer;

          let borderColor = T.line;
          let bg = T.panel;
          let letterBg = 'rgba(255,255,255,0.05)';
          let letterColor = T.dim;

          if (isHeard && phase === 'confirm') {
            borderColor = T.primary;
            bg = `${T.primary}14`;
            letterBg = T.primary;
            letterColor = '#0A0F18';
          } else if (isCorrect) {
            borderColor = T.green;
            bg = `${T.green}15`;
            letterBg = T.green;
            letterColor = '#0A0F18';
          } else if (isWrongPick) {
            borderColor = T.red;
            bg = `${T.red}15`;
            letterBg = T.red;
            letterColor = '#0A0F18';
          }

          return (
            <div key={letter} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: 12, borderRadius: 14,
              border: `1.5px solid ${borderColor}`, background: bg,
              transition: 'all 200ms ease',
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                background: letterBg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: fontSans, fontWeight: 800, fontSize: 20,
                color: letterColor, letterSpacing: -1,
              }}>{letter}</div>
              <div style={{ flex: 1, fontFamily: fontSans, fontWeight: 600, fontSize: 15, letterSpacing: -0.1 }}>
                {choice}
              </div>
              {isCorrect && <Glyph name="check" size={20} color={T.green} strokeWidth={2.6}/>}
              {isWrongPick && <Glyph name="x" size={20} color={T.red} strokeWidth={2.6}/>}
            </div>
          );
        })}
      </div>

      {/* Voice dock */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', zIndex: 2 }}>
        <VoiceDock
          phase={phase} heard={heard} accent={accent}
          onSimSay={onSimSay}
          onConfirmYes={onConfirmYes} onConfirmNo={onConfirmNo}
          onRetry={onRetry} onSkip={onSkip} onExit={onExit}
          errorCount={errorCount}
        />
      </div>
    </div>
  );
}

function VoiceDock({ phase, heard, accent, onSimSay, onConfirmYes, onConfirmNo, onRetry, onSkip, onExit, errorCount }) {
  return (
    <div style={{
      width: '100%', padding: '20px 20px 40px',
      background: 'linear-gradient(180deg, transparent 0%, rgba(5,9,15,0.6) 30%, rgba(5,9,15,0.95) 100%)',
    }}>
      {/* Caption strip */}
      <CaptionStrip phase={phase} heard={heard}/>

      {/* Orb + controls */}
      <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {phase === 'reading' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Waveform height={36} width={120} color={T.cyan}/>
            <div style={{ fontFamily: fontMono, fontSize: 11, letterSpacing: 1.5, color: T.cyan, textTransform: 'uppercase' }}>
              Reading question…
            </div>
          </div>
        )}
        {phase === 'listening' && <MicOrb size={130} listening color={T.primary}/>}
        {phase === 'confirm' && <MicOrb size={130} listening color={T.primary} heard={heard}/>}
        {phase === 'result' && (
          <div style={{
            fontFamily: fontSans, fontWeight: 800, fontSize: 22, letterSpacing: -0.5,
            color: T.ink, display: 'flex', alignItems: 'center', gap: 10,
          }}>
            Locked in — rolling to next…
          </div>
        )}
        {phase === 'error' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 20, color: T.red, marginBottom: 6 }}>Didn't catch that</div>
            <div style={{ fontSize: 13, color: T.dim, fontFamily: fontMono, letterSpacing: 1 }}>
              ATTEMPT {Math.min(errorCount, 3)} / 3
            </div>
          </div>
        )}
      </div>

      {/* Sim controls */}
      <div style={{ marginTop: 18 }}>
        {phase === 'listening' && (
          <div style={{
            padding: 10, borderRadius: 12, background: T.panel, border: `1px dashed ${T.lineHi}`,
          }}>
            <div style={{ fontFamily: fontMono, fontSize: 9.5, letterSpacing: 1.5, color: T.mute, textTransform: 'uppercase', marginBottom: 8, textAlign: 'center' }}>
              ▸ Prototype sim — tap what you'd say
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
              {['A','B','C','D'].map(l => (
                <button key={l} onClick={() => onSimSay(l)} style={{
                  padding: '8px 0', borderRadius: 8, cursor: 'pointer',
                  background: 'rgba(34,211,238,0.12)', border: `1px solid ${T.primary}55`,
                  color: T.primary, fontFamily: fontSans, fontWeight: 700, fontSize: 14,
                }}>"{l}"</button>
              ))}
              <button onClick={() => onSimSay('?')} style={{
                padding: '8px 0', borderRadius: 8, cursor: 'pointer',
                background: 'rgba(255,90,95,0.10)', border: `1px solid ${T.red}55`,
                color: T.red, fontFamily: fontSans, fontWeight: 700, fontSize: 12,
              }}>fail</button>
            </div>
          </div>
        )}

        {phase === 'confirm' && (
          <div style={{ display: 'flex', gap: 10 }}>
            <Btn kind="ghost" block onClick={onConfirmNo} icon={<Glyph name="x" size={18} color={T.ink} strokeWidth={2.4}/>}>"No"</Btn>
            <Btn kind="primary" block onClick={onConfirmYes} icon={<Glyph name="check" size={18} color="#0A0F18" strokeWidth={2.6}/>}>"Yes"</Btn>
          </div>
        )}

        {phase === 'error' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {errorCount < 3 ? (
              <Btn kind="primary" block onClick={onRetry}>Retry — say it again</Btn>
            ) : (
              <Btn kind="ghost" block onClick={onSkip}>Skip this one</Btn>
            )}
            <Btn kind="danger" block onClick={onExit}>Safe exit</Btn>
          </div>
        )}
      </div>
    </div>
  );
}

function CaptionStrip({ phase, heard }) {
  let who = 'TriviAuto';
  let text = '';
  let color = T.cyan;

  if (phase === 'reading') { who = 'TriviAuto'; text = '"Question one of five. For 200 points…"'; color = T.cyan; }
  if (phase === 'listening') { who = 'TriviAuto'; text = '"Your answer? Say A, B, C, or D."'; color = T.primary; }
  if (phase === 'confirm') { who = 'You'; text = `"${heard}"`; color = T.primary; }
  if (phase === 'result') { who = 'TriviAuto'; text = '"Boom! Nailed it."'; color = T.green; }
  if (phase === 'error') { who = 'TriviAuto'; text = '"Hmm, I couldn\'t hear you. Try once more?"'; color = T.red; }

  return (
    <Caption who={who} text={text} accent={color}/>
  );
}

// ─── SCORE SUMMARY ──────────────────────────────────────────
function IPSummary({ category, correct = 4, total = 5, onPlayAgain, onLeaderboard, onHome }) {
  const pct = Math.round((correct / total) * 100);
  const points = correct * 200 + (correct === total ? 300 : 0);
  return (
    <div style={{ position: 'absolute', inset: 0, background: T.plate, color: T.ink, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <AmbientGlow hue={category.hue} top={-80} opacity={0.45}/>

      <div style={{ padding: '70px 20px 20px', zIndex: 2 }}>
        <div style={{ fontFamily: fontMono, fontSize: 11, letterSpacing: 2, color: T.primary, textTransform: 'uppercase' }}>
          ▸ Round complete
        </div>
        <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 36, letterSpacing: -0.8, lineHeight: 1.05, marginTop: 10, textWrap: 'balance' }}>
          {correct === total ? 'Perfect round —\nyou\'re a menace.' : correct >= 3 ? 'Nice drive.\nKeep it up.' : 'Rough one.\nShake it off.'}
        </div>
      </div>

      {/* Score ring */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, position: 'relative' }}>
        <ScoreRing pct={pct} correct={correct} total={total} hue={category.hue}/>
      </div>

      {/* Stats */}
      <div style={{ padding: '0 20px 16px', zIndex: 2 }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8,
          padding: 14, borderRadius: 16, background: T.panel, border: `1px solid ${T.line}`,
        }}>
          <Stat label="Points" value={`+${points}`} accent={T.primary}/>
          <Stat label="Accuracy" value={`${pct}%`} accent={T.cyan}/>
          <Stat label="New rank" value="#14" accent={T.mint}/>
        </div>
      </div>

      {/* Actions */}
      <div style={{ padding: '0 20px 40px', display: 'flex', flexDirection: 'column', gap: 10, zIndex: 2 }}>
        <Btn kind="primary" block size="lg" onClick={onPlayAgain}>Play again</Btn>
        <div style={{ display: 'flex', gap: 10 }}>
          <Btn kind="ghost" block onClick={onLeaderboard}>Leaderboard</Btn>
          <Btn kind="ghost" block onClick={onHome}>Home</Btn>
        </div>
      </div>
    </div>
  );
}

function ScoreRing({ pct, correct, total, hue }) {
  const R = 92;
  const C = 2 * Math.PI * R;
  const off = C * (1 - pct / 100);
  return (
    <div style={{ position: 'relative', width: 220, height: 220 }}>
      <svg width="220" height="220" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="110" cy="110" r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="14"/>
        <circle cx="110" cy="110" r={R} fill="none"
          stroke={`oklch(0.75 0.18 ${hue})`} strokeWidth="14"
          strokeDasharray={C} strokeDashoffset={off}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1200ms cubic-bezier(.2,.8,.2,1)' }}/>
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 54, letterSpacing: -2, lineHeight: 1 }}>
          {correct}<span style={{ color: T.mute, fontSize: 24, fontWeight: 600 }}>/{total}</span>
        </div>
        <div style={{ fontFamily: fontMono, fontSize: 11, color: T.dim, letterSpacing: 2, marginTop: 6, textTransform: 'uppercase' }}>
          correct
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: fontMono, fontSize: 9.5, letterSpacing: 1.5, color: T.mute, textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 20, color: accent, marginTop: 4, letterSpacing: -0.3 }}>{value}</div>
    </div>
  );
}

// ─── HELP OVERLAY ───────────────────────────────────────────
function IPHelp({ onClose }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 100,
      background: 'rgba(5,9,15,0.78)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
      display: 'flex', flexDirection: 'column', padding: '60px 20px 40px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Glyph name="help" size={20} color={T.primary} strokeWidth={2}/>
          <div style={{ fontFamily: fontMono, fontSize: 11, letterSpacing: 2, color: T.primary, textTransform: 'uppercase' }}>HELP</div>
        </div>
        <button onClick={onClose} style={{
          width: 36, height: 36, borderRadius: 99, background: T.panel, border: `1px solid ${T.line}`, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Glyph name="x" size={18} color={T.ink}/></button>
      </div>

      <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 28, letterSpacing: -0.7, marginBottom: 20 }}>
        Just yell, basically.
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        <HelpRow phrase="A, B, C, or D" meaning="Answer the current question"/>
        <HelpRow phrase="Yes / No" meaning="Confirm or re-try your answer"/>
        <HelpRow phrase="Repeat" meaning="Hear the question again"/>
        <HelpRow phrase="Next" meaning="Skip — no judgment"/>
        <HelpRow phrase="Leaderboard" meaning="Check where you rank"/>
        <HelpRow phrase="Help" meaning="Open this screen anywhere"/>
        <HelpRow phrase="Exit" meaning="Pause and bail out safely"/>
      </div>

      <Btn kind="primary" block size="lg" onClick={onClose}>Got it</Btn>
    </div>
  );
}

function HelpRow({ phrase, meaning }) {
  return (
    <div style={{
      padding: 12, borderRadius: 12, background: T.panel, border: `1px solid ${T.line}`,
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      <div style={{
        padding: '6px 10px', borderRadius: 8,
        background: `${T.primary}18`, border: `1px solid ${T.primary}55`,
        fontFamily: fontMono, fontSize: 12, color: T.primary, fontWeight: 600,
      }}>"{phrase}"</div>
      <div style={{ flex: 1, fontSize: 13, color: T.dim }}>{meaning}</div>
    </div>
  );
}

Object.assign(window, { IPQuestion, IPSummary, IPHelp, CaptionStrip });
