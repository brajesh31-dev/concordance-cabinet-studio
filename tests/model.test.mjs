import test from 'node:test';
import assert from 'node:assert/strict';
import {tokenize,concordance,initial,corpus,Cabinet,normalize} from '../site/model.mjs';
const seq=(n)=>Array.from({length:3**n},(_,i)=>Array.from({length:n},(_,j)=>['a','b','A'][Math.floor(i/3**j)%3]));
function oracle(tokens,phrase,w,exact){
 const rows=[],canon=s=>exact?s:s.toLowerCase(),target=phrase.map(canon).join('|');
 for(let end=phrase.length;end<=tokens.length;end++){
  let start=end-phrase.length;
  if(tokens.slice(start,end).map(canon).join('|')===target){
   const left=[],right=[];for(let i=0;i<tokens.length;i++){if(i>=start-w&&i<start)left.push(tokens[i]);if(i>=end&&i<end+w)right.push(tokens[i]);}
   rows.push({start,left,match:tokens.slice(start,end),right});
  }
 }return rows;
}
test('exhaustive literal phrase, overlap, boundary, case and context',()=>{
 let checks=0;for(let n=0;n<=5;n++)for(const words of seq(n))for(let m=1;m<=3;m++)for(const phrase of seq(m))for(let w=0;w<=3;w++)for(const exact of [true,false]){
  const actual=concordance({...initial,query:phrase.join(' '),window:w,exact},[{id:'paper',title:'Synthetic',body:words.join(' ')}]).map(({start,left,match,right})=>({start,left,match,right}));
  assert.deepEqual(actual,oracle(words,phrase,w,exact));checks++;
 }assert.equal(checks,113568);
});
test('token semantics and punctuation',()=>{assert.deepEqual(tokenize("Paper, café; 12. isn't ’A’"),['Paper','café','12',"isn't",'A']);assert.deepEqual(concordance({...initial,query:'...'}),[]);});
test('opening and exact-case / source counts',()=>{assert.equal(concordance(initial).length,4);assert.equal(concordance({...initial,exact:true}).length,3);assert.equal(concordance({...initial,doc:'paper'}).length,2);assert.equal(concordance({...initial,query:'quiet press'}).length,2);});
test('left and right sort with original tie order',()=>{for(const side of ['left','right']){let rows=concordance({...initial,sort:side});let keys=rows.map(r=>(side==='left'?[...r.left].reverse():r.right).join(' ').toLowerCase());assert.deepEqual(keys,keys.slice().sort());for(let i=1;i<rows.length;i++)if(keys[i]===keys[i-1])assert.ok(rows[i].index>rows[i-1].index||rows[i].index===rows[i-1].index&&rows[i].start>rows[i-1].start);}});
test('distinct draft/history/undo/reset',()=>{const m=new Cabinet();assert.equal(m.apply(initial),false);let change={...initial,query:'quiet press',doc:'room',exact:true,window:0,sort:'right'};assert.ok(m.apply(change));assert.equal(m.history.length,1);assert.ok(m.undo());assert.deepEqual(m.current,initial);for(let i=0;i<35;i++)m.apply({...initial,query:String(i)});assert.equal(m.history.length,32);m.reset();assert.deepEqual(m.current,initial);assert.equal(m.history.length,0);});
test('normalize bounds and rejects invalid settings',()=>{assert.equal(normalize({...initial,window:99}).window,6);assert.equal(normalize({...initial,window:-8}).window,0);assert.throws(()=>normalize({...initial,window:NaN}));assert.throws(()=>normalize({...initial,sort:'unknown'}));assert.throws(()=>normalize({...initial,doc:'missing'}));});
