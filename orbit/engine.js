// Local simulation. Balances and reservations use integer units of 0.00000001.
const SCALE = 100000000n;
const MIN_ORDER = 5n * SCALE * SCALE;
const MAX_OPEN = 100;
const MAX_HISTORY = 200;
const units = n => BigInt(n.toFixed(8).replace('.', ''));
const decimal = n => Number(n) / 1e8;
const cost = (qty, price) => (units(qty) * units(price) + SCALE / 2n) / SCALE;
const crosses = (order, price) => order.side === 'buy' ? price <= order.price : price >= order.price;
const copy = order => ({ ...order });

function amount(value, name, quote = false) {
    if (typeof value !== 'number' && !(typeof value === 'string' && /^(?:\d+\.?\d*|\.\d+)$/.test(value.trim()))) {
        throw new Error(name + '에 숫자를 입력해 주세요.');
    }
    const n = Number(value);
    if (!Number.isFinite(n) || n < 1e-8 || n > 1e15) {
        throw new Error(name + '에 0보다 큰 유효한 값을 입력해 주세요.');
    }
    const rounded = Number(n.toFixed(8));
    if (!quote && Math.abs(rounded - n) > Number.EPSILON * n) {
        throw new Error(name + '은 소수점 아래 8자리까지 입력할 수 있습니다.');
    }
    return rounded;
}

// A pending order holds its full limit cost or its base quantity. Cancellation
// releases that hold simply by removing the order from the pending list.
function free(account, asset) {
    let balance = account.balances[asset];
    for (const order of account.open) {
        if (order.side === 'buy' && asset === 'USDT') balance -= cost(order.qty, order.price);
        if (order.side === 'sell' && asset === order.symbol) balance -= units(order.qty);
    }
    return balance;
}

export function createAccount(symbols, mode = 'live') {
    const key = 'orbit.paper.v1.' + mode;
    const pairs = new Set(symbols);
    pairs.delete('USDT');
    const assets = ['USDT', ...pairs];
    const initial = { USDT: 10000, BTC: 0.05, ETH: 1 };
    const fresh = () => ({
        balances: Object.fromEntries(assets.map(asset => [asset, units(initial[asset] ?? 0)])),
        open: [],
        history: [],
        nextId: 1,
    });

    function restore(text) {
        const { balances, open, history, nextId } = JSON.parse(text);
        if (!Array.isArray(open) || !Array.isArray(history) || open.length > MAX_OPEN ||
            history.length > MAX_HISTORY || !Number.isSafeInteger(nextId) || nextId < 1) return fresh();
        const account = fresh();
        account.nextId = nextId;
        for (const asset of assets) {
            if (typeof balances[asset] !== 'string' || !/^\d{1,40}$/.test(balances[asset])) return fresh();
            account.balances[asset] = BigInt(balances[asset]);
        }
        const ids = new Set();
        for (const list of [open, history]) {
            for (const order of list) {
                const { id, symbol, side, type, qty, price, status, fillPrice, time, updated } = order;
                if (!Number.isSafeInteger(id) || id < 1 || id >= nextId || ids.has(id) || !pairs.has(symbol) ||
                    !['buy', 'sell'].includes(side) || !['limit', 'market'].includes(type) ||
                    !Number.isSafeInteger(time) || !Number.isSafeInteger(updated) || time < 0 || updated < time ||
                    amount(qty, '수량') !== qty || amount(price, '가격') !== price || units(qty) * units(price) < MIN_ORDER ||
                    (list === open ? status !== 'open' : !['filled', 'cancelled'].includes(status)) ||
                    (type === 'market' && status !== 'filled') ||
                    (status === 'filled' && (amount(fillPrice, '체결가') !== fillPrice || !crosses(order, fillPrice)))) {
                    return fresh();
                }
                ids.add(id);
                const restored = { id, symbol, side, type, qty, price, status, time, updated };
                if (status === 'filled') restored.fillPrice = fillPrice;
                (list === open ? account.open : account.history).push(restored);
            }
        }
        return assets.some(asset => free(account, asset) < 0n) ? fresh() : account;
    }

    let state = fresh();
    let snapshot = null;
    let memoryOnly = false;
    function sync() {
        if (memoryOnly) return;
        let text;
        try {
            text = globalThis.localStorage.getItem(key);
        } catch {
            memoryOnly = true;
            return;
        }
        if (text === snapshot) return;
        snapshot = text;
        try {
            state = text ? restore(text) : fresh();
        } catch {
            state = fresh();
        }
    }
    function save() {
        if (memoryOnly) return;
        try {
            snapshot = JSON.stringify(state, (_, v) => typeof v === 'bigint' ? String(v) : v);
            globalThis.localStorage.setItem(key, snapshot);
        } catch {
            memoryOnly = true;
        }
    }
    sync();

    function close(order, fillPrice) {
        order.updated = Math.max(order.time, Date.now());
        if (fillPrice !== undefined) {
            order.status = 'filled';
            order.fillPrice = fillPrice;
            const sign = order.side === 'buy' ? 1n : -1n;
            state.balances[order.symbol] += sign * units(order.qty);
            state.balances.USDT -= sign * cost(order.qty, fillPrice);
        } else {
            order.status = 'cancelled';
        }
        state.history.unshift(order);
        if (state.history.length > MAX_HISTORY) state.history.pop();
        return copy(order);
    }

    return {
        get balances() {
            return Object.fromEntries(assets.map(asset => [asset, decimal(state.balances[asset])]));
        },
        get open() { return state.open.map(copy); },
        get history() { return state.history.map(copy); },
        available(asset) {
            if (asset !== 'USDT' && !pairs.has(asset)) throw new Error('지원하지 않는 자산입니다.');
            return decimal(free(state, asset));
        },
        place(input, marketPrice) {
            sync();
            const { symbol, side, type } = input ?? {};
            if (!pairs.has(symbol)) throw new Error('거래할 종목을 선택해 주세요.');
            if (!['buy', 'sell'].includes(side) || !['limit', 'market'].includes(type)) {
                throw new Error('주문 방향과 유형을 확인해 주세요.');
            }
            const current = amount(marketPrice, '현재가', true);
            const price = type === 'market' ? current : amount(input.price, '가격');
            const qty = amount(input.qty, '수량');
            if (units(price) * units(qty) < MIN_ORDER) throw new Error('최소 주문 금액은 5 USDT입니다.');
            const asset = side === 'buy' ? 'USDT' : symbol;
            if (free(state, asset) < (side === 'buy' ? cost(qty, price) : units(qty))) {
                throw new Error('주문 가능한 ' + asset + ' 잔고가 부족합니다.');
            }
            const time = Date.now();
            const order = { id: state.nextId, symbol, side, type, price, qty, status: 'open', time, updated: time };
            if (crosses(order, current)) {
                close(order, current);
            } else {
                if (state.open.length >= MAX_OPEN) throw new Error('미체결 주문은 최대 100건까지 가능합니다.');
                state.open.unshift(order);
            }
            state.nextId++;
            save();
            return copy(order);
        },
        tick(prices) {
            sync();
            const matches = [];
            for (const order of state.open) {
                const quote = prices?.[order.symbol];
                if (quote === undefined) continue;
                const price = amount(quote, '현재가', true);
                if (crosses(order, price)) matches.push([order, price]);
            }
            if (!matches.length) return [];
            const fills = matches.reverse().map(([order, price]) => close(order, price));
            state.open = state.open.filter(order => order.status === 'open');
            save();
            return fills;
        },
        cancel(id) {
            sync();
            const index = state.open.findIndex(order => String(order.id) === String(id));
            if (index < 0) throw new Error('취소할 미체결 주문을 찾지 못했습니다.');
            const result = close(state.open.splice(index, 1)[0]);
            save();
            return result;
        },
        reset() {
            state = fresh();
            save();
        },
    };
}
