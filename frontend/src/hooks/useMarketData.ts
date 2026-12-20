import { useEffect, useState } from 'react'
import type { Company, MarketSnapshot, StreamConnection } from '../types'
import { emptySnapshot } from '../data/mockMarket'

const API_BASE = import.meta.env.VITE_CHIPTHRONE_API_URL ?? import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

const META: Record<string, Pick<Company, 'color' | 'logo'>> = {
  '005930': { color: 'blue', logo: '/logos/samsung.svg' },
  '000660': { color: 'red', logo: '/logos/skhynix.svg' },
}
const COLORS: Company['color'][] = ['blue', 'red', 'emerald', 'violet']

type BackendStock = {
  code: string
  name: string
  priceKrw: number
  priceUsd: number
  changePct: number
  sharesOutstanding: number
  marketCap: number
  nxtClose: number | null
  nxtCloseDate: string | null
  sessionCloseUsd: number | null
  sessionCloseDate: string | null
  market: Company['market']
  source: Company['source']
  status: Company['status']
}

type BackendSnapshot = {
  mode: MarketSnapshot['mode']
  at: string
  stocks: BackendStock[]
}

function toCompany(stock: BackendStock, index: number): Company {
  return {
    code: stock.code,
    name: stock.name,
    color: META[stock.code]?.color ?? COLORS[index % COLORS.length],
    logo: META[stock.code]?.logo ?? '',
    price: stock.priceKrw,
    priceUsd: stock.priceUsd,
    changePct: stock.changePct,
    nxtClose: stock.nxtClose,
    nxtCloseDate: stock.nxtCloseDate,
    sharesOutstanding: stock.sharesOutstanding,
    sessionCloseUsd: stock.sessionCloseUsd,
    sessionCloseDate: stock.sessionCloseDate,
    market: stock.market,
    source: stock.source,
    status: stock.status,
  }
}

export function useMarketData(symbols: string[]): { snapshot: MarketSnapshot; connection: StreamConnection } {
  const [snapshot, setSnapshot] = useState<MarketSnapshot>(emptySnapshot)
  const [connection, setConnection] = useState<StreamConnection>('connecting')
  const symbolKey = symbols.join(',')

  useEffect(() => {
    if (!symbolKey) return
    const selectedCodes = symbolKey.split(',')
    const es = new EventSource(`${API_BASE}/api/stream?symbols=${encodeURIComponent(symbolKey)}`)
    es.onopen = () => setConnection('connecting')
    es.onerror = () => setConnection('reconnecting')
    const onQuotes = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data) as BackendSnapshot
        setConnection('connected')
        setSnapshot((previous) => {
          const merged = new Map(previous.stocks.map((stock) => [stock.code, stock]))
          data.stocks.forEach((stock, index) => merged.set(stock.code, toCompany(stock, index)))
          return {
            mode: data.mode,
            at: data.at,
            stocks: selectedCodes.map((code) => merged.get(code)).filter((stock): stock is Company => !!stock),
          }
        })
      } catch {
        // 파싱 실패 시 직전 스냅샷 유지
      }
    }
    es.addEventListener('quotes', onQuotes as EventListener)
    return () => es.close()
  }, [symbolKey])

  return { snapshot, connection }
}
