(() => {
const FIRST = {"p":"Njc3NTcyMjA2YTYyNjU3MTIwNzY2NjIwNjk2Mjc2NzE=","h":"three coats of paint. peel them from the outside."};
const BOXES = [["Ih3GAFK8xTS162APBsOOPg==","lJ0zLPNp1k96jCof","ZDXlIk96+J3JumSgtLVtGc+8zPEvsNV3k2B9EW8ZA9L8+ySnRY7fEOgpoItEmr2Xw0OxvATwLiCr2LiwWzgX5DcekI2lvwIdsHURoG2Wz3ize+iDPbL0hvmCOv2MPcm1Msp47ueNSDslU0KZspoXfemPbwqsBhWikdRibaA9"],["KQpJWIJMjzrcnCtMMH096w==","dALWdoN0GDuCmK7z","lra+9FCIRVEQlhpXTQDuoI2RJqgBQSgaEw+VdLnNw/kJONtoaobh/IlX07G6E8j63XTw/V2INQJwQX0raOgXaxnvIu1ms6afJcN4pAY426cjV+ElmwVq90Jv4RRZeiX8DOOKSZV906MOX97oDS12pfaNZUwoEilpZFuFM4pl+bJ03kG06g=="],["yXGRehZMLKEH7+ppS8+7Gw==","YIyS3d5UPCKcVoPw","eIdyfrl4iS1BLPtS+42D5HNxMz7ul/fu9ExFoFnMa45plKlQ1k4MfL6yTI6LqZARggrpDOl2536UxsrT12dlsoGJ8QRMmr6nEHMtNNPf5WHm8UqsEP9iTU0m0kzuSFk8qfCxksrQVdzVyBSo+Wm4xCQZzi51SrmnD/tpWc8qWuamnZknNACXx2oczilz9GFu/Tgy3MyU2b7+4bEd7kRfGQ3W2x9Nt2XddTsFDmvllQ7p925J73Y4HEgS67ERkJ3gLMNRtdmgSVlcXgc4BrOWTibWNVNi2IY4x7Fy5pgfYiSsWdx6nNRK4riOAGJKAYprKxJ00JVGcdqTwg0flCDyc0yuBdlwYl3HYGq3Z6NSbbKHO7p4l7s2HZgZh9bnuGvGBHN56YM2RknuYzOql1Fkz/IFHJKvDrEABo7bmRG0pQ=="],["A+zuPTdIMtZjlrbrfBR8gQ==","sjNWFImPqMH+R9cH","nI0Te4/Vr1Q+hsadEciP5LrgmebpP9O3gQ0="]];
const css = document.createElement('style');
css.textContent = `
#kb,#kt{font-family:"VT323","Courier New",monospace;color:#e8e8e8;letter-spacing:.1em;text-shadow:-2px 0 rgba(255,42,42,.8),2px 0 rgba(25,240,255,.8)}
#kb,#kx{background:#000;border:1px solid rgba(232,232,232,.5);cursor:pointer;text-transform:uppercase}
#kb{position:fixed;z-index:7;top:22px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:22px;padding:4px 16px}
#kb:hover,#kx:hover,#kb:focus-visible,#kx:focus-visible{background:#e8e8e8;color:#000}
#kt{position:fixed;inset:0;z-index:20;background:rgba(0,0,0,.93);font-size:clamp(18px,2.4vw,26px);line-height:1.3;overflow:auto;padding:24px}
#kt[hidden]{display:none}
#kt::before{content:"";position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse,transparent 45%,rgba(0,0,0,.85)),repeating-linear-gradient(transparent 0 2px,rgba(0,0,0,.45) 3px,transparent 4px)}
#kt::after{content:"";position:fixed;left:0;right:0;top:0;height:90px;pointer-events:none;background:linear-gradient(transparent,rgba(255,255,255,.1),transparent);animation:kroll 7s linear infinite}
@keyframes kroll{from{transform:translateY(-120px)}to{transform:translateY(110vh)}}
@keyframes kflick{0%,100%{transform:none;opacity:1}58%{transform:translateX(-4px);opacity:.6}59%{transform:translateX(3px);opacity:1}60%{transform:none}}
#kt .in{position:relative;max-width:720px;margin:auto}
#kt .win{border:1px solid rgba(232,232,232,.4);margin:20px 0}
#kt .bar{border-bottom:1px solid rgba(232,232,232,.4);padding:4px 14px;color:#ff2a2a;letter-spacing:.3em;text-transform:uppercase}
#kt pre{font:inherit;font-size:1.15em;white-space:pre-wrap;overflow-wrap:anywhere;padding:18px;user-select:all;animation:kflick 4.5s infinite steps(1)}
#kt form{display:flex;gap:10px;align-items:center}
#kt input{flex:1;min-width:0;font:inherit;letter-spacing:inherit;color:inherit;text-shadow:inherit;background:transparent;border:0;border-bottom:2px solid #e8e8e8;padding:4px 0;caret-color:#ff2a2a;outline:none}
#kt input:focus{border-color:#19f0ff}
#kx{float:right;font:inherit;color:inherit;text-shadow:inherit;padding:2px 12px}
#kx:hover{color:#000}
#km{min-height:1.4em;margin-top:12px;color:#ff2a2a}
#kt .dim{opacity:.6}
@media(max-width:700px){#kb{top:58px;font-size:18px}}
@media(prefers-reduced-motion:reduce){#kt pre,#kt::after{animation:none}}`;
document.head.append(css);
document.body.insertAdjacentHTML('beforeend', `
<button id="kb" type="button">[ enter key ]</button>
<div id="kt" hidden role="dialog" aria-label="Key terminal"><div class="in">
<button id="kx" type="button">close</button>
<div id="kc"></div><div class="dim">ARCHIVE IS ENCRYPTED. A KEY IS REQUIRED.<br>there are rate limits in place.</div>
<div class="win"><div class="bar">puzzle</div><pre id="kp"></pre></div>
<div class="dim" id="kh"></div>
<form id="kf"><label for="ki">KEY&gt;</label><input id="ki" autocomplete="off" spellcheck="false"></form>
<div id="km" aria-live="polite"></div></div></div>`);
const $ = id => document.getElementById(id);
const un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
let level = 0, stage = FIRST, tries = 0, wait = 0, busy = false, solved = [];

async function open_(i, answer) {
  const [s, iv, d] = BOXES[i].map(un);
  const m = await crypto.subtle.importKey('raw', new TextEncoder().encode(answer), 'PBKDF2', false, ['deriveKey']);
  const k = await crypto.subtle.deriveKey({name:'PBKDF2', salt:s, iterations:200000, hash:'SHA-256'}, m, {name:'AES-GCM', length:256}, false, ['decrypt']);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM', iv}, k, d)));
}
function show() {
  if (stage.done) {
    $('kc').textContent = 'all channels open.';
    $('kp').textContent = 'ACCESS GRANTED';
    $('kh').textContent = 'the signal was real.';
    $('kf').hidden = true;
    return;
  }
  $('kc').textContent = `channel 0${level+1}/04 open.`;
  $('kp').textContent = stage.p;
  $('kh').textContent = '> ' + stage.h;
}
async function tryKey(raw) {
  const answer = raw.trim().toLowerCase().replace(/\s+/g, ' ').replace(/^the word is /, '');
  stage = await open_(level, answer);
  level++; solved.push(answer);
  try { localStorage.setItem('keys', JSON.stringify(solved)); } catch (e) {}
}
$('kf').onsubmit = async e => {
  e.preventDefault();
  if (busy || !$('ki').value.trim()) return;
  if (Date.now() < wait) { $('km').textContent = `ERR 0x29: SLOW DOWN (${Math.ceil((wait - Date.now())/1000)}s)`; return; }
  busy = true; $('km').textContent = 'decrypting...';
  try { await tryKey($('ki').value); $('km').textContent = ''; $('ki').value = ''; tries = 0; show(); }
  catch (err) {
    tries++;
    if (tries >= 3) wait = Date.now() + Math.min(60, 5 * (tries - 2)) * 1000;
    $('km').textContent = `ERR 0x20: KEY REJECTED [attempt ${tries}]`;
  }
  busy = false;
};
$('kb').onclick = () => { $('kt').hidden = false; $('ki').focus(); };
$('kx').onclick = () => { $('kt').hidden = true; };
addEventListener('keydown', e => { if (e.key === 'Escape') $('kt').hidden = true; });
(async () => {
  busy = true;
  try { for (const a of JSON.parse(localStorage.getItem('keys') || '[]')) await tryKey(a); } catch (e) {}
  busy = false; show();
})();
})();
