// Each icon uses a 32-unit disc, with no font glyphs or shared SVG IDs.
const six = shape => Array.from({ length: 6 }, (_, i) =>
  `<g transform="rotate(${i * 60} 16 16)">${shape}</g>`
).join('');

const marks = {
  BTC: ['#f7931a', `
    <path transform="rotate(14 16 16)" fill-rule="evenodd" d="
      M8.2 8.2H12V5h2.1v3.2h2.1V5h2.1v3.3c3.1.3 5 1.6 5 4.2 0 1.6-.8 2.7-2.3 3.3
      2 .5 3.1 1.8 3.1 3.8 0 3.3-2.7 4.4-5.8 4.5V27h-2.1v-2.9h-2.1V27H12v-2.9H8l.5-2.6h1.3q1 0 1-1.1v-8.7q0-1-1.1-1H8.2Z
      M14.5 10.9v4.2h1.2q3.6 0 3.6-2.1t-3.6-2.1Z
      M14.5 17.3v4.3h1.7q3.8 0 3.8-2.2t-3.8-2.1Z"/> `],
  ETH: ['#627eea', `
    <path d="M16 3 8 16.3l8 4.7zM16 22.4l-8-4.7L16 29z"/>
    <path opacity=".65" d="M16 3v18l8-4.7zM16 22.4V29l8-11.3z"/>
    <path fill="#243787" opacity=".38" d="m8 16.3 8-3.6 8 3.6-8 4.7z"/>`],
  SOL: ['#090b12', `
    <path fill="#18f4af" d="M6 11.6 9.6 8H26l-3.6 3.6z"/>
    <path fill="#60afdc" d="M6 14.2h16.4l3.6 3.6H9.6z"/>
    <path fill="#a26afa" d="m6 24 3.6-3.6H26L22.4 24z"/>`],
  XRP: ['#edf1f6', `
    <path fill="#161b24" d="M5 8h4.4l4.2 4.1a3.5 3.5 0 0 0 4.8 0L22.6 8H27l-6.4 6.3a6.7 6.7 0 0 1-9.2 0z
      M5 24h4.4l4.2-4.1a3.5 3.5 0 0 1 4.8 0l4.2 4.1H27l-6.4-6.3a6.7 6.7 0 0 0-9.2 0z"/>`],
  BNB: ['#f3ba2f', `
    <path d="M16 4.5 23 11.5 20.4 14.1 16 9.7l-4.4 4.4L9 11.5zM16 27.5l-7-7 2.6-2.6 4.4 4.4 4.4-4.4 2.6 2.6z
      M4.5 16l2.7-2.7L9.9 16l-2.7 2.7zm8.5 0 3-3 3 3-3 3zm9.1 0 2.7-2.7 2.7 2.7-2.7 2.7z"/>`],
  DOGE: ['#c3a634', `
    <path fill-rule="evenodd" d="M10 6.5h6.1c6.3 0 9.2 3.8 9.2 9.5s-2.9 9.5-9.2 9.5H10V17H7v-2h3z
      M14 9.9V15h4.3v2H14v5.1h2.1c3.6 0 5.1-2.1 5.1-6.1s-1.5-6.1-5.1-6.1Z"/>`],
  ADA: ['#2859c5', six(`
    <circle cx="16" cy="11.7" r="1.8"/><circle cx="16" cy="7.1" r="1.2"/>
    <circle cx="12.2" cy="9.4" r="1.1"/><circle cx="9.9" cy="5.5" r=".9"/>
    <circle cx="13" cy="4.8" r=".75"/><circle cx="19" cy="4.8" r=".75"/>`)],
  AVAX: ['#e84142', `
    <path d="M14.7 6.3q1.3-2.3 2.6 0l2.4 4.3q.7 1.2 0 2.4l-5.4 9.4q-.9 1.6-2.6 1.6H6.8q-2.2 0-1.2-1.9z
      M20.4 17q1.1-1.9 2.2 0l3 5.1q1.1 1.9-1 1.9h-6.2q-2.1 0-1-1.9z"/>`],
  LINK: ['#3158db', `
    <path fill-rule="evenodd" d="M16 4 26.4 10v12L16 28 5.6 22V10zM16 8.7l-6.3 3.6v7.4l6.3 3.6 6.3-3.6v-7.4z"/>`],
  DOT: ['#e6007a', six('<ellipse cx="16" cy="7.3" rx="4.2" ry="2.55"/>')],
  TRX: ['#ed2336', `
    <path fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round" d="M5.5 6 22 9l4.3 4L15 27zM5.5 6l11.4 10L22 9M15 27l1.9-11 9.4-3"/>`],
  SUI: ['#539cef', `
    <path fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"
      d="M16 5.1C14.5 8 8 15.1 8 19a8 8 0 0 0 16 0C24 15.1 17.5 8 16 5.1ZM11 12.6c-1.8 6.1 9.2 5.6 8.7 13.2"/>`],
  LTC: ['#345d9d', `
    <path d="M14.2 6h4.7l-2.3 8 4.2-1.6-.9 3.1-4.2 1.6-1.3 4.5H24L22.9 25H8.8l1.8-6.1-3.1 1.2.9-3.1 3.1-1.2z"/>`],
  USDT: ['#26a17b', `
    <path d="M7.6 7h16.8v3.9h-6.2v6.4h-4.4v-6.4H7.6zm6.2 11.4h4.4V26h-4.4z"/>
    <ellipse cx="16" cy="16.4" rx="10.8" ry="2.1" fill="none" stroke="#fff" stroke-width="1.1"/>`],
};

export function coin(symbol) {
  const [color, mark] = Object.hasOwn(marks, symbol) ? marks[symbol] : ['#64748b', ''];
  return `<svg class="coin" viewBox="0 0 32 32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="#fff"><circle cx="16" cy="16" r="16" fill="${color}"/>${mark}</svg>`;
}
