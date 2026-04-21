// ─────────────────────────────────────────────────────────────
// TriviAuto — top-level app. Synchronizes iPhone + CarPlay views,
// drives a shared game state machine, exposes Tweaks.
// ─────────────────────────────────────────────────────────────

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "phase": "gameplay",
  "showCaptions": true,
  "voiceUi": "orb",
  "questionLayout": "stacked",
  "menuLayout": "grid",
  "accent": "amber",
  "showTweaks": false
}/*EDITMODE-END*/;

const PERSIST_KEY = 'triviauto:state:v1';

// Game state machine:
//  splash → signin → mic → onboard → menu → [category picked] →
//    gameplay (reading→listening→confirm→result loop, 5×) → summary → menu
//  Auxiliary: leaderboard overlay, help overlay, error recovery.

function useGameMachine() {
  const [view, setView] = React.useState(() => {
    try { return localStorage.getItem(PERSIST_KEY) || 'splash'; } catch { return 'splash'; }
  });
  const [category, setCategory] = React.useState(CATEGORIES[1]); // Music
  const [qIndex, setQIndex] = React.useState(0);
  const [phase, setPhase] = React.useState('reading');
  const [heard, setHeard] = React.useState(null);
  const [errorCount, setErrorCount] = React.useState(0);
  const [correctCount, setCorrectCount] = React.useState(0);
  const [helpOpen, setHelpOpen] = React.useState(false);

  React.useEffect(() => {
    try { localStorage.setItem(PERSIST_KEY, view); } catch {}
  }, [view]);

  // Auto-advance 'reading' → 'listening' while in gameplay
  React.useEffect(() => {
    if (view !== 'gameplay') return;
    if (phase === 'reading') {
      const t = setTimeout(() => setPhase('listening'), 2400);
      return () => clearTimeout(t);
    }
    if (phase === 'result') {
      const t = setTimeout(() => {
        const nextIdx = qIndex + 1;
        if (nextIdx >= 5) {
          setView('summary');
          setPhase('reading'); setHeard(null); setQIndex(0);
        } else {
          setQIndex(nextIdx); setPhase('reading'); setHeard(null); setErrorCount(0);
        }
      }, 1400);
      return () => clearTimeout(t);
    }
  }, [view, phase, qIndex]);

  const questionsForCat = React.useMemo(() => {
    const list = QUESTIONS.filter(q => q.category === category.id);
    // pad to 5 by repeating
    while (list.length < 5) list.push(...list);
    return list.slice(0, 5);
  }, [category]);

  const question = questionsForCat[qIndex] || QUESTIONS[0];

  const simSay = (letter) => {
    if (letter === '?') { setErrorCount(e => e + 1); setPhase('error'); return; }
    setHeard(letter);
    setPhase('confirm');
  };
  const confirmYes = () => {
    const correct = 'ABCD'[question.answer] === heard;
    if (correct) setCorrectCount(c => c + 1);
    setPhase('result');
  };
  const confirmNo = () => {
    setHeard(null);
    setPhase('listening');
  };
  const retry = () => { setPhase('listening'); };
  const skip = () => {
    setErrorCount(0);
    const nextIdx = qIndex + 1;
    if (nextIdx >= 5) { setView('summary'); setPhase('reading'); setQIndex(0); }
    else { setQIndex(nextIdx); setPhase('reading'); setHeard(null); }
  };

  return {
    view, setView, category, setCategory,
    qIndex, setQIndex, phase, setPhase, heard, setHeard, errorCount, setErrorCount,
    correctCount, setCorrectCount, helpOpen, setHelpOpen,
    question, questionsForCat,
    simSay, confirmYes, confirmNo, retry, skip,
    startCategory: (cat) => { setCategory(cat); setQIndex(0); setHeard(null); setPhase('reading'); setCorrectCount(0); setErrorCount(0); setView('gameplay'); },
    playAgain: () => { setQIndex(0); setHeard(null); setPhase('reading'); setCorrectCount(0); setErrorCount(0); setView('gameplay'); },
    goMenu: () => { setView('menu'); },
    goLeaderboard: () => { setView('leaderboard'); },
  };
}

// ─────────────────────────────────────────────────────────────
// Sticker labels (mono hud style) above each frame
// ─────────────────────────────────────────────────────────────
function FrameLabel({ kicker, title, sub }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14, paddingLeft: 4,
    }}>
      <div style={{
        fontFamily: fontMono, fontSize: 10, letterSpacing: 2.5, color: T.primary,
        textTransform: 'uppercase',
      }}>▸ {kicker}</div>
      <div style={{ fontFamily: fontSans, fontWeight: 800, fontSize: 26, letterSpacing: -0.5, color: T.ink }}>{title}</div>
      {sub && <div style={{ fontSize: 13, color: T.dim, maxWidth: 420, lineHeight: 1.4 }}>{sub}</div>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Tweaks panel
// ─────────────────────────────────────────────────────────────
function TweaksPanel({ open, tweaks, setTweaks, game }) {
  if (!open) return null;
  const [collapsed, setCollapsed] = React.useState(false);

  const set = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    try {
      window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*');
    } catch {}
  };

  return (
    <div style={{
      position: 'fixed', right: 20, bottom: 20, zIndex: 9999,
      width: collapsed ? 200 : 320,
      background: 'rgba(11,18,28,0.96)', border: '1px solid rgba(138,176,220,0.22)',
      borderRadius: 16, padding: 14, color: T.ink,
      boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
      backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
      fontFamily: fontSans,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: collapsed ? 0 : 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: 99, background: T.primary, boxShadow: `0 0 10px ${T.primary}` }}/>
          <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 2, color: T.primary, textTransform: 'uppercase' }}>Tweaks</div>
        </div>
        <button onClick={() => setCollapsed(c => !c)} style={{
          background: 'transparent', border: 'none', color: T.mute, cursor: 'pointer',
          fontFamily: fontMono, fontSize: 11,
        }}>{collapsed ? 'expand' : 'min'}</button>
      </div>

      {!collapsed && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <TweakSeg label="Jump to flow" value={tweaks.phase} setValue={v => { set('phase', v); game.setView(v); }} options={[
            ['splash','Splash'],['signin','Sign in'],['mic','Mic perm'],['onboard','Onboard'],
            ['menu','Menu'],['gameplay','Game'],['summary','Summary'],['leaderboard','Leaderboard'],
          ]}/>
          <TweakSeg label="Question layout" value={tweaks.questionLayout} setValue={v => set('questionLayout', v)} options={[
            ['stacked', 'Stacked'], ['grid', '2×2 Grid'], ['bigbottom', 'Big bottom'],
          ]}/>
          <TweakSeg label="Voice UI style" value={tweaks.voiceUi} setValue={v => set('voiceUi', v)} options={[
            ['orb', 'Pulsing orb'], ['letter', 'Big letter'], ['bar', 'Thin bar'],
          ]}/>
          <TweakSeg label="Menu layout" value={tweaks.menuLayout} setValue={v => set('menuLayout', v)} options={[
            ['grid', '2×3 grid'], ['cards', 'Stack cards'],
          ]}/>
          <TweakSeg label="Signature accent" value={tweaks.accent} setValue={v => set('accent', v)} options={[
            ['amber', 'Amber'], ['cyan', 'Cyan'], ['mint', 'Mint'],
          ]}/>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontFamily: fontMono, fontSize: 10, color: T.dim, letterSpacing: 1.5, textTransform: 'uppercase' }}>Captions</div>
            <button onClick={() => set('showCaptions', !tweaks.showCaptions)} style={{
              width: 40, height: 22, borderRadius: 99, cursor: 'pointer', padding: 2,
              background: tweaks.showCaptions ? T.primary : 'rgba(255,255,255,0.1)',
              border: 'none', display: 'flex', alignItems: 'center',
              justifyContent: tweaks.showCaptions ? 'flex-end' : 'flex-start',
              transition: 'all 200ms',
            }}>
              <div style={{ width: 18, height: 18, borderRadius: 99, background: tweaks.showCaptions ? '#0A0F18' : '#fff' }}/>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function TweakSeg({ label, value, setValue, options }) {
  return (
    <div>
      <div style={{ fontFamily: fontMono, fontSize: 10, color: T.dim, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 6 }}>{label}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {options.map(([v, l]) => (
          <button key={v} onClick={() => setValue(v)} style={{
            padding: '6px 10px', borderRadius: 8, cursor: 'pointer',
            background: value === v ? T.primary : 'rgba(255,255,255,0.05)',
            border: `1px solid ${value === v ? T.primary : 'rgba(255,255,255,0.08)'}`,
            color: value === v ? '#0A0F18' : T.dim,
            fontFamily: fontSans, fontWeight: 600, fontSize: 11,
          }}>{l}</button>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// iPhone frame wrapper — picks screen based on view
// ─────────────────────────────────────────────────────────────
function IPhoneView({ game }) {
  const { view, setView, category, question, qIndex, phase, heard, errorCount, correctCount,
    simSay, confirmYes, confirmNo, retry, skip, startCategory, playAgain, goMenu, goLeaderboard,
    helpOpen, setHelpOpen } = game;

  let screen;
  if (view === 'splash') screen = <IPSplash/>;
  else if (view === 'signin') screen = <IPSignIn onContinue={() => setView('mic')}/>;
  else if (view === 'mic') screen = <IPMic onGrant={() => setView('onboard')} onDeny={() => setView('onboard')}/>;
  else if (view === 'onboard') screen = <IPOnboard onDone={() => setView('menu')}/>;
  else if (view === 'menu') screen = <IPMenu onPickCategory={startCategory} onLeaderboard={goLeaderboard} onHelp={() => setHelpOpen(true)}/>;
  else if (view === 'gameplay') screen = <IPQuestion
    category={category} qIndex={qIndex} total={5} question={question} phase={phase} heard={heard}
    errorCount={errorCount}
    onSimSay={simSay} onConfirmYes={confirmYes} onConfirmNo={confirmNo}
    onRetry={retry} onSkip={skip} onExit={goMenu} onHelp={() => setHelpOpen(true)}/>;
  else if (view === 'summary') screen = <IPSummary category={category} correct={correctCount} total={5}
    onPlayAgain={playAgain} onLeaderboard={goLeaderboard} onHome={goMenu}/>;
  else if (view === 'leaderboard') screen = <IPLeaderboard onBack={goMenu} category={category}/>;

  return (
    <div style={{ position: 'relative' }}>
      <IOSDevice dark width={402} height={874}>
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          {screen}
          {helpOpen && <IPHelp onClose={() => setHelpOpen(false)}/>}
        </div>
      </IOSDevice>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// CarPlay wrapper
// ─────────────────────────────────────────────────────────────
function CarPlayView({ game }) {
  const { view, setView, category, question, qIndex, phase, heard, errorCount, correctCount,
    simSay, confirmYes, confirmNo, startCategory, playAgain, goMenu, goLeaderboard } = game;

  // CarPlay doesn't show auth / onboarding — it's "airplay style" after iPhone sign-in
  const cpView = ['splash','signin','mic','onboard'].includes(view) ? 'menu' : view;

  if (cpView === 'menu') return <CPMenu onPickCategory={startCategory} onLeaderboard={goLeaderboard}/>;
  if (cpView === 'gameplay') return <CPQuestion
    category={category} qIndex={qIndex} total={5} question={question} phase={phase} heard={heard}
    errorCount={errorCount}
    onSimSay={simSay} onConfirmYes={confirmYes} onConfirmNo={confirmNo}/>;
  if (cpView === 'summary') return <CPSummary category={category} correct={correctCount} total={5}
    onPlayAgain={playAgain} onHome={goMenu}/>;
  if (cpView === 'leaderboard') return <CPLeaderboard onBack={goMenu}/>;
  return <CPMenu onPickCategory={startCategory} onLeaderboard={goLeaderboard}/>;
}

// ─────────────────────────────────────────────────────────────
// Top — shared banner + dual-panel canvas
// ─────────────────────────────────────────────────────────────
function App() {
  const game = useGameMachine();
  const [tweaks, setTweaks] = React.useState(TWEAK_DEFAULTS);
  const [tweaksOpen, setTweaksOpen] = React.useState(false);

  // Sync tweak-controlled phase to game view on mount
  React.useEffect(() => {
    if (TWEAK_DEFAULTS.phase && TWEAK_DEFAULTS.phase !== game.view) {
      game.setView(TWEAK_DEFAULTS.phase);
    }
    // eslint-disable-next-line
  }, []);

  // Tweaks on/off via parent messages
  React.useEffect(() => {
    const handler = (e) => {
      if (!e.data || typeof e.data !== 'object') return;
      if (e.data.type === '__activate_edit_mode') setTweaksOpen(true);
      if (e.data.type === '__deactivate_edit_mode') setTweaksOpen(false);
    };
    window.addEventListener('message', handler);
    try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch {}
    return () => window.removeEventListener('message', handler);
  }, []);

  return (
    <div data-screen-label="TriviAuto Canvas" style={{
      minHeight: '100vh', padding: '40px 30px 80px',
      background: `radial-gradient(ellipse 80% 40% at 50% 0%, rgba(34,211,238,0.08) 0%, transparent 60%), ${T.bg}`,
    }}>
      {/* Canvas header */}
      <div style={{ maxWidth: 1600, margin: '0 auto 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <LogoMark size={54}/>
          <div>
            <Wordmark size={28}/>
            <div style={{ fontFamily: fontMono, fontSize: 11, letterSpacing: 2, color: T.mute, textTransform: 'uppercase', marginTop: 4 }}>
              v0.1 · Hi-fi prototype · iPhone + CarPlay
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <PhasePills game={game}/>
        </div>
      </div>

      {/* Dual panel */}
      <div style={{
        maxWidth: 1600, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 60, alignItems: 'flex-start',
      }}>
        {/* iPhone column */}
        <div data-screen-label="iPhone" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 402, marginBottom: 16 }}>
            <FrameLabel kicker="iPhone · Primary" title="The TriviAuto app" sub="Auth, onboarding, category picker, leaderboards. Full UI. Pocket form-factor."/>
          </div>
          <IPhoneView game={game}/>
          <div style={{ marginTop: 16, fontFamily: fontMono, fontSize: 10, color: T.mute, letterSpacing: 1.5, textTransform: 'uppercase' }}>
            iPhone 15 Pro · 402 × 874
          </div>
        </div>

        {/* CarPlay column */}
        <div data-screen-label="CarPlay" style={{ display: 'flex', flexDirection: 'column' }}>
          <FrameLabel kicker="CarPlay · Driving" title="Eyes-up, hands-on-wheel" sub="Simplified for glances. Generic 16:10 CarPlay display. Gameplay here disables all touch — everything is voice."/>
          <CarPlayView game={game}/>
          <div style={{ marginTop: 16, fontFamily: fontMono, fontSize: 10, color: T.mute, letterSpacing: 1.5, textTransform: 'uppercase' }}>
            Generic CarPlay · 880 × 550 · 16:10
          </div>

          {/* Flow dock — under CarPlay, doubles as spec */}
          <FlowDock game={game}/>
        </div>
      </div>

      <TweaksPanel open={tweaksOpen} tweaks={tweaks} setTweaks={setTweaks} game={game}/>
    </div>
  );
}

function PhasePills({ game }) {
  const flows = [
    { id: 'splash', label: 'Splash' },
    { id: 'signin', label: 'Sign in' },
    { id: 'mic', label: 'Mic' },
    { id: 'onboard', label: 'Onboard' },
    { id: 'menu', label: 'Menu' },
    { id: 'gameplay', label: 'Game' },
    { id: 'summary', label: 'Summary' },
    { id: 'leaderboard', label: 'Leaderboard' },
  ];
  return (
    <div style={{ display: 'flex', gap: 4, background: T.panel, border: `1px solid ${T.line}`, padding: 4, borderRadius: 12 }}>
      {flows.map(f => (
        <button key={f.id} onClick={() => game.setView(f.id)} style={{
          padding: '6px 11px', borderRadius: 8, cursor: 'pointer',
          background: game.view === f.id ? T.primary : 'transparent',
          color: game.view === f.id ? '#0A0F18' : T.dim,
          border: 'none', fontFamily: fontSans, fontWeight: 700, fontSize: 12,
        }}>{f.label}</button>
      ))}
    </div>
  );
}

function FlowDock({ game }) {
  // Shows the current round state machine + lets user jog between game phases
  return (
    <div style={{ marginTop: 30, padding: 18, borderRadius: 16, background: T.panel, border: `1px solid ${T.line}` }}>
      <div style={{ fontFamily: fontMono, fontSize: 10, letterSpacing: 2, color: T.primary, textTransform: 'uppercase', marginBottom: 10 }}>
        ▸ Round state machine
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {[
          ['reading', 'Reading question', T.cyan],
          ['listening', 'Listening for A/B/C/D', T.primary],
          ['confirm', 'Confirm yes/no', T.primary],
          ['result', 'Correct / wrong', T.green],
          ['error', 'Voice error recovery', T.red],
        ].map(([p, l, c]) => (
          <button key={p} onClick={() => { if (game.view !== 'gameplay') game.setView('gameplay'); game.setPhase(p); if (p==='confirm' && !game.heard) game.setHeard('B'); }} style={{
            padding: '8px 12px', borderRadius: 10, cursor: 'pointer',
            background: game.phase === p && game.view === 'gameplay' ? `${c}22` : 'transparent',
            border: `1px solid ${game.phase === p && game.view === 'gameplay' ? c : T.line}`,
            color: game.phase === p && game.view === 'gameplay' ? c : T.dim,
            fontFamily: fontSans, fontWeight: 600, fontSize: 12,
          }}>{l}</button>
        ))}
      </div>
      <div style={{ marginTop: 12, fontFamily: fontMono, fontSize: 10, color: T.mute, letterSpacing: 1, lineHeight: 1.5 }}>
        STATE: <span style={{ color: T.ink }}>{game.view}</span>
        {game.view === 'gameplay' && (
          <>  ·  PHASE: <span style={{ color: T.ink }}>{game.phase}</span>  ·  Q: <span style={{ color: T.ink }}>{game.qIndex + 1}/5</span>  ·  HEARD: <span style={{ color: T.ink }}>{game.heard || '—'}</span>  ·  SCORE: <span style={{ color: T.ink }}>{game.correctCount}</span></>
        )}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
