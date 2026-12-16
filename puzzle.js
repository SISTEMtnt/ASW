(() => {
const FIRST = {"p":"Njc3NTcyMjA2YTYyNjU3MTIwNzY2NjIwNjk2Mjc2NzE=","h":"three coats of paint. peel them from the outside."};
const BOXES = [["Ih3GAFK8xTS162APBsOOPg==","lJ0zLPNp1k96jCof","ZDXlIk96+J3JumSgtLVtGc+8zPEvsNV3k2B9EW8ZA9L8+ySnRY7fEOgpoItEmr2Xw0OxvATwLiCr2LiwWzgX5DcekI2lvwIdsHURoG2Wz3ize+iDPbL0hvmCOv2MPcm1Msp47ueNSDslU0KZspoXfemPbwqsBhWikdRibaA9"],["KQpJWIJMjzrcnCtMMH096w==","dALWdoN0GDuCmK7z","lra+9FCIRVEQlhpXTQDuoI2RJqgBQSgaEw+VdLnNw/kJONtoaobh/IlX07G6E8j63XTw/V2INQJwQX0raOgXaxnvIu1ms6afJcN4pAY426cjV+ElmwVq90Jv4RRZeiX8DOOKSZV906MOX97oDS12pfaNZUwoEilpZFuFM4pl+bJ03kG06g=="],["yXGRehZMLKEH7+ppS8+7Gw==","YIyS3d5UPCKcVoPw","eIdyfrl4iS1BLPtS+42D5HNxMz7ul/fu9ExFoFnMa45plKlQ1k4MfL6yTI6LqZARggrpDOl2536UxsrT12dlsoGJ8QRMmr6nEHMtNNPf5WHm8UqsEP9iTU0m0kzuSFk8qfCxksrQVdzVyBSo+Wm4xCQZzi51SrmnD/tpWc8qWuamnZknNACXx2oczilz9GFu/Tgy3MyU2b7+4bEd7kRfGQ3W2x9Nt2XddTsFDmvllQ7p925J73Y4HEgS67ERkJ3gLMNRtdmgSVlcXgc4BrOWTibWNVNi2IY4x7Fy5pgfYiSsWdx6nNRK4riOAGJKAYprKxJ00JVGcdqTwg0flCDyc0yuBdlwYl3HYGq3Z6NSbbKHO7p4l7s2HZgZh9bnuGvGBHN56YM2RknuYzOql1Fkz/IFHJKvDrEABo7bmRG0pQ=="],["A+zuPTdIMtZjlrbrfBR8gQ==","sjNWFImPqMH+R9cH","nI0Te4/Vr1Q+hsadEciP5LrgmebpP9O3gQ0="]];
const css = document.createElement('style');
css.textContent = `
#kb{position:fixed;z-index:7;top:22px;left:50%;transform:translateX(-50%);white-space:nowrap}
#kb,#kx,#kt input{font:inherit;font-family:VT323,monospace;background:#0a0612;color:#b996ee;border:1px solid #5b4485;cursor:pointer}
#kb{font-size:22px;padding:4px 14px}
#kt{position:fixed;inset:0;z-index:20;background:rgba(5,2,10,.97);color:#d9ccf5;font:clamp(18px,2.4vw,24px)/1.35 VT323,monospace;overflow:auto;padding:24px;text-shadow:0 0 8px #9b6fe0}
#kt[hidden]{display:none}
#kt .in{max-width:680px;margin:auto}
#kt .win{border:1px solid #5b4485;margin:18px 0}
#kt .bar{border-bottom:1px solid #5b4485;padding:4px 14px;color:#a98ad8}
#kt pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere;padding:16px;user-select:all}
#kt form{display:flex;gap:8px;align-items:center}
#kt input{flex:1;min-width:0;padding:6px 10px;cursor:text}
#kx{float:right;padding:2px 10px}
#km{min-height:1.4em;margin-top:10px;color:#ff5fae}
#kt .dim{color:#7e67a8}
@media(max-width:700px){#kb{top:58px;font-size:18px}}`;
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
