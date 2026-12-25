const vm=require('node:vm'),assert=require('node:assert/strict');
const doc={},by=q=>doc[q]??={value:'',clientWidth:360,clientHeight:100,scrollIntoView(){},setAttribute(){},getContext(){return ctx}};
const ctx=new Proxy({},{get:()=>()=>{}});
let printView;
const runtime=vm.createContext({
  window:{addEventListener(){},print(){printView=by('#output').innerHTML}},
  document:{querySelector:by,documentElement:{dataset:{}},addEventListener(){}},
  getComputedStyle:()=>({getPropertyValue:()=>'#ffffff'}),
  MutationObserver:class {observe(){}},matchMedia:()=>({matches:true}),
  requestAnimationFrame:()=>1,cancelAnimationFrame(){}
});
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','app.js'),'utf8');
vm.runInContext(src,runtime);
const run=runtime.run;
assert.match(by('#output').innerHTML,/Waveform viewer/);
run('skills');assert.match(by('#output').innerHTML,/Python/);
run('lang');assert.equal(runtime.document.documentElement.lang,'fa');
run('features');assert.match(by('#output').innerHTML,/نمایشگر سیگنال/);
run('wave');assert.equal(by('#play').textContent,'توقف Ⅱ');
run('wave');assert.equal(by('#play').textContent,'پخش ▷');
run('whoami');run('print');assert.match(printView,/خط فرمان تعاملی/);
assert.match(by('#output').innerHTML,/دربارهٔ من/);
run('lang');run('help');assert.match(by('#output').innerHTML,/Print portfolio/);
run('github');assert.match(by('#output').innerHTML,/github.com\/Trueamin/);
for (const name of ['amber','cyan','dracula','matrix']){
 run('theme');assert.equal(runtime.document.documentElement.dataset.theme,name);
}
run('<img>');assert(!by('#output').innerHTML.includes('<img>'));
run('clear');assert.equal(by('#output').innerHTML,'');
const field=by('#command');
const key=key=>field.onkeydown({key,preventDefault(){}});
field.value='fea';key('Tab');assert.equal(field.value,'features');
by('#shell').onsubmit({preventDefault(){}});
key('ArrowUp');assert.equal(field.value,'features');
key('ArrowDown');assert.equal(field.value,'');
by('#play').onclick();by('#play').onclick();
console.log('Portfolio behavior checks passed.');
