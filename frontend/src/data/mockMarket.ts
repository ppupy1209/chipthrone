import type { Company, MarketSnapshot, SupportedAsset } from '../types'

export const fallbackAssets: SupportedAsset[] = [
  { code: '005930', name: '삼성전자', market: 'KRX' },
  { code: '000660', name: 'SK하이닉스', market: 'KRX' },
  { code: 'SNDK', name: '샌디스크', market: 'US' },
  { code: 'MU', name: '마이크론', market: 'US' },
  { code: 'AVGO', name: '브로드컴', market: 'US' },
  { code: 'AMD', name: 'AMD', market: 'US' },
  { code: 'ASML', name: 'ASML', market: 'US' },
  { code: 'AAPL', name: '애플', market: 'US' },
  { code: 'MSFT', name: '마이크로소프트', market: 'US' },
  { code: 'GOOGL', name: '알파벳', market: 'US' },
  { code: 'AMZN', name: '아마존', market: 'US' },
  { code: 'NVDA', name: '엔비디아', market: 'US' },
  { code: 'META', name: '메타', market: 'US' },
  { code: 'TSLA', name: '테슬라', market: 'US' },
  { code: 'TSM', name: 'TSMC ADR', market: 'US' },
  { code: 'SKHY', name: 'SK하이닉스 ADR', market: 'US' },
]

// 첫 SSE 응답 전 상태. 예전 가격을 목업으로 보여 주면 실제 시세처럼 읽히므로 비워 둔다.
export const emptySnapshot: MarketSnapshot = {
  mode: 'ESTIMATE',
  at: '',
  stocks: [],
}

// UI-only examples. Never merge these into the server snapshot or timestamp them.
const demoCommon = {
  changePct: 0, nxtClose: null, nxtCloseDate: null, sessionCloseUsd: null,
  sessionCloseDate: null, market: 'KRX', source: 'HYPERLIQUID', status: 'ESTIMATE',
} as const

export const demoKrxCompanies: Company[] = [
  {
    ...demoCommon, code: '005930', name: '삼성전자', color: 'blue', logo: '/logos/samsung.svg',
    price: 180_000, priceUsd: 120, sharesOutstanding: 5_800_000_000,
  },
  {
    ...demoCommon, code: '000660', name: 'SK하이닉스', color: 'red', logo: '/logos/skhynix.svg',
    price: 1_200_000, priceUsd: 800, sharesOutstanding: 730_000_000,
  },
]
