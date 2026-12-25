'use strict';
// All portfolio content lives here. No keys, tracking or API calls.
const profile = 'https://github.com/Trueamin';
const features = [
  ['Interactive prompt','خط فرمان تعاملی',
    'Type part of a command and press Tab to complete it. Use the arrow keys to recall earlier commands.',
    'بخشی از فرمان را بنویس و با کلید Tab کاملش کن. با کلیدهای بالا و پایین به فرمان‌های قبلی برگرد.',
    ['JavaScript','Keyboard']],
  ['Waveform viewer','نمایشگر سیگنال',
    'Compare the reference wave with a noisy version. Pause the chart to inspect both traces at the same instant.',
    'موج مرجع و نسخهٔ نویزی آن را مقایسه کن. برای بررسی دو موج در یک لحظه، نمودار را متوقف کن.',
    ['Canvas','Web API']]
];
const commands = {
  features:['SignalShell features','امکانات سیگنال‌شِل'], skills:['Technical skills','مهارت‌های فنی'],
  wave:['Pause or resume the waveform','توقف یا پخش نمودار'], github:['GitHub profile','پروفایل گیت‌هاب'],
  help:['All commands','راهنمای فرمان‌ها'], whoami:['About me','دربارهٔ من'],
  theme:['Cycle colors','تغییر رنگ'], lang:['Switch language','تغییر زبان'],
  print:['Print portfolio','چاپ رزومه'], clear:['Clear output','پاک‌سازی خروجی']
};
const skills=['HTML','CSS','JavaScript','Canvas','Python','NumPy','SciPy','PHP','MySQL'];
const themes=['Matrix','Amber','Cyan','Dracula'];
const $=q=>document.querySelector(q);
const cmd=$('#command'), output=$('#output'), chart=$('canvas');
let fa=false, current='features', themeIndex=0, index=0, paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
const past=[];
const t=(en,ir)=>fa?ir:en;
const text=(selector,value)=>{$(selector).textContent=value};
const bio=()=>t('I build tools for learning programming and explore how Python can separate signals from noise.','برای یادگیری برنامه‌نویسی ابزار می‌سازم و با پایتون روی جداسازی سیگنال از نویز کار می‌کنم.');
const badges=items=>'<div class="tags" dir="ltr">'+items.map(x=>'<span class="tag">'+x+'</span>').join('')+'</div>';
const link=(url,title)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+title+' ↗</a>';
const action=k=>'<button dir="ltr" data-cmd="'+k+'" aria-current="'+(k===current)+'">'+k+'</button>';
function panel(){
  switch(current){
    case 'features':return '<div class="features">'+features.map(([en,ir,desc,faDesc,tools])=>
      '<article class="feature"><h3>'+t(en,ir)+'</h3><p>'+t(desc,faDesc)+'</p>'+badges(tools)+'</article>').join('')+'</div>';
    case 'skills':return badges(skills);
    case 'github':return link(profile,'github.com/Trueamin');
    case 'whoami':return '<p>'+bio()+'</p>'+link(profile,'@Trueamin');
    case 'help':return '<div class="help">'+Object.keys(commands).map(k=>action(k)+'<p>'+t(...commands[k])+'</p>').join('')+'</div>';
    default:return '<p>'+t('Unknown command. Try help.','فرمان شناخته نشد. help را امتحان کن.')+'</p>';
  }
}
function render(){
  document.documentElement.lang=fa?'fa':'en';
  document.documentElement.dataset.theme=themes[themeIndex].toLowerCase();
  text('#theme','◈ '+themes[themeIndex]);text('#lang',t('فارسی','English'));
  text('#bio',bio());text('#work',t('Explore features ↓','دیدن امکانات ↓'));text('#print',t('Print / PDF','چاپ / PDF'));
  text('#raw',t('Noisy input','ورودی نویزی'));text('#clean',t('Reference','سیگنال مرجع'));
  text('#scopeLabel',t('SIGNAL / DEMO','نمایش سیگنال نمونه'));text('#run',t('Run ↵','اجرا ↵'));
  text('#play',paused?t('▷ Play','پخش ▷'):t('Ⅱ Pause','توقف Ⅱ'));
  $('#play').setAttribute('aria-pressed',String(!paused));
  text('#tip',t('↑ ↓ history   ·   Tab autocomplete','تاریخچه با کلیدهای بالا و پایین · تکمیل فرمان با Tab'));
  text('#state','~/'+current);text('#path','guest@trueaminm: ~/'+current);
  $('#shortcuts').innerHTML=Object.keys(commands).slice(0,5).map(action).join('');
  output.innerHTML=current==='clear'?'':'<div class="title"><h2>'+t(...(commands[current]||['Command not found','فرمان نامعتبر']))+'</h2><code dir="ltr">$ '+current+'</code></div>'+panel();
}
function run(value,scroll=true){
  const input=value.trim().toLowerCase();
  const key=input==='projects'?'features':input;
  if(!key)return;
  // Never run shell code or insert visitor input into the HTML.
  if(key==='lang')fa=!fa;
  else if(key==='theme')themeIndex=(themeIndex+1)%themes.length;
  else if(key==='wave'){toggleWave();return}
  else if(key==='print'){
    const previous=current;current='features';render();window.print();current=previous;
  } else current=Object.hasOwn(commands,key)?key:'unknown';
  render();
  if(scroll&&!['theme','lang','print','clear'].includes(key))output.scrollIntoView({block:'nearest'});
}
$('#shell').onsubmit=e=>{
  e.preventDefault();const value=cmd.value.trim();
  if(value){past.push(value);index=past.length;cmd.value='';run(value)}
};
cmd.onkeydown=e=>{
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){
    e.preventDefault();index=Math.max(0,Math.min(past.length,index+(e.key==='ArrowUp'?-1:1)));
    cmd.value=past[index]||'';
  } else if(e.key==='Tab'&&!e.shiftKey&&cmd.value){
    const hits=Object.keys(commands).filter(k=>k.startsWith(cmd.value.toLowerCase()));
    if(hits.length===1&&hits[0]!==cmd.value){e.preventDefault();cmd.value=hits[0]}
  } else if(e.key==='Escape')cmd.value='';
};
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-cmd]');if(button)run(button.dataset.cmd);
});
$('#theme').onclick=()=>run('theme');
$('#lang').onclick=()=>run('lang');
let phase=0,frame=0,last=0;
function draw(){
 const w=chart.clientWidth,h=chart.clientHeight;
 if(!w||!h)return;
 const scale=Math.min(2,window.devicePixelRatio||1);
 if(chart.width!==Math.round(w*scale)||chart.height!==Math.round(h*scale)){
   chart.width=Math.round(w*scale);chart.height=Math.round(h*scale);
 }
 const g=chart.getContext('2d'),css=getComputedStyle(document.documentElement);
 const color=k=>css.getPropertyValue('--'+k).trim();
 g.setTransform(scale,0,0,scale,0,0);g.clearRect(0,0,w,h);
 g.strokeStyle=color('edge');g.lineWidth=.6;g.beginPath();
 for(let i=0;i<=12;i++){g.moveTo(i*w/12,0);g.lineTo(i*w/12,h)}
 for(let i=0;i<=6;i++){g.moveTo(0,i*h/6);g.lineTo(w,i*h/6)}
 g.stroke();
 for(const noisy of [true,false]){
  g.strokeStyle=color(noisy?'b':'a');g.lineWidth=noisy?1:2;g.globalAlpha=noisy ? .62 : 1;
  g.beginPath();
  for(let i=0;i<=w;i++){
    const u=i/w*18+phase;
    const wave=Math.sin(u)*.235+.11*Math.sin(2*u+.6);
    const noise=noisy ? .072*Math.sin(34*u)+.054*Math.sin(57*u)+.026*Math.cos(23*u):0;
    g.lineTo(i,h*(.5-wave-noise));
  }
  g.stroke();
 }
 g.globalAlpha=1;
}
function tick(time){
 if(paused)return;
 if(time-last>=32){phase+=(Math.min(time-last,60))*.001;last=time;draw()}
 frame=requestAnimationFrame(tick);
}
function toggleWave(){
 paused=!paused;cancelAnimationFrame(frame);render();draw();
 if(!paused)frame=requestAnimationFrame(tick);
}
$('#play').onclick=toggleWave;
window.addEventListener('resize',draw);
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','lang']});
render();draw();if(!paused)frame=requestAnimationFrame(tick);
