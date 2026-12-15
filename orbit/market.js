const minute = 60_000
const intervals = new Map([
  [1, '1m'], [3, '3m'], [5, '5m'], [15, '15m'], [30, '30m'], [60, '1h'],
  [120, '2h'], [240, '4h'], [360, '6h'], [480, '8h'], [720, '12h'],
  [1440, '1d'], [4320, '3d'], [10080, '1w'],
])

// Fictional starting quotes. Live feeds always build independent snapshots.
export const markets = [
  ['BTC', '비트코인', 2, 97426.32, 3.25, 98164.72, 93240.15, 28671.51],
  ['ETH', '이더리움', 2, 3485.61, 2.14, 3518.42, 3380.03, 528462.38],
  ['SOL', '솔라나', 2, 186.72, 5.43, 188.66, 175.01, 3515900.23],
  ['XRP', '리플', 4, 2.4167, -1.38, 2.5017, 2.3932, 198467057],
  ['BNB', '비앤비', 2, 682.34, 0.87, 689.12, 671.03, 151223.91],
  ['DOGE', '도지코인', 5, 0.26842, -2.63, 0.28212, 0.26564, 914302816],
  ['ADA', '에이다', 4, 0.8934, 1.62, 0.9096, 0.8671, 85812635],
  ['AVAX', '아발란체', 2, 36.48, 4.28, 36.83, 34.62, 1251886.65],
  ['LINK', '체인링크', 3, 22.573, -0.92, 23.042, 22.271, 3148090.43],
  ['DOT', '폴카닷', 3, 6.842, -1.87, 7.123, 6.729, 3650215.34],
  ['TRX', '트론', 4, 0.2436, 1.25, 0.2456, 0.2388, 274208314],
  ['SUI', '수이', 4, 4.0271, 6.12, 4.0831, 3.7392, 48478632],
  ['LTC', '라이트코인', 2, 118.83, 2.79, 119.42, 114.57, 708421.82],
].map(([symbol, name, digits, price, change, high, low, volume]) => ({
  symbol, name, digits, price, change, high, low, volume, quote: volume * (high + low) / 2,
}))

const names = JSON.stringify(markets.map(m => m.symbol + 'USDT'))
const endpoint = 'https://data-api.binance.vision/api/v3/'

async function get(path, params, signal) {
  const response = await fetch(endpoint + path + '?' + new URLSearchParams(params), {
    signal, cache: 'no-store', credentials: 'omit',
  })
  if (!response.ok) throw new Error(`시세를 불러오지 못했습니다 (HTTP ${response.status}).`)
  return response.json()
}

function number(value, min = -Infinity) {
  const n = Number(value)
  if (value == null || value === '' || !Number.isFinite(n) || n < min) {
    throw new Error('시세 데이터가 올바르지 않습니다.')
  }
  return n
}

const positive = value => number(value, Number.MIN_VALUE)
const level = ([price, qty]) => ({ price: positive(price), qty: positive(qty) })

function liveMarket(symbol, interval) {
  const pair = symbol + 'USDT'
  let candles = []
  let refreshed = 0
  return async signal => {
    const now = Date.now()
    const refresh = now - refreshed >= 20_000 ||
      now >= (candles.at(-1)?.time ?? 0) + interval * minute
    const [tickers, bars, depth, recent] = await Promise.all([
      get('ticker/24hr', { symbols: names }, signal),
      refresh && get('klines', { symbol: pair, interval: intervals.get(interval), limit: 360 }, signal),
      get('depth', { symbol: pair, limit: 100 }, signal),
      get('trades', { symbol: pair, limit: 40 }, signal),
    ])
    const quotes = markets.map(({ symbol, name, digits }) => {
      const item = tickers.find(t => t.symbol === symbol + 'USDT')
      if (!item) throw new Error('일부 종목의 시세가 없습니다.')
      return {
        symbol, name, digits, price: positive(item.lastPrice), change: number(item.priceChangePercent),
        high: positive(item.highPrice), low: positive(item.lowPrice),
        volume: number(item.volume, 0), quote: number(item.quoteVolume, 0),
      }
    })
    const asks = depth.asks.map(level)
    const bids = depth.bids.map(level)
    const trades = recent.map(t => ({
      time: positive(t.time), price: positive(t.price), qty: positive(t.qty),
      side: t.isBuyerMaker ? 'sell' : 'buy',
    })).reverse()
    if (refresh) {
      candles = bars.map(([time, open, high, low, close, volume]) => ({
        time: positive(time), open: positive(open), high: positive(high),
        low: positive(low), close: positive(close), volume: number(volume, 0),
      }))
      refreshed = now
    }
    if (candles.length < 2 || !trades.length || !asks.length || !bids.length ||
        asks[0].price <= bids[0].price || candles.some((c, i) =>
          c.high < Math.max(c.open, c.close) || c.low > Math.min(c.open, c.close) ||
          (i && c.time <= candles[i - 1].time))) {
      throw new Error('시세 데이터가 불완전합니다.')
    }
    const current = quotes.find(m => m.symbol === symbol)
    const last = candles.at(-1)
    const close = trades[0].price
    current.price = close
    current.high = Math.max(current.high, close)
    current.low = Math.min(current.low, close)
    candles = [...candles.slice(0, -1), {
      ...last, close, high: Math.max(last.high, close), low: Math.min(last.low, close),
    }]
    return { markets: quotes, candles, asks, bids, trades }
  }
}

const round = (n, digits) => Number(n.toFixed(digits))
const dayOpen = m => m.price / (1 + m.change / 100)
const samples = markets.map(m => ({ ...m }))
const sessions = new Map()

// Guide points are minutes before the latest trade and fractions of the day's range.
const guide = [
  [0, 0.85], [8, 0.83], [13, 0.85], [23, 0.79], [32, 0.81], [38, 0.78],
  [49, 0.79], [61, 0.75], [74, 0.77], [90, 0.74], [118, 0.7], [173, 0.84],
  [195, 0.79], [245, 0.98], [288, 0.86], [315, 0.91], [378, 0.62], [422, 0.65],
  [475, 0.51], [530, 0.64], [570, 0.61], [645, 0.79], [708, 0.71],
  [771, 0.43], [823, 0.49], [895, 0.25], [947, 0.32], [1078, 0.03],
  [1112, 0.1], [1151, 0.06], [1210, 0.26], [1260, 0.21], [1330, 0.38], [1440, 0.2],
]

// Generate one shared price path per market. Older history needs fewer samples.
function history(m, now) {
  let seed = m.symbol.split('').reduce((n, ch) => n * 31 + ch.charCodeAt(0), 1)
  const random = () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 2 ** 32)
  const data = []
  const range = m.high - m.low
  const up = m.change > 0
  const origin = Math.floor(now / minute)
  let noise = 0
  let index = 1
  let close = m.price
  for (let age = 0; age < 3628800;) {
    const step = age < 2880 ? 1 : age < 23040 ? 15 : age < 266400 ? 120 : 1440
    const start = Math.floor((origin - age) / step) * step
    age = origin - start + 1
    let open
    if (age <= 1440) {
      while (guide[index][0] < age) index++
      const [a, x] = guide[index - 1]
      const [b, y] = guide[index]
      noise = noise * 0.95 + (random() - 0.5) * 0.018
      const path = x + (y - x) * (age - a) / (b - a) + noise
      const trend = up ? m.low + range * path : m.high - range * path
      const weight = Math.min(1, age / 85, (1440 - age) / 110)
      const target = age < 720 ? m.price : dayOpen(m)
      open = trend * weight + target * (1 - weight)
    } else {
      open = close * Math.exp((random() - 0.513) * 0.0022 * Math.sqrt(step))
    }
    open = round(age <= 1440 ? Math.max(m.low, Math.min(open, m.high)) : open, m.digits)
    const wick = close * 0.00048 * Math.sqrt(step)
    let high = round(Math.max(open, close) + random() * wick, m.digits)
    let low = round(Math.min(open, close) - random() * wick, m.digits)
    if (age <= 1440) {
      high = age === (up ? 245 : 1078) ? m.high : Math.min(m.high, high)
      low = age === (up ? 1078 : 245) ? m.low : Math.max(m.low, low)
    }
    const volume = (m.volume * step / 1440) *
      (0.25 + Math.abs(open - close) / wick * 0.48 + random() ** 5 * 2)
    data.push({ time: start * minute, open, high, low, close, volume })
    close = open
  }
  return data.reverse()
}

function aggregate(data, interval) {
  const bars = []
  const step = interval * minute
  const offset = interval === 10080 ? 3 * 1440 * minute : 0 // Monday UTC
  for (let i = data.length - 1; i >= 0; i--) {
    const c = data[i]
    const time = Math.floor((c.time + offset) / step) * step - offset
    const bar = bars.at(-1)
    if (bar?.time !== time) {
      if (bars.length === 360) break
      bars.push({ ...c, time })
    } else {
      bar.open = c.open
      bar.high = Math.max(bar.high, c.high)
      bar.low = Math.min(bar.low, c.low)
      bar.volume += c.volume
    }
  }
  return bars.reverse()
}

function trade(m, time, price, side) {
  const qty = round((45 + Math.random() ** 4 * 12500) / price, 7)
  return { time, price, qty, side }
}

function tickSamples(now) {
  samples.forEach((m, i) => {
    const old = m.price
    const next = round(old * (1 + (Math.random() - 0.5) * 0.00032), m.digits)
    m.price = next
    m.change = (next / dayOpen(markets[i]) - 1) * 100
    m.high = Math.max(next, m.high)
    m.low = Math.min(next, m.low)
    const session = sessions.get(m.symbol)
    if (!session) return
    const t = trade(m, now, next, next > old || (next === old && Math.random() > 0.5) ? 'buy' : 'sell')
    m.volume += t.qty
    m.quote += t.qty * next
    session.trades.unshift(t)
    session.trades.length = 40
    const time = Math.floor(now / minute) * minute
    let bar = session.data.at(-1)
    if (time > bar.time) {
      bar = { time, open: old, high: old, low: old, close: old, volume: 0 }
      session.data.push(bar)
    }
    bar.high = Math.max(bar.high, next)
    bar.low = Math.min(bar.low, next)
    bar.close = next
    bar.volume += t.qty
  })
}

function sampleMarket(symbol, interval, first) {
  const now = Date.now()
  if (!first) tickSamples(now)
  const m = samples.find(m => m.symbol === symbol)
  const unit = 10 ** -m.digits
  if (!sessions.has(symbol)) {
    const data = history(m, now)
    const trades = Array.from({ length: 40 }, (_, i) => {
      const price = round(m.price * (1 + Math.sin(i * 4) * 0.00018), m.digits)
      return trade(m, now - i * 925, price, Math.random() > 0.5 ? 'buy' : 'sell')
    })
    sessions.set(symbol, { data, trades })
  }
  const { data, trades } = sessions.get(symbol)
  const book = sign => {
    const spacing = Math.max(1, Math.round(m.price * 0.000018 / unit))
    return Array.from({ length: 100 }, (_, i) => ({
      price: round(m.price + sign * (1 + i * spacing) * unit, m.digits),
      qty: round((250 + Math.random() ** 2.8 * 58000) / m.price, 6),
    }))
  }
  return {
    markets: samples.map(m => ({ ...m })), candles: aggregate(data, interval),
    asks: book(1), bids: book(-1), trades: trades.slice(),
  }
}

export function feed({ symbol, interval, source, update, error }) {
  const doc = globalThis.document
  const live = source === 'live'
  const request = liveMarket(symbol, interval)
  let active = true
  let first = true
  let timer, controller

  function pause() {
    clearTimeout(timer)
    controller?.abort()
    controller = null
  }
  function stop() {
    active = false
    pause()
    doc?.removeEventListener('visibilitychange', resume)
  }
  async function poll() {
    if (!active || doc?.hidden || controller) return
    const start = Date.now()
    const pending = new AbortController()
    controller = pending
    const timeout = live && setTimeout(() => pending.abort(), 9000)
    let snapshot
    try {
      if (!intervals.has(interval) || !markets.some(m => m.symbol === symbol)) {
        throw new Error('지원하지 않는 종목이나 시간 단위입니다.')
      }
      snapshot = live ? await request(pending.signal) : sampleMarket(symbol, interval, first)
    } catch (reason) {
      if (controller !== pending) return
      stop()
      error(reason)
      return
    } finally {
      if (timeout) clearTimeout(timeout)
    }
    if (controller !== pending) return
    controller = null
    first = false
    update(snapshot)
    if (active && !doc?.hidden) {
      timer = setTimeout(poll, Math.max(500, (live ? 4000 : 1600) - (Date.now() - start)))
    }
  }
  function resume() {
    pause()
    if (!doc.hidden) poll()
  }
  doc?.addEventListener('visibilitychange', resume)
  queueMicrotask(poll)
  return stop
}
