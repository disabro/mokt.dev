#!/usr/bin/env node
// Is the copied card the same as on the site? Opens the live page and the copy in Chrome and compares them, 10 checks.
//   node check.mjs out/card.html [--json] [--shots folder]
// Needs Node.js 22+ and Google Chrome. The live page is measured on every run, so the test survives changes on the site.
// Not checked: the thin lines on the sides — on the site they belong to the grid around the card, not to the card.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { pathToFileURL } from 'node:url'
const PAGE = 'https://github.com/pricing', CARD = '[data-testid="PricingOptions__item"]:nth-of-type(2)'
const TITLE = 'Team', BUTTON = 'Continue with Team', FOLD = 'Everything from Free, plus:', INSIDE = 'Draft pull requests'
const file = process.argv[2], opt = (k) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] || true : null }
if (!file) { console.error('node check.mjs <card.html>'); process.exit(2) }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const CHROME = process.env.CHROME || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p))
if (!CHROME) { console.error('Google Chrome not found; set CHROME=/path/to/chrome'); process.exit(2) }
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'card-check-'))
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' })
const bye = () => { try { chrome.kill() } catch { /* closed */ } try { fs.rmSync(prof, { recursive: true, force: true, maxRetries: 8, retryDelay: 150 }) } catch { /* busy */ } }
process.on('exit', bye); for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => process.exit(1))
setTimeout(() => { console.error('timeout'); process.exit(3) }, 90000).unref()
let port; for (let i = 0; i < 150 && !port; i++) { await sleep(100); try { port = fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0] } catch { /* starting */ } }

async function tab(url) {
  const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json()
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r })
  let id = 0, loaded = false; const wait = new Map()
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.method === 'Page.loadEventFired') loaded = true; if (wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id) } }
  const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })
  const ev = async (e) => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails).slice(0, 300)); return r.result?.result?.value }
  await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false }); await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] })
  await send('Page.navigate', { url }); for (let i = 0; i < 300 && !loaded; i++) await sleep(100)
  await ev('document.fonts.ready.then(()=>1)'); await sleep(1500)
  return { send, ev }
}

// runs in the page: every visible piece of text with its place and style, the button, the picture area
const measure = (rootSel) => `(()=>{
  const root=${rootSel ? `document.querySelector(${JSON.stringify(rootSel)})` : 'document.body'}; if(!root) return null
  const norm=s=>s.replace(/\\s+/g,' ').trim(), w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT), t=[], letters=[]
  while(w.nextNode()){const n=w.currentNode,s=norm(n.data);if(!s||/^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT)$/.test(n.parentElement.tagName))continue
    const r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect();if(b.width<2||b.height<2||!n.parentElement.checkVisibility({opacityProperty:true,visibilityProperty:true}))continue
    const c=getComputedStyle(n.parentElement);t.push({s,x:b.left+scrollX,y:b.top+scrollY,w:b.width,h:b.height,size:parseFloat(c.fontSize),weight:c.fontWeight,color:c.color,el:n.parentElement})
    let i=0;for(const ch of n.data){const from=i;i+=ch.length;if(!ch.trim())continue;r.setStart(n,from);r.setEnd(n,i);const q=r.getBoundingClientRect();letters.push([ch,q.left+scrollX,q.top+scrollY,q.right+scrollX,q.bottom+scrollY,parseFloat(c.fontSize),c.fontWeight,c.color])}}
  const title=t.find(i=>i.s===${JSON.stringify(TITLE)}); if(!title) return {text:norm(root.innerText),t:[],letters}
  // the button: the nearest ancestor of its label with a background
  let b=t.find(i=>i.s===${JSON.stringify(BUTTON)})?.el; while(b&&b!==root&&/^(rgba\\(0, 0, 0, 0\\)|transparent)$/.test(getComputedStyle(b).backgroundColor)) b=b.parentElement
  let button=null; if(b&&b!==root){const q=b.getBoundingClientRect(),c=getComputedStyle(b);button={x:q.left+scrollX,y:q.top+scrollY,w:q.width,h:q.height,bg:c.backgroundColor,radius:c.borderTopLeftRadius};window.__button=b}
  return {text:norm(root.innerText),title:{x:title.x,y:title.y},button,bottom:Math.max(...t.map(i=>i.y+i.h)),letters,t:t.map(({el,...i})=>i)}})()`
const click = async (T, text) => { const p = await T.ev(`(()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode;if(n.data.replace(/\\s+/g,' ').trim()===${JSON.stringify(text)}&&n.parentElement.checkVisibility()){n.parentElement.scrollIntoView({block:'center',behavior:'instant'});const r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect();if(b.width>2)return{x:b.left+b.width/2,y:b.top+b.height/2}}}})()`)
  if (!p) return; await sleep(200); for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await T.send('Input.dispatchMouseEvent', { type, ...p, ...(type === 'mouseMoved' ? {} : { button: 'left', clickCount: 1 }) }); await sleep(700) }
const shown = (T, root, text) => T.ev(`(()=>{const r=${root ? `document.querySelector(${JSON.stringify(root)})` : 'document.body'},w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode;if(n.data.replace(/\\s+/g,' ').trim()===${JSON.stringify(text)}){const g=document.createRange();g.selectNodeContents(n);const b=g.getBoundingClientRect(),e=n.parentElement;if(b.height<2||!e.checkVisibility({opacityProperty:true,visibilityProperty:true}))return false;for(let p=e;p&&p!==document.body;p=p.parentElement){const q=p.getBoundingClientRect();if(getComputedStyle(p).overflowY!=='visible'&&(b.top>=q.bottom-1||b.bottom<=q.top+1))return false}return true}}return false})()`)
async function read(url, root) {
  const T = await tab(url), m = await T.ev(measure(root)); if (!m) throw new Error('the card is not on the page: ' + url)
  if (!m.title) return { m }
  const clip = { x: Math.max(0, m.title.x), y: Math.max(0, m.title.y - 8), width: 368, height: 0, scale: 1 }; T.clip = clip
  const out = { m, T, root }
  if (m.button) {   // hover the real button with a real mouse
    // a background tab does not play transitions: without this the color would be read halfway
    await T.ev(`(()=>{const s=document.createElement('style');s.textContent='*,*::before,*::after{transition:none!important}';document.head.append(s)})()`)
    const p = await T.ev(`(()=>{__button.scrollIntoView({block:'center',behavior:'instant'});const q=__button.getBoundingClientRect();return{x:q.left+q.width/2,y:q.top+q.height/2}})()`)
    await sleep(200); await T.send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...p }); await sleep(700); out.hover = await T.ev('getComputedStyle(__button).backgroundColor')
    await T.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 2, y: 2 }); await sleep(500)
  }
  return out
}
// on a busy computer a page may still be drawing: shoot until two pictures in a row are the same
// the cookie banner may slide over the site's card at any moment: anything fixed on the site outside the card is hidden (a copy is shot as it is)
const bare = (r) => r.root && r.T.ev(`(()=>{const c=document.querySelector(${JSON.stringify(r.root)});for(const e of document.querySelectorAll('body *'))if(!c.contains(e)&&!e.contains(c)&&/fixed|sticky/.test(getComputedStyle(e).position))e.style.setProperty('visibility','hidden','important')})()`)
const shot = async (r, height) => { let last; for (let n = 0; n < 6; n++) { await bare(r); const d = (await r.T.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { ...r.T.clip, height } })).result?.data; if (d && d === last) return d; last = d; await sleep(400) } return last }
const isUrl = /^https?:/.test(file)
const [site, copy] = await Promise.all([read(PAGE, CARD), read(isUrl ? file : pathToFileURL(path.resolve(file)).href, isUrl ? CARD : null)])
// colors may be written differently (oklab, color-mix): the browser turns each into red, green, blue
const colors = await site.T.ev(`(()=>{const x=new OffscreenCanvas(1,1).getContext('2d',{willReadFrequently:true}),o={};for(const c of ${JSON.stringify([...new Set([...site.m.t, ...copy.m.t].map((i) => i.color).concat(site.hover, copy.hover, site.m.button?.bg, copy.m.button?.bg).filter(Boolean))])}){x.clearRect(0,0,1,1);x.fillStyle=c;x.fillRect(0,0,1,1);const d=x.getImageData(0,0,1,1).data;o[c]=[d[0],d[1],d[2],d[3]/255]}return o})()`)
const S = site.m, C = copy.m, rgb = (c) => colors[c] || [], near = (a, b) => { const x = rgb(a), y = rgb(b); return x.length > 2 && y.length > 2 && [0, 1, 2].every((i) => Math.abs(x[i] - y[i]) <= 3) && Math.abs((x[3] ?? 1) - (y[3] ?? 1)) < 0.05 }
const checks = [], add = (name, ok, note = '') => checks.push({ name, ok: !!ok, note })
const flat = (s) => s.replace(/\s/g, ''), lost = S.t.filter((i) => !flat(C.text).includes(flat(i.s)))
add('All the text is there', !lost.length, lost.length ? 'missing: ' + lost.slice(0, 3).map((i) => i.s).join(' · ') : '')
// pairs: each piece of the site's text and the same letters in the copy, however the copy splits them into elements ("$" + "4" or "$4")
const box = (L) => L.length && { x: Math.min(...L.map((l) => l[1])), y: Math.min(...L.map((l) => l[2])), w: Math.max(...L.map((l) => l[3])) - Math.min(...L.map((l) => l[1])), styles: L.map((l) => ({ size: l[5], weight: l[6], color: l[7] })) }
const finder = (letters) => { const line = letters.map((l) => l[0]).join(''), at = []; letters.forEach((l, n) => { for (let k = 0; k < l[0].length; k++) at.push(n) }); let from = 0
  return (s) => { let k = line.indexOf(s, from); if (k < 0) k = line.indexOf(s); if (k < 0) return null; from = k + s.length; return box(letters.slice(at[k], at[k + s.length - 1] + 1)) } }
const inSite = finder(S.letters), inCopy = finder(C.letters), pairs = S.t.map((a) => [{ ...a, ...inSite(flat(a.s)) }, inCopy(flat(a.s))])
const share = (name, f) => { const bad = pairs.filter(([a, b]) => !b || !f(a, b)); add(name, bad.length <= pairs.length * 0.05, bad.length ? `${bad.length} of ${pairs.length} differ, e.g. "${bad[0][0].s.slice(0, 40)}"` : '') }
share('Same font (text widths)', (a, b) => Math.abs(a.w - b.w) <= 1.5)
share('Same font sizes and weights', (a, b) => b.styles.every((l) => Math.abs(a.size - l.size) < 0.3 && a.weight === l.weight))
share('Same text colors', (a, b) => b.styles.every((l) => near(a.color, l.color)))
share('Everything in the same place', (a, b) => C.title && Math.abs((a.x - S.title.x) - (b.x - C.title.x)) <= 2 && Math.abs((a.y - S.title.y) - (b.y - C.title.y)) <= 2)
const b = C.button, B = S.button
add('Button: same size', b && Math.abs(b.w - B.w) <= 2 && Math.abs(b.h - B.h) <= 2, b ? `${Math.round(b.w)}×${Math.round(b.h)}, on the site ${Math.round(B.w)}×${Math.round(B.h)}` : 'no button')
add('Button: same color and corners', b && near(b.bg, B.bg) && Math.abs(parseFloat(b.radius) - parseFloat(B.radius)) < 1, b ? `${b.bg} ${b.radius}, on the site ${B.bg} ${B.radius}` : 'no button')
let diff = null
if (C.title) {
  const h = Math.ceil(S.bottom - S.title.y + 16), [p, q] = [await shot(site, h), await shot(copy, h)]
  if (opt('shots')) { fs.mkdirSync(opt('shots'), { recursive: true }); fs.writeFileSync(path.join(opt('shots'), 'site.png'), Buffer.from(p, 'base64')); fs.writeFileSync(path.join(opt('shots'), 'copy.png'), Buffer.from(q, 'base64')) }
  // lost: 24 px squares where most of the drawing is gone — a missing icon is too small for the overall percentage
  // slight blur: at half a pixel aside the same letters get different edges
  // a one-pixel shift from rounding is not a difference: each pixel looks for its color in the neighbors too
  const T = await tab('about:blank')
  diff = await T.ev(`(async()=>{const L=async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();const c=new OffscreenCanvas(i.width,i.height).getContext('2d');c.filter='blur(1px)';c.drawImage(i,0,0);return c.getImageData(0,0,i.width,i.height)};const a=await L(${JSON.stringify(p)}),b=await L(${JSON.stringify(q)});const W=a.width,H=a.height,far=(p,q,i,k)=>Math.abs(p[i]-q[k])+Math.abs(p[i+1]-q[k+1])+Math.abs(p[i+2]-q[k+2])>60,T=24,cols=Math.ceil(W/T),miss=(p,q)=>{let n=0;const ink={},gone={};for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=(y*W+x)*4,t=Math.floor(y/T)*cols+Math.floor(x/T);if(far(p,p,i,0))ink[t]=(ink[t]||0)+1;let ok=false;for(let v=-1;v<2&&!ok;v++)for(let u=-1;u<2&&!ok;u++)ok=!far(p,q,i,((y+v)*W+x+u)*4);if(!ok){n++;gone[t]=(gone[t]||0)+1}}return{all:n/(W*H)*100,lost:Object.keys(ink).filter(t=>ink[t]>12&&(gone[t]||0)>ink[t]*.5).length}},A=miss(a.data,b.data),Z=miss(b.data,a.data);return{all:Math.max(A.all,Z.all),lost:Math.max(A.lost,Z.lost)}})()`)
}
add('Looks the same in a screenshot', diff && diff.all < 1 && diff.lost < 2, diff ? `${diff.all.toFixed(2)}% of pixels differ, ${diff.lost} small areas do not match` : '')
add('Button changes color on hover', copy.hover && near(copy.hover, site.hover) && !near(site.hover, B.bg), `${copy.hover || '—'}, on the site ${site.hover}`)
let fold = false
if (C.title && await shown(copy.T, isUrl ? CARD : null, INSIDE)) { await click(copy.T, FOLD); const closed = !(await shown(copy.T, isUrl ? CARD : null, INSIDE)); await click(copy.T, FOLD); fold = closed && await shown(copy.T, isUrl ? CARD : null, INSIDE) }
add('The list folds and unfolds', fold)
const score = checks.filter((c) => c.ok).length
if (opt('json')) console.log(JSON.stringify({ score, of: checks.length, diff, checks }))
else { for (const c of checks) console.log((c.ok ? '✓ ' : '✗ ') + c.name + (c.note && !c.ok ? ' — ' + c.note : '')); console.log(`\n${score} of ${checks.length}`) }
process.exit(0)
