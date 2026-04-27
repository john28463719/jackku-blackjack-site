import { useState, useEffect } from 'react';
import { JKRouter } from './router.js';
import { PRACTICE_MODULES } from './data.js';
import { PlayingCard, Chip } from './components.jsx';
import { useMediaQuery, MOBILE_QUERY } from './useMediaQuery.js';

export function HomePage() {
  const [mounted, setMounted] = useState(false);
  const isMobile = useMediaQuery(MOBILE_QUERY);
  useEffect(() => { setMounted(true); }, []);

  return (
    <main className="page">
      {/* === HERO === */}
      <section style={{ position: 'relative', minHeight: isMobile ? 'auto' : 'calc(100vh - 72px)', overflow: 'hidden' }}>
        {!isMobile && (
          <div style={{
            position: 'absolute',
            right: '-40px',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            gap: '-60px',
            pointerEvents: 'none',
            opacity: mounted ? 1 : 0,
            transition: 'opacity 1.2s ease'
          }}>
            <div style={{ marginRight: -90 }}><PlayingCard rank="A" suit="♠" size="xl" tilt={-8} dim /></div>
            <div style={{ marginRight: -90, zIndex: 2 }}><PlayingCard rank="K" suit="♥" size="xl" tilt={4} /></div>
            <div><PlayingCard rank="J" suit="♦" size="xl" tilt={14} dim /></div>
          </div>
        )}

        <div className="container" style={{ paddingTop: isMobile ? 56 : 120, paddingBottom: isMobile ? 48 : 80, position: 'relative', zIndex: 3 }}>
          <div style={{ maxWidth: 720 }}>
            <div className="row" style={{ marginBottom: 32 }}>
              <span className="chip"><span className="diamond"></span> EST. 2026 · 台北</span>
              <span className="body-sm">— 為認真的玩家而生</span>
            </div>

            <h1 className="display-lg" style={{ margin: 0 }}>
              把每一手<br/>
              打到<span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>數學</span><br/>
              最佳解。
            </h1>

            <p className="body-lg" style={{ marginTop: 36, maxWidth: 540 }}>
              JackKu 是一套五合一的 Blackjack 練習平台。從基本策略、Hi-Lo 算牌到偏差索引，
              我們把職業玩家的訓練流程系統化 — 你只需要每天 15 分鐘。
            </p>

            <div className="row" style={{ marginTop: 48, gap: 16 }}>
              <button className="btn btn-gold btn-lg" onClick={() => JKRouter.go('practice')}>
                開始第一場練習
                <span className="btn-arrow"></span>
              </button>
              <button className="btn btn-ghost btn-lg" onClick={() => JKRouter.go('pricing')}>
                查看訂閱方案
              </button>
            </div>

            <div style={{
              marginTop: isMobile ? 56 : 96,
              display: 'grid',
              gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
              gap: isMobile ? '20px 0' : 0,
              borderTop: '1px solid var(--line-muted)',
              borderBottom: '1px solid var(--line-muted)',
              padding: isMobile ? '20px 0' : '28px 0'
            }}>
              {[
                { v: '5', l: '套訓練模組' },
                { v: '324K+', l: '累計練習場次' },
                { v: '99.6%', l: '基本策略平均準確率' },
                { v: '+1.2%', l: 'Master 用戶實戰 EV' }
              ].map((s, i) => {
                const showRight = isMobile ? (i % 2 === 0) : (i < 3);
                const indent = isMobile ? (i % 2 === 1 ? 16 : 0) : (i ? 24 : 0);
                return (
                  <div key={i} style={{ borderRight: showRight ? '1px solid var(--line-muted)' : 'none', paddingLeft: indent }}>
                    <div className="display-md" style={{ color: 'var(--gold)' }}>{s.v}</div>
                    <div className="mono" style={{ color: 'var(--muted)', marginTop: 6, textTransform: 'uppercase', fontSize: isMobile ? 10 : 11 }}>{s.l}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* === PHILOSOPHY === */}
      <section style={{ padding: isMobile ? '64px 0' : '120px 0' }}>
        <div className="container">
          <div className="gold-rule" style={{ marginBottom: isMobile ? 28 : 48 }}>
            <span className="mono" style={{ letterSpacing: '0.2em', textTransform: 'uppercase' }}>I. 我們的方法</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.4fr', gap: isMobile ? 32 : 80, alignItems: 'start' }}>
            <div>
              <h2 className="display-lg" style={{ margin: 0 }}>
                Blackjack 不是<br/>
                直覺<span className="display-italic" style={{ color: 'var(--gold)' }}>，</span>是<br/>
                <span className="display-italic" style={{ color: 'var(--gold)' }}>記憶</span>。
              </h2>
            </div>
            <div className="col" style={{ gap: 28 }}>
              <p className="body-lg">
                每一張牌都是一道機率題。基本策略告訴你最佳解；算牌告訴你機率正在偏移；
                偏差索引告訴你何時該違反基本策略。三者疊加，就是 21 點數學遊戲的全部。
              </p>
              <p className="body">
                JackKu 的訓練系統依你錯誤的格子加權出題、依你算牌的速度調整節奏、
                依你的 EV 曲線判斷你準備好上桌沒有。我們不教運氣，我們訓練紀律。
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 16 }}>
                {[
                  { n: '01', t: '記憶', d: '\n' },
                  { n: '02', t: '速度', d: '\n' },
                  { n: '03', t: '紀律', d: '\n' }
                ].map(item => (
                  <div key={item.n} style={{ borderTop: '1px solid var(--line)', paddingTop: 16 }}>
                    <div className="mono" style={{ color: 'var(--gold)' }}>{item.n}</div>
                    <div className="display-md" style={{ marginTop: 8, fontSize: 24 }}>{item.t}</div>
                    <div className="body-sm" style={{ marginTop: 6 }}>{item.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === MODULES PREVIEW === */}
      <section style={{ padding: isMobile ? '32px 0 64px' : '60px 0 120px' }}>
        <div className="container">
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: isMobile ? 28 : 48, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="gold-rule" style={{ marginBottom: 24 }}>
                <span className="mono" style={{ letterSpacing: '0.2em', textTransform: 'uppercase' }}>II. 五套訓練</span>
              </div>
              <h2 className="display-lg" style={{ margin: 0 }}>
                由淺入深，<br/>
                <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>從矩陣到牌桌</span>。
              </h2>
            </div>
            <button className="btn btn-ghost" onClick={() => JKRouter.go('practice')}>
              全部模組
              <span className="btn-arrow"></span>
            </button>
          </div>

          <div style={{ display: 'grid', gap: 0, border: '1px solid var(--line-muted)', borderRadius: 'var(--r-lg)', overflow: 'hidden' }}>
            {PRACTICE_MODULES.map((m, i) => (
              <div
                key={m.id}
                onClick={() => { location.hash = '#/practice/' + m.id; }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '40px 1fr auto' : '80px 1.2fr 2fr 1fr 60px',
                  gap: isMobile ? 16 : 32,
                  alignItems: 'center',
                  padding: isMobile ? '20px 20px' : '36px 40px',
                  borderBottom: i < PRACTICE_MODULES.length - 1 ? '1px solid var(--line-muted)' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  background: 'transparent'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-card)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
              >
                <div className="display-md" style={{ color: 'var(--gold)', fontStyle: 'italic', fontSize: isMobile ? 26 : 38 }}>{m.number}</div>
                <div>
                  <div className="display-md" style={{ fontSize: isMobile ? 20 : 28 }}>{m.title}</div>
                  <div className="mono" style={{ color: 'var(--muted)', marginTop: 4, fontSize: isMobile ? 10 : 12 }}>{m.titleEn}</div>
                </div>
                {!isMobile && (
                  <>
                    <div className="body-sm" style={{ color: 'var(--ivory-soft)', maxWidth: 420 }}>{m.tagline}</div>
                    <div>
                      <span className="chip" style={{ borderColor: m.tier === 'Free' ? 'var(--line)' : 'var(--line-strong)' }}>
                        {m.tier === 'Free' ? '免費' : m.tier}
                      </span>
                    </div>
                  </>
                )}
                <div style={{ color: 'var(--gold)', fontFamily: 'var(--display)', fontSize: isMobile ? 22 : 28, fontStyle: 'italic' }}>→</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === CTA === */}
      <section style={{ padding: isMobile ? '64px 0' : '120px 0' }}>
        <div className="container">
          <div className="surface-felt" style={{
            padding: isMobile ? '48px 24px' : '80px 60px',
            borderRadius: 'var(--r-xl)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {!isMobile && (
              <>
                <div style={{ position: 'absolute', right: 60, top: '50%', transform: 'translateY(-50%) rotate(8deg)', opacity: 0.9 }}>
                  <Chip value="500" color="#1B3F66" size={120} />
                </div>
                <div style={{ position: 'absolute', right: 180, top: '50%', transform: 'translateY(-30%) rotate(-12deg)', opacity: 0.85 }}>
                  <Chip value="100" color="#1F5C3E" size={100} />
                </div>
              </>
            )}
            <div style={{ position: 'relative', zIndex: 2, maxWidth: 600 }}>
              <h2 className="display-lg" style={{ margin: 0 }}>
                第一手，<br/>
                <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>免費</span>。
              </h2>
              <p className="body-lg" style={{ marginTop: 24 }}>
                註冊就送 7 天 Pro 試用。基本策略訓練永久免費，沒有信用卡綁定。
              </p>
              <div className="row" style={{ marginTop: 36, flexWrap: 'wrap', gap: 12 }}>
                <button className="btn btn-gold btn-lg" onClick={() => JKRouter.go('signup')}>
                  立刻開始
                  <span className="btn-arrow"></span>
                </button>
                <button className="btn btn-text" onClick={() => JKRouter.go('pricing')}>查看完整方案 →</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
