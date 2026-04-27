import { JKRouter } from './router.js';
import { useAuth, logout } from './auth.js';

export function BrandMark() {
  return (
    <a href="#/home" className="brand" onClick={(e) => { e.preventDefault(); JKRouter.go('home'); }}>
      <span className="brand-mark">JK</span>
      <span className="brand-name"><em>Jack</em>Ku</span>
    </a>
  );
}

export function NavBar({ current }) {
  const user = useAuth();
  const links = [
    { id: 'home', label: '首頁' },
    { id: 'practice', label: '練習軟體' },
    { id: 'pricing', label: '訂閱方案' },
    { id: 'about', label: '關於我們' }
  ];
  return (
    <header className="nav">
      <div className="nav-inner">
        <BrandMark />
        <nav className="nav-links">
          {links.map(l => (
            <button
              key={l.id}
              className={"nav-link" + (current === l.id ? ' active' : '')}
              onClick={() => JKRouter.go(l.id)}
            >
              {l.label}
            </button>
          ))}
        </nav>
        <div className="nav-actions">
          {user ? (
            <>
              <span className="mono" style={{ color: 'var(--muted)', fontSize: 12, letterSpacing: '0.08em' }}>
                {user.name}
              </span>
              <button className="btn btn-ghost btn-sm" onClick={logout}>登出</button>
            </>
          ) : (
            <>
              <button className="btn btn-text" onClick={() => JKRouter.go('login')}>登入</button>
              <button className="btn btn-gold btn-sm" onClick={() => JKRouter.go('signup')}>
                開始練習
                <span className="btn-arrow"></span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandMark />
            <p className="body-sm" style={{ marginTop: 18, maxWidth: 320 }}>
              專為認真的 Blackjack 玩家打造的練習平台。從基本策略到偏差索引，把每一手都打到極致。
            </p>
          </div>
          <div>
            <h5>練習</h5>
            <ul>
              <li><a href="#/practice">基本策略</a></li>
              <li><a href="#/practice">算牌</a></li>
              <li><a href="#/practice">真實計數</a></li>
              <li><a href="#/practice">偏差策略</a></li>
              <li><a href="#/practice">實戰模擬</a></li>
            </ul>
          </div>
          <div>
            <h5>產品</h5>
            <ul>
              <li><a href="#/pricing">訂閱方案</a></li>
              <li><a href="#/login">會員登入</a></li>
              <li><a href="#">企業方案</a></li>
              <li><a href="#">禮物卡</a></li>
            </ul>
          </div>
          <div>
            <h5>支援</h5>
            <ul>
              <li><a href="#">使用條款</a></li>
              <li><a href="#">隱私政策</a></li>
              <li><a href="#">負責任遊玩</a></li>
              <li><a href="#">聯絡我們</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 JACKKU · ALL RIGHTS RESERVED</span>
          <span>BUILT FOR THE 0.1% · 台北 · 倫敦 · 拉斯維加斯</span>
        </div>
      </div>
    </footer>
  );
}

export function PlayingCard({ rank = 'A', suit = '♠', size = 'md', tilt = 0, offset = { x: 0, y: 0 }, dim = false }) {
  const isRed = suit === '♥' || suit === '♦';
  const sizes = {
    sm: { w: 80, h: 112, fs: 22 },
    md: { w: 130, h: 184, fs: 36 },
    lg: { w: 180, h: 254, fs: 52 },
    xl: { w: 230, h: 322, fs: 68 }
  };
  const s = sizes[size];
  return (
    <div style={{
      width: s.w,
      height: s.h,
      borderRadius: 14,
      background: 'linear-gradient(160deg, #FBF6E9 0%, #ECDFC0 100%)',
      boxShadow: '0 1px 0 rgba(255,255,255,0.6) inset, 0 30px 60px -15px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,0,0,0.1)',
      transform: `translate(${offset.x}px, ${offset.y}px) rotate(${tilt}deg)`,
      position: 'relative',
      color: isRed ? '#B0322B' : '#1A130A',
      padding: '14px 16px',
      fontFamily: 'var(--display)',
      opacity: dim ? 0.85 : 1,
      transition: 'transform 0.6s cubic-bezier(.2,.8,.2,1)'
    }}>
      <div style={{ fontSize: s.fs * 0.5, lineHeight: 1, fontWeight: 500 }}>{rank}</div>
      <div style={{ fontSize: s.fs * 0.45, lineHeight: 1, marginTop: 2 }}>{suit}</div>
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontSize: s.fs * 1.7,
        fontStyle: 'italic',
        opacity: 0.95
      }}>{suit}</div>
      <div style={{
        position: 'absolute',
        bottom: 14, right: 16,
        fontSize: s.fs * 0.5,
        lineHeight: 1,
        transform: 'rotate(180deg)',
        textAlign: 'right'
      }}>
        <div style={{ fontWeight: 500 }}>{rank}</div>
        <div style={{ fontSize: s.fs * 0.45, marginTop: 2 }}>{suit}</div>
      </div>
      <div style={{
        position: 'absolute',
        inset: 6,
        border: '1px solid rgba(0,0,0,0.06)',
        borderRadius: 10,
        pointerEvents: 'none'
      }} />
    </div>
  );
}

export function Chip({ value = 100, color = '#1F5C3E', size = 64 }) {
  return (
    <div style={{
      width: size, height: size,
      borderRadius: '50%',
      background: `radial-gradient(circle at 30% 30%, ${color}, #000)`,
      position: 'relative',
      boxShadow: '0 1px 0 rgba(255,255,255,0.2) inset, 0 12px 24px -8px rgba(0,0,0,0.6)',
      display: 'grid',
      placeItems: 'center',
      color: 'var(--ivory)',
      fontFamily: 'var(--display)',
      fontSize: size * 0.32,
      fontWeight: 500
    }}>
      <div style={{
        position: 'absolute',
        inset: size * 0.08,
        border: '2px dashed rgba(245,237,216,0.35)',
        borderRadius: '50%'
      }} />
      <div style={{
        position: 'absolute',
        inset: size * 0.16,
        border: '1px solid rgba(245,237,216,0.6)',
        borderRadius: '50%'
      }} />
      <span style={{ position: 'relative', zIndex: 2 }}>{value}</span>
    </div>
  );
}
