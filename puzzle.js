(() => {
const FIRST = {"p":"NDUzOTM2MjA0ODQwNDMzNTIwM2E0NDIwNDc0MDNhMzU=","h":"three coats of paint. the last one spins by 47."};
const BOXES = [["mfHtOO7pOGu7ZLxxgjjGDg==","/2tGc9btmjB7lh/I","AV9UnV7qIp9YSgVgX+RpIRVLogNHk4H5tjQmZWQ4GfpEmdcDRJxxep7G4M+tUKjNAhc4bXgeP5zsWto6iPFbE1XbtcfRp8EUbHq6RpbktNGKZffJNkYFhqvijZvj02Yor3VMbaKyihaSYKOP"],["7AnpMmZZqZE0sxybqLPhFA==","z4+9s9YcGj9IHvvF","t18Zi1YqBrtjuFD3Nn9aUXXeJCd7b3Ss+rgNMoldgLwHtDMz3ac47laV0heFQKjkOqHsj4jHbOk1iQzF+KVvTOESkPpdQEUetd/jjfNVuUvlCpoyIs6cvjSLnk6/cCNDhcjeNPXPyYtWqEmif2PQ9awi0Q=="],["PV5G9rxhf9WE8OYdtuifuA==","hnvG7N3np92AKUVF","dD1TISvjNAnGVvupLZp6wN0eY6JzcQzsvSKuZZ+r+CmYFGtjugCB5POtPj19A0qMVANxk+0AoBi2OuiL9Qx3HnKSQcBi3w9/DjVju6N/eRLj1uExg5wqd3J5xPThJmrgfNLY0Tou+jVEykdW3+nKXpcFWUhhLA+xHjWN0W7THXfRsZJ/GmT+YkLv1Ty27uK4Syhk7+rt9mT0RRXolgi0Ef8Xr1DhChiPC1E="],["22QzpCCjG6COHgtKg2TVpQ==","zXNfLXTKCupUAt94","/cO7L3zVhnw+0m2NXYJSiD7/+hjCG43lbUqLB9Q7JCS4kuJz+TK22tOL0PqXg49/O4zrzPIJzfRle/5LCdQWy6G+wSkwsoGQXJeN5XTs0IVzrPiLPI4kJgfBWO9M4bJf5zGMncCE3sk7GpIxmE80MqQXcAKZaa+L4r2+NvJKPx8wVAcf6Nfv6i3Im+fFcX6vmIKdFI96j6dd/C2DNNLpfE1K0hk0tVTz"],["SerQuS7obWucTjZ6Z0GGvw==","3dLfCLOiiKEwB98c","MnC5NCbij2LzBLTThQuA035nu5MwXzlpPsWPiDTzB1AwzLAypL9h0dAXnR+KGblq6JsYZpaaEbwArn0prIOurwwg/N+lqKVNGIjg7Luw3hChL/3zynJt8+piXNtsLNriJgJHn9AsWOiSuISG9w3zTgd1E0MMcO+m/aKlYRJXxwqh9YHlD1mC1pSxcqQEJbYYcfQAEPjNy8swXnlIgBYXFktUUF0sxE0fUvo/Jsow3M9vKTXTPezm8RUJQEXWNtrR7RRRzweLz+xc6QOH8Fsnfe3pedlWj5d1244HDUPi00gKD8Lfd22JONn+vZuEMPsfgQXdbAjNXhkqJ0x/NhTZq3vwmJql3oLMqM2rNwmqoCT94e6BC6Uk6e4j7u+SKCFpx/LlbxKDySvqw+0kgQ=="],["5UB1aBK/TgW1wlZmDMVBCQ==","B6ZRM2q+1akJpU00","Z3LHE1Ksh2wrknpf/Iv1Febj2KTmQum//6s="]];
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
  $('kc').textContent = `channel 0${level+1}/06 open.`;
  $('kp').textContent = stage.p;
  $('kh').textContent = '> ' + stage.h;
}
async function tryKey(raw) {
  const answer = raw.trim().toLowerCase().replace(/\s+/g, ' ').replace(/^the word is /, '');
  stage = await open_(level, answer);
  level++; solved.push(answer);
  try { localStorage.setItem('keys2', JSON.stringify(solved)); } catch (e) {}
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
  try { for (const a of JSON.parse(localStorage.getItem('keys2') || '[]')) await tryKey(a); } catch (e) {}
  busy = false; show();
})();
})();
