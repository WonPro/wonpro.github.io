import { markets, feed } from './market.js'
import { createAccount } from './engine.js'
import { createChart, drawDepth } from './chart.js'
import { coin } from './coins.js'
import { createTickets } from './ticket.js'

const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const svg = name => `<svg class="ic" aria-hidden="true"><use href="icons.svg#${name}"/></svg>`
const symbols = markets.map(m => m.symbol)
const load = key => { try { return localStorage.getItem('orbit.' + key) } catch { return null } }
const save = (key, val) => { try { localStorage.setItem('orbit.' + key, val) } catch { /* temporary session */ } }
const fmts = new Map()
function num(value, min = 2, max = min) {
  if (!Number.isFinite(value)) return '—'
  const key = min + '/' + max
  if (!fmts.has(key)) fmts.set(key, new Intl.NumberFormat('en-US', { minimumFractionDigits:min, maximumFractionDigits:max }))
  return fmts.get(key).format(value)
}
const amount = n => num(n, 0, 8)
const percent = n => (n > 0 ? '+' : '') + num(n) + '%'
const sign = n => n < 0 ? 'down' : 'up'
const clock = new Intl.DateTimeFormat('en-GB', { hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23', timeZone:'Asia/Seoul' })
const date = new Intl.DateTimeFormat('en-US', { month:'2-digit', day:'2-digit', timeZone:'Asia/Seoul' })
const stamp = t => date.format(t) + ' ' + clock.format(t)
const empty = (message, icon='ReceiptText') => `<div class="empty">${svg(icon)}${message}</div>`
const phone = matchMedia('(max-width:760px)')
const sheet = $('#sheet')
let symbol = symbols.includes(load('pair')) ? load('pair') : 'BTC'
const favorites = new Set((load('stars') ?? 'BTC,ETH').split(',').filter(s => symbols.includes(s)))
let source = load('source') === 'sample' ? 'sample' : 'live'
let account = createAccount(symbols, source)
let theme = load('theme') === 'light' ? 'light' : 'dark'
let quotes = markets
let data, stopFeed, updated = 0, toastTimer
let interval = 15, mode = 'candles', book = 'both', tape = 'market', type = 'limit', tab = 'open'
const selected = () => quotes.find(m => m.symbol === symbol)
const price = v => num(v, selected().digits)
const ready = () => !!data && Date.now() - updated < 18000
function notify(message) {
  clearTimeout(toastTimer)
  const el = $('#toast')
  el.replaceChildren()
  el.innerHTML = svg('Info')
  el.append(document.createTextNode(message))
  el.hidden = false
  toastTimer = setTimeout(() => { el.hidden = true }, 3600)
}
function activate(attr, value) {
  all('button[data-' + attr + ']').forEach(btn => {
    const active = btn.dataset[attr] === String(value)
    btn.classList.toggle('active',active)
    btn.setAttribute('aria-pressed', active)
  })
}
function applyTheme() {
  document.documentElement.dataset.theme = theme
  const dark = theme === 'dark'
  const btn = $('[data-action=theme]')
  btn.innerHTML = svg(dark ? 'Sun' : 'Moon')
  btn.setAttribute('aria-label', (dark ? '밝은' : '어두운') + ' 화면으로 전환')
  $('meta[name=theme-color]').content = dark ? '#12161e' : '#ffffff'
  save('theme', theme)
}
function showPair() {
  const m = selected()
  $('#pair').innerHTML = coin(symbol) + `<span><strong>${symbol}/USDT${svg('ChevronDown')}</strong><small>${m.name}</small></span>`
  all('[data-unit]').forEach(el => el.textContent = symbol)
  $('#favorite').classList.toggle('on', favorites.has(symbol))
  $('#favorite').setAttribute('aria-pressed',favorites.has(symbol))
}
function ticker() {
  const m = selected()
  const movement = sign(m.change)
  const change = m.price - m.price / (1 + m.change / 100)
  $('#last').innerHTML = data ? `<strong class="${movement}">${price(m.price)}</strong><small>≈ $${price(m.price)}</small>` : '<strong>—</strong>'
  $('#metrics').innerHTML = [
    ['24시간 변동',`<span class="${movement}">${change > 0 ? '+' : ''}${price(change)} &nbsp;${percent(m.change)}</span>`],
    ['24시간 최고',price(m.high)],['24시간 최저',price(m.low)],
    [`24시간 거래량 (${symbol})`,num(m.volume)],['24시간 거래대금 (USDT)',num(m.quote)]
  ].map(([name,value])=>`<div><dt>${name}</dt><dd>${data ? value : '—'}</dd></div>`).join('')
  document.title = (data ? price(m.price) + ' ' : '') + symbol + '/USDT | ORBIT 모의투자'
}
const directory = `<div class="directory">
  <div class="pair-filter"><label class="search">${svg('Search')}<input type="search" placeholder="종목 검색" aria-label="종목 검색" autocomplete="off"></label></div>
  <div class="tabbed block-title"><button data-list="all" class="active">USDT</button><button data-list="fav">${svg('Star')}관심 종목</button></div>
  <div class="sort"><button data-sort="symbol">종목</button><button data-sort="price">현재가</button><button data-sort="change">등락률</button></div>
  <div class="quotes"></div></div>`
$('.pairs').innerHTML = directory
function renderList(el) {
  const {list, sort, dir} = el.dataset
  const keyword = el.querySelector('input').value.trim().toLowerCase()
  let rows = quotes.filter(m => (list !== 'fav' || favorites.has(m.symbol)) && (m.symbol.toLowerCase() + '/usdt ' + m.name).includes(keyword))
  if (sort) rows.sort((a,b) => (sort === 'symbol' ? a.symbol.localeCompare(b.symbol) : a[sort] - b[sort]) * Number(dir))
  el.querySelectorAll('[data-sort]').forEach(btn=>{
    const active = sort === btn.dataset.sort
    btn.classList.toggle('sorted',active)
    btn.querySelector('.ic')?.remove()
    btn.insertAdjacentHTML('beforeend',svg(active ? (dir === '1' ? 'ArrowUp' : 'ArrowDown') : 'ArrowUpDown'))
  })
  const area = el.querySelector('.quotes')
  const restore = area.contains(document.activeElement) ? document.activeElement : null
  const html = rows.map(m => {
    const fav = favorites.has(m.symbol)
    return `<div class="pair-row ${symbol === m.symbol ? 'selected':''}">
    <button data-star="${m.symbol}" class="icon-button favorite ${fav?'on':''}" aria-label="${m.symbol} 관심 종목" aria-pressed="${fav}">${svg('Star')}</button>
    <button class="quote" data-pair="${m.symbol}" aria-label="${m.symbol} ${m.name} 선택">
      <span>${coin(m.symbol)}${m.symbol}</span><span>${data ? num(m.price,m.digits) : '—'}</span><span class="${sign(m.change)}">${data ? percent(m.change) : '—'}</span>
    </button></div>`
  }).join('')
  area.innerHTML = html || empty(keyword ? '일치하는 종목이 없습니다.' : '별을 눌러 관심 종목을 추가하세요.','Star')
  if (restore) area.querySelector(restore.dataset.star ? '[data-star="'+restore.dataset.star+'"]' : '[data-pair="'+restore.dataset.pair+'"]')?.focus({preventScroll:true})
}
const lists = () => all('.directory').forEach(renderList)
function star(target) {
  if (favorites.has(target)) favorites.delete(target)
  else favorites.add(target)
  save('stars',[...favorites].join(','))
  showPair()
  lists()
}
document.addEventListener('input',e => {
  if (e.target.matches('.search input')) renderList(e.target.closest('.directory'))
})

// The exchange publishes individual levels. Aggregate only within each side.
for (const btn of all('[data-book]')) {
  const bars = [0,1,2,3].map(i => {
    const buy = btn.dataset.book === 'buy' || (btn.dataset.book === 'both' && i > 1)
    return `<path fill="${buy?'var(--g)':'var(--r)'}" d="M0 ${4*i}h7v3H0z"/><path fill="var(--muted)" d="M9 ${4*i}h7v3H9z"/>`
  })
  btn.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true">${bars.join('')}</svg>`
}
function steps() {
  const places = selected().digits
  $('#step').innerHTML = [0,1,2,3].map(i => {
    const value = +(10**(i-places)).toFixed(places)
    return `<option value="${value}">${value}</option>`
  }).join('')
}
function levels(items, ask, count) {
  const unit = +$('#step').value
  const grouped = new Map()
  for (const item of items) {
    const key = ask ? Math.ceil(item.price/unit - 1e-7) : Math.floor(item.price/unit + 1e-7)
    if (!grouped.has(key) && grouped.size === count) break
    if (key > 0) grouped.set(key,(grouped.get(key)||0)+item.qty)
  }
  let total = 0
  const result = Array.from(grouped,([key,qty]) => ({ value:+(key*unit).toFixed(selected().digits), qty, sum:total+=qty }))
  const rows = result.map(({value,qty,sum}) => `<button class="rows3" data-price="${value}" style="--width:${100*sum/total}%">
     <span class="${ask ? 'down':'up'}">${price(value)}</span><span>${sizeLabel(qty)}</span><span>${sizeLabel(sum)}</span></button>`)
  const n = count - rows.length
  if (n > 0) rows.push(...Array(n).fill('<div></div>'))
  return {html:(ask ? rows.reverse() : rows).join(''),total}
}
function sizeLabel(n) {
  if(n >= 1e6) return num(n/1e6) + 'M'
  if(n >= 1e4) return num(n/1e3) + 'K'
  return num(n, selected().price > 1000 ? 5 : n < 1 ? 4 : 2)
}
function drawBook() {
  const bottom = $('#bids'), top = $('#asks')
  bottom.hidden = book === 'sell'
  top.hidden = book === 'buy'
  if (!data) {
    for (const sel of ['#asks','#bids','#mid','#pressure']) $(sel).innerHTML=''
    return
  }
  const count = Math.max(6,Math.floor(Math.max(top.clientHeight,bottom.clientHeight)/22))
  const sell = levels(data.asks,true,count), buy = levels(data.bids,false,count)
  top.innerHTML = sell.html
  bottom.innerHTML = buy.html
  const m = selected()
  const up = data.trades[0]?.side === 'buy'
  $('#mid').innerHTML = `<strong class="${up?'up':'down'}">${price(m.price)}${svg(up?'ArrowUp':'ArrowDown')}</strong><small>≈ $${price(m.price)}</small>`
  const ratio = Math.round(1000*buy.total/(buy.total+sell.total))/10
  $('#pressure').innerHTML = `<span class="up">매수 ${num(ratio,1)}%</span><i style="background:linear-gradient(102deg,var(--g) ${ratio}%,var(--panel) ${ratio}%,var(--panel) calc(${ratio}% + 4px),var(--r) calc(${ratio}% + 4px))"></i><span class="down">${num(100-ratio,1)}% 매도</span>`
}
function drawTape() {
  if (!data) { $('#trades').replaceChildren();return }
  const orders = tape === 'market' ? data.trades : account.history.filter(o=>o.status==='filled' && o.symbol===symbol)
  $('#trades').innerHTML = orders.map(o => `<button class="rows3" data-price="${o.fillPrice ?? o.price}">
  <span class="${o.side==='buy'?'up':'down'}">${price(o.fillPrice ?? o.price)}</span>
  <span>${tape==='market'?sizeLabel(o.qty):amount(o.qty)}</span><span>${clock.format(o.updated ?? o.time)}</span></button>`).join('') || empty('이 종목의 체결 내역이 없습니다.')
}
const chart = createChart($('#candles'), (c, avgs) => {
  const k = c || data?.candles.at(-1)
  if (!k || !data) return
  const cl = sign(k.close-k.open)
  $('#ohlc').innerHTML = ['시','고','저','종'].map((l,i)=>`<span>${l} <b class="${cl}">${price([k.open,k.high,k.low,k.close][i])}</b></span>`).join('') +
    `<b class="${cl}">${percent(100*(k.close/k.open-1))}</b>`
  $('#legend').innerHTML = avgs.map((v,i)=>`<span>MA(${[7,25,99][i]}) ${price(v)}</span>`).join('')
})
function depth() {
  if (data && $('#depth').clientWidth) drawDepth($('#depth'), data.asks, data.bids, selected().digits, theme)
}
function paintChart() {
  if (!data) return
  $('#legend').hidden = !$('#ma').checked
  chart.update(data.candles, { symbol, interval, mode, digits:selected().digits, ma:$('#ma').checked, volume:$('#volume').checked, theme })
  depth()
}
new ResizeObserver(depth).observe($('#depth'))
new ResizeObserver(drawBook).observe($('.book'))
$('#step').onchange = drawBook
$('#ma').onchange = $('#volume').onchange = paintChart
// Orders, local balances and account history
const tickets = createTickets(input => {
  if (!ready()) throw new Error('새 시세를 기다리는 중입니다. 잠시 후 다시 시도해 주세요.')
  const order = account.place(input,selected().price)
  const fill = order.status === 'filled'
  notify(symbol + (order.side === 'buy' ? ' 매수' : ' 매도') + (fill ? ' 체결 · ' + amount(order.qty) + ' ' + symbol : ' 주문을 접수했습니다.'))
  switchTab(fill ? 'history' : 'open')
  updateAccount()
}, notify)

function updateTicket() {
  const m = selected()
  tickets.update({account, symbol, digits:m.digits, price:data ? m.price : 0, type, ready:ready()})
}
function updateAccount() {
  updateTicket()
  drawTape()
  ledger()
  if (sheet.open && sheet.dataset.content === 'assets') wallet()
}
function switchTab(next) {
  tab = next
  activate('tab',tab)
  ledger()
}
function table(head,rows) {
  return `<table><thead><tr>${head.map(s=>`<th>${s}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row=>`<tr>${row.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`
}
function assets() {
  const rows = Object.entries(account.balances).filter(([,qty])=>qty>0).map(([token,qty])=>{
    const value = token==='USDT' ? qty : qty*quotes.find(m=>m.symbol===token).price
    return {token,qty,value}
  })
  const total = rows.reduce((total,row)=>total+row.value,0)
  const list = table(['자산','보유 수량','주문 가능','평가액 (USDT)'],rows.map(({token,qty,value})=>[
    coin(token)+token,amount(qty),amount(account.available(token)),data ? num(value) : '—'
  ]))
  return {total,list}
}
function ledger() {
  const area = $('#records')
  $('#ledger').classList.toggle('orders',tab!=='assets')
  $('#only').parentElement.hidden = tab==='assets'
  $('#count').textContent = account.open.length
  if (tab==='assets') { area.innerHTML=assets().list;return }
  const open = tab==='open'
  const rows = (open ? account.open : account.history).filter(o=>!$('#only').checked || o.symbol===symbol)
  if (!rows.length) { area.innerHTML=empty(open?'미체결 주문이 없습니다.':'아직 주문한 내역이 없습니다.');return }
  area.innerHTML = table(['종목','구분','수량',open?'주문가 (USDT)':'체결가 (USDT)','유형','주문 시각 (KST)','상태'],rows.map(o=>[
    `<button data-pair="${o.symbol}">${o.symbol}/USDT</button>`,
    o.side==='buy'?'<span class="up">매수</span>':'<span class="down">매도</span>',
    amount(o.qty),o.status==='cancelled'?'—':num(o.fillPrice ?? o.price,quotes.find(m=>m.symbol===o.symbol).digits),
    o.type==='limit'?'지정가':'시장가',stamp(o.time),
    open?`<button data-cancel="${o.id}">주문 취소</button>`:o.status==='filled'?'체결 완료':'취소 완료'
  ]))
}
function wallet() {
  const {total,list} = assets()
  $('#totalBalance').textContent = (data ? num(total) : '—') + ' USDT'
  $('#assetRows').innerHTML = list
}
function modal(kind, title, content) {
  sheet.dataset.content = kind
  $('#sheetTitle').textContent = title
  $('#sheetBody').innerHTML = content
  if (!sheet.open) sheet.showModal()
  sheet.scrollTop=0
}
function assetModal() {
  modal('assets','내 모의 자산',`<p>총 평가액 · ${source==='sample'?'예시':'거래소'} 시세</p>
    <div id="totalBalance"></div><div id="assetRows"></div>
    <p>주문에 사용한 자산은 체결 또는 취소 전까지 주문 가능 잔고에서 제외됩니다.</p>
    <h3><button class="text-action" data-action="resetAsk">모의투자 초기화</button></h3>`)
  wallet()
}
function chooseSource() {
  const options = [
    ['live','거래소 시세','바이낸스 공개 시세를 약 4초마다 조회합니다.'],
    ['sample','예시 시세','가상으로 생성한 시세로 연습할 수 있습니다.']
  ]
  modal('source','시세 설정',options.map(([key,title,text])=>`<button class="choice ${source===key?'selected':''}" data-source="${key}">
    <span><b>${title}</b><small>${text}</small></span>${svg(source===key?'Check':'ChevronRight')}</button>`).join('')+
    '<p>시세별로 모의 잔고와 주문 내역을 따로 저장합니다. 선택한 시세의 주문만 처리합니다.</p>')
}
function guide() {
  modal('help','ORBIT 모의투자 안내',`<h3>가상 자산으로 시작하세요</h3>
    <p>10,000 USDT, 0.05 BTC, 1 ETH로 시작합니다. 가입이나 입금 없이 이용할 수 있으며 실제 자금이 오가지 않습니다.</p>
    <h3>호가에서 주문까지</h3>
    <p>호가창의 가격을 누르면 지정가 주문창에 입력됩니다. 매수는 지정한 가격 이하, 매도는 지정한 가격 이상으로 시세가 갱신되면 체결됩니다. 시장가 주문은 화면의 최신 가격으로 즉시 처리됩니다.</p>
    <h3>체결 기준</h3>
    <p>최소 주문 금액은 5 USDT입니다. 보고 있는 시세로 수량 전체를 한 번에 체결하며 수수료와 호가별 유동성은 반영하지 않습니다. 공개 시세는 지연될 수 있습니다.</p>
    <h3>주문 기록</h3>
    <p>이 브라우저에 잔고와 최근 주문 내역 200건을 저장합니다. 화면이 열려 있고 시세를 받아올 때만 미체결 주문을 확인합니다. 상단 시세 메뉴에서 예시 시세를 선택할 수 있습니다.</p>`)
}

// Every feed has an independent paper account. Never match a live order against sample prices.
function start(reset = true) {
  stopFeed?.()
  updated = 0
  if (reset) {
    data = null
    showPair()
    steps()
    ticker()
    drawBook()
    lists()
    $('#ohlc').replaceChildren()
    $('#legend').replaceChildren()
    for (const canvas of all('canvas')) canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height)
  }
  $('#loading').textContent = '시세를 불러오는 중입니다'
  $('#loading').hidden = false
  $('#connection').classList.remove('online')
  $('#connectionName').textContent = '시세 연결 중'
  updateAccount()
  stopFeed = feed({symbol,interval,source,update(snapshot) {
    updated = Date.now()
    data = snapshot
    quotes = snapshot.markets
    $('#loading').hidden = true
    $('#connection').classList.toggle('online',source==='live')
    $('#connectionName').textContent = source==='live'?'거래소 시세':'예시 시세'
    const fills = account.tick(Object.fromEntries(quotes.map(m=>[m.symbol,m.price])))
    if (fills.length) notify(fills.map(o=>o.symbol).join(', ') + ' 지정가 주문 ' + fills.length + '건 체결')
    ticker()
    lists()
    paintChart()
    drawBook()
    updateAccount()
  },error(reason) {
    console.warn('시세',reason.message)
    if (source === 'live') {
      source = 'sample'
      account = createAccount(symbols,source)
      if (sheet.open) sheet.close()
      start()
      notify('시세 연결이 원활하지 않아 별도의 예시 계정으로 전환했습니다.')
    } else {
      $('#connectionName').textContent = '연결 재시도'
      $('#loading').textContent = '시세 메뉴에서 다시 연결해 주세요.'
      updated = 0
      updateTicket()
    }
  }})
}
function view(name) {
  document.body.dataset.view = name
  activate('view',name)
  requestAnimationFrame(()=>{ chart.resize();depth();drawBook() })
}
function selectPair(newSymbol) {
  if (!symbols.includes(newSymbol)) return
  sheet.close()
  window.scrollTo(0,0)
  view('chart')
  if (symbol === newSymbol) return
  symbol = newSymbol
  save('pair',symbol)
  start()
}
function changeType(key) {
  type = key
  activate('type',type)
  updateTicket()
}
function choosePrice(n) {
  if(!ready()) return
  changeType('limit')
  tickets.setPrice(n)
  if (phone.matches) {view('order');window.scrollTo(0,0)}
  else {
    const box = $('.order').getBoundingClientRect()
    if (box.bottom > innerHeight) $('.order').scrollIntoView({block:'nearest'})
  }
}
function expand() {
  const full = $('#chart').classList.toggle('expanded')
  const btn = $('[data-action=expand]')
  btn.innerHTML = svg(full?'Minimize':'Maximize')
  btn.title = full?'원래 크기':'차트 확대'
  btn.setAttribute('aria-label',btn.title)
  chart.resize()
  depth()
}
const actions = {
  home() {view('chart');window.scrollTo(0,0)},
  markets() {modal('markets','종목 선택',directory);renderList($('#sheetBody .directory'));if (!phone.matches) $('#sheetBody input').focus()},
  orders() {switchTab(account.open.length?'open':'history');$('#ledger').scrollIntoView({block:'start'})},
  source:chooseSource,help:guide,assets:assetModal,
  close() {sheet.close()},
  resetAsk() {modal('reset','모의투자를 초기화할까요?',`<p>현재 시세 모드에서 보유한 자산과 모든 주문 내역이 초기 상태로 돌아갑니다.</p><div class="reset-box"><button data-action="assets">취소</button><button class="primary" data-action="reset">초기화</button></div>`)},
  reset() {account.reset();tickets.clear();updateAccount();sheet.close();notify('모의 자산을 초기화했습니다.')},
  star() {star(symbol)},
  theme() {theme = theme==='dark'?'light':'dark';applyTheme();paintChart()},
  indicators() {$('#indicators').hidden=!$('#indicators').hidden;$('#indicator').setAttribute('aria-expanded',!$('#indicators').hidden)},
  expand, out() {chart.zoom(.8)}, in() {chart.zoom(1.25)}, resetChart() {chart.reset()},
  last() {choosePrice(selected().price)}
}
$('#only').onchange = ledger
sheet.addEventListener('click',e=>{
  const r = sheet.getBoundingClientRect()
  if(e.target===sheet && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) sheet.close()
})
document.addEventListener('keydown',e=>{
  if (e.key!=='Escape' || sheet.open) return
  if (!$('#indicators').hidden) actions.indicators()
  else if ($('#chart').classList.contains('expanded')) expand()
})
document.addEventListener('click',e=>{
  if (!e.target.closest('#indicator,#indicators') && !$('#indicators').hidden) actions.indicators()
  const btn = e.target.closest('button')
  if (!btn) return
  const d = btn.dataset
  if (d.action) actions[d.action]()
  if (d.view) view(d.view)
  if (d.pair) selectPair(d.pair)
  if (d.star) star(d.star)
  if (d.price) choosePrice(+d.price)
  if (d.book) {book=d.book;activate('book',book);drawBook()}
  if (d.tape) {tape=d.tape;activate('tape',tape);drawTape()}
  if (d.tab) switchTab(d.tab)
  if (d.type) changeType(d.type)
  if (d.side) {document.body.dataset.side=d.side;activate('side',d.side);view('order');window.scrollTo(0,0)}
  if (d.chart) {
    activate('chart',d.chart)
    $('.chart-body').hidden = d.chart==='depth'
    $('.depth').hidden = d.chart==='price'
    paintChart()
  }
  if (d.mode) {mode=d.mode;activate('mode',mode);paintChart()}
  if (d.min && interval!==+d.min) {interval=+d.min;activate('min',interval);start(false)}
  if (d.list || d.sort) {
    const el = btn.closest('.directory')
    if (d.sort) {
      el.dataset.dir = el.dataset.sort===d.sort && el.dataset.dir==='-1'?'1':'-1'
      el.dataset.sort = d.sort
    } else {
      el.dataset.list = d.list
      el.querySelectorAll('[data-list]').forEach(b=>b.classList.toggle('active',b===btn))
    }
    renderList(el)
    el.querySelector('.quotes').scrollTop=0
  }
  if (d.source) {
    source=d.source
    save('source',source)
    sheet.close()
    account = createAccount(symbols,source)
    start()
  }
  if (d.cancel) {
    try {account.cancel(d.cancel);notify('주문을 취소했습니다.')} catch(err) {notify(err.message)}
    updateAccount()
  }
})
window.addEventListener('storage',e=>{
  if (e.key==='orbit.paper.v1.'+source) {account.tick({});updateAccount()}
})
document.addEventListener('visibilitychange',()=> {
  if (document.hidden) {updated=0;updateTicket()}
})
applyTheme()
start()
