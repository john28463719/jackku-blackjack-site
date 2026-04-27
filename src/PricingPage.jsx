import { useState } from 'react';
import { JKRouter } from './router.js';
import { TIERS } from './data.js';
import { useMediaQuery, MOBILE_QUERY } from './useMediaQuery.js';

export function PricingPage() {
  const [period, setPeriod] = useState('monthly');
  const isMobile = useMediaQuery(MOBILE_QUERY);

  return (
    <main className="page">
      <section style={{ padding: '80px 0 60px' }}>
        <div className="container">
          <div className="gold-rule" style={{ marginBottom: 32 }}>
            <span className="mono" style={{ letterSpacing: '0.2em', textTransform: 'uppercase' }}>Membership</span>
          </div>
          <div style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto' }}>
            <h1 className="display-lg" style={{ margin: 0 }}>
              選一桌<span className="display-italic" style={{ color: 'var(--gold)' }}> </span>合適你的<span className="display-italic" style={{ color: 'var(--gold)' }}> </span>賭注。
            </h1>
            <p className="body-lg" style={{ marginTop: 24 }}>
              三個級別、零隱藏費用、隨時取消。所有方案都包含基本策略訓練永久免費。
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 48 }}>
            <div style={{ display: 'inline-flex', padding: 4, border: '1px solid var(--line)', borderRadius: 999, background: 'var(--bg-card)' }}>
              {[
                { id: 'monthly', l: '月繳' },
                { id: 'yearly', l: '年繳 · 省 20%' }
              ].map(p => (
                <button
                  key={p.id}
                  onClick={() => setPeriod(p.id)}
                  className="btn btn-sm"
                  style={{
                    background: period === p.id ? 'linear-gradient(180deg, var(--gold-bright), var(--gold))' : 'transparent',
                    color: period === p.id ? '#1A130A' : 'var(--ivory-soft)',
                    border: 'none'
                  }}
                >{p.l}</button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: isMobile ? '24px 0 48px' : '40px 0 80px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: isMobile ? 20 : 24, alignItems: 'stretch' }}>
            {TIERS.map(t => <TierCard key={t.id} t={t} period={period} isMobile={isMobile} />)}
          </div>
        </div>
      </section>

      <section style={{ padding: isMobile ? '32px 0 64px' : '60px 0 120px', borderTop: '1px solid var(--line-muted)' }}>
        <div className="container">
          <h2 className="display-lg" style={{ textAlign: 'center', margin: isMobile ? '20px 0 28px' : '40px 0 60px' }}>
            完整<span className="display-italic" style={{ color: 'var(--gold)' }}>對照</span>
          </h2>
          <div className={isMobile ? 'scroll-x' : ''}>
            <ComparisonTable />
          </div>
        </div>
      </section>

      <section style={{ padding: '40px 0 120px' }}>
        <div className="container-narrow">
          <div className="gold-rule" style={{ marginBottom: 40 }}>
            <span className="mono" style={{ letterSpacing: '0.2em', textTransform: 'uppercase' }}>FAQ</span>
          </div>
          <FAQ />
        </div>
      </section>
    </main>
  );
}

function TierCard({ t, period, isMobile }) {
  const yearly = period === 'yearly';
  const displayPrice = t.price === 0 ? 0 : yearly ? Math.round(t.price * 0.8) : t.price;
  return (
    <div style={{
      position: 'relative',
      padding: isMobile ? 28 : 40,
      background: t.accent ? 'linear-gradient(180deg, rgba(201,162,76,0.08), rgba(201,162,76,0.02))' : 'var(--bg-card)',
      border: '1px solid ' + (t.accent ? 'var(--gold)' : 'var(--line-muted)'),
      borderRadius: 'var(--r-lg)',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: t.accent ? 'var(--shadow-gold)' : 'none'
    }}>
      {t.badge && (
        <div style={{
          position: 'absolute',
          top: -12, left: '50%',
          transform: 'translateX(-50%)',
          background: 'linear-gradient(180deg, var(--gold-bright), var(--gold))',
          color: '#1A130A',
          fontFamily: 'var(--mono)',
          fontSize: 10,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          padding: '6px 16px',
          borderRadius: 999,
          fontWeight: 600
        }}>{t.badge}</div>
      )}

      <div className="mono" style={{ color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 12 }}>
        {t.nameEn}
      </div>
      <div className="display-md" style={{ fontSize: 40, marginBottom: 8 }}>{t.name}</div>
      <p className="body-sm" style={{ marginBottom: 32, fontStyle: 'italic', fontFamily: 'var(--display)', fontSize: 18 }}>{t.tagline}</p>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
        <span className="display-lg" style={{ fontSize: 56 }}>NT$ {displayPrice}</span>
        <span className="body-sm">{t.price === 0 ? t.period : (yearly ? '/ 月 (年繳)' : t.period)}</span>
      </div>
      {yearly && t.price > 0 && (
        <div className="mono" style={{ color: 'var(--gold)', fontSize: 11, marginBottom: 24 }}>
          年繳 NT$ {Math.round(t.price * 0.8 * 12)} · 省 NT$ {Math.round(t.price * 12 - t.price * 0.8 * 12)}
        </div>
      )}

      <button className={"btn " + (t.accent ? 'btn-gold' : 'btn-ghost') + " btn-lg"} style={{ marginTop: 24, marginBottom: 32, justifyContent: 'center' }} onClick={() => JKRouter.go('signup')}>
        {t.cta}
        <span className="btn-arrow"></span>
      </button>

      <div style={{ borderTop: '1px solid var(--line-muted)', paddingTop: 24, flex: 1 }}>
        <div className="mono" style={{ color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.16em', fontSize: 10, marginBottom: 16 }}>包含</div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {t.features.map((f, i) => (
            <li key={i} className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--gold)', fontFamily: 'var(--display)', fontSize: 16, marginTop: 1 }}>♦</span>
              <span className="body-sm" style={{ color: 'var(--ivory-soft)' }}>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ComparisonTable() {
  const rows = [
    { feature: '基本策略訓練', free: true, pro: true, master: true },
    { feature: '練習紀錄保存', free: '7 日', pro: '永久', master: '永久' },
    { feature: '每日練習手數', free: '200', pro: '無限', master: '無限' },
    { feature: 'Hi-Lo 算牌訓練', free: false, pro: true, master: true },
    { feature: 'KO / Omega II 算牌', free: false, pro: true, master: true },
    { feature: '真實計數轉換', free: false, pro: true, master: true },
    { feature: '個人化錯題回顧', free: false, pro: '每週', master: '每日' },
    { feature: '偏差索引 (I18 / Fab4)', free: false, pro: false, master: true },
    { feature: '實戰模擬桌', free: false, pro: false, master: true },
    { feature: 'EV / N0 會話分析', free: false, pro: false, master: true },
    { feature: '個人化索引表編輯器', free: false, pro: false, master: true },
    { feature: '線上戰績複盤', free: false, pro: false, master: '2 次/月' },
    { feature: 'Master 私密社群', free: false, pro: false, master: true }
  ];

  const cell = (v) => {
    if (v === true) return <span style={{ color: 'var(--gold)', fontFamily: 'var(--display)', fontSize: 22 }}>♦</span>;
    if (v === false) return <span style={{ color: 'var(--muted-2)' }}>—</span>;
    return <span className="mono" style={{ color: 'var(--ivory-soft)' }}>{v}</span>;
  };

  return (
    <div style={{ border: '1px solid var(--line-muted)', borderRadius: 'var(--r-lg)', overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '20px 32px', background: 'var(--bg-card)', borderBottom: '1px solid var(--line-muted)' }}>
        <div className="mono" style={{ color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.16em', fontSize: 11 }}>功能</div>
        {['Free', 'Pro', 'Master'].map(c => (
          <div key={c} className="display-md" style={{ fontSize: 18, color: c === 'Pro' ? 'var(--gold)' : 'var(--ivory)' }}>{c}</div>
        ))}
      </div>
      {rows.map((r, i) => (
        <div key={i} style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          padding: '18px 32px',
          borderBottom: i < rows.length - 1 ? '1px solid var(--line-muted)' : 'none',
          alignItems: 'center'
        }}>
          <div className="body-sm" style={{ color: 'var(--ivory)' }}>{r.feature}</div>
          <div>{cell(r.free)}</div>
          <div>{cell(r.pro)}</div>
          <div>{cell(r.master)}</div>
        </div>
      ))}
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  const items = [
    { q: '免費方案有期限嗎？', a: 'Apprentice 免費方案永久免費，沒有試用期限制。每日 200 手練習額度足以讓你完整體驗基本策略訓練的核心功能。' },
    { q: '可以隨時取消訂閱嗎？', a: '隨時可以。取消後當期使用權保留至期末，不會自動續扣。年繳方案在前 14 日內可申請全額退款。' },
    { q: 'Pro 與 Master 的主要差別？', a: 'Pro 涵蓋算牌訓練的完整流程；Master 額外解鎖偏差索引（Index Plays）、實戰模擬桌、EV/N0 會話分析，以及個人化索引表編輯器。簡言之，Pro 是上桌前的訓練營，Master 是上桌後的實戰工具。' },
    { q: '支援哪些付款方式？', a: '台幣信用卡、Apple Pay、LINE Pay、街口支付。年繳可使用銀行轉帳並開立統編發票。' },
    { q: '練習紀錄會同步到手機嗎？', a: '會。Pro 與 Master 訂戶的練習紀錄即時雲端同步，桌機與手機進度共用。Free 方案僅本機保存 7 日。' },
    { q: '有企業或團體方案嗎？', a: '有。5 席以上提供 Team 方案，含集中帳務、進度儀表板與教練後台。請點選頁尾「企業方案」聯繫。' }
  ];
  return (
    <div>
      {items.map((item, i) => (
        <div key={i} style={{ borderTop: '1px solid var(--line-muted)', borderBottom: i === items.length - 1 ? '1px solid var(--line-muted)' : 'none' }}>
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            style={{
              width: '100%',
              padding: '24px 0',
              background: 'none',
              border: 'none',
              color: 'var(--ivory)',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: 'var(--display)',
              fontSize: 22,
              textAlign: 'left'
            }}
          >
            <span>{item.q}</span>
            <span style={{ color: 'var(--gold)', fontStyle: 'italic', transform: open === i ? 'rotate(45deg)' : 'none', transition: 'transform 0.3s' }}>+</span>
          </button>
          {open === i && (
            <div style={{ paddingBottom: 24 }}>
              <p className="body" style={{ margin: 0, maxWidth: 720 }}>{item.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
