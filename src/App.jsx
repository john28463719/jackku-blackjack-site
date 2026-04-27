import { useState, useEffect } from 'react';
import { JKRouter } from './router.js';
import { BrandMark, NavBar, Footer } from './components.jsx';
import {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRadio,
  TweakButton,
} from './tweaks-panel.jsx';
import { HomePage } from './HomePage.jsx';
import { PracticePage } from './PracticePage.jsx';
import { PracticeDetailPage } from './PracticeDetailPage.jsx';
import { PricingPage } from './PricingPage.jsx';
import { AuthPage } from './AuthPage.jsx';

const TWEAK_DEFAULTS = { theme: 'dark' };

export default function App() {
  const [route, setRoute] = useState(JKRouter.current());
  const [param, setParam] = useState(JKRouter.param());
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    const handler = () => {
      setRoute(JKRouter.current());
      setParam(JKRouter.param());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', tweaks.theme);
  }, [tweaks.theme]);

  const r = route === 'about' ? 'home' : route;

  let page;
  switch (r) {
    case 'practice':
      page = param ? <PracticeDetailPage moduleId={param} /> : <PracticePage />;
      break;
    case 'pricing':
      page = <PricingPage />;
      break;
    case 'login':
      page = <AuthPage mode="login" />;
      break;
    case 'signup':
      page = <AuthPage mode="signup" />;
      break;
    default:
      page = <HomePage />;
  }

  const showNav = !['login', 'signup'].includes(r);

  return (
    <>
      {showNav && <NavBar current={r === 'home' ? 'home' : r} />}
      {!showNav && (
        <header className="nav">
          <div className="nav-inner">
            <BrandMark />
            <button className="btn btn-text" onClick={() => JKRouter.go('home')}>← 回到首頁</button>
          </div>
        </header>
      )}

      <div key={route + (param || '')}>{page}</div>

      {showNav && <Footer />}

      <TweaksPanel title="Tweaks">
        <TweakSection label="外觀">
          <TweakRadio
            label="主題"
            value={tweaks.theme}
            onChange={(v) => setTweak('theme', v)}
            options={[
              { value: 'dark', label: '深色 · 賭場' },
              { value: 'light', label: '淺色 · 象牙' }
            ]}
          />
        </TweakSection>
        <TweakSection label="導航 / 跳轉">
          <TweakButton onClick={() => JKRouter.go('home')}>首頁</TweakButton>
          <TweakButton onClick={() => JKRouter.go('practice')}>練習列表</TweakButton>
          <TweakButton onClick={() => { location.hash = '#/practice/basic-strategy'; }}>單一練習介面</TweakButton>
          <TweakButton onClick={() => JKRouter.go('pricing')}>訂閱方案</TweakButton>
          <TweakButton onClick={() => JKRouter.go('login')}>登入</TweakButton>
          <TweakButton onClick={() => JKRouter.go('signup')}>註冊</TweakButton>
        </TweakSection>
      </TweaksPanel>
    </>
  );
}
