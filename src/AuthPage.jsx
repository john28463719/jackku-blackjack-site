import { useState } from 'react';
import { JKRouter } from './router.js';
import { PlayingCard, Chip } from './components.jsx';
import { login, consumeReturnTo } from './auth.js';
import { useMediaQuery, MOBILE_QUERY } from './useMediaQuery.js';

export function AuthPage({ mode = 'login' }) {
  const isLogin = mode === 'login';
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    login({ name: name || email.split('@')[0] || '玩家', email });
    setSubmitted(true);
  }

  function continueToApp() {
    const returnTo = consumeReturnTo();
    if (returnTo) {
      location.hash = returnTo;
    } else {
      JKRouter.go('practice');
    }
  }

  return (
    <main className="page" style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', minHeight: 'calc(100vh - 72px)' }}>
        {!isMobile && <div style={{
          background: 'linear-gradient(180deg, var(--bg-felt) 0%, var(--bg-felt-soft) 100%)',
          borderRight: '1px solid var(--line)',
          position: 'relative',
          overflow: 'hidden',
          padding: '80px 60px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div className="gold-rule" style={{ maxWidth: 200 }}>
            <span className="mono" style={{ letterSpacing: '0.2em', textTransform: 'uppercase' }}>{isLogin ? 'Welcome back' : 'New player'}</span>
          </div>

          <div style={{ position: 'relative', height: 360, display: 'grid', placeItems: 'center' }}>
            <div style={{ position: 'absolute', transform: 'translate(-100px, 20px)' }}>
              <PlayingCard rank="A" suit="♠" size="lg" tilt={-12} dim />
            </div>
            <div style={{ position: 'absolute', transform: 'translate(0, -20px)', zIndex: 2 }}>
              <PlayingCard rank="J" suit="♥" size="lg" tilt={2} />
            </div>
            <div style={{ position: 'absolute', transform: 'translate(100px, 30px)' }}>
              <PlayingCard rank="K" suit="♦" size="lg" tilt={14} dim />
            </div>
            <div style={{ position: 'absolute', bottom: -30, left: '40%' }}>
              <Chip value="500" color="#1B3F66" size={70} />
            </div>
            <div style={{ position: 'absolute', bottom: -10, left: '55%' }}>
              <Chip value="100" color="#1F5C3E" size={70} />
            </div>
          </div>

          <div>
            <h2 className="display-lg" style={{ margin: 0, fontSize: 48 }}>
              {isLogin ? '回到你的牌桌。' : '入會，開局。'}
            </h2>
            <p className="body-lg" style={{ marginTop: 16, maxWidth: 420 }}>
              {isLogin
                ? '繼續上次的訓練。所有的進度紀錄、錯題回顧與會話分析都在原處等你。'
                : '建立帳號即贈 7 日 Pro 試用 — 解鎖 Hi-Lo 算牌訓練與真實計數模組。無須信用卡。'}
            </p>
          </div>
        </div>}

        <div style={{ padding: isMobile ? '40px 24px' : '80px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ maxWidth: 440, width: '100%', margin: '0 auto' }}>
            {!submitted ? (
              <>
                <h1 className="display-lg" style={{ margin: '0 0 8px' }}>
                  {isLogin ? '會員登入' : '註冊新帳號'}
                </h1>
                <p className="body" style={{ marginBottom: 40 }}>
                  {isLogin
                    ? <>還沒有帳號？<button className="btn-text" style={{ color: 'var(--gold)', background: 'none', border: 'none', padding: 0, fontFamily: 'inherit', fontSize: 'inherit', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => JKRouter.go('signup')}>立即註冊</button></>
                    : <>已有帳號？<button className="btn-text" style={{ color: 'var(--gold)', background: 'none', border: 'none', padding: 0, fontFamily: 'inherit', fontSize: 'inherit', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => JKRouter.go('login')}>登入</button></>}
                </p>

                <div style={{ display: 'flex', gap: 12, marginBottom: 32 }}>
                  {['Google', 'Apple', 'LINE'].map(p => (
                    <button key={p} className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }}>{p}</button>
                  ))}
                </div>

                <div className="row" style={{ marginBottom: 32 }}>
                  <div style={{ flex: 1, height: 1, background: 'var(--line-muted)' }} />
                  <span className="mono" style={{ color: 'var(--muted)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase' }}>或使用 Email</span>
                  <div style={{ flex: 1, height: 1, background: 'var(--line-muted)' }} />
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {!isLogin && (
                    <Field label="顯示名稱" value={name} onChange={setName} placeholder="林 K." />
                  )}
                  <Field label="Email" value={email} onChange={setEmail} placeholder="you@example.com" type="email" />
                  <Field label="密碼" value={pw} onChange={setPw} placeholder="至少 8 字元" type="password" />

                  {isLogin ? (
                    <div className="row" style={{ justifyContent: 'space-between' }}>
                      <label className="row" style={{ gap: 8, cursor: 'pointer' }}>
                        <input type="checkbox" style={{ accentColor: 'var(--gold)' }} />
                        <span className="body-sm">保持登入</span>
                      </label>
                      <button type="button" className="body-sm" style={{ color: 'var(--gold)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>忘記密碼？</button>
                    </div>
                  ) : (
                    <label className="row" style={{ gap: 10, alignItems: 'flex-start', cursor: 'pointer' }}>
                      <input type="checkbox" style={{ accentColor: 'var(--gold)', marginTop: 4 }} required />
                      <span className="body-sm">我同意 <a href="#" style={{ color: 'var(--gold)' }}>使用條款</a> 與 <a href="#" style={{ color: 'var(--gold)' }}>隱私政策</a>，並確認我已年滿 18 歲。</span>
                    </label>
                  )}

                  <button type="submit" className="btn btn-gold btn-lg" style={{ justifyContent: 'center', marginTop: 12 }}>
                    {isLogin ? '登入' : '建立帳號 · 7 日 Pro 試用'}
                    <span className="btn-arrow"></span>
                  </button>
                </form>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 32 }}>
                  <PlayingCard rank="A" suit="♠" size="md" tilt={-4} />
                </div>
                <div className="mono" style={{ color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>
                  {isLogin ? '登入成功' : '註冊完成'}
                </div>
                <h2 className="display-lg" style={{ margin: 0, fontSize: 40 }}>
                  歡迎，{isLogin ? '玩家' : (name || '玩家')}。
                </h2>
                <p className="body-lg" style={{ marginTop: 16, marginBottom: 32 }}>
                  {isLogin ? '繼續你的訓練。' : '7 日 Pro 試用已啟動。先從基本策略開始？'}
                </p>
                <button className="btn btn-gold btn-lg" onClick={continueToApp}>
                  進入練習軟體
                  <span className="btn-arrow"></span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text' }) {
  const [focus, setFocus] = useState(false);
  return (
    <label style={{ display: 'block' }}>
      <div className="mono" style={{ color: focus ? 'var(--gold)' : 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.16em', fontSize: 10, marginBottom: 8, transition: 'color 0.2s' }}>
        {label}
      </div>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '14px 0',
          background: 'transparent',
          border: 'none',
          borderBottom: '1px solid ' + (focus ? 'var(--gold)' : 'var(--line)'),
          color: 'var(--ivory)',
          fontFamily: 'var(--sans)',
          fontSize: 16,
          outline: 'none',
          transition: 'border-color 0.2s'
        }}
      />
    </label>
  );
}
