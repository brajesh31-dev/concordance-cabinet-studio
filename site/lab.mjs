import {Cabinet,concordance} from './model.mjs';
const model=new Cabinet(),$=id=>document.getElementById(id);
function draft(){return {query:$('query').value,window:$('window').valueAsNumber,doc:$('doc').value,sort:$('sort').value,exact:$('exact').checked}}
function sync(){const c=model.current;for(const k of ['query','window','doc','sort'])$(k).value=String(c[k]);$('exact').checked=c.exact;$('span').textContent=String(c.window)}
function render(){const rows=concordance(model.current),f=document.createDocumentFragment();
 for(const row of rows){let li=document.createElement('li');li.className='proof-row';for(const [cls,value] of [['location',row.title+' · '+(row.start+1)],['before',row.left.join(' ')],['hit',row.match.join(' ')],['after',row.right.join(' ')]]){let s=document.createElement(cls==='hit'?'mark':'span');s.className=cls;s.textContent=value||'—';li.append(s)}f.append(li)}
 $('rows').replaceChildren(f);$('count').textContent=String(rows.length);$('history').textContent=String(model.history.length);$('undo').disabled=!model.history.length;
 $('receipt').textContent=model.current.query+' / '+model.current.doc+' / '+model.current.window+' / '+model.current.sort+' / '+(model.current.exact?'exact':'folded');
 $('empty').hidden=rows.length!==0;
}
for(const id of ['query','window','doc','sort','exact'])$(id).addEventListener('input',()=>{$('span').textContent=$('window').value;$('status').textContent='Draft only. Apply to re-index.'});
$('apply').addEventListener('click',()=>{let change=model.apply(draft());sync();render();$('status').textContent=change?'Index printed.':'Settings unchanged.'});
$('undo').addEventListener('click',()=>{if(model.undo()){sync();render();$('status').textContent='Previous proof restored.'}});
$('reset').addEventListener('click',()=>{model.reset();sync();render();$('status').textContent='Opening proof restored.'});
sync();render();
