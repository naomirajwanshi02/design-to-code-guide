{
const $=s=>document.querySelector(s);
const on=(id,ev,fn)=>{const e=document.getElementById(id);if(e)e.addEventListener(ev,fn)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* tables */
const map=[
['Frame','<code>&lt;div&gt;</code> / <code>&lt;section&gt;</code>','Every frame is a box element.'],
['Auto layout','<code>display: flex</code>','Direction, gap, padding, alignment all map one-to-one.'],
['Auto layout: Grid flow','<code>display: grid</code>','Tracks, <code>fr</code> and spans work the same way. Layout guides are only an overlay.'],
['Hug contents','<code>width: fit-content</code> / no <code>flex</code>','The default for most inline content.'],
['Fill container','<code>flex: 1</code> or <code>width: 100%</code>','In grid, items fill their cell by default.'],
['Fixed width','<code>width: 320px</code>','Prefer <code>max-width</code> so it can shrink.'],
['Min / max width','<code>min-width</code> / <code>max-width</code>','Exists in both, same meaning.'],
['Ignore auto layout (was "Absolute position")','<code>position: absolute</code>','Parent needs <code>position: relative</code>.'],
['Constraints','<code>top/left/right/bottom</code>, % widths','Pin to edges or scale.'],
['Clip content','<code>overflow: hidden</code>','<code>auto</code> to scroll instead.'],
['Corner radius','<code>border-radius</code>','Figma\'s corner smoothing has no exact equivalent.'],
['Stroke (inside)','<code>border</code> + <code>box-sizing: border-box</code>','Outside stroke ≈ <code>outline</code> or <code>box-shadow 0 0 0 2px</code>.'],
['Drop shadow','<code>box-shadow</code>','Spread works the same.'],
['Layer blur / background blur','<code>filter: blur()</code> / <code>backdrop-filter</code>',''],
['Layer opacity','<code>opacity</code>','Fill opacity is <code>rgba()</code> instead.'],
['Text style','a class, e.g. <code>.heading-l</code>','Or font tokens as variables.'],
['Line height 150%','<code>line-height: 1.5</code>','Unitless is safest.'],
['Letter spacing 2%','<code>letter-spacing: 0.02em</code>','Figma % = CSS em ÷ 100.'],
['Variables + modes','CSS custom properties + themes','<code>var(--color-bg)</code>'],
['Components / instances','Components in React or Vue','Built once, reused everywhere.'],
['Component properties','props','<code>&lt;Button size="lg"&gt;</code>'],
['Variants (hover, pressed…)','pseudo-classes or props','<code>:hover</code>, <code>:disabled</code>'],
['Prototype: On click → …','<code>addEventListener("click", …)</code>','Trigger = event, action = function.'],
['Smart animate / easing','<code>transition</code>, <code>cubic-bezier()</code>',''],
['Image fill / fit','<code>object-fit: cover / contain</code>','Works on <code>&lt;img&gt;</code> and <code>&lt;video&gt;</code>.'],
['Hidden layer','<code>display: none</code>','<code>visibility: hidden</code> keeps the space.'],
['Layer order','<code>z-index</code>','Only works on positioned elements.'],
['Breakpoint frames','media / container queries','Design for widths in between, too.']];
if($('#map-body'))$('#map-body').innerHTML=map.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');

const js=[
['<code>let</code> / <code>const</code>','Modern variable declarations. <code>const</code> can\'t be reassigned. <code>var</code> is the old way.','<code>const max = 10;</code>'],
['Arrow function','A shorter function syntax you\'ll see everywhere.','<code>(a, b) =&gt; a + b</code>'],
['Template literal','A string with <code>${}</code> slots, written with backticks.','<code>`Hi ${name}`</code>'],
['Array methods','Transform lists without writing loops.','<code>.map() .filter() .find() .forEach()</code>'],
['Object','A labelled bundle of data. Most UI data looks like this.','<code>{ name: "Tote", price: 40 }</code>'],
['JSON','Objects written as text, sent between servers and apps.','<code>JSON.stringify(obj)</code>'],
['Ternary','A one-line if/else.','<code>done ? "✓" : "○"</code>'],
['<code>textContent</code> vs <code>innerHTML</code>','Set plain text safely, or inject HTML.','<code>el.textContent = "Saved"</code>'],
['<code>classList</code>','Add, remove or toggle classes. This is how JS switches states.','<code>menu.classList.toggle("open")</code>'],
['Event object','Details about what happened (which key, which element).','<code>e.target</code>, <code>e.key</code>'],
['<code>preventDefault()</code>','Stops a browser default, such as a form reloading the page.','<code>e.preventDefault()</code>'],
['<code>fetch</code> + <code>async/await</code>','Get data from a server (an API) without reloading the page.','<code>const res = await fetch(url)</code>'],
['Promise','A value that arrives later. It\'s why loading states exist.','<code>.then()</code>'],
['<code>localStorage</code>','Small storage in the browser that survives refreshes.','<code>localStorage.setItem("k", v)</code>'],
['Modules','Split code into files with <code>import</code> / <code>export</code>.','<code>import { Button } from "./ui.js"</code>'],
['State','The data that decides what the screen shows. Change state, then re-render.','React\'s <code>useState</code>']];
if($('#js-body'))$('#js-body').innerHTML=js.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');

const tools=[
['VS Code','The free code editor most people use.','Install "Live Server" to preview HTML instantly.'],
['Git','Version history for code. Every change is a "commit".','Like Figma version history, but you write the labels.'],
['GitHub','A website that hosts Git projects. Pull requests are where code gets reviewed.','Review UI changes in PR screenshots.'],
['Branch','A separate copy to work on without touching the main version.','Like Figma branching.'],
['Node.js / npm','Runs JS outside the browser. npm installs packages (libraries).','<code>npm install</code>, <code>npm run dev</code>'],
['Vite','A fast dev server and build tool.','Gives you a localhost preview that updates as you save.'],
['React','The most popular UI library: components + props + state.','Structured almost exactly like Figma components.'],
['Vue / Svelte / Angular','Alternatives to React.','Same component ideas.'],
['Next.js','A framework built on React for whole websites.','Handles routing (pages) and SEO.'],
['TypeScript','JavaScript with types that catch mistakes early.','<code>.ts</code> / <code>.tsx</code> files.'],
['Sass / SCSS','CSS with extras like nesting and mixins. The "SCSS" tab in your course!','Plain CSS now has nesting and variables too.'],
['Tailwind CSS','Utility classes right in the HTML.','<code>class="flex gap-4 p-6 rounded-xl"</code> reads like a spec.'],
['Component library','Ready-made coded components (MUI, shadcn/ui, Radix).','Match your Figma kit to one to save build time.'],
['Storybook','A catalogue of coded components and their states.','The code twin of your Figma library.'],
['Design tokens','Named values shared by design and code.','Figma variables → JSON → CSS variables.'],
['Dev Mode / Code Connect','Figma\'s handoff view, plus links to real code components.','Developers see your actual component code.'],
['API','A doorway to get or send data from a server.','Its data shapes your empty, loading and error states.'],
['Front end / back end','What runs in the browser, versus what runs on the server.','You design the front end.'],
['Hosting','Putting a site online: GitHub Pages, Netlify, Vercel.','A free portfolio in minutes.'],
['Browser support','Whether a CSS or JS feature works in every browser.','Check caniuse.com before relying on something new.'],
['Performance','How fast the page loads and responds.','Compress images (WebP/AVIF), limit fonts and huge videos.']];
if($('#tools-body'))$('#tools-body').innerHTML=tools.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');

/* hero auto layout */
if(document.getElementById('al-frame')){
function al(){
  const f=$('#al-frame'),dir=$('#al-dir').value,gap=$('#al-gap').value,pad=$('#al-pad').value,
  jc=$('#al-main').value,ai=$('#al-cross').value,fill=$('#al-size').value==='fill',wrap=$('#al-wrap').value;
  $('#al-gap-o').textContent=gap;$('#al-pad-o').textContent=pad;
  Object.assign(f.style,{flexDirection:dir,gap:gap+'px',padding:pad+'px',justifyContent:jc,alignItems:ai,flexWrap:wrap});
  f.querySelectorAll('.it').forEach(i=>i.style.flex=fill?'1 1 0':'0 0 auto');
  $('#al-css').textContent=
`.frame {
  display: flex;             /* auto layout on */
  flex-direction: ${dir};${dir==='row'?'        ':'     '}/* ${dir==='row'?'horizontal':'vertical'} */
  gap: ${gap}px;${' '.repeat(Math.max(1,19-String(gap).length))}/* spacing between */
  padding: ${pad}px;${' '.repeat(Math.max(1,15-String(pad).length))}/* padding */
  justify-content: ${jc};
  align-items: ${ai};${wrap==='wrap'?'\n  flex-wrap: wrap;':''}
}
.frame > * {
  flex: ${fill?'1':'none'};${fill?'                   /* fill container */':'                /* hug contents */'}
}`;
}
['al-dir','al-gap','al-pad','al-main','al-cross','al-size','al-wrap'].forEach(id=>on(id,'input',al));
al();
}

/* grid */
if(document.getElementById('gr-stage')){
function gr(){
  const s=$('#gr-stage'),c=$('#gr-cols').value,g=$('#gr-gap').value,sp=$('#gr-span').value;
  $('#gr-gap-o').textContent=g;s.style.gridTemplateColumns=c;s.style.gap=g+'px';s.firstElementChild.style.gridColumn=sp;
  $('#gr-css').textContent=`.gallery {\n  display: grid;\n  grid-template-columns: ${c};\n  gap: ${g}px;\n}${sp!=='auto'?`\n.gallery > :first-child {\n  grid-column: ${sp};\n}`:''}`;
}
['gr-cols','gr-gap','gr-span'].forEach(id=>on(id,'input',gr));gr();
}

/* position */
if(document.getElementById('ps-mode')){
const psText={static:'static: the badge sits in normal flow, above the title, taking up its own line of space.',
relative:'relative: nudged 12px down and right with top/left, but its original spot is still reserved. Notice the title doesn\'t move.',
absolute:'absolute: lifted out of the flow and pinned to the card\'s top-right corner (top: -10px; right: 16px). The title moves up into the space it left.'};
function ps(){const m=$('#ps-mode').value,b=$('#ps-badge');b.style.position=m;
  b.style.top=m==='relative'?'12px':m==='absolute'?'-10px':'';b.style.left=m==='relative'?'12px':'';b.style.right=m==='absolute'?'16px':'';
  $('#ps-text').textContent=psText[m];}
on('ps-mode','input',ps);ps();
function zz(){const v=$('#z-val').value;$('#z-a').style.zIndex=v;$('#z-a').textContent='z: '+v;$('#z-val-o').textContent=v;}
on('z-val','input',zz);zz();
}

/* units */
if(document.getElementById('un-box')){
function un(){const r=$('#un-root').value,p=$('#un-par').value;
  document.documentElement.style.fontSize=r+'px';$('#un-box').style.fontSize=p+'px';
  $('#un-root-o').textContent=r+'px';$('#un-par-o').textContent=p+'px';
  document.querySelectorAll('.un-row').forEach(row=>{row.querySelector('i').textContent='= '+Math.round(parseFloat(getComputedStyle(row.querySelector('span')).fontSize))+'px'});}
['un-root','un-par'].forEach(id=>on(id,'input',un));un();
}

/* responsive readout */
if(document.getElementById('rs-box')){
const rsObs=new ResizeObserver(es=>{for(const e of es)$('#rs-w').textContent=Math.round(e.contentRect.width)+'px'+(e.contentRect.width>=460?' (side-by-side)':' (stacked)')});
rsObs.observe($('#rs-box'));
}

/* states */
on('st-dis','input',e=>{$('#st-btn').disabled=e.target.checked});

/* tokens */
if(document.getElementById('tk-scope')){
function tk(){const s=$('#tk-scope'),b=$('#tk-brand').value,r=$('#tk-radius').value,sp=$('#tk-space').value,f=$('#tk-font').value;
  s.style.setProperty('--brand',b);s.style.setProperty('--radius',r+'px');s.style.setProperty('--space',sp+'px');s.style.setProperty('--font',`"${f}"`);
  $('#tk-brand-o').textContent=b;$('#tk-radius-o').textContent=r+'px';$('#tk-space-o').textContent=sp+'px';
  $('#tk-css').textContent=`:root {\n  --brand: ${b};\n  --radius: ${r}px;\n  --space: ${sp}px;\n  --font: "${f}", sans-serif;\n}\n\n.card {\n  border-radius: var(--radius);\n  padding: var(--space);\n  font-family: var(--font);\n}\n.card h4   { color: var(--brand); }\n.card .btn { background: var(--brand); }\n\n[data-theme="dark"] {\n  --brand: #9fe0b4;   /* same name, new value */\n}`;}
['tk-brand','tk-radius','tk-space','tk-font'].forEach(id=>on(id,'input',tk));tk();
}

/* effects */
if(document.getElementById('fx-box')){
function fx(){const y=$('#fx-y').value,bl=$('#fx-blur').value,a=$('#fx-alpha').value,r=$('#fx-rad').value,o=$('#fx-op').value,fl=$('#fx-fill').value,b=$('#fx-box');
  const sh=`0 ${y}px ${bl}px rgba(0, 0, 0, ${(a/100).toFixed(2)})`;
  const bg=fl==='linear'?'linear-gradient(135deg, #e6f5c8, #ff6f59)':fl==='radial'?'radial-gradient(circle at 30% 30%, #ffffff, #7fc79a)':'#ffffff';
  b.style.boxShadow=sh;b.style.borderRadius=r+'px';b.style.opacity=o/100;b.style.background=bg;
  $('#fx-y-o').textContent=y;$('#fx-blur-o').textContent=bl;$('#fx-alpha-o').textContent=a+'%';$('#fx-rad-o').textContent=r;$('#fx-op-o').textContent=o+'%';
  $('#fx-css').textContent=`.card {\n  background: ${bg};\n  border-radius: ${r}px;\n  box-shadow: ${sh};${o<100?`\n  opacity: ${o/100};`:''}\n}`;}
['fx-y','fx-blur','fx-alpha','fx-rad','fx-op','fx-fill'].forEach(id=>on(id,'input',fx));fx();
}

/* motion */
if(document.getElementById('mo-ball')){
let moOut=false;
function moCss(){const e=$('#mo-ease').value,d=$('#mo-dur').value;$('#mo-dur-o').textContent=d+'ms';
  $('#mo-ball').style.transition=`transform ${d}ms ${e}`;
  $('#mo-css').textContent=`.ball {\n  transition: transform ${d}ms ${e};\n}\n.ball.moved {\n  transform: translateX(100%);\n}\n\n/* JS just toggles the class: */\nball.classList.toggle("moved");`;}
['mo-ease','mo-dur'].forEach(id=>on(id,'input',moCss));moCss();
on('mo-go','click',()=>{const b=$('#mo-ball'),t=b.parentElement;moOut=!moOut;
  b.style.transform=moOut?`translateX(${t.clientWidth-b.offsetWidth-12}px)`:'translateX(0)';$('#mo-go').textContent=moOut?'Play back':'Play';});
}

/* contrast */
if(document.getElementById('ct-sample')){
function lum(hex){const n=parseInt(hex.slice(1),16);return [n>>16,(n>>8)&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0)}
function ct(){const f=$('#ct-fg').value,b=$('#ct-bg').value,l1=lum(f),l2=lum(b),r=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
  const s=$('#ct-sample');s.style.color=f;s.style.background=b;$('#ct-fg-o').textContent=f;$('#ct-bg-o').textContent=b;
  $('#ct-ratio').textContent=r.toFixed(2)+':1';
  const tests=[['Normal text AA',4.5],['Large text AA',3],['Normal text AAA',7],['UI parts',3]];
  $('#ct-res').innerHTML=tests.map(([n,t])=>`<span class="${r>=t?'pass':'fail'}">${r>=t?'Pass':'Fail'} · ${n} (${t}:1)</span>`).join('');}
['ct-fg','ct-bg'].forEach(id=>on(id,'input',ct));ct();
}

/* forms */
on('fm','submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));d.news=!!d.news;
  const bad=[...e.target.querySelectorAll('input')].filter(i=>!i.checkValidity()).map(i=>i.name);
  $('#fm-out').textContent=(bad.length?`// Not valid yet: ${bad.join(', ')}\n`:'// All valid\n')+JSON.stringify(d,null,2);});

/* js list */
if(document.getElementById('js-list')){
let items=[];
try{items=JSON.parse(localStorage.getItem('fe-guide-tasks'))||null}catch(e){items=null}
if(!Array.isArray(items))items=[{text:'Finish Grid Garden',done:true},{text:'Rebuild one Figma card in CSS',done:false},{text:'Inspect a site with DevTools',done:false}];
const save=()=>{try{localStorage.setItem('fe-guide-tasks',JSON.stringify(items))}catch(e){}};
function render(){$('#js-list').innerHTML=items.map((it,i)=>`<li class="${it.done?'done':''}"><input type="checkbox" id="js-c${i}" data-i="${i}" ${it.done?'checked':''} aria-label="Done"><span>${esc(it.text)}</span><button type="button" data-del="${i}" aria-label="Delete ${esc(it.text)}">×</button></li>`).join('');}
function add(){const v=$('#js-in').value.trim();if(!v)return;items.push({text:v,done:false});$('#js-in').value='';save();render();}
on('js-add','click',add);
on('js-in','keydown',e=>{if(e.key==='Enter')add()});
on('js-list','click',e=>{const d=e.target.dataset;if(d.del!==undefined){items.splice(+d.del,1);save();render();}else if(d.i!==undefined){items[+d.i].done=e.target.checked;save();render();}});
render();
}


/* storage that never throws */
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

/* page progress */
const seen=new Set(load('dtc-seen',[]));
const paintSeen=()=>{
  document.querySelectorAll('.toc a').forEach(a=>a.classList.toggle('seen',seen.has(a.dataset.slug)));
  document.querySelectorAll('.sub a').forEach(a=>a.classList.toggle('seen',seen.has(a.getAttribute('href').replace('.html',''))));
  if($('#home-count')&&seen.size)$('#home-count').textContent=`${seen.size} of ${document.querySelectorAll('.toc a').length} pages learned`;
};
if($('#page-done')){const s=document.body.dataset.page;$('#page-done').checked=seen.has(s);
  on('page-done','change',e=>{e.target.checked?seen.add(s):seen.delete(s);store('dtc-seen',[...seen]);paintSeen()});}
paintSeen();
/* bring the current page's tab into view on phones */
const here=$('.sub a[aria-current]');if(here)here.parentElement.scrollLeft=here.offsetLeft-40;

/* figma: resizing */
if($('#rz-card')){
  const rz=()=>{const w=$('#rz-w').value,t=$('#rz-t').value,b=$('#rz-b').value,T=$('#rz-text'),B=$('#rz-btn');
    $('#rz-w-o').textContent=w;$('#rz-card').style.width=w+'px';
    T.style.flex=t==='fill'?'1 1 0':'none';T.style.whiteSpace=t==='fill'?'normal':'nowrap';B.style.flex=b==='fill'?'1 1 0':'none';
    const spill=$('#rz-card').scrollWidth>$('#rz-card').clientWidth+1;
    $('#rz-note').textContent=spill?'Broken: the text hugs its full length, so it pushes the button out of the card. Set the text to fill.'
      :t==='fill'&&b==='fill'?'Text and button both fill, so they split the leftover space equally.'
      :t==='fill'?'The avatar is fixed, the button hugs its label and the text takes whatever is left. This is the usual recipe for a list row.'
      :b==='fill'?'The text hugs, so the button gets the leftover space.':'Everything hugs. It fits at this width, but try making the card narrower.';};
  ['rz-w','rz-t','rz-b'].forEach(i=>on(i,'input',rz));rz();
}

/* figma: component properties */
if($('#cp-btn')){
  const bag='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 8h14l1 12H4zM8.5 8a3.5 3.5 0 0 1 7 0"/></svg>';
  const cp=()=>{const v=$('#cp-v').value,s=$('#cp-s').value,st=$('#cp-st').value,l=$('#cp-l').value,i=$('#cp-i').checked;
    $('#cp-btn').className=`${v} ${s} ${st}`;$('#cp-btn').innerHTML=(i?bag:'')+esc(l);
    $('#cp-code').textContent=`<Button\n  variant="${v}"\n  size="${s}"${i?'\n  icon={<Bag />}':''}${st==='disabled'?'\n  disabled':''}\n>\n  ${l}\n</Button>${st==='hover'?'\n\n/* Hover is not a prop. The browser handles it: */\n.button:hover { … }':''}`;};
  ['cp-v','cp-s','cp-st','cp-l','cp-i'].forEach(i=>on(i,'input',cp));cp();
}

/* figma: variables and modes */
if($('#va-card')){
  const P={'white':'#ffffff','grey/50':'#f3f5f4','grey/300':'#c3ccc8','grey/600':'#55625d','grey/700':'#3a4642','grey/850':'#1d2624','grey/900':'#121a18',
    'teal/300':'#7fdcc4','teal/700':'#00695a','violet/300':'#c3b1ff','violet/700':'#5b3cc4','clay/300':'#ffb49f','clay/700':'#a63d22'};
  const va=()=>{const m=$('#va-m').value,b=$('#va-b').value,d=$('#va-d').value,k=m==='dark',c=d==='compact';
    const S={'color/surface':k?'grey/850':'white','color/text':k?'grey/50':'grey/900','color/text-muted':k?'grey/300':'grey/600','color/border':k?'grey/700':'grey/300','color/action':b+(k?'/300':'/700'),'color/on-action':k?'grey/900':'white'};
    const g=n=>P[S['color/'+n]],pad=c?12:24,gap=c?6:12,e=$('#va-card');
    Object.assign(e.style,{background:g('surface'),color:g('text'),borderColor:g('border'),padding:pad+'px',gap:gap+'px',borderRadius:'12px'});
    e.children[1].style.color=g('text-muted');Object.assign(e.children[2].style,{background:g('action'),color:g('on-action')});
    $('#va-rows').innerHTML=Object.entries(S).map(([a,p])=>`<tr><td>${a}</td><td>${p}</td><td><i class="sw" style="background:${P[p]}"></i>${P[p]}</td></tr>`).join('')
      +`<tr><td>space/card</td><td>space/${pad}</td><td>${pad}px</td></tr>`;
    $('#va-code').textContent=`[data-theme="${m}"] {\n`+Object.entries(S).map(([a,p])=>`  --${a.replace('/','-')}: var(--${p.replace('/','-')});`).join('\n')+`\n}\n[data-density="${d}"] {\n  --space-card: ${pad}px;\n}`;};
  ['va-m','va-b','va-d'].forEach(i=>on(i,'input',va));va();
}

/* design systems: type scale */
if($('#sc-out')){
  const sc=()=>{const b=+$('#sc-b').value,r=+$('#sc-r').value;$('#sc-b-o').textContent=b;
    $('#sc-out').innerHTML=[['display',4],['heading-l',3],['heading-m',2],['heading-s',1],['body',0],['caption',-1]].map(([n,p])=>{const z=Math.round(b*r**p);return `<div><code>${n} ${z}px</code><span style="font-size:${z}px">Good morning</span></div>`}).join('');};
  ['sc-b','sc-r'].forEach(i=>on(i,'input',sc));sc();
}

/* handoff checklist */
if($('#hd-list')){
  const H=['Layers have real names, with no "Frame 427"','Everything uses auto layout and resizes cleanly','Colours, spacing and text use variables or styles','Components are instances, not detached copies','Hover, focus, pressed and disabled states exist','Loading, empty and error states exist','Phone and desktop sizes are both designed','Tested with very long and very short text','Text contrast is at least 4.5:1','Icons and images are set up for export','Hidden behaviour is annotated','Final frames are marked Ready for dev'];
  let done=load('dtc-handoff',[]);
  const count=()=>{$('#hd-count').textContent=`${done.length} of ${H.length} done`};
  $('#hd-list').innerHTML=H.map((t,i)=>`<li><label><input type="checkbox" id="hd-${i}" data-n="${i}" ${done.includes(i)?'checked':''}><span>${esc(t)}</span></label></li>`).join('');
  on('hd-list','change',e=>{const n=+e.target.dataset.n;done=done.filter(x=>x!==n);if(e.target.checked)done.push(n);store('dtc-handoff',done);count()});count();
}

/* copy buttons */
document.querySelectorAll('pre').forEach(p=>{if(!p.parentElement.classList.contains('codebox'))return;
  const b=document.createElement('button');b.className='copy';b.type='button';b.textContent='Copy';
  b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(p.innerText);b.textContent='Copied'}catch(e){b.textContent='Select & copy'}setTimeout(()=>b.textContent='Copy',1500)});
  p.parentElement.appendChild(b);});

/* phone tables: label each cell with its column name */
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});

/* inspect page: answers, and changes made in DevTools */
if($('.insp')){
  const tick=li=>{if(li.classList.contains('ok'))return;li.classList.add('ok');li.querySelector('.bx').textContent='✓'};
  const norm=v=>v.toLowerCase().replace(/[\s;]|px/g,'');
  document.querySelectorAll('.insp [data-a]').forEach(li=>{
    li.querySelector('input').addEventListener('input',e=>{const v=norm(e.target.value),a=norm(li.dataset.a);if(v===a||(a[0]==='#'&&(v===a.slice(1)||v==='rgb(91,60,196)')))tick(li)});
    li.querySelector('.ls-show').addEventListener('click',()=>{li.querySelector('.note').hidden=false})});
  const card=$('.insp-card'),look=()=>{const c=getComputedStyle(card);return{bg:c.backgroundColor,pad:c.paddingTop,text:(card.querySelector('h3')||card).textContent}},was=look();
  const t=setInterval(()=>{const n=look(),hit={bg:n.bg!==was.bg,pad:n.pad==='40px',text:n.text!==was.text};
    for(const k in hit)if(hit[k])tick($(`.insp [data-c="${k}"]`));if(!$('.insp [data-c]:not(.ok)'))clearInterval(t)},400);
}
}
