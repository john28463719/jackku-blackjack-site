import { useState, useEffect, useRef } from 'react';
import { JKRouter } from './router.js';
import { PRACTICE_MODULES } from './data.js';
import { PlayingCard } from './components.jsx';

export function PracticeDetailPage({ moduleId }) {
  const m = PRACTICE_MODULES.find(x => x.id === moduleId) || PRACTICE_MODULES[0];
  const [running, setRunning] = useState(false);
  const [stats, setStats] = useState({ hands: 0, correct: 0, streak: 0, time: '00:00' });
  const tickRef = useRef(null);
  const startRef = useRef(null);

  useEffect(() => {
    if (running) {
      startRef.current = Date.now();
      tickRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startRef.current) / 1000);
        const mm = String(Math.floor(elapsed / 60)).padStart(2, '0');
        const ss = String(elapsed % 60).padStart(2, '0');
        setStats(s => ({
          ...s,
          time: `${mm}:${ss}`,
          hands: s.hands + (Math.random() > 0.7 ? 1 : 0),
          correct: s.correct + (Math.random() > 0.75 ? 1 : 0),
          streak: Math.random() > 0.85 ? 0 : s.streak + (Math.random() > 0.7 ? 1 : 0)
        }));
      }, 1200);
    } else {
      clearInterval(tickRef.current);
    }
    return () => clearInterval(tickRef.current);
  }, [running]);

  const accuracy = stats.hands > 0 ? Math.round((stats.correct / stats.hands) * 100) : 0;

  return (
    <main className="page">
      <section style={{ padding: '40px 0 20px', borderBottom: '1px solid var(--line-muted)' }}>
        <div className="container">
          <div className="row" style={{ gap: 8 }}>
            <button className="nav-link" onClick={() => JKRouter.go('practice')} style={{ color: 'var(--muted)', fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              ← 練習軟體
            </button>
            <span className="mono" style={{ color: 'var(--muted-2)' }}>/</span>
            <span className="mono" style={{ color: 'var(--gold)', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase' }}>{m.titleEn}</span>
          </div>
        </div>
      </section>

      <section style={{ padding: '40px 0 32px' }}>
        <div className="container">
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 40 }}>
            <div style={{ flex: 1 }}>
              <div className="row" style={{ gap: 12, marginBottom: 16 }}>
                <span className="mono" style={{ color: 'var(--gold)', fontFamily: 'var(--display)', fontStyle: 'italic', fontSize: 18 }}>№ {m.number}</span>
                <span className="chip">{m.tier === 'Free' ? '免費' : m.tier + ' 訂閱'}</span>
                <span className="chip chip-mute">{m.duration}</span>
              </div>
              <h1 className="display-lg" style={{ margin: 0 }}>{m.title}</h1>
              <p className="body-lg" style={{ marginTop: 16, maxWidth: 640 }}>{m.description}</p>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-ghost">設定</button>
              <button className="btn btn-gold" onClick={() => setRunning(r => !r)}>
                {running ? '結束會話' : '開始訓練'}
                <span className="btn-arrow"></span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '24px 0', borderTop: '1px solid var(--line-muted)', borderBottom: '1px solid var(--line-muted)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>
            {[
              { l: 'Session Time', v: stats.time, mono: true },
              { l: 'Hands Played', v: stats.hands },
              { l: 'Correct', v: stats.correct },
              { l: 'Accuracy', v: accuracy + '%' },
              { l: 'Current Streak', v: stats.streak }
            ].map((s, i) => (
              <div key={i} style={{ borderRight: i < 4 ? '1px solid var(--line-muted)' : 'none', paddingLeft: i ? 28 : 0 }}>
                <div className="mono" style={{ color: 'var(--muted)', textTransform: 'uppercase', fontSize: 10, letterSpacing: '0.16em' }}>{s.l}</div>
                <div style={{
                  fontFamily: s.mono ? 'var(--mono)' : 'var(--display)',
                  fontSize: s.mono ? 28 : 32,
                  marginTop: 6,
                  color: 'var(--ivory)'
                }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '40px 0 60px' }}>
        <div className="container">
          <div style={{
            position: 'relative',
            background: 'linear-gradient(180deg, #0B1F1A 0%, #0A1815 100%)',
            border: '1px solid var(--line)',
            borderRadius: 'var(--r-lg)',
            overflow: 'hidden',
            aspectRatio: '16 / 9',
            display: 'grid',
            placeItems: 'center',
            boxShadow: 'var(--shadow-card)'
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'radial-gradient(ellipse at center, rgba(201,162,76,0.08) 0%, transparent 50%)',
              pointerEvents: 'none'
            }} />
            <div style={{
              position: 'absolute',
              inset: 24,
              border: '1px solid var(--line-muted)',
              borderRadius: 'var(--r-md)',
              pointerEvents: 'none'
            }} />

            {!running ? (
              <div style={{ textAlign: 'center', maxWidth: 480, padding: 40, position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 32 }}>
                  <PlayingCard rank="A" suit="♠" size="md" tilt={-6} />
                  <PlayingCard rank="K" suit="♥" size="md" tilt={6} />
                </div>
                <div className="mono" style={{ color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>
                  訓練模組已就緒
                </div>
                <h3 className="display-md" style={{ margin: 0 }}>{m.tagline}</h3>
                <p className="body" style={{ marginTop: 16 }}>
                  按下「開始訓練」啟動訓練軟體。實際練習介面將在此區域以 iframe 載入。
                </p>
                <div className="mono" style={{ color: 'var(--muted-2)', marginTop: 32, fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  Slot · 16:9 · iframe target = #practice-frame
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 24 }}>
                  <PlayingCard rank="7" suit="♣" size="lg" tilt={-4} />
                  <PlayingCard rank="?" suit="♦" size="lg" tilt={4} />
                </div>
                <div className="mono" style={{ color: 'var(--gold)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                  訓練軟體執行中…
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section style={{ padding: '40px 0 120px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div className="surface" style={{ padding: 32 }}>
              <div className="mono" style={{ color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>本模組規格</div>
              <div style={{ display: 'grid', gap: 14 }}>
                {m.metrics.map((mt, i) => (
                  <div key={i} className="row" style={{ justifyContent: 'space-between', borderBottom: i < m.metrics.length - 1 ? '1px solid var(--line-muted)' : 'none', paddingBottom: 14 }}>
                    <span className="body-sm">{mt.label}</span>
                    <span style={{ fontFamily: 'var(--display)', fontSize: 17, color: 'var(--ivory)' }}>{mt.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface" style={{ padding: 32 }}>
              <div className="mono" style={{ color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>建議下一個模組</div>
              {(() => {
                const idx = PRACTICE_MODULES.findIndex(x => x.id === m.id);
                const next = PRACTICE_MODULES[(idx + 1) % PRACTICE_MODULES.length];
                return (
                  <div onClick={() => { location.hash = '#/practice/' + next.id; }} style={{ cursor: 'pointer' }}>
                    <div className="display-md" style={{ fontSize: 28, marginBottom: 6 }}>{next.title}</div>
                    <div className="mono" style={{ color: 'var(--muted)', marginBottom: 16 }}>{next.titleEn}</div>
                    <p className="body-sm">{next.tagline}</p>
                    <div style={{ marginTop: 20, color: 'var(--gold)', fontFamily: 'var(--display)', fontStyle: 'italic', fontSize: 18 }}>進入下一個 →</div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
