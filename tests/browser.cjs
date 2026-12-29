const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../site'),prefix='/concordance-cabinet-studio/';
const files=new Set(fs.readdirSync(root,{recursive:true}).filter(x=>fs.statSync(path.join(root,x)).isFile()));
const mime={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain','.xml':'application/xml'};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  let name=u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):'';
  if(u.pathname===prefix)name='index.html';
  const ok=files.has(name);if(!ok)name='404.html';
  res.writeHead(ok?200:404,{'Content-Type':mime[path.extname(name)]||'text/plain'});
  res.end(fs.readFileSync(path.join(root,name)));
});
async function text(page,id,value){assert.equal(await page.locator('#'+id).textContent(),String(value),id);}
async function receipt(page,count,q,doc,w,sort,exact){await text(page,'count',count);assert.equal(await page.locator('#rows li').count(),count);await text(page,'receipt',q+' / '+doc+' / '+w+' / '+sort+' / '+(exact?'exact':'folded'));for(const [id,val] of Object.entries({query:q,doc,window:w,sort}))assert.equal(await page.locator('#'+id).inputValue(),String(val));assert.equal(await page.locator('#exact').isChecked(),exact)}
async function journey(browser,url,width,motion){
 const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:width<=390,reducedMotion:motion});
 const page=await ctx.newPage(),errors=[],outside=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(url))outside.push(r.url());});
 for(const name of ['', 'texts.html','studio.html','privacy.html']){assert.equal((await page.goto(url+name)).status(),200);assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('img').evaluateAll(a=>a.every(e=>e.complete&&e.naturalWidth>0)),true);}
 await page.goto(url+'lab.html');await page.locator('#rows li').first().waitFor();
 await receipt(page,4,'paper','all',3,'document',false);
 const first=await page.locator('#rows li').first().innerText();assert.match(first,/Paper \/ 01/);
 await page.locator('#exact').check();await text(page,'count',4);if(width<=390)await page.locator('#apply').tap();else await page.locator('#apply').click();
 await receipt(page,3,'paper','all',3,'document',true);
 await page.locator('#query').fill('quiet press');await page.locator('#doc').selectOption({value:'room'});await page.locator('#window').focus();await page.keyboard.press('Home');await page.locator('#sort').selectOption({value:'right'});await page.locator('#apply').click();
 await receipt(page,1,'quiet press','room',0,'right',true);assert.equal(await page.locator('#rows mark').innerText(),'quiet press');assert.equal(await page.locator('.before').innerText(),'—');assert.equal(await page.locator('.after').innerText(),'—');
 await page.locator('#query').fill('<script>alert(1)</script>');await page.locator('#apply').click();await receipt(page,0,'<script>alert(1)</script>','room',0,'right',true);assert.equal(await page.locator('#empty').isVisible(),true);
 await page.locator('#undo').click();await receipt(page,1,'quiet press','room',0,'right',true);await page.locator('#undo').click();await receipt(page,3,'paper','all',3,'document',true);
 await page.locator('#reset').click();await receipt(page,4,'paper','all',3,'document',false);assert.equal(await page.locator('#undo').isDisabled(),true);await text(page,'history',0);
 await page.locator('#sort').selectOption({value:'left'});await page.locator('#apply').click();await receipt(page,4,'paper','all',3,'left',false);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.equal((await page.goto(url+'unknown')).status(),404);assert.match(await page.locator('h1').innerText(),/missing/);assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH,'Use an existing Chrome executable.');
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+server.address().port+prefix;
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
  try{for(const width of [1280,768,390,320])for(const motion of ['no-preference','reduce']){
    await journey(browser,url,width,motion);console.log('Passed',width,motion);
  }}finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
