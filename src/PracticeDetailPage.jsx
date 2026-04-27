import { useState, useEffect, useRef } from 'react';
import { JKRouter } from './router.js';
import { PRACTICE_MODULES } from './data.js';
import { PracticeFrame } from './PracticeFrame.jsx';
import { useAuth, setReturnTo } from './auth.js';
import { useMediaQuery, MOBILE_QUERY } from './useMediaQuery.js';

export function PracticeDetailPage({ moduleId }) {
  const m = PRACTICE_MODULES.find(x => x.id === moduleId) || PRACTICE_MODULES[0];
  const user = useAuth();
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const [running, setRunning] = useState(false);
  const [stats, setStats] = useState({ hands: 0, correct: 0, streak: 0, time: '00:00' });
  const tickRef = useRef(null);
  const startRef = useRef(null);

  function goLogin(mode) {
    setReturnTo(`/practice/${m.id}`);
    JKRouter.go(mode);
  }

  useEffect(() => {
    if (running && user) {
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

      <section style={{ padding: isMobile ? '24px 0 24px' : '40px 0 32px' }}>
        <div className="container">
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: isMobile ? 20 : 40, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="row" style={{ gap: 12, marginBottom: 16 }}>
                <span className="mono" style={{ color: 'var(--gold)', fontFamily: 'var(--display)', fontStyle: 'italic', fontSize: 18 }}>№ {m.number}</span>
                <span className="chip">{m.tier === 'Free' ? '免費' : m.tier + ' 訂閱'}</span>
                <span className="chip chip-mute">{m.duration}</span>
              </div>
              <h1 className="display-lg" style={{ margin: 0 }}>{m.title}</h1>
              <p className="body-lg" style={{ marginTop: 16, maxWidth: 640 }}>{m.description}</p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {!isMobile && <button className="btn btn-ghost">設定</button>}
              {user ? (
                <button className="btn btn-gold" onClick={() => setRunning(r => !r)}>
                  {running ? '結束會話' : '開始訓練'}
                  <span className="btn-arrow"></span>
                </button>
              ) : (
                <button className="btn btn-gold" onClick={() => goLogin('login')}>
                  登入後開始訓練
                  <span className="btn-arrow"></span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: isMobile ? '16px 0' : '24px 0', borderTop: '1px solid var(--line-muted)', borderBottom: '1px solid var(--line-muted)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(3, 1fr)' : 'repeat(5, 1fr)', gap: isMobile ? '16px 8px' : 0 }}>
            {[
              { l: 'Session Time', v: stats.time, mono: true },
              { l: 'Hands Played', v: stats.hands },
              { l: 'Correct', v: stats.correct },
              { l: 'Accuracy', v: accuracy + '%' },
              { l: 'Current Streak', v: stats.streak }
            ].map((s, i) => (
              <div key={i} style={{
                borderRight: isMobile
                  ? ((i % 3) < 2 ? '1px solid var(--line-muted)' : 'none')
                  : (i < 4 ? '1px solid var(--line-muted)' : 'none'),
                paddingLeft: isMobile ? ((i % 3) ? 12 : 0) : (i ? 28 : 0),
                paddingRight: isMobile ? 8 : 0,
              }}>
                <div className="mono" style={{ color: 'var(--muted)', textTransform: 'uppercase', fontSize: 10, letterSpacing: '0.16em' }}>{s.l}</div>
                <div style={{
                  fontFamily: s.mono ? 'var(--mono)' : 'var(--display)',
                  fontSize: isMobile ? (s.mono ? 20 : 22) : (s.mono ? 28 : 32),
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
          {user ? (
            <PracticeFrame src={m.iframeUrl} />
          ) : (
            <LoginGate moduleTitle={m.title} onLogin={() => goLogin('login')} onSignup={() => goLogin('signup')} isMobile={isMobile} />
          )}
        </div>
      </section>

      <section style={{ padding: isMobile ? '24px 0 64px' : '40px 0 120px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? 16 : 24 }}>
            <div className="surface" style={{ padding: 32 }}>
              <div className="mono" style={{ color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>本模組規格</div>
              <div style={{ display: 'grid', gap: 14 }}>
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

function LoginGate({ moduleTitle, onLogin, onSignup, isMobile }) {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      aspectRatio: isMobile ? 'auto' : '1476 / 818',
      minHeight: isMobile ? 360 : undefined,
      borderRadius: 'var(--r-lg)',
      border: '1px solid var(--line)',
      background: 'linear-gradient(180deg, var(--bg-felt) 0%, var(--bg-felt-soft) 100%)',
      boxShadow: 'var(--shadow-card)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: isMobile ? 24 : 40,
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: isMobile ? 12 : 24,
        border: '1px solid var(--line-muted)',
        borderRadius: 'var(--r-md)',
        pointerEvents: 'none',
      }} />
      <div style={{ textAlign: 'center', maxWidth: 520, position: 'relative', zIndex: 2 }}>
        <div className="mono" style={{ color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16, fontSize: isMobile ? 10 : 11 }}>
          Members only
        </div>
        <h3 className="display-lg" style={{ margin: 0, fontSize: isMobile ? 26 : 44 }}>
          請先<span className="display-italic" style={{ color: 'var(--gold)' }}>登入</span>，<br/>
          開始你的「{moduleTitle}」訓練。
        </h3>
        <p className="body-lg" style={{ marginTop: 16, marginBottom: 24, fontSize: isMobile ? 14 : 17 }}>
          建立帳號即贈 7 日 Pro 試用 — 無需信用卡，隨時可取消。
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center' }}>
          <button className="btn btn-gold btn-lg" onClick={onSignup} style={isMobile ? { width: '100%', justifyContent: 'center' } : undefined}>
            免費註冊
            <span className="btn-arrow"></span>
          </button>
          <button className="btn btn-ghost btn-lg" onClick={onLogin} style={isMobile ? { width: '100%', justifyContent: 'center' } : undefined}>
            已有帳號 · 登入
          </button>
        </div>
      </div>
    </div>
  );
}
