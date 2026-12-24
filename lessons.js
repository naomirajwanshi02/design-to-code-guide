/* One entry per live editor.
   edit: which language the reader changes (css if left out). line: the line selected at the start, counted from 0.
   base: CSS from earlier steps, already applied. extra: a helper shown under the result, such as a contrast meter.
   goals: css goals name a selector, property and value. Others give a test and the finished code. */
window.LESSONS = {
first: { line: 1,
html: `<button class="button">Add to bag</button>`,
css: `.button {
  background: #00463c;
  color: white;
  padding: 8px;
  border-radius: 0px;
  border: none;
}`, h: 170, goals: [
 { t: 'Round the corners: make <code>border-radius</code> 12px', sel: '.button', prop: 'border-radius', val: '12px', is: '12px', on: '.button' },
 { t: 'Give the text more room: make <code>padding</code> 16px', sel: '.button', prop: 'padding', val: '16px' },
 { t: 'Change the <code>background</code> to any other colour', sel: '.button', prop: 'background', val: '#5b3cc4', test: `cs('.button','backgroundColor')!=='rgb(0, 70, 60)'&&cs('.button','backgroundColor')!=='rgba(0, 0, 0, 0)'` }] },

panel: { line: 3,
html: `<div class="card">
  <h2>Morning run</h2>
  <p>5 km along the river</p>
</div>`,
css: `.card {
  width: 240px;
  padding: 24px;
  border-radius: 16px;
  background: #e6f5c8;
  border: 2px solid #00463c;
  opacity: 1;
}`, h: 220, goals: [
 { t: 'Corner radius 32', sel: '.card', prop: 'border-radius', val: '32px' },
 { t: 'Width 280', sel: '.card', prop: 'width', val: '280px' },
 { t: 'Layer opacity 50%, which CSS writes as 0.5', sel: '.card', prop: 'opacity', val: '0.5' }] },

tags: { edit: 'html', line: 1,
css: `h1{font-size:28px;margin:0 0 6px}h2{font-size:21px;margin:14px 0 4px}p{margin:0 0 12px}button{background:#00463c;color:#fff;border:0;border-radius:10px;padding:11px 18px;font-weight:600}a{color:#00695a}`,
html: `<main>
  <h1>Pottery class</h1>
  <p>Make your first bowl in two hours.</p>
  <a href="map.html">See the map</a>
</main>`, h: 250, goals: [
 { t: 'Change the heading to any words you like', test: `q('h1')&&q('h1').textContent.trim()&&q('h1').textContent!=='Pottery class'`,
   code: `<main>\n  <h1>My first page</h1>\n  <p>Make your first bowl in two hours.</p>\n  <a href="map.html">See the map</a>\n</main>` },
 { t: 'Add a line before <code>&lt;/main&gt;</code>: <code>&lt;button&gt;Book a place&lt;/button&gt;</code>', test: `q('main button')&&q('main button').textContent.trim()`,
   code: `<main>\n  <h1>My first page</h1>\n  <p>Make your first bowl in two hours.</p>\n  <a href="map.html">See the map</a>\n  <button>Book a place</button>\n</main>` }] },

fields: { edit: 'html', line: 1,
css: `label{display:block;font-weight:600;font-size:14px;margin-bottom:4px}input{display:block;padding:10px;border:1px solid #8a9a94;border-radius:8px;margin-bottom:14px;width:100%;max-width:300px}button{background:#00463c;color:#fff;border:0;border-radius:10px;padding:11px 18px;font-weight:600}`,
html: `<form>
  <label for="email">Email</label>
  <input id="email" type="text">
  <button>Sign up</button>
</form>`, h: 210, goals: [
 { t: 'Change <code>type="text"</code> to <code>type="email"</code>. Phones will then show a keyboard with @', test: `q('#email')&&q('#email').getAttribute('type')==='email'`,
   code: `<form>\n  <label for="email">Email</label>\n  <input id="email" type="email">\n  <button>Sign up</button>\n</form>` },
 { t: 'Add <code>required</code> before the <code>&gt;</code> of the input, then press Sign up while it\'s empty', test: `q('#email')&&q('#email').required`,
   code: `<form>\n  <label for="email">Email</label>\n  <input id="email" type="email" required>\n  <button>Sign up</button>\n</form>` }] },

flex: { line: 2,
html: `<div class="row">
  <div class="item">One</div>
  <div class="item">Two</div>
  <div class="item">Three</div>
</div>`,
css: `.row {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  gap: 4px;
  padding: 12px;
  background: #e6f5c8;
}
.item {
  background: #00463c;
  color: white;
  padding: 16px;
}`, h: 270, goals: [
 { t: 'Set the gap to 16px', sel: '.row', prop: 'gap', val: '16px' },
 { t: 'Push the items to both edges with <code>space-between</code>', sel: '.row', prop: 'justify-content', val: 'space-between' },
 { t: 'Stack them top to bottom with <code>column</code>', sel: '.row', prop: 'flex-direction', val: 'column' }] },

fill: { line: 13,
html: `<div class="message">
  <div class="avatar">MB</div>
  <div class="text">Sent you the new screens</div>
  <button class="open">Open</button>
</div>`,
css: `.message {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  background: #e6f5c8;
}
.avatar {
  background: #00463c;
  color: white;
  padding: 12px;
}
.text {
  flex: none;
}
.open {
  padding: 12px;
}`, h: 150, goals: [
 { t: 'Make the text fill the leftover space: <code>flex: 1</code>', sel: '.text', prop: 'flex', val: '1', test: `cs('.text','flexGrow')==='1'` },
 { t: 'Center everything up and down with <code>align-items</code>', sel: '.message', prop: 'align-items', val: 'center' }] },

grid: { line: 2,
html: `<div class="gallery">
  <div class="tile first">1</div>
  <div class="tile">2</div>
  <div class="tile">3</div>
  <div class="tile">4</div>
  <div class="tile">5</div>
</div>`,
css: `.gallery {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}
.tile {
  background: #c9e9a8;
  padding: 12px;
}
.first {
  background: #ff6f59;
  grid-column: auto;
}`, h: 330, goals: [
 { t: 'Make three equal columns: <code>1fr 1fr 1fr</code>', sel: '.gallery', prop: 'grid-template-columns', val: '1fr 1fr 1fr', test: `cs('.gallery','gridTemplateColumns').split(' ').length===3` },
 { t: 'Make the first tile two columns wide with <code>span 2</code>', sel: '.first', prop: 'grid-column', val: 'span 2', test: `cs('.first','gridColumnStart').includes('span 2')` }] },

badge: { line: 9,
html: `<div class="card">
  <span class="badge">Sale</span>
  <p>Linen shirt</p>
</div>`,
css: `.card {
  position: relative;
  padding: 24px;
  background: #e6f5c8;
}
.badge {
  background: #ff6f59;
  padding: 4px 10px;
  border-radius: 20px;
  position: static;
  top: 12px;
  right: 12px;
}`, h: 190, goals: [
 { t: 'Lift the badge into the corner: <code>position: absolute</code>', sel: '.badge', prop: 'position', val: 'absolute' },
 { t: 'Now move it closer to the top: <code>top: 4px</code>', sel: '.badge', prop: 'top', val: '4px', test: `cs('.badge','position')==='absolute'&&cs('.badge','top')==='4px'` }] },

rem: { line: 1,
html: `<h1 class="title">Good morning</h1>
<p class="body">Three things to do today.</p>`,
css: `.title {
  font-size: 1rem;
  line-height: 1.2;
}
.body {
  font-size: 1rem;
  line-height: 1.5;
}`, h: 200, goals: [
 { t: 'Make the title 32px by writing <code>2rem</code>', sel: '.title', prop: 'font-size', val: '2rem', is: '32px' },
 { t: 'Make the body 20px. Hint: 20 ÷ 16', sel: '.body', prop: 'font-size', val: '1.25rem', is: '20px' }] },

media: { width: 640, line: 6,
html: `<div class="cards">
  <div class="card">Day 1</div>
  <div class="card">Day 2</div>
</div>`,
css: `.cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (min-width: 500px) {
  .cards {
    flex-direction: column;
  }
}

.card {
  flex: 1;
  background: #c9e9a8;
  padding: 24px;
}`, h: 230, goals: [
 { t: 'On wide screens, put the cards side by side: change line 9 to <code>row</code>. Then drag the Screen width slider and watch it switch at 500px', test: `innerWidth>=500&&cs('.cards','flexDirection')==='row'`,
   code: `.cards {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n@media (min-width: 500px) {\n  .cards {\n    flex-direction: row;\n  }\n}\n\n.card {\n  flex: 1;\n  background: #c9e9a8;\n  padding: 24px;\n}` }] },

hover: { line: 8,
html: `<button class="button">Hover over me</button>`,
css: `.button {
  background: #00463c;
  color: white;
  padding: 16px;
  border: none;
  border-radius: 12px;
}
.button:hover {
  background: #00463c;
}
.button:active {
  opacity: 0.6;
}`, h: 170, goals: [
 { t: 'Pick a different hover colour on line 9, then point at the button (or tap it on a phone)', sel: '.button:hover', prop: 'background', val: '#ff6f59', test: `!/hover \\{\\s*background: #00463c;/.test(document.getElementById('u').textContent)&&/hover \\{\\s*background: ?[^;]+;/.test(document.getElementById('u').textContent)` }] },

vars: { line: 1,
html: `<div class="card">
  <h2>Weekend tote</h2>
  <button class="button">Shop now</button>
</div>`,
css: `:root {
  --brand: #00463c;
  --corner: 4px;
}
.card {
  border: 2px solid var(--brand);
  border-radius: var(--corner);
  padding: 20px;
}
.button {
  background: var(--brand);
  border-radius: var(--corner);
  color: white;
  padding: 12px;
  border: none;
}`, h: 230, goals: [
 { t: 'Change <code>--brand</code> once. Watch the border and button both change', sel: ':root', prop: '--brand', val: '#5b3cc4', test: `cs('.button','backgroundColor')!=='rgb(0, 70, 60)'&&cs('.button','backgroundColor')===cs('.card','borderTopColor')` },
 { t: 'Set <code>--corner</code> to 16px', sel: ':root', prop: '--corner', val: '16px', test: `cs('.card','borderTopLeftRadius')==='16px'&&cs('.button','borderTopLeftRadius')==='16px'` }] },

winner: { line: 7,
html: `<p class="intro" id="hello">What colour am I?</p>`,
css: `p {
  color: #00463c;
}
.intro {
  color: #5b3cc4;
}
.intro {
  color: #a63d22;
}`, h: 110, goals: [
 { t: 'Three rules want this text. The last class wins. Delete the last rule (lines 7 to 9) and see who wins next', test: `cs('p','color')==='rgb(91, 60, 196)'`, code: `p {\n  color: #00463c;\n}\n.intro {\n  color: #5b3cc4;\n}` },
 { t: 'Add <code>#hello { color: #c1121f; }</code> at the very <b>top</b>, over three lines. An id beats a class even when it comes first', test: `cs('p','color')==='rgb(193, 18, 31)'`, code: `#hello {\n  color: #c1121f;\n}\np {\n  color: #00463c;\n}\n.intro {\n  color: #5b3cc4;\n}` }] },

shadow: { line: 4,
html: `<div class="card">Boarding pass</div>`,
css: `.card {
  background: white;
  padding: 32px;
  border-radius: 4px;
  box-shadow: none;
}`, h: 200, goals: [
 { t: 'Give the card a shadow. Try <b>soft</b>, then <b>strong</b>', sel: '.card', prop: 'box-shadow', val: '0 4px 12px rgba(0, 0, 0, 0.15)', test: `cs('.card','boxShadow')!=='none'` },
 { t: 'Round the corners to 20px', sel: '.card', prop: 'border-radius', val: '20px' }] },

transition: { line: 6,
html: `<button class="button">Hover over me</button>`,
css: `.button {
  background: #00463c;
  color: white;
  padding: 16px;
  border: none;
  border-radius: 12px;
  transition: none;
}
.button:hover {
  background: #ff6f59;
  transform: scale(1.1);
}`, h: 170, goals: [
 { t: 'Point at the button. It jumps. Now set <code>transition</code> to <b>0.2s, quick</b> and point at it again', sel: '.button', prop: 'transition', val: 'all 0.2s ease-out', test: `parseFloat(cs('.button','transitionDuration'))>0` },
 { t: 'Slow it down to <b>1s</b> and notice how it feels too slow for a button', sel: '.button', prop: 'transition', val: 'all 1s ease-out', test: `parseFloat(cs('.button','transitionDuration'))>=1` }] },

keyframes: { line: 5,
html: `<div class="dot"></div>`,
css: `.dot {
  width: 48px;
  height: 48px;
  border-radius: 48px;
  background: #ff6f59;
  animation: bounce 1s ease-in-out infinite alternate;
}
@keyframes bounce {
  from {
    transform: translateY(0px);
  }
  to {
    transform: translateY(40px);
  }
}`, h: 160, goals: [
 { t: 'Make it faster: change <code>1s</code> to <code>0.4s</code> on line 6', sel: '.dot', prop: 'animation', val: 'bounce 0.4s ease-in-out infinite alternate', test: `cs('.dot','animationDuration')==='0.4s'` },
 { t: 'Make it move further: change <code>40px</code> to <code>80px</code> on line 13', test: `/to \\{\\s*transform: translateY\\(80px\\)/.test(document.getElementById('u').textContent)`,
   code: `.dot {\n  width: 48px;\n  height: 48px;\n  border-radius: 48px;\n  background: #ff6f59;\n  animation: bounce 0.4s ease-in-out infinite alternate;\n}\n@keyframes bounce {\n  from {\n    transform: translateY(0px);\n  }\n  to {\n    transform: translateY(80px);\n  }\n}` }] },

jstext: { edit: 'js', line: 1,
css: `h1{margin:0}`, html: `<h1 class="title">Hello</h1>`,
js: `const title = document.querySelector(".title");
title.textContent = "Hello";`, h: 110, goals: [
 { t: 'Change <code>"Hello"</code> to your own words, keep the quote marks, and press Run', test: `q('.title').textContent.trim()&&q('.title').textContent!=='Hello'`, code: `const title = document.querySelector(".title");\ntitle.textContent = "I changed this with code";` }] },

jsclick: { edit: 'js', line: 2,
css: `button{background:#00463c;color:#fff;border:0;border-radius:10px;padding:14px 20px;font-weight:600}`, html: `<button class="save">Save</button>`,
js: `const button = document.querySelector(".save");

button.addEventListener("click", () => {
  button.textContent = "Save";
});`, h: 110, goals: [
 { t: 'On line 4, change <code>"Save"</code> to <code>"Saved"</code>. Press Run, then press the button in the result', test: `q('.save').textContent==='Saved'`, code: `const button = document.querySelector(".save");\n\nbutton.addEventListener("click", () => {\n  button.textContent = "Saved";\n});` }] },

jstoggle: { edit: 'js', line: 4,
css: `.menu{background:#e6f5c8;padding:14px;border-radius:12px;margin-top:10px;display:none}.menu.open{display:block}button{background:#00463c;color:#fff;border:0;border-radius:10px;padding:12px 18px;font-weight:600}`,
html: `<button class="menu-button">Menu</button>
<div class="menu">Home, Shop, About</div>`,
js: `const button = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");

button.addEventListener("click", () => {
  menu.classList.toggle("closed");
});`, h: 160, goals: [
 { t: 'The CSS shows the menu when it has the class <code>open</code>, but line 5 uses the wrong word. Fix it, press Run, then press Menu', test: `q('.menu').classList.contains('open')`, code: `const button = document.querySelector(".menu-button");\nconst menu = document.querySelector(".menu");\n\nbutton.addEventListener("click", () => {\n  menu.classList.toggle("open");\n});` }] },

jscount: { edit: 'js', line: 1,
css: `button{background:#00463c;color:#fff;border:0;border-radius:10px;padding:14px 20px;font-weight:600}`, html: `<button class="like">Likes: 0</button>`,
js: `const button = document.querySelector(".like");
let likes = 0;

button.addEventListener("click", () => {
  likes = likes + 1;
  button.textContent = "Likes: " + likes;
});`, h: 110, goals: [
 { t: 'Press the button in the result a few times until it reaches 3', test: `parseInt(q('.like').textContent.replace(/\\D/g,''))>=3`, code: `const button = document.querySelector(".like");\nlet likes = 3;\nbutton.textContent = "Likes: " + likes;\n\nbutton.addEventListener("click", () => {\n  likes = likes + 1;\n  button.textContent = "Likes: " + likes;\n});` },
 { t: 'Make each press add 10. Change the <code>1</code> on line 5, press Run, then press the button', test: `/^Likes: \\d*[1-9]0$/.test(q('.like').textContent)`, code: `const button = document.querySelector(".like");\nlet likes = 0;\n\nbutton.addEventListener("click", () => {\n  likes = likes + 10;\n  button.textContent = "Likes: " + likes;\n});` }] },

contrast: { line: 6,
html: `<div class="card">
  <p class="text">Doors open at seven.</p>
  <button class="button">Book</button>
</div>`,
css: `.card {
  background: #ffffff;
  border: 1px solid #d8e2dc;
  padding: 16px;
}
.text {
  color: #a3b4ad;
}
.button {
  background: #ff8f7d;
  color: white;
  padding: 12px;
  border: none;
}`, h: 330, extra: `<style>.mt{display:block;margin-top:16px;padding:10px 12px;border-radius:8px;font-size:15px;background:#ffd9d2;color:#6a1a0e}.mt.good{background:#d7f0c6;color:#16401b}</style><div id="ms"></div><script>window.ratio=(s,b)=>{const L=c=>c.match(/[\\d.]+/g).slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0),g=(e,p)=>L(getComputedStyle(document.querySelector(e))[p]),x=g(s,"color"),y=g(b,"backgroundColor");return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};const mt=()=>{document.getElementById("ms").innerHTML=[["Grey text",".text",".card"],["Button",".button",".button"]].map(([n,a,b])=>{const r=ratio(a,b),ok=r>=4.5;return\`<span class="mt \${ok?"good":""}"><b>\${n}: \${(Math.floor(r*10)/10).toFixed(1)}</b> \${ok?"Easy to read":"Too faint, needs 4.5"}</span>\`}).join("")};mt();setInterval(mt,150)</script>`, goals: [
 { t: 'Darken the grey text on line 7 until its number is 4.5 or more', sel: '.text', prop: 'color', val: '#4b5c56', test: `ratio('.text','.card')>=4.5` },
 { t: 'The white words on the button are too faint too. Make the button\'s <code>background</code> darker', sel: '.button', prop: 'background', val: '#b3341d', test: `ratio('.button','.button')>=4.5` }] },

names: { edit: 'html', line: 0,
css: `img{display:block;width:120px;border-radius:10px;margin-bottom:12px}.close,.save{display:inline-block;background:#00463c;color:#fff;border:0;border-radius:10px;padding:10px 18px;margin-right:8px;font-weight:600;cursor:pointer}`,
html: `<img src="bowl.svg">
<button class="close">×</button>
<div class="save">Save</div>`, h: 310, extra: `<div class="sr"><b>A screen reader would say</b><ol id="so"></ol></div><style>.sr{margin-top:18px;padding:12px 14px;border-radius:10px;background:#13201d;color:#fff}.sr ol{margin:6px 0 0;padding-left:20px}</style><script>const sr=()=>{const o=document.getElementById("so");o.textContent="";document.querySelectorAll("#r img,#r button,#r .save").forEach(e=>{const li=document.createElement("li"),n=e.getAttribute("aria-label")||e.textContent.trim();li.textContent=e.tagName==="IMG"?(e.hasAttribute("alt")?(e.alt.trim()?e.alt+", image":"(nothing, the image is skipped)"):"bowl.svg, image"):e.tagName==="BUTTON"?(n==="×"?"times":n||"no name")+", button":n+" (just text, nothing to press)";o.append(li)})};sr();new MutationObserver(sr).observe(document.getElementById("r"),{childList:true,subtree:true})</script>`, goals: [
 { t: 'Describe the picture: write <code>alt="A clay bowl"</code> after <code>&lt;img</code>, with a space before it', test: `q('img')&&q('img').alt.trim()`, code: `<img alt="A clay bowl" src="bowl.svg">
<button class="close">×</button>
<div class="save">Save</div>` },
 { t: 'The × button is read as "times". Name it: write <code>aria-label="Close"</code> after <code>&lt;button</code>', test: `q('button.close')&&(q('button.close').getAttribute('aria-label')||'').trim()`, code: `<img alt="A clay bowl" src="bowl.svg">
<button aria-label="Close" class="close">×</button>
<div class="save">Save</div>` },
 { t: 'Save only looks like a button. Change <code>div</code> to <code>button</code> in both places on line 3', test: `q('button.save')`, code: `<img alt="A clay bowl" src="bowl.svg">
<button aria-label="Close" class="close">×</button>
<button class="save">Save</button>` }] },

focus: { line: 8,
html: `<button class="button">Back</button>
<button class="button">Next</button>`,
css: `.button {
  background: #00463c;
  color: white;
  padding: 14px;
  border: none;
  border-radius: 10px;
}
.button:focus-visible {
  outline: none;
  outline-offset: 4px;
}`, h: 150, goals: [
 { t: 'Bring the outline back: choose <b>thick ring</b>. To see it, click the Back button in the Result, then press the Tab key', sel: '.button:focus-visible', prop: 'outline', val: '3px solid #ff6f59', test: `/outline: ?[^;]*[1-9][^;]*(solid|dashed|dotted|double)[^;]*;/.test(document.getElementById('u').textContent)` }] },

target: { line: 1,
html: `<button class="icon" aria-label="Close">×</button>`,
css: `.icon {
  width: 24px;
  height: 24px;
  padding: 0px;
  background: #00463c;
  color: white;
  border: none;
  border-radius: 8px;
}`, h: 160, extra: `<style>.mt{display:block;margin-top:16px;padding:10px 12px;border-radius:8px;font-size:15px;background:#ffd9d2;color:#6a1a0e}.mt.good{background:#d7f0c6;color:#16401b}</style><p id="tm" class="mt"></p><script>const tt=()=>{const r=document.querySelector(".icon").getBoundingClientRect(),w=Math.round(r.width),h=Math.round(r.height),ok=w>=44&&h>=44,t=document.getElementById("tm");t.className="mt"+(ok?" good":"");t.textContent=w+" by "+h+" pixels. "+(ok?"Easy to tap.":"Small for a fingertip.")};tt();setInterval(tt,150)</script>`, goals: [
 { t: 'Make it 44px wide', sel: '.icon', prop: 'width', val: '44px' },
 { t: 'Make it 44px tall', sel: '.icon', prop: 'height', val: '44px' }] },

card1: { edit: 'html', line: 2,
css: `.photo{display:block;width:240px}`,
html: `<article class="card">
  <img class="photo" src="bowl.svg" alt="A clay bowl">
  <h2 class="title">Name of the class</h2>
  <p class="text">Make your first bowl in two hours.</p>
  <div class="bottom">
    <span class="price">$40</span>
  </div>
</article>`, h: 380, goals: [
 { t: 'Change the heading to <code>Pottery class</code>', test: `q('h2')&&/^pottery class$/i.test(q('h2').textContent.trim())`, code: `<article class="card">
  <img class="photo" src="bowl.svg" alt="A clay bowl">
  <h2 class="title">Pottery class</h2>
  <p class="text">Make your first bowl in two hours.</p>
  <div class="bottom">
    <span class="price">$40</span>
  </div>
</article>` },
 { t: 'Under the price, add <code>&lt;button class="button"&gt;Book&lt;/button&gt;</code>', test: `q('.bottom button.button')&&q('.bottom button.button').textContent.trim()`, code: `<article class="card">
  <img class="photo" src="bowl.svg" alt="A clay bowl">
  <h2 class="title">Pottery class</h2>
  <p class="text">Make your first bowl in two hours.</p>
  <div class="bottom">
    <span class="price">$40</span>
    <button class="button">Book</button>
  </div>
</article>` }] },

card2: { line: 1, base: `h2,p{margin:0}.photo{display:block;width:100%}`,
html: `<article class="card">
  <img class="photo" src="bowl.svg" alt="A clay bowl">
  <h2 class="title">Pottery class</h2>
  <p class="text">Make your first bowl in two hours.</p>
  <div class="bottom">
    <span class="price">$40</span>
    <button class="button">Book</button>
  </div>
</article>`,
css: `.card {
  width: 220px;
  padding: 0px;
  background: #ffffff;
  border-radius: 0px;
}
.photo {
  border-radius: 0px;
}`, h: 370, goals: [
 { t: 'Card width 320', sel: '.card', prop: 'width', val: '320px' },
 { t: 'Card padding 20', sel: '.card', prop: 'padding', val: '20px' },
 { t: 'Card fill <code>#fff4e3</code>', sel: '.card', prop: 'background', val: '#fff4e3', test: `cs('.card','backgroundColor')==='rgb(255, 244, 227)'` },
 { t: 'Card corner radius 20', sel: '.card', prop: 'border-radius', val: '20px' },
 { t: 'Photo corner radius 12', sel: '.photo', prop: 'border-radius', val: '12px' }] },

card3: { line: 3, base: `h2,p{margin:0}.photo{display:block;width:100%}.card{width:320px;padding:20px;background:#fff4e3;border-radius:20px}.photo{border-radius:12px}`,
html: `<article class="card">
  <img class="photo" src="bowl.svg" alt="A clay bowl">
  <h2 class="title">Pottery class</h2>
  <p class="text">Make your first bowl in two hours.</p>
  <div class="bottom">
    <span class="price">$40</span>
    <button class="button">Book</button>
  </div>
</article>`,
css: `.card {
  display: flex;
  flex-direction: column;
  gap: 0px;
}
.bottom {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}`, h: 410, goals: [
 { t: 'Card gap 12', sel: '.card', prop: 'gap', val: '12px' },
 { t: 'Push the price and button to opposite edges with <code>space-between</code>. In Figma that\'s gap Auto', sel: '.bottom', prop: 'justify-content', val: 'space-between' }] },

card4: { line: 1, base: `h2,p{margin:0}.photo{display:block;width:100%}.card{width:320px;padding:20px;background:#fff4e3;border-radius:20px}.photo{border-radius:12px}.card{display:flex;flex-direction:column;gap:12px}.bottom{display:flex;justify-content:space-between;align-items:center}`,
html: `<article class="card">
  <img class="photo" src="bowl.svg" alt="A clay bowl">
  <h2 class="title">Pottery class</h2>
  <p class="text">Make your first bowl in two hours.</p>
  <div class="bottom">
    <span class="price">$40</span>
    <button class="button">Book</button>
  </div>
</article>`,
css: `.title {
  font-size: 16px;
  font-weight: 400;
  line-height: 1.2;
}
.text {
  color: #13201d;
}
.price {
  font-weight: 600;
}`, h: 420, goals: [
 { t: 'Title size 24', sel: '.title', prop: 'font-size', val: '24px' },
 { t: 'Title bold, which CSS writes as 700', sel: '.title', prop: 'font-weight', val: '700' },
 { t: 'Description colour <code>#4b5c56</code>', sel: '.text', prop: 'color', val: '#4b5c56', test: `cs('.text','color')==='rgb(75, 92, 86)'` }] },

card5: { line: 1, base: `h2,p{margin:0}.photo{display:block;width:100%}.card{width:320px;padding:20px;background:#fff4e3;border-radius:20px}.photo{border-radius:12px}.card{display:flex;flex-direction:column;gap:12px}.bottom{display:flex;justify-content:space-between;align-items:center}.title{font-size:24px;font-weight:700;line-height:1.2}.text{color:#4b5c56}.price{font-weight:600}`,
html: `<article class="card">
  <img class="photo" src="bowl.svg" alt="A clay bowl">
  <h2 class="title">Pottery class</h2>
  <p class="text">Make your first bowl in two hours.</p>
  <div class="bottom">
    <span class="price">$40</span>
    <button class="button">Book</button>
  </div>
</article>`,
css: `.button {
  background: #d8e2dc;
  color: white;
  padding: 4px;
  border: none;
  border-radius: 0px;
  font-weight: 600;
}
.button:hover {
  background: #00463c;
}`, h: 430, goals: [
 { t: 'Button fill <code>#00463c</code>, on line 2', sel: '.button', prop: 'background', val: '#00463c', test: `/^\\.button \\{[^}]*background: ?#00463c;/i.test(document.getElementById('u').textContent.trim())` },
 { t: 'Padding 12 top and bottom, 20 at the sides: type <code>12px 20px</code>', sel: '.button', prop: 'padding', val: '12px 20px' },
 { t: 'Corner radius 10', sel: '.button', prop: 'border-radius', val: '10px' },
 { t: 'Choose a different hover colour on line 10, then point at the button', sel: '.button:hover', prop: 'background', val: '#00695a', test: `!/hover \\{\\s*background: #00463c;/.test(document.getElementById('u').textContent)&&/hover \\{\\s*background: ?[^;]+;/.test(document.getElementById('u').textContent)` }] },

card6: { width: 640, line: 1, base: `h2,p{margin:0}.photo{display:block;width:100%}.card{width:320px;padding:20px;background:#fff4e3;border-radius:20px}.photo{border-radius:12px}.card{display:flex;flex-direction:column;gap:12px}.bottom{display:flex;justify-content:space-between;align-items:center}.title{font-size:24px;font-weight:700;line-height:1.2}.text{color:#4b5c56}.price{font-weight:600}.button{background:#00463c;color:white;padding:12px 20px;border:none;border-radius:10px;font-weight:600}.button:hover{background:#00695a}`,
html: `<article class="card">
  <img class="photo" src="bowl.svg" alt="A clay bowl">
  <h2 class="title">Pottery class</h2>
  <p class="text">Make your first bowl in two hours.</p>
  <div class="bottom">
    <span class="price">$40</span>
    <button class="button">Book</button>
  </div>
</article>`,
css: `.card {
  width: 320px;
  max-width: none;
}`, h: 430, goals: [
 { t: 'Fill the space: type <code>100%</code> as the <code>width</code>. The card gets too big, and the next one fixes that', sel: '.card', prop: 'width', val: '100%', test: `/[^-]width: ?100%;/.test(document.getElementById('u').textContent)` },
 { t: 'Never wider than 320: change <code>max-width</code> to <code>320px</code>. Then drag the slider all the way down', sel: '.card', prop: 'max-width', val: '320px' }] },
};
