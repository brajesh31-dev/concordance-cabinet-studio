export const corpus=Object.freeze([{"id":"paper","title":"Paper / 01","body":"Paper remembers the grain. A quiet press folds paper into a narrow room. Every grain catches a different light."},{"id":"light","title":"Light / 02","body":"Light travels across the margin. The margin holds a pause. A quiet light returns to the paper."},{"id":"room","title":"Room / 03","body":"A room holds a press. The quiet press learns to wait. A room of paper holds the light."}].map(Object.freeze));
export const tokenize=s=>Array.from(String(s).matchAll(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu),m=>m[0]);
export function normalize(c){const query=String(c.query).trim().slice(0,120),window=Math.max(0,Math.min(6,Math.round(Number(c.window))));if(!Number.isFinite(window)||!['all',...corpus.map(d=>d.id)].includes(c.doc)||!['document','left','right'].includes(c.sort))throw Error('Invalid settings');return Object.freeze({query,window,doc:c.doc,sort:c.sort,exact:Boolean(c.exact)});}
export const initial=Object.freeze({query:'paper',window:3,doc:'all',sort:'document',exact:false});
const compare=(a,b)=>a<b?-1:a>b?1:0;
export function concordance(settings,documents=corpus){
 const c=normalize(settings),fold=s=>c.exact?s:s.toLowerCase(),words=tokenize(c.query).map(fold),rows=[];
 if(words.length===0)return rows;
 for(const [index,d] of documents.entries()){
  if(c.doc!=='all'&&d.id!==c.doc)continue;
  const tokens=tokenize(d.body);
  for(let i=0;i+words.length<=tokens.length;i++){
   if(!words.every((word,k)=>fold(tokens[i+k])===word))continue;
   rows.push({doc:d.id,title:d.title,index,start:i,rightEnd:i+words.length,left:tokens.slice(Math.max(0,i-c.window),i),match:tokens.slice(i,i+words.length),right:tokens.slice(i+words.length,i+words.length+c.window)});
  }
 }
 const key=r=>c.sort==='left'?[...r.left].reverse().map(fold).join(' '):r.right.map(fold).join(' ');
 if(c.sort!=='document')rows.sort((a,b)=>compare(key(a),key(b))||a.index-b.index||a.start-b.start);
 return rows;
}
export class Cabinet{constructor(){this.reset()}reset(){this.current=initial;this.history=[]}apply(input){let next=normalize(input);if(Object.keys(next).every(k=>next[k]===this.current[k]))return false;this.history.push(this.current);if(this.history.length>32)this.history.shift();this.current=next;return true}undo(){if(!this.history.length)return false;this.current=this.history.pop();return true}}
