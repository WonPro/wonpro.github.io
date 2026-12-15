const periods = [7, 25, 99]
const clamp = (n, min, max) => Math.min(max, Math.max(min, n))
const pad = n => String(n).padStart(2, '0')
const minute = 60_000
const kst = 540 * minute

function timestamp(time, daily, full = false) {
  const d = new Date(time + kst)
  const date = pad(d.getUTCMonth() + 1) + '/' + pad(d.getUTCDate())
  const hour = pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes())
  if (daily) return full ? d.getUTCFullYear() + '/' + date : date
  if (full) return date + ' ' + hour
  return hour === '00:00' ? date : hour
}

function priceStep(range, digits, count) {
  const unit = 10 ** Math.floor(Math.log10(range / count))
  const scale = [1, 2, 2.5, 5, 10].find(n => n * unit >= range / count)
  return Math.max(10 ** -digits, (scale || 10) * unit)
}

function movingAverages(candles) {
  return periods.map(period => {
    let sum = 0
    return candles.map(({ close }, i) => {
      sum += close
      if (i >= period) sum -= candles[i - period].close
      return i < period - 1 ? null : sum / period
    })
  })
}

const compactNumber = new Intl.NumberFormat('en-US', {
  notation: 'compact', maximumFractionDigits: 2,
})

export function createChart(canvas, onHover = () => {}) {
  const ctx = canvas.getContext('2d')
  const parent = canvas.parentElement
  let candles = [], avgs = [], opts = {}, formatPrice
  let width = 0, height = 0, dpr = 1
  let magnification = 1, offset = 0, layout = null
  let cursor, drag, frame

  Object.assign(canvas.style, {
    display: 'block', width: '100%', height: '100%',
    touchAction: 'pan-y pinch-zoom', cursor: 'crosshair',
  })
  canvas.tabIndex = 0

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw)
  }

  function resize() {
    const rect = canvas.getBoundingClientRect()
    width = rect.width
    height = rect.height
    dpr = window.devicePixelRatio || 1
    if (canvas.width !== Math.round(width * dpr)) canvas.width = Math.round(width * dpr)
    if (canvas.height !== Math.round(height * dpr)) canvas.height = Math.round(height * dpr)
    schedule()
  }

  function update(data, options) {
    if (opts.symbol !== options.symbol || opts.interval !== options.interval) {
      reset()
      canvas.setAttribute('aria-label', options.symbol + ' ' + options.interval +
        '분 가격 차트. 좌우 방향키로 이동, 더하기와 빼기 키로 확대와 축소, Home 키로 초기화')
    } else if (offset && layout) {
      // Keep the same historical bar in view when a new candle opens.
      const last = data.findIndex(c => c.time === layout.lastTime)
      if (last >= 0) offset = data.length - 1 - last
    }
    if (!formatPrice || opts.digits !== options.digits) {
      formatPrice = new Intl.NumberFormat('en-US', {
        minimumFractionDigits: options.digits, maximumFractionDigits: options.digits,
      }).format
    }
    candles = data
    opts = { ...options }
    avgs = movingAverages(data)
    schedule()
  }

  function viewport() {
    const count = Math.min(candles.length, Math.max(12, Math.round(layout.base / magnification)))
    const step = (layout.right - layout.left) / (count + layout.space)
    return { count, step }
  }

  function reset() {
    magnification = 1
    offset = 0
    drag = cursor = null
    canvas.style.cursor = 'crosshair'
    schedule()
  }

  function zoom(factor, anchor) {
    if (!layout || !candles.length || !(factor > 0)) return
    const prev = viewport()
    magnification = clamp(magnification * factor, Math.min(1, layout.base / candles.length), 4)
    const next = viewport()
    // Anchor wheel zoom at the pointer. Toolbar zoom keeps the last bar fixed.
    if (anchor != null) {
      const x = Math.max(0, anchor - layout.left)
      offset += prev.count - next.count + Math.round(x / next.step - x / prev.step)
    }
    offset = clamp(offset, 0, candles.length - next.count)
    schedule()
  }

  function draw() {
    frame = null
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, width, height)
    if (!candles.length || width < 120 || height < 100) return

    const light = opts.theme === 'light'
    const small = width < 500
    const bull = light ? '#009b75' : '#12c99b'
    const bear = light ? '#de3855' : '#f55370'
    const grid = light ? '#e9ecf1' : '#252c37'
    const muted = light ? '#677385' : '#919db1'
    const ink = light ? '#28354a' : '#c5cfdd'
    const cross = light ? '#536174' : '#657186'
    const maColors = light ? ['#d89911', '#ca4296', '#8150dc'] : ['#f0ba40', '#e66fbe', '#9671ff']
    const isLine = opts.mode === 'line'
    const daily = opts.interval >= 1440
    const current = candles.at(-1)
    const color = c => c.close >= c.open ? bull : bear
    const font = (small ? '10' : '11') + 'px Arial, sans-serif'
    ctx.font = font
    ctx.textBaseline = 'middle'
    ctx.lineJoin = 'round'
    const axis = Math.ceil(Math.max(small ? 58 : 70, ctx.measureText(formatPrice(current.close)).width + 16))
    const left = 5, right = width - axis
    const bottom = height - 24
    const showVolume = opts.volume && height >= 180
    const priceBottom = showVolume ? bottom - clamp(Math.round(bottom * .225), 48, 110) : bottom
    const volTop = priceBottom + 16

    layout = { base: Math.max(20, Math.round((right - left) / (small ? 6.75 : 7.85))), left, right, space: small ? 2 : 4 }
    const { count, step } = viewport()
    offset = clamp(offset, 0, candles.length - count)
    const end = candles.length - offset
    const first = end - count
    layout.lastTime = candles[end - 1].time
    const x = i => left + (i - first + .5) * step
    const low = c => isLine ? c.close : c.low
    const high = c => isLine ? c.close : c.high
    let highAt = first, lowAt = first, maxVol = 0
    for (let i = first; i < end; i++) {
      if (high(candles[i]) > high(candles[highAt])) highAt = i
      if (low(candles[i]) < low(candles[lowAt])) lowAt = i
      maxVol = Math.max(maxVol, candles[i].volume)
    }
    const peak = high(candles[highAt]), trough = low(candles[lowAt])
    const span = Math.max(peak - trough, 5 * 10 ** -opts.digits)
    const padding = span * clamp(24 / (priceBottom - 48), .075, .3)
    const topPrice = (peak + trough + span) / 2 + padding
    const range = span + 2 * padding
    const y = p => (topPrice - p) / range * priceBottom
    const latestY = y(current.close)
    const volY = v => bottom - v / (maxVol || 1) * (bottom - volTop - 3)
    const active = cursor && cursor.x >= 0 && cursor.x < right && cursor.y >= 0 && cursor.y < bottom
    const hovered = active ? clamp(first + Math.floor((cursor.x - left) / step), first, end - 1) : candles.length - 1
    const focus = candles[hovered]
    const cursorTime = active ? timestamp(focus.time, daily, true) : ''
    const cursorTimeWidth = Math.ceil(ctx.measureText(cursorTime).width) + 14
    const cursorTimeX = clamp(x(hovered) - cursorTimeWidth / 2, 0, width - cursorTimeWidth)
    const nearCursor = (py, distance = 17) => active && Math.abs(py - cursor.y) < distance
    onHover(active ? focus : null, avgs.map(values => values[hovered]))

    const snap = n => (Math.round(n * dpr - .5) + .5) / dpr
    function line(x1, y1, x2, y2, stroke, lineWidth = 1 / dpr) {
      ctx.beginPath()
      ctx.moveTo(snap(x1), snap(y1))
      ctx.lineTo(snap(x2), snap(y2))
      ctx.strokeStyle = stroke
      ctx.lineWidth = lineWidth
      ctx.stroke()
    }
    function text(value, tx, ty, fill, align = 'left') {
      ctx.textAlign = align
      ctx.fillStyle = fill
      ctx.fillText(value, Math.round(tx), Math.round(ty))
    }
    function tag(label, ty, fill, fg = '#fff') {
      const cy = clamp(ty, 10, bottom - 10)
      ctx.fillStyle = fill
      ctx.fillRect(right, Math.round(cy - 10), axis, 20)
      text(label, right + axis / 2, cy, fg, 'center')
    }

    // Use market time boundaries for the vertical grid, even while panning.
    const target = (small ? 62 : 80) / step * opts.interval
    const tick = [1, 2, 3, 5, 10, 15, 30, 60, 120, 180, 240, 360, 480, 720,
      1440, 2880, 4320, 7200, 10080, 20160, 43200, 86400, 172800, 259200, 525600]
      .find(n => n >= target && n >= opts.interval) || Math.ceil(target)
    let prevX = -50
    for (let i = first; i < end; i++) {
      const time = candles[i].time
      if ((time + kst) % (tick * minute) >= opts.interval * minute || x(i) < 18 || x(i) - prevX < 44) continue
      prevX = x(i)
      line(x(i), 0, x(i), bottom, grid)
      if (!active || x(i) < cursorTimeX - 15 || x(i) > cursorTimeX + cursorTimeWidth + 15) {
        text(timestamp(time, daily), x(i), bottom + 12, muted, 'center')
      }
    }
    const increment = priceStep(range, opts.digits, Math.max(2, priceBottom / 39))
    for (let p = Math.floor(topPrice / increment) * increment; p > topPrice - range; p -= increment) {
      const py = y(p)
      if (py < 8 || py > priceBottom - 7 || p < 0) continue
      line(0, py, right, py, grid)
      if (Math.abs(py - latestY) > 17 && !nearCursor(py)) text(formatPrice(p), right + 7, py, muted)
    }
    line(right, 0, right, bottom, grid)
    line(0, bottom, width, bottom, grid)
    const barWidth = Math.max(1, Math.floor(step * .76 * dpr) / dpr)
    if (showVolume) {
      line(0, priceBottom, width, priceBottom, grid)
      text('Vol (' + opts.symbol + ')', 9, priceBottom + 11, muted)
      text(compactNumber.format(focus.volume), 14 + ctx.measureText('Vol (' + opts.symbol + ')').width, priceBottom + 11, color(focus))
      if (!nearCursor(volTop + 3)) text(compactNumber.format(maxVol), right + 7, volTop + 3, muted)
      if (bottom - volTop > 42) {
        line(0, volY(maxVol / 2), right, volY(maxVol / 2), grid)
        if (!nearCursor(volY(maxVol / 2))) text(compactNumber.format(maxVol / 2), right + 7, volY(maxVol / 2), muted)
      }
      ctx.globalAlpha = .6
      for (let i = first; i < end; i++) {
        const top = volY(candles[i].volume)
        ctx.fillStyle = color(candles[i])
        ctx.fillRect(Math.round((x(i) - barWidth / 2) * dpr) / dpr, top, barWidth, bottom - top)
      }
      ctx.globalAlpha = 1
    }

    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, right, priceBottom)
    ctx.clip()
    function series(values, stroke, weight) {
      ctx.beginPath()
      for (let i = first; i < end; i++) {
        if (values[i] != null) ctx.lineTo(x(i), y(values[i]))
      }
      ctx.strokeStyle = stroke
      ctx.lineWidth = weight
      ctx.stroke()
    }
    if (isLine) {
      const trend = candles[end - 1].close >= candles[first].close ? bull : bear
      series(candles.map(c => c.close), trend, 1.8)
      const gradient = ctx.createLinearGradient(0, 0, 0, priceBottom)
      gradient.addColorStop(0, trend + '45')
      gradient.addColorStop(1, trend + '02')
      ctx.lineTo(x(end - 1), priceBottom)
      ctx.lineTo(x(first), priceBottom)
      ctx.fillStyle = gradient
      ctx.fill()
    } else {
      for (let i = first; i < end; i++) {
        const c = candles[i]
        line(x(i), y(c.high), x(i), y(c.low), color(c), 1)
        ctx.fillStyle = color(c)
        const start = Math.round((x(i) - barWidth / 2) * dpr) / dpr
        const open = Math.round(y(c.open) * dpr) / dpr
        const close = Math.round(y(c.close) * dpr) / dpr
        ctx.fillRect(start, Math.min(open, close), barWidth, Math.max(1, Math.abs(open - close)))
      }
    }
    if (opts.ma) avgs.forEach((values, i) => series(values, maColors[i], 1.15))
    ctx.restore()

    if (latestY >= 0 && latestY < priceBottom) {
      ctx.setLineDash([3, 3])
      line(0, latestY, right, latestY, color(current), .85)
      ctx.setLineDash([])
      if (!nearCursor(latestY, 20)) tag(formatPrice(current.close), latestY, color(current), light ? '#fff' : '#10151d')
    }
    function extreme(index, price, direction) {
      const px = x(index)
      const py = y(price)
      const label = formatPrice(price)
      const side = px + ctx.measureText(label).width + 28 > right ? -1 : 1
      const ty = clamp(py + 10 * direction, 7, priceBottom - 7)
      line(px, py + 2 * direction, px, ty, ink)
      line(px, ty, px + 13 * side, ty, ink)
      text(label, px + 17 * side, ty, ink, side > 0 ? 'left' : 'right')
    }
    if (trough !== peak && right > 140) {
      extreme(highAt, peak, -1)
      extreme(lowAt, trough, 1)
    }
    if (active) {
      const px = x(hovered), py = cursor.y
      ctx.setLineDash([4, 4])
      line(px, 0, px, bottom, muted, .9)
      line(0, py, right, py, muted, .9)
      ctx.setLineDash([])
      if (py <= priceBottom) tag(formatPrice(topPrice - py / priceBottom * range), py, cross)
      else if (py > volTop + 3) tag(compactNumber.format((bottom - py) * maxVol / (bottom - volTop - 3)), py, cross)
      ctx.fillStyle = cross
      ctx.fillRect(cursorTimeX, bottom, cursorTimeWidth, 22)
      text(cursorTime, cursorTimeX + cursorTimeWidth / 2, bottom + 11, '#fff', 'center')
    }
  }

  function move(event) {
    const rect = canvas.getBoundingClientRect()
    cursor = { x: event.clientX - rect.left, y: event.clientY - rect.top }
    if (drag && layout) {
      const { step, count } = viewport()
      offset = clamp(drag.offset + Math.round((cursor.x - drag.x) / step), 0, candles.length - count)
    }
    schedule()
  }

  function release(event) {
    drag = null
    if (event.type !== 'pointerup' || event.pointerType !== 'mouse') cursor = null
    canvas.style.cursor = 'crosshair'
    schedule()
  }

  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return
    canvas.setPointerCapture(event.pointerId)
    move(event)
    drag = { x: cursor.x, offset }
    canvas.style.cursor = 'grabbing'
  })
  canvas.addEventListener('pointermove', event => { if (event.isPrimary) move(event) })
  canvas.addEventListener('pointerup', release)
  canvas.addEventListener('pointercancel', release)
  canvas.addEventListener('pointerleave', event => { if (!drag) release(event) })
  canvas.addEventListener('wheel', event => {
    if (event.ctrlKey || event.metaKey || !event.deltaY) return
    event.preventDefault()
    zoom(event.deltaY < 0 ? 1.15 : 1 / 1.15, event.clientX - canvas.getBoundingClientRect().left)
  }, { passive: false })
  canvas.addEventListener('dblclick', reset)
  canvas.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey) return
    if (event.key === 'Home') reset()
    else if (['+', '='].includes(event.key)) zoom(1.2)
    else if (event.key === '-') zoom(1 / 1.2)
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      offset += event.key === 'ArrowLeft' ? 5 : -5
      schedule()
    } else return
    event.preventDefault()
  })
  new ResizeObserver(resize).observe(parent)
  window.addEventListener('resize', resize)
  resize()
  return { update, zoom, reset, resize }
}

export function drawDepth(canvas, asks, bids, digits, theme) {
  const width = canvas.clientWidth, height = canvas.clientHeight
  if (!width || !height) return
  const dpr = window.devicePixelRatio || 1
  if (canvas.width !== Math.round(width * dpr)) canvas.width = Math.round(width * dpr)
  if (canvas.height !== Math.round(height * dpr)) canvas.height = Math.round(height * dpr)
  const ctx = canvas.getContext('2d')
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, width, height)
  if (!asks.length || !bids.length || width < 140 || height < 90) return

  const light = theme === 'light'
  const bidColor = light ? '#009b75' : '#12c99b'
  const askColor = light ? '#de3855' : '#f55370'
  const ink = light ? '#28354a' : '#c5cfdd'
  const muted = light ? '#677385' : '#919db1'
  const grid = light ? '#e9ecf1' : '#252c37'
  const price = new Intl.NumberFormat('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }).format
  const quantity = new Intl.NumberFormat('en-US', { notation: 'compact', maximumSignificantDigits: 4 }).format
  const total = rows => rows.reduce((sum, row) => sum + row.qty, 0)
  const peak = Math.max(total(asks), total(bids))
  if (!peak) return

  ctx.font = (width < 500 ? '10' : '11') + 'px Arial, sans-serif'
  ctx.textBaseline = 'middle'
  const right = width - Math.max(44, Math.ceil(ctx.measureText(quantity(peak)).width) + 18)
  const bottom = height - 27
  const mid = (bids[0].price + asks[0].price) / 2
  const radius = Math.max(mid - bids.at(-1).price, asks.at(-1).price - mid, 10 ** -digits)
  const x = p => (1 + (p - mid) / radius) * right / 2
  const y = amount => bottom - amount / peak * (bottom - 18)
  const snap = n => (Math.round(n * dpr - .5) + .5) / dpr
  function rule(x1, y1, x2, y2, color = grid) {
    ctx.beginPath()
    ctx.moveTo(snap(x1), snap(y1))
    ctx.lineTo(snap(x2), snap(y2))
    ctx.lineWidth = 1 / dpr
    ctx.strokeStyle = color
    ctx.stroke()
  }
  ctx.textAlign = 'left'
  ctx.fillStyle = muted
  const tick = priceStep(peak, 8, Math.max(2, bottom / 38))
  for (let amount = 0; amount <= peak; amount += tick) {
    rule(0, y(amount), right, y(amount))
    ctx.fillText(quantity(amount), right + 8, Math.round(y(amount)))
  }
  rule(right, 0, right, bottom)

  // Both halves use the same price interval and the same cumulative quantity scale.
  const labelWidth = Math.ceil(ctx.measureText(price(mid + radius)).width)
  const steps = Math.max(1, Math.floor((right - labelWidth - 12) / (2 * (labelWidth + 22))))
  const gap = (right - labelWidth - 12) / (2 * steps)
  ctx.textAlign = 'center'
  for (let i = -steps; i <= steps; i++) {
    const px = right / 2 + gap * i
    if (!i) ctx.setLineDash([4, 4])
    rule(px, 0, px, bottom, i ? grid : muted)
    ctx.setLineDash([])
    ctx.fillStyle = i === 0 ? ink : i < 0 ? bidColor : askColor
    ctx.fillText(price(mid + i * gap * 2 * radius / right), Math.round(px), bottom + 14)
  }
  function side(rows, edge, color) {
    let sum = 0
    ctx.beginPath()
    ctx.moveTo(right / 2, bottom)
    for (const row of rows) {
      ctx.lineTo(x(row.price), y(sum))
      sum += row.qty
      ctx.lineTo(x(row.price), y(sum))
    }
    ctx.lineTo(edge, y(sum))
    ctx.strokeStyle = color
    ctx.lineWidth = 1.7
    ctx.lineJoin = 'round'
    ctx.stroke()
    ctx.lineTo(edge, bottom)
    ctx.closePath()
    const fill = ctx.createLinearGradient(0, 0, 0, bottom)
    fill.addColorStop(0, color + '6a')
    fill.addColorStop(1, color + '0b')
    ctx.fillStyle = fill
    ctx.fill()
  }
  side(bids, 0, bidColor)
  side(asks, right, askColor)
}
