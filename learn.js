/* The live editors, the line-by-line explanations and the tap-a-word dictionary.
   Lessons themselves are in lessons.js. */
{
/* ---------- dictionary: 'word': 'plain meaning|name in Figma' ---------- */
const CSS_WORDS={
'display':'Decides how a box arranges what is inside it.|Auto layout on or off',
'flex-direction':'Which way the items line up: row is side by side, column is top to bottom.|Direction',
'justify-content':'Where items sit along the direction they flow in.|Alignment, or Auto gap',
'align-items':'Where items sit across the other direction. In a row, that means up and down.|Alignment',
'align-self':'Alignment for this one item only.',
'flex-wrap':'Whether items may move to a new line when they run out of room.|Wrap',
'flex':'How this item shares leftover space. 1 means take what is left. none means keep your own size.|Fill container (1) or Hug (none)',
'gap':'The space between items.|Gap',
'padding':'Space inside the box, between its edge and its content.|Padding',
'margin':'Space outside the box, pushing other things away.',
'width':'How wide the box is.|W','height':'How tall the box is.|H',
'max-width':'The widest the box may get.|Max width','min-width':'The narrowest the box may get.|Min width','min-height':'The shortest the box may get.|Min height','max-height':'The tallest the box may get.|Max height',
'color':'The colour of the text. Not the box.|Text fill',
'background':'The colour or image behind the content.|Fill','background-color':'The colour behind the content.|Fill',
'border':'A line around the box: thickness, style, colour.|Stroke','border-color':'The colour of the line around the box.|Stroke colour','border-bottom':'A line along the bottom edge only.|Stroke, bottom side',
'border-radius':'How round the corners are.|Corner radius',
'box-shadow':'A shadow: sideways, down, blur, then colour.|Drop shadow',
'opacity':'How see-through the whole thing is. 0 is invisible, 1 is solid.|Layer opacity',
'filter':'Visual effects such as blur.|Layer blur','backdrop-filter':'Effects on whatever is behind the box.|Background blur','mix-blend-mode':'How the colours mix with what is behind.|Blend mode',
'font-size':'How big the letters are.|Font size','font-weight':'How thick the letters are. 400 is regular, 700 is bold.|Font weight','font-family':'Which typeface to use.|Font','font':'Several text settings at once.',
'line-height':'How much height each line of text gets.|Line height','letter-spacing':'Space between letters.|Letter spacing','text-align':'Lines text up left, center or right.|Text align','text-decoration':'Lines on text, such as an underline.',
'grid-template-columns':'How many columns there are and how wide each one is.|Grid columns','grid-column':'How many columns this item covers.|Column span','grid-area':'Which named area this item sits in.',
'position':'Whether this item sits in line with the others or is placed freely.|Ignore auto layout',
'top':'Distance from the top edge.|Constraint','right':'Distance from the right edge.|Constraint','bottom':'Distance from the bottom edge.|Constraint','left':'Distance from the left edge.|Constraint',
'z-index':'Which item is in front. The higher number wins.|Layer order',
'overflow':'What happens to content that does not fit.|Clip content','overflow-x':'What happens to content that is too wide.','overflow-y':'What happens to content that is too tall.',
'object-fit':'How an image fills its box.|Fill or Fit',
'transition':'Makes changes slide smoothly: how long, then the pace.|Smart Animate','transform':'Moves, scales or rotates something without disturbing its neighbours.','animation':'Plays a named animation: its name, how long, and how often.',
'cursor':'What the mouse pointer looks like.','outline':'A line outside the box, mostly used to show keyboard focus.','outline-offset':'The gap between the box and its outline.','box-sizing':'Whether the width you type includes padding and border. border-box means it does, like Figma.','content':'Text added by CSS, not written in the HTML.','container-type':'Lets things inside react to this box\'s size.','list-style':'The bullet style of a list.','visibility':'Hides something but keeps its space.','resize':'Lets people drag to resize the box.'};
const VAL_WORDS={
'row':'side by side','column':'top to bottom','center':'in the middle','flex-start':'at the start','flex-end':'at the end','space-between':'first and last at the edges, equal space between','stretch':'stretched to fill','wrap':'may move to a new line','nowrap':'must stay on one line',
'flex':'lines its children up in a row or column','grid':'puts its children in rows and columns','block':'a full-width box on its own line','inline-block':'a box that sits in a line of text','inline':'flows inside a line of text','none':'switched off',
'relative':'stays in line, and becomes the anchor for things placed inside it','absolute':'lifted out and placed freely inside the nearest anchor','fixed':'stuck to the screen while the page scrolls','sticky':'scrolls, then sticks at the edge','static':'the normal position',
'hidden':'cut off','auto':'let the browser decide','visible':'allowed to spill out','pointer':'the hand shown over things you can click','solid':'a plain line','dashed':'a dashed line','ease':'starts and ends gently','ease-out':'fast start, gentle stop. Good for things appearing','ease-in':'gentle start, fast end','ease-in-out':'gentle at both ends','linear':'the same speed throughout','infinite':'repeat forever','alternate':'play forwards, then backwards','border-box':'width includes padding and border','white':'white','transparent':'see-through','cover':'fill the box and crop the rest','contain':'show the whole image','bold':'thick letters','normal':'the default','left':'on the left','right':'on the right','both':'both ends','coral':'a named colour, orange-pink','inherit':'copy the parent\'s value'};
const FN_WORDS={
'var':'Uses the value stored under this variable name.|Applying a variable','repeat':'A shortcut for repeating columns. repeat(3, 1fr) is 1fr 1fr 1fr.','minmax':'No smaller than the first value, no bigger than the second.|Min / max','clamp':'A size that grows with the screen, between a smallest and a largest value.','scale':'Makes it bigger or smaller. 1 is normal size.','translateY':'Moves it up or down. Minus is up.','translateX':'Moves it left or right.','rotate':'Turns it.','rgba':'A colour as red, green, blue, plus how solid it is.','rgb':'A colour as red, green and blue.','hsla':'A colour as hue, saturation, lightness, plus how solid it is.','blur':'Makes it blurry.','calc':'Does a sum.','cubic-bezier':'A custom easing curve.|Custom bezier'};
const TAGS={
'html':'The whole page.','head':'Setup the visitor doesn\'t see, such as the title and fonts.','body':'Everything the visitor sees.','title':'The name on the browser tab.','meta':'A setting for the browser.','link':'Connects another file, such as the CSS.','script':'Holds or loads JavaScript.','style':'Holds CSS.',
'header':'The top part of a page.','nav':'A group of navigation links.','main':'The main content of the page.','section':'A themed part of the page.','article':'Something that makes sense by itself, like a post or product.','aside':'Side content.','footer':'The bottom part of a page.',
'div':'A plain box with no meaning. Good for layout.|Frame','span':'A plain wrapper for a few words.','h1':'The page\'s main heading. Use one.','h2':'A section heading.','h3':'A smaller heading inside a section.','p':'A paragraph.','a':'A link. It goes somewhere.','button':'A button. It does something.','img':'An image.','ul':'A list with bullets.','ol':'A numbered list.','li':'One item in a list.','b':'Bold text.','i':'Italic text, also often used for icons.',
'form':'A group of fields that get sent together.','label':'The name of a field. Clicking it selects the field.','input':'A field to fill in.','select':'A dropdown.','option':'One choice in a dropdown.','textarea':'A field for long text.','fieldset':'A group of related fields.','legend':'The title of a field group.','br':'A line break.','strong':'Important text.','em':'Emphasised text.','small':'Small print.','Button':'A component made by the team, not a normal HTML tag.|Instance','Bag':'An icon component.|Instance'};
const ATTRS={'class':'A label you invent so CSS can find this element. Many elements can share one.','id':'A name for one single element.','href':'Where the link goes.','src':'Which file to load.','alt':'A description of the image for people who can\'t see it.','type':'What kind of field or button this is.','for':'Which field this label belongs to. It matches that field\'s id.','placeholder':'Grey example text that disappears when you type.','required':'The field can\'t be left empty.','name':'What this value is called when the form is sent.','lang':'The language of the page.','rel':'What kind of file is being linked.','content':'The value of the setting.','charset':'Which characters the page can use. utf-8 covers all of them.','value':'What is in the field.','variant':'Which version of the component.|Variant property','size':'Which size of the component.|Variant property','icon':'Which icon to show.|Instance swap property','disabled':'Can\'t be used right now.','aria-label':'A spoken name for screen readers.'};
const JS_WORDS={
'const':'Makes a named box for a value that won\'t be swapped.','let':'Makes a named box for a value that can change later.','var':'The old way to make a named box.',
'document':'The whole web page.','querySelector':'Finds the first thing on the page that matches.','querySelectorAll':'Finds everything that matches.','addEventListener':'Waits for something to happen, then runs code.|Prototype trigger',
'click':'Someone clicked or tapped.|On click','input':'Someone typed or changed a field.','textContent':'The text inside an element.','innerHTML':'The HTML inside an element.','classList':'The list of classes on an element.','toggle':'Switch on if off, off if on.','add':'Put something in.','remove':'Take something out.','value':'What is typed in a field.',
'if':'Only run the next part when this is true.','else':'Otherwise, run this part.','function':'A set of steps with a name, to run when needed.','return':'Hand back an answer.','true':'Yes.','false':'No.','length':'How many there are.','push':'Add to the end of a list.','map':'Do the same thing to every item in a list.','join':'Glue a list into one piece of text.','localStorage':'Small storage in this browser that survives a refresh.','setItem':'Save something.','JSON':'A way to write data as text.','stringify':'Turn data into text.','console':'The developer message area.','log':'Print a message.','items':'A name the author chose. Here it holds the list.','done':'A name the author chose. Here it says whether a task is finished.'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k)?o[k]:undefined;
const split=t=>{const[a,b]=(t||'').split('|');return{say:a,fig:b}};

/* ---------- colour the code, and find what each word means ---------- */
const RX=/(\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|(?:^|(?<=\s))\/\/[^\n]*)|("[^"\n]*"|`[^`]*`)|(<\/?)([A-Za-z][\w-]*)|(--[\w-]+)|(#[0-9a-fA-F]{3,8}\b)|([.#][A-Za-z][\w-]*)|(-?\d*\.?\d+(?:px|rem|em|fr|vw|vh|dvh|ch|ms|s|deg|%)?(?![\w-]))|(@?[A-Za-z][\w-]*)/g;
const UNIT={px:'pixels, a fixed size',rem:'times the page\'s base text size, usually 16px',em:'times the text size around it',fr:'share of the leftover space',vw:'percent of the screen width',vh:'percent of the screen height',dvh:'percent of the visible screen height',ch:'characters wide, roughly',ms:'thousandths of a second',s:'seconds',deg:'degrees','%':'percent of the box around it'};
function tidy(n){return String(+(+n).toFixed(3))}
function explainNumber(t){const m=t.match(/^(-?[\d.]+)(.*)$/);if(!m)return'';const[,n,u]=m;
  if(u==='rem')return`${n} times the page's base text size. Normally that's 16px, so ${tidy(n*16)}px.`;
  if(u==='ms')return`${tidy(n/1000)} seconds.`;if(u==='fr')return`${n} share${n==='1'?'':'s'} of the leftover space.`;
  if(u==='px')return`${n} pixels.`;return u?`${n} ${UNIT[u]}.`:'A number.'}
function meaning(tok,kind,lang,next,prev){
  if(kind==='tag')return own(TAGS,tok)&&{k:'HTML tag',...split(TAGS[tok])};
  if(kind==='cssvar')return{k:'Variable',say:`A named value someone made up, called "${tok.slice(2)}".`,fig:'Variable'};
  if(kind==='hex')return lang==='css'&&{k:'Colour',say:'A colour code, the same one you see in Figma.',fig:'Hex',sw:tok};
  if(kind==='name'){if(lang==='js'){const w=own(JS_WORDS,tok.slice(1));return w&&{k:'JavaScript',...split(w)}}
    return tok[0]==='.'?{k:'Class selector',say:`Finds everything labelled class="${tok.slice(1)}". The dot means "class".`}:{k:'ID selector',say:`Finds the one element with id="${tok.slice(1)}". The # means "id".`}}
  if(kind==='num')return{k:'Number',say:explainNumber(tok)};
  if(kind==='word'){
    if(tok==='@media')return{k:'CSS',say:'Only use the rules inside when the screen matches.',fig:'A breakpoint frame'};
    if(tok==='@keyframes')return{k:'CSS',say:'Describes the steps of an animation.'};if(tok==='@container')return{k:'CSS',say:'Only use the rules inside when the surrounding box matches.'};
    if(lang==='html'){const a=own(ATTRS,tok);return next==='='&&a?{k:'HTML setting',...split(a)}:(tok==='required'||tok==='disabled')?{k:'HTML setting',...split(ATTRS[tok])}:null}
    if(lang==='js'){const w=own(JS_WORDS,tok);return w&&{k:'JavaScript',...split(w)}}
    if(next==='('&&own(FN_WORDS,tok))return{k:'CSS helper',...split(FN_WORDS[tok])};
    if(prev===':'&&tok==='hover')return{k:'State',say:'While the mouse is over it.',fig:'Hover variant'};if(prev===':'&&tok==='active')return{k:'State',say:'While it is being pressed.',fig:'Pressed variant'};if(prev===':'&&tok==='focus-visible')return{k:'State',say:'While it is selected with the keyboard.',fig:'Focus variant'};if(prev===':'&&tok==='disabled')return{k:'State',say:'When it can\'t be used.',fig:'Disabled variant'};if(prev===':'&&tok==='root')return{k:'CSS',say:'The whole page. The usual home for variables.'};
    if(next===':'&&own(CSS_WORDS,tok))return{k:'CSS property',...split(CSS_WORDS[tok])};
    if(own(VAL_WORDS,tok))return{k:'CSS value',say:VAL_WORDS[tok][0].toUpperCase()+VAL_WORDS[tok].slice(1)+'.'};
    if(own(CSS_WORDS,tok))return{k:'CSS property',...split(CSS_WORDS[tok])};
  }
  return null}
function guess(t){return /<Button|<\w+[\s>]|<!DOCTYPE/.test(t)&&!/\b(const|let)\b/.test(t)?'html':/\b(const|let|document|localStorage)\b/.test(t)&&!/^\s*[.:#[][\w-]/.test(t)?'js':'css'}
function paint(text,lang,tap){let out='',at=0;text.replace(RX,(m,com,str,open,tag,cv,hex,name,num,word,i)=>{
  out+=esc(text.slice(at,i));at=i+m.length;
  if(com){out+=`<i class="c-com">${esc(m)}</i>`;return m}
  if(str){out+=`<span class="c-str">${esc(m)}</span>`;return m}
  const kind=tag?'tag':cv?'cssvar':hex?'hex':name?'name':num?'num':'word',tok=tag||m,rest=text.slice(at),next=(rest.match(/^\s*(\S)/)||[])[1],prev=text[i-1];
  const cls={tag:'c-tag',cssvar:'c-var',hex:'c-num',name:lang==='js'?'c-fn':'c-sel',num:'c-num'}[kind]||(lang==='css'&&next===':'?'c-prop':lang==='html'&&next==='='?'c-prop':lang==='js'&&own(JS_WORDS,tok)?'c-fn':'');
  if(open)out+=esc(open);
  const hit=tap&&meaning(tok,kind,lang,next,prev);
  out+=hit?`<button type="button" class="w ${cls}" data-k="${kind}" data-l="${lang}" data-n="${esc(next||'')}" data-p="${esc(prev||'')}">${esc(tok)}</button>`:`<span class="${cls}">${esc(tok)}</span>`;return m});
  return out+esc(text.slice(at))}

/* ---------- tap a word in any code example ---------- */
const pop=document.createElement('div');pop.id='word-pop';pop.setAttribute('role','status');pop.hidden=true;document.body.append(pop);
let lit=null;
const closePop=()=>{pop.hidden=true;lit&&lit.classList.remove('on');lit=null};
document.addEventListener('click',e=>{const w=e.target.closest('button.w');if(!w){if(!e.target.closest('#word-pop')||e.target.closest('.x'))closePop();return}
  const d=w.dataset,m=meaning(w.textContent,d.k,d.l,d.n,d.p);if(!m)return;lit&&lit.classList.remove('on');lit=w;w.classList.add('on');
  pop.innerHTML=`<button type="button" class="x" aria-label="Close">×</button><code>${esc(w.textContent)}</code> <small>${m.k}</small><p>${esc(m.say)}</p>${m.fig?`<p class="fg">In Figma: ${esc(m.fig)}</p>`:''}`;pop.hidden=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePop()});
document.querySelectorAll('pre code').forEach(c=>{if(c.id==='fm-out'||c.closest('.lesson,.pic'))return;
  const go=()=>{const t=c.textContent;obs.disconnect();c.innerHTML=paint(t,guess(t),true);obs.observe(c,{childList:true})};
  const obs=new MutationObserver(go);go();
  const box=c.closest('.codebox');if(box&&!box.previousElementSibling?.classList.contains('taphint')){const h=document.createElement('p');h.className='taphint';h.textContent='Tap any underlined word to see what it means.';box.before(h)}});

/* ---------- explain one line ---------- */
function readValue(v){v=v.trim().replace(/;$/,'');const bits=[];
  if(/^#[0-9a-f]{3,8}$/i.test(v))return'This is a colour code, the same as in Figma.';
  if(/^-?[\d.]+[a-z%]*$/i.test(v)&&/[a-z%]/.test(v))return`<code>${esc(v)}</code> is ${explainNumber(v)}`;
  const one=own(VAL_WORDS,v);if(one)return`<code>${esc(v)}</code> means ${one}.`;
  const seen=new Set();v.replace(/var\((--[\w-]+)\)/g,(m,n)=>{bits.push(`<code>${m}</code> uses the value stored in <code>${n}</code>`)});
  v.replace(/var\([^)]*\)/g,' ').replace(/([a-zA-Z][\w-]*)\(/g,(m,f)=>{const w=own(FN_WORDS,f);if(w&&!seen.has(f)){seen.add(f);bits.push(`<code>${f}()</code>: ${split(w).say.replace(/\.$/,'')}`)}return m});
  if(/^(-?[\d.]+(px|rem|em)?)( -?[\d.]+(px|rem|em)?)$/.test(v))bits.push('the first number is top and bottom, the second is left and right');
  else v.replace(/\([^)]*\)/g,' ').split(/[\s,]+/).forEach(w=>{if(own(VAL_WORDS,w)&&!seen.has(w)){seen.add(w);bits.push(`<code>${w}</code> is ${VAL_WORDS[w]}`)}else if(/^[\d.]+(ms|s|fr)$/.test(w)&&!seen.has(w)){seen.add(w);bits.push(`<code>${w}</code> is ${explainNumber(w).replace(/\.$/,'')}`)}});
  return bits.length?bits.join('. ')+'.':''}
function readSelector(s){s=s.trim();let m;
  if(s===':root')return'This is the whole page. It\'s the usual home for variables.';
  if(m=s.match(/^@media\s*\((min|max)-width:\s*([\d.]+px)\)/))return`A breakpoint. Only use the rules inside when the screen is ${m[1]==='min'?'at least':'at most'} <b>${m[2]}</b> wide.`;
  if(m=s.match(/^@keyframes\s+([\w-]+)/))return`Describes an animation called <b>${m[1]}</b>. You make up the name.`;
  if(s==='from')return'How it looks when the animation starts.';if(s==='to')return'How it looks when the animation ends.';if(/^\d+%$/.test(s))return`How it looks ${s} of the way through.`;
  const st={hover:'only while the mouse is over it',active:'only while it is being pressed','focus-visible':'only while it is selected with the keyboard',disabled:'only when it is switched off'};
  const p=s.split(':'),base=p[0].split(/\s+/).map(x=>x[0]==='.'?`everything with the class <b>${esc(x.slice(1))}</b>`:x[0]==='#'?`the one thing with the id <b>${esc(x.slice(1))}</b>`:`every <b>&lt;${esc(x)}&gt;</b>`).reverse().join(' inside ');
  return`Style ${base}${p[1]?', '+(st[p[1]]||'in the state '+esc(p[1])):''}. Everything up to the closing <code>}</code> applies to it.`}
function explainCSS(line){const t=line.trim();let m;
  if(!t)return{say:'An empty line. It does nothing. It just makes code easier to read.'};
  if(/^\/\*/.test(t))return{say:'A comment. It\'s a note for people, and the browser skips it.'};
  if(t==='}')return{say:'The end of this group of styles.'};
  if(/\{\s*$/.test(t))return{say:readSelector(t.replace(/\{\s*$/,''))};
  if(m=t.match(/^(--[\w-]+)\s*:\s*(.+?);?$/))return{prop:m[1],val:m[2],bad:!/;\s*(\/\*.*)?$/.test(t)&&'semi',say:`Stores a value under the name <b>${esc(m[1].slice(2))}</b>. Use it anywhere by writing <code>var(${esc(m[1])})</code>.`,fig:'Variable'};
  if(m=t.match(/^([a-z-]+)\s*:\s*(.*?);?$/)){const[,prop,val]=m,w=own(CSS_WORDS,prop),d=split(w);
    if(!CSS.supports(prop,val)&&!/var\(/.test(val))return{prop,val,bad:CSS.supports(prop,'inherit')?'value':'prop'};
    return{prop,val,bad:!/;\s*$/.test(t)&&'semi',say:`<b>${prop}</b>: ${d.say||'A style setting.'} ${readValue(val)}`,fig:d.fig}}
  return{bad:'odd'}}
function explainHTML(line){const t=line.trim();let m;
  if(!t)return{say:'An empty line. It does nothing.'};if(/^<!--/.test(t))return{say:'A comment. It\'s a note for people, and the browser skips it.'};
  if(m=t.match(/^<\/([\w-]+)>$/))return{say:`The end of the <code>&lt;${esc(m[1])}&gt;</code>. The slash means "close".`};
  const parts=[];t.replace(/<([a-z][\w-]*)([^>]*)>/gi,(x,tag,at)=>{const d=split(own(TAGS,tag));let s=`<code>&lt;${esc(tag)}&gt;</code> ${d.say||'An element.'}`;
    at.replace(/([\w-]+)(?:="([^"]*)")?/g,(y,a,v)=>{const w=own(ATTRS,a);if(w)s+=` <code>${esc(a)}</code>: ${split(w).say}`;return y});parts.push(s);return x});
  if(!parts.length)return{say:'Plain text. This is what people read on the page.'};
  const txt=t.replace(/<[^>]*>/g,'').trim();
  return{say:parts.join('<br>')+(txt?'<br>The words between the tags are what people see.':'')}}
function explainJS(line){const t=line.trim();let m;const E=esc;
  if(!t)return{say:'An empty line. It does nothing.'};if(/^\/\//.test(t))return{say:'A comment. It\'s a note for people, and the browser skips it.'};
  if(m=t.match(/^(?:const|let) (\w+) = document\.querySelector\("([^"]*)"\);?$/))return{say:`Find <code>${E(m[2])}</code> on the page and remember it as <b>${m[1]}</b>. It\'s like selecting a layer.`};
  if(m=t.match(/^(\w+)\.addEventListener\("(\w+)",/))return{say:`Wait for a <b>${m[2]}</b> on <b>${m[1]}</b>. ${m[2]==='input'?'That means someone typing.':''} When it happens, run the lines below.`,fig:m[2]==='click'?'On click':'Trigger'};
  if(m=t.match(/^(\w+)\.textContent = (.+?);?$/))return{say:`Change the text inside <b>${m[1]}</b> to <code>${E(m[2])}</code>.${/^"/.test(m[2])?' The quote marks mean "these exact words".':/\+/.test(m[2])?' The + joins pieces of text together.':' There are no quote marks, so it uses what is stored in the box called '+E(m[2])+'.'}`};
  if(m=t.match(/^(\w+)\.classList\.toggle\("([^"]+)"\)/))return{say:`Put the class <b>${E(m[2])}</b> on <b>${m[1]}</b>. If it\'s already there, take it off. The CSS decides what that class looks like.`,fig:'Change to (another variant)'};
  if(m=t.match(/^(\w+) = \1 ([+-]) (\w+);?$/))return{say:`Take the number in <b>${m[1]}</b>, ${m[2]==='+'?'add':'take away'} ${m[3]}, and store the answer back in <b>${m[1]}</b>.`,fig:'Set variable'};
  if(m=t.match(/^(?:const|let) (\w+) = (\w+)\.value;?$/))return{say:`Read what is typed in <b>${m[2]}</b> and keep it in a box called <b>${m[1]}</b>.`};
  if(m=t.match(/^(const|let) (\w+) = (.+?);?$/))return{say:`Make a box called <b>${m[2]}</b> and put <code>${E(m[3])}</code> in it. ${m[1]==='let'?'<code>let</code> means it can change later.':'<code>const</code> means it won\'t be swapped.'}`,fig:'Create variable'};
  if(m=t.match(/^if \((.+)\) \{$/))return{say:`Only run the next lines if this is true: <code>${E(m[1])}</code>. ${/===/.test(m[1])?'<code>===</code> means "is exactly".':/>/.test(m[1])?'<code>&gt;</code> means "is more than".':''}`,fig:'Conditional'};
  if(/^\} else \{$/.test(t))return{say:'Otherwise, run these lines instead.'};
  if(/^\}\);?$/.test(t))return{say:'The end of the lines that wait for the event.'};if(t==='}')return{say:'The end of this group of lines.'};
  return{say:'Press Run to see what this line does.'}}
const HELP={semi:'The <code>;</code> at the end is missing. Without it, the browser misreads the next line.',value:'The browser doesn\'t understand this value. Check the spelling, and that sizes have a unit such as <code>px</code>.',prop:'The browser doesn\'t know this property. Check the spelling.',odd:'This line isn\'t finished. CSS lines look like <code>name: value;</code>'};

/* ---------- values you can pick instead of typing ---------- */
const PICK={'display':['block','flex','grid','none'],'flex-direction':['row','column'],'justify-content':['flex-start','center','flex-end','space-between'],'align-items':['flex-start','center','flex-end','stretch'],'flex-wrap':['nowrap','wrap'],'flex':['none','1'],'position':['static','relative','absolute'],'text-align':['left','center','right'],'font-weight':['400','600','700'],'grid-template-columns':['1fr','1fr 1fr','1fr 1fr 1fr','1fr 2fr'],'grid-column':['auto','span 2'],'box-shadow':['none','0 4px 12px rgba(0, 0, 0, 0.15)','0 16px 40px rgba(0, 0, 0, 0.35)'],'transform':['none','scale(1.1)','translateY(-8px)','rotate(6deg)'],'overflow':['visible','hidden'],'transition':['none','all 0.2s ease-out','all 1s ease-out'],'outline':['none','3px solid #ff6f59']};
const NEAT={'0 4px 12px rgba(0, 0, 0, 0.15)':'soft','0 16px 40px rgba(0, 0, 0, 0.35)':'strong','all 0.2s ease-out':'0.2s, quick','all 1s ease-out':'1s, slow','3px solid #ff6f59':'thick ring'};
function setDecl(css,sel,prop,val){const lines=css.split('\n');const a=lines.findIndex(l=>l.trim()===sel+' {');if(a<0)return css;let b=a;while(b<lines.length&&lines[b].trim()!=='}')b++;
  for(let i=a+1;i<b;i++){const m=lines[i].match(/^(\s*)([\w-]+)\s*:/);if(m&&m[2]===prop){lines[i]=`${m[1]}${prop}: ${val};`;return lines.join('\n')}}
  lines.splice(b,0,`${lines[a].match(/^\s*/)[0]}  ${prop}: ${val};`);return lines.join('\n')}

/* ---------- the live preview (a sealed frame) ---------- */
const BASE='*{box-sizing:border-box}body{margin:0;padding:20px;font:16px/1.5 Inter,system-ui,sans-serif;color:#13201d;background:#fff}button,input{font:inherit}button{cursor:pointer}';
const RUNNER='const cs=(s,p)=>{const e=document.querySelector(s);return e?getComputedStyle(e)[p]:""};const q=s=>document.querySelector(s);const T=[];let tests=[];'
+'const say=m=>parent.postMessage(m,"*");const check=()=>say({done:tests.map(t=>{try{return !!Function("cs","q","return("+t+")")(cs,q)}catch(e){return false}})});'
+'addEventListener("message",e=>{if(e.source!==parent)return;const d=e.data;if(d.css!=null)document.getElementById("u").textContent=d.css;if(d.html!=null)document.getElementById("r").innerHTML=d.html;if(d.tests)tests=d.tests;setTimeout(check,60)});'
+'addEventListener("error",e=>say({err:e.message}));["click","input"].forEach(n=>addEventListener(n,()=>setTimeout(check,60)));addEventListener("click",e=>{if(e.target.closest("a"))e.preventDefault()});addEventListener("submit",e=>e.preventDefault());';

/* the sealed frame can't load files, so the picture is handed to it directly */
const BOWL='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 320 180%22 width=%22320%22 height=%22180%22%3E%3Crect width=%22320%22 height=%22180%22 fill=%22%23c9dccb%22/%3E%3Ccircle cx=%22252%22 cy=%2248%22 r=%2224%22 fill=%22%23fff4e3%22/%3E%3Cpath d=%22M0 138h320v42H0z%22 fill=%22%238a5a3c%22/%3E%3Cellipse cx=%22160%22 cy=%22146%22 rx=%2284%22 ry=%2215%22 fill=%22%234b3021%22/%3E%3Cellipse cx=%22160%22 cy=%22141%22 rx=%2284%22 ry=%2215%22 fill=%22%236d4630%22/%3E%3Cpath d=%22M96 74c2 42 26 66 44 68h40c18-2 42-26 44-68z%22 fill=%22%23d9764f%22/%3E%3Cpath d=%22M103 98c4 10 8 18 13 25 28 6 60 6 88 0 5-7 9-15 13-25-34 9-80 9-114 0z%22 fill=%22%23c4623d%22/%3E%3Cellipse cx=%22160%22 cy=%2274%22 rx=%2264%22 ry=%2213%22 fill=%22%23e9946f%22/%3E%3Cellipse cx=%22160%22 cy=%2276%22 rx=%2255%22 ry=%229%22 fill=%22%239c4a2c%22/%3E%3C/svg%3E';
const pics=h=>h.replace(/src="bowl\.svg"/g,()=>`src="${BOWL}"`);
function mount(el){const id=el.dataset.lesson,L=LESSONS[id];if(!L)return;const lang=L.edit||'css';let code=L[lang];const done=new Set();let cur=-1;
  el.innerHTML=`<div class="ls-code"><div class="ls-bar"><b>${{css:'CSS: how it looks',html:'HTML: what it is',js:'JavaScript: what it does'}[lang]}</b><button type="button" class="ls-reset">Start over</button></div>
  <div class="ls-ed"><pre aria-hidden="true"><code></code></pre><textarea id="ed-${id}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Code you can edit" aria-describedby="ex-${id}"></textarea></div>
  ${lang==='js'?'<button type="button" class="act ls-run">Run my code</button>':''}</div>
  <div class="ls-out"><div class="ls-bar"><b>Result</b>${L.width?`<label class="ls-w">Screen width <input type="range" id="w-${id}" min="260" max="${L.width}" value="${L.width}"><output></output></label>`:''}</div>
  <div class="ls-view"><iframe title="Result of your code" sandbox="allow-scripts" style="height:${L.h||230}px"></iframe></div><p class="ls-err" role="alert" hidden></p></div>
  <div class="ls-ex" id="ex-${id}" aria-live="polite"></div>
  <div class="ls-goals"><b>Your turn</b><ul>${L.goals.map((g,i)=>`<li data-g="${i}"><span class="bx" aria-hidden="true"></span><span class="gt">${g.t}</span><button type="button" class="ls-show">Show me</button></li>`).join('')}</ul></div>
  ${lang!=='html'&&L.html?`<details class="ls-html"><summary>See the HTML being styled</summary><pre><code>${paint(L.html,'html',true)}</code></pre></details>`:''}`;
  const ta=el.querySelector('textarea'),pre=el.querySelector('.ls-ed code'),ex=el.querySelector('.ls-ex'),fr=el.querySelector('iframe'),err=el.querySelector('.ls-err');
  const tests=L.goals.map(g=>g.test||`cs(${JSON.stringify(g.on||g.sel)},${JSON.stringify(g.prop)})===${JSON.stringify(g.is||g.val)}`);
  const send=m=>fr.contentWindow&&fr.contentWindow.postMessage(m,'*');
  const build=()=>{err.hidden=true;const run=lang==='js'?`<script>${code.replace(/<\/script/gi,'<\\/script')}<\/script>`:'';
    fr.srcdoc=`<!DOCTYPE html><html lang="en"><meta name="viewport" content="width=device-width"><style>${BASE}${L.base||''}</style><style id="u">${lang==='css'?code:L.css||''}</style><body><script>{${RUNNER}setTimeout(()=>say({ready:1}),0)}<\/script><div id="r">${pics(lang==='html'?code:L.html)}</div>${L.extra||''}${run}`};
  const push=()=>{if(lang!=='js')send({[lang]:lang==='html'?pics(code):code,tests})};
  addEventListener('message',e=>{if(e.source!==fr.contentWindow)return;const d=e.data;
    if(d.ready){send({tests});return}
    if(d.err){const m=String(d.err),n=(m.match(/(\w+) is not defined/)||[])[1];err.hidden=false;err.textContent=n?`The code uses the name "${n}", but nothing with that name exists. Check the spelling, including capital letters.`:/SyntaxError/.test(m)?'There\'s a typo somewhere. Look for a missing quote mark, bracket or brace, or press Start over.':/null/.test(m)?'The code looked for something that isn\'t on the page. Check the name after querySelector.':m}
    if(d.done)d.done.forEach((ok,i)=>{if(ok&&!done.has(i)){done.add(i);const li=el.querySelector(`[data-g="${i}"]`);li.classList.add('ok');li.querySelector('.bx').textContent='✓';li.querySelector('.ls-show').hidden=true}});
    el.classList.toggle('all',done.size===L.goals.length)});
  const lineNo=()=>ta.value.slice(0,ta.selectionStart).split('\n').length-1;
  const draw=()=>{pre.innerHTML=code.split('\n').map((l,i)=>{const bad=lang==='css'&&explainCSS(l).bad;return`<span class="ln${i===cur?' cur':''}${bad?' bad':''}">${paint(l,lang,false)||' '}</span>`}).join('')};
  const setLine=(i,t)=>{const a=code.split('\n');a[i]=t;code=a.join('\n');const p=ta.selectionStart;ta.value=code;ta.setSelectionRange(p,p);draw();push()};
  const setVal=v=>{const l=code.split('\n')[cur],m=l.match(/^(\s*[\w-]+\s*:\s*)(.*?)(;?\s*)$/);if(m)setLine(cur,m[1]+v+';');tell(true)};
  function tell(keep){const l=code.split('\n')[cur]??'',r=(lang==='css'?explainCSS:lang==='html'?explainHTML:explainJS)(l);
    let h=`<p class="ls-line">Line ${cur+1} <code>${esc(l.trim()||'empty')}</code></p><p>${r.bad?`<b class="warn">Not working yet.</b> ${HELP[r.bad]}`:r.say}</p>${r.fig&&!r.bad?`<p class="fg">In Figma: ${r.fig}</p>`:''}`,ctl='';
    if(lang==='css'&&r.val!=null&&r.bad!=='prop'){const v=r.val.trim(),num=v.match(/^(-?[\d.]+)(px|rem|em|s|ms|%)?$/);
      if(PICK[r.prop])ctl=PICK[r.prop].map(o=>`<button type="button" class="chip" data-v="${esc(o)}" aria-pressed="${o===v}">${esc(NEAT[o]||o)}</button>`).join('');
      else if(num)ctl=`<button type="button" class="chip" data-step="-1" aria-label="Smaller">−</button><span class="now">${esc(v)}</span><button type="button" class="chip" data-step="1" aria-label="Bigger">+</button>`;
      else if(/^#[0-9a-f]{6}$/i.test(v))ctl=`<input type="color" class="ls-col" value="${v}" aria-label="Pick a colour">`}
    if(ctl)h+=`<div class="ls-ctl"><span>Try it:</span>${ctl}</div>`;
    const f=keep&&document.activeElement?.closest?.('.ls-ex')===ex?[...ex.querySelectorAll('.chip')].indexOf(document.activeElement):-1;
    ex.innerHTML=h;if(f>=0)ex.querySelectorAll('.chip')[f]?.focus()}
  const move=()=>{const n=lineNo();if(n!==cur){cur=n;draw();tell()}};
  ta.addEventListener('input',()=>{code=ta.value;cur=lineNo();draw();tell();push()});
  ['click','keyup','focus'].forEach(n=>ta.addEventListener(n,move));
  ex.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;if(b.dataset.v!=null)return setVal(b.dataset.v);
    const m=explainCSS(code.split('\n')[cur]).val.trim().match(/^(-?[\d.]+)(\D*)$/),u=m[2],st={px:4,rem:.25,em:.25,s:.1,ms:100,'%':10}[u]||(m[1]<=2?.1:1);setVal(tidy(Math.max(0,+m[1]+st*b.dataset.step))+u)});
  ex.addEventListener('input',e=>{if(e.target.matches('.ls-col')){const l=code.split('\n')[cur];setLine(cur,l.replace(/#[0-9a-f]{6}/i,e.target.value));ex.querySelector('.ls-line code').textContent=code.split('\n')[cur].trim()}});
  el.addEventListener('click',e=>{const s=e.target.closest('.ls-show');if(s){const g=L.goals[+s.closest('li').dataset.g];const old=code.split('\n');code=g.code||setDecl(code,g.sel,g.prop,g.val);ta.value=code;const nw=code.split('\n');cur=nw.findIndex((l,i)=>l!==old[i]);if(cur<0)cur=0;const p=nw.slice(0,cur).join('\n').length+(cur?1:0);ta.setSelectionRange(p,p);draw();tell();lang==='js'?build():push()}
    if(e.target.closest('.ls-reset')){code=L[lang];ta.value=code;done.clear();el.classList.remove('all');el.querySelectorAll('.ls-goals li').forEach(li=>{li.classList.remove('ok');li.querySelector('.bx').textContent='';li.querySelector('.ls-show').hidden=false});start();build()}
    if(e.target.closest('.ls-run'))build()});
  const w=el.querySelector('.ls-w input');if(w){const fit=()=>{fr.style.width=w.value+'px';w.nextElementSibling.textContent=w.value+'px'};w.addEventListener('input',fit);fit()}
  const start=()=>{cur=L.line||1;const p=code.split('\n').slice(0,cur).join('\n').length+1;ta.setSelectionRange(p,p);draw();tell()};
  ta.value=code;start();build()}
const LESSONS=window.LESSONS||{};
document.querySelectorAll('.lesson').forEach(mount);

/* ---------- "three languages" switches ---------- */
const lay=document.getElementById('lay-frame');
if(lay){const go=()=>{const c=document.getElementById('lay-css').checked,j=document.getElementById('lay-js').checked;
  lay.srcdoc=`<!DOCTYPE html><meta name="viewport" content="width=device-width"><style>${c?BASE+'.card{max-width:300px;margin:auto;padding:22px;border-radius:16px;background:#e6f5c8}h1{margin:0;font-size:24px}p{margin:6px 0 16px}button{border:0;border-radius:10px;padding:12px 20px;background:#00463c;color:#fff;font-weight:600}':'body{padding:12px}'}</style><div class="card"><h1>Linen shirt</h1><p>Soft, light and ready for summer.</p><button>Add to bag</button></div>${j?'<script>let n=0;const b=document.querySelector("button");b.addEventListener("click",()=>{n++;b.textContent="In your bag: "+n})<\/script>':''}`;
  document.getElementById('lay-say').textContent=c&&j?'All three. Press the button: it now responds.':c?'HTML + CSS. It looks designed, but the button does nothing when you press it.':j?'HTML + JavaScript. The button works, but nothing is styled.':'Only HTML. The words and the button exist, but nothing is styled and the button does nothing.'};
  ['lay-css','lay-js'].forEach(i=>document.getElementById(i).addEventListener('change',go));go()}

/* open a folded part when a link points at it */
const openHash=()=>{const d=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(d&&d.tagName==='DETAILS')d.open=true};
addEventListener('hashchange',openHash);openHash();
window.__learn={explainCSS,explainHTML,explainJS};
}
