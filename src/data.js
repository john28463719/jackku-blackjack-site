const DEFAULT_PRACTICE_URL = 'https://phpstack-1489995-5851239.cloudwaysapps.com/';

export const PRACTICE_MODULES = [
  {
    id: 'basic-strategy',
    number: '01',
    title: '基本策略訓練',
    titleEn: 'Basic Strategy',
    tagline: '把每一手都打到數學最佳解。',
    description: '從硬牌、軟牌到對子的完整決策矩陣訓練。系統依你犯錯的格子加權出題，直到 100% 準確率為止。',
    duration: '建議 15 分鐘 / 日',
    sessions: '120,400+ 練習場次',
    accuracy: '99.6%',
    tier: 'Free',
    color: '#C9A24C',
    iframeUrl: DEFAULT_PRACTICE_URL,
    metrics: [
      { label: '決策矩陣', value: '340 格' },
      { label: '出題模式', value: '加權重抽' },
      { label: '回合上限', value: '無限制' }
    ]
  },
  {
    id: 'card-counting',
    number: '02',
    title: '算牌練習',
    titleEn: 'Card Counting',
    tagline: 'Hi-Lo、KO、Omega II — 從 0 到一靴牌。',
    description: '單張、雙張、整靴速算分階段訓練，並記錄你每副牌的偏差秒數。支援多種計數系統並排比較。',
    duration: '建議 20 分鐘 / 日',
    sessions: '86,200+ 練習場次',
    accuracy: '97.1%',
    tier: 'Pro',
    color: '#E5C075',
    iframeUrl: DEFAULT_PRACTICE_URL,
    metrics: [
      { label: '計數系統', value: 'Hi-Lo / KO / Omega II' },
      { label: '速度區間', value: '14–60s / deck' },
      { label: '靴數', value: '1 / 2 / 6 / 8' }
    ]
  },
  {
    id: 'true-count',
    number: '03',
    title: '真實計數轉換',
    titleEn: 'True Count Drill',
    tagline: '剩多少副牌？除得快、下得準。',
    description: '在實戰節奏下練習 Running Count → True Count 的即時換算。內建發牌員干擾與時間壓力模式。',
    duration: '建議 10 分鐘 / 日',
    sessions: '54,900+ 練習場次',
    accuracy: '95.8%',
    tier: 'Pro',
    color: '#B58A36',
    iframeUrl: DEFAULT_PRACTICE_URL,
    metrics: [
      { label: '誤差容忍', value: '±0.25' },
      { label: '剩牌粒度', value: '0.25 / 0.5 / 1 副' },
      { label: '干擾項', value: '對話、籌碼、發牌' }
    ]
  },
  {
    id: 'deviations',
    number: '04',
    title: '偏差策略 (Index Plays)',
    titleEn: 'Deviations',
    tagline: 'Illustrious 18、Fab 4，全在指尖。',
    description: 'True Count 達到臨界值時，何時偏離基本策略？提供 Hi-Lo 標準索引與你自訂的個人化索引表。',
    duration: '建議 12 分鐘 / 日',
    sessions: '41,300+ 練習場次',
    accuracy: '93.4%',
    tier: 'Master',
    color: '#8C6E2E',
    iframeUrl: DEFAULT_PRACTICE_URL,
    metrics: [
      { label: '索引集', value: 'I18 / Fab4 / Custom' },
      { label: '臨界值', value: '−2 至 +6' },
      { label: '規則組合', value: 'S17/H17 · DAS · RSA' }
    ]
  },
  {
    id: 'live-sim',
    number: '05',
    title: '實戰模擬',
    titleEn: 'Live Table Sim',
    tagline: '六副牌、真人節奏、真實籌碼管理。',
    description: '完整模擬一場 6 副牌的賭桌。下注擴展、保險、投降、分牌全支援。會話結束附 EV 與 N0 分析報告。',
    duration: '建議 30 分鐘 / 場',
    sessions: '22,100+ 練習場次',
    accuracy: 'EV +1.2%',
    tier: 'Master',
    color: '#D44A41',
    iframeUrl: DEFAULT_PRACTICE_URL,
    metrics: [
      { label: '桌規', value: '可自訂 12 項' },
      { label: '下注擴展', value: '1–1×16 spread' },
      { label: '會話報告', value: 'EV · SD · N0' }
    ]
  }
];

export const TIERS = [
  {
    id: 'free',
    name: 'Free',
    nameEn: 'Apprentice',
    price: 0,
    priceLabel: 'NT$ 0',
    period: '永久免費',
    tagline: '從基本策略起步。',
    features: [
      '基本策略訓練（完整 340 格矩陣）',
      '單機練習紀錄保存 7 日',
      '社群論壇唯讀權限',
      '每日 200 手練習上限'
    ],
    cta: '免費開始',
    accent: false
  },
  {
    id: 'pro',
    name: 'Pro',
    nameEn: 'Sharp',
    price: 280,
    priceLabel: 'NT$ 280',
    period: '/ 月',
    tagline: '進入算牌的世界。',
    features: [
      '解鎖 Hi-Lo / KO / Omega II 算牌訓練',
      '真實計數轉換訓練（含干擾模式）',
      '練習紀錄永久保存與雲端同步',
      '每週個人化錯題回顧報告',
      '無練習手數上限'
    ],
    cta: '升級 Pro',
    accent: true,
    badge: '最受歡迎'
  },
  {
    id: 'master',
    name: 'Master',
    nameEn: 'High Roller',
    price: 680,
    priceLabel: 'NT$ 680',
    period: '/ 月',
    tagline: '為職業級而設。',
    features: [
      '所有 Pro 功能',
      '偏差策略 Index Plays 訓練',
      '實戰模擬桌（完整 EV / N0 分析）',
      '個人化索引表編輯器',
      '一對一線上戰績複盤（每月 2 次）',
      '私密 Master 社群與工作坊'
    ],
    cta: '加入 Master',
    accent: false
  }
];

export const SUITS = ['♠', '♥', '♦', '♣'];
