const fmt = n => n.toLocaleString('en-US', { maximumFractionDigits:8 })
const down = n => Math.floor(n*1e8)/1e8
const read = el => /^\d*\.?\d{0,8}$/.test(el.value.trim()) ? Number(el.value) : NaN
const toText = n => n > 0 && Number.isFinite(n) ? String(Number(n.toFixed(8))).replace(/^.*e-.+$/,n.toFixed(8)) : ''

export function createTickets(submit, notify) {
  const root = document.querySelector('#tickets')
  const sides = {buy:'매수',sell:'매도'}
  const field = (key,label,unit,side) => `<label class="field"><span>${label}</span>
    <input type="text" inputmode="decimal" maxlength="22" name="${key}" placeholder="0" autocomplete="off" aria-label="${side} ${label}">
    <b ${unit ? '' : 'data-token'}>${unit}</b></label>`
  root.innerHTML = Object.entries(sides).map(([side,title]) => `
    <form class="ticket" data-ticket="${side}">
      <div class="available"><span>주문 가능</span><b></b></div>
      ${field('price','가격','USDT',title)}
      ${field('qty','수량','',title)}
      <div class="allocation">
        <input type="range" min="0" max="100" value="0" step="1" aria-label="${title} 비율">
        <div class="stops">${[0,25,50,75,100].map(i=>`<button type="button" data-pct="${i}">${i}%</button>`).join('')}</div>
      </div>
      ${field('total','총액','USDT',title)}
      <button class="submit" type="submit"></button>
    </form>`).join('')
  let state
  const forms = [...root.querySelectorAll('form')].map(form => {
    const {price,qty,total} = form.elements
    const side = form.dataset.ticket
    const range = form.querySelector('input[type=range]')
    const buy = side === 'buy'
    const asset = () => buy ? 'USDT' : state.symbol
    const funds = () => state.account.available(asset())
    const rate = () => state.type === 'market' ? state.price : read(price)
    const max = () => buy ? funds()/rate() : funds()
    let base = 'qty'
    function calc() {
      const p = rate()
      if (base === 'total') {
        const value = read(total)
        let n = down(value/p)
        if (value >= 5 && n*p < 5) n += 1e-8
        qty.value = p > 0 ? toText(n) : ''
      }
      if (base === 'pct') qty.value = p > 0 ? toText(down(max()*Number(range.value)/100)) : ''
      if (base !== 'total') {
        const cost = read(qty)*p
        total.value = cost >= .01 && Number.isFinite(cost) ? cost.toFixed(2) : toText(cost)
      }
      if (base !== 'pct') range.value = max() > 0 && read(qty) > 0 ? Math.min(100,100*read(qty)/max()) : 0
      range.parentElement.style.setProperty('--fill', range.value + '%')
      form.querySelectorAll('[data-pct]').forEach(btn=>btn.classList.toggle('selected',btn.dataset.pct===range.value && range.value!=='0'))
    }
    function clear() {
      base = 'qty'
      qty.value = total.value = ''
      range.value = 0
      calc()
    }
    function setPrice(n) {
      price.value = n > 0 ? n.toFixed(state.digits) : ''
      calc()
    }
    function update(reset) {
      const market = state.type === 'market'
      price.readOnly = market
      price.placeholder = market ? '시장가' : '0'
      if (market) price.value = ''
      else if (reset) setPrice(state.price)
      if (reset) clear()
      else if (market || base === 'pct') calc()
      form.querySelector('.available b').textContent = fmt(funds()) + ' ' + asset()
      form.querySelector('[data-token]').textContent = state.symbol
      const btn = form.querySelector('.submit')
      btn.textContent = state.symbol + ' ' + sides[side]
      btn.disabled = !state.ready
    }
    for (const input of [price,qty,total]) input.addEventListener('input',()=>{
      if (input !== price) base = input.name
      calc()
    })
    range.oninput = () => { base='pct'; calc() }
    form.querySelectorAll('[data-pct]').forEach(btn=>btn.onclick=()=>{
      range.value = btn.dataset.pct
      range.oninput()
    })
    form.onsubmit = e => {
      e.preventDefault()
      try {
        if (!state.ready) throw new Error('시세를 확인하고 있습니다.')
        if (!(rate()>0)) throw new Error('올바른 가격을 입력해 주세요.')
        if (!(read(qty)>0)) throw new Error('수량이나 총액을 입력해 주세요.')
        submit({symbol:state.symbol,type:state.type,price:rate(),qty:read(qty),side})
        clear()
      } catch (err) { notify(err.message) }
    }
    return {update,clear,setPrice}
  })
  return {
    update(next) {
      const reset = !state || state.symbol !== next.symbol || state.type !== next.type ||
        state.account !== next.account || (!state.price && next.price)
      state = next
      forms.forEach(f=>f.update(reset))
    },
    setPrice(n) { forms.forEach(f=>f.setPrice(n)) },
    clear() { forms.forEach(f=>f.clear()) }
  }
}
