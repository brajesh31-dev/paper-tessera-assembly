const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/paper-tessera-assembly/";
const known=new Set(fs.readdirSync(root,{recursive:true}).filter(p=>fs.statSync(path.join(root,p)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":u.pathname.startsWith(prefix)?
    u.pathname.slice(prefix.length):"";
  const ok=known.has(file);if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});
async function journey(browser,url,width,motion){
  const ctx=await browser.newContext({viewport:{width,height:850},
    hasTouch:width<=390,reducedMotion:motion});
  const page=await ctx.newPage(),errors=[],outside=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",route=>{
    const req=route.request();
    if(req.url().startsWith(url)&&req.method()==="GET")return route.continue();
    outside.push(req.url());return route.abort();
  });
  const l=id=>page.locator("#"+id),eq=async(id,v)=>assert.equal(await l(id).textContent(),v);
  async function fit(){assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)}
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]){
    assert.equal((await page.goto(url+route)).status(),200);await fit();
    for(const image of await page.locator("main img").all()){
      await image.evaluate(e=>e.decode());assert.ok(await image.evaluate(e=>e.naturalWidth>0));
    }
  }
  async function verify(count,inside,filled,pairs){
    await page.waitForFunction(v=>document.getElementById("filled")?.textContent===v,filled);
    await eq("overlaps",String(count));await eq("inside",inside+" / 7");
    await eq("filled",filled);await eq("pairs",pairs);
    await l("drawing").locator("polygon").first().waitFor({state:"attached"});
    assert.equal(await l("drawing").locator("polygon").count(),7);
    for(const p of await l("drawing").locator("polygon").all()){
      const box=await p.boundingBox();assert.ok(box.width>0&&box.height>0);
    }
    await fit();
  }
  const points=id=>l("drawing").locator('[data-piece="'+id+'"]').evaluate(e=>
    Array.from(e.points,p=>[p.x,p.y]));
  await page.goto(url+"bench.html");await verify(0,1,"Not filled","None");
  assert.deepEqual(await points("A"),[[0,0],[3,0],[3,3],[0,3]]);
  await l("x").focus();for(let i=0;i<4;i++)await page.keyboard.press("ArrowUp");
  await eq("status","Draft not applied");
  assert.deepEqual(await points("A"),[[0,0],[3,0],[3,3],[0,3]]);
  if(width<=390)await l("apply").tap();else await l("apply").click();
  await eq("overlaps","1");await eq("pairs","A–B");
  assert.deepEqual(await points("A"),[[4,0],[7,0],[7,3],[4,3]]);
  await l("x").fill("11");await l("apply").click();await eq("status","Piece would leave board");
  assert.deepEqual(await points("A"),[[4,0],[7,0],[7,3],[4,3]]);
  await l("undo").click();await verify(0,1,"Not filled","None");
  await l("piece").selectOption("B");await l("rotation").selectOption("1");await l("apply").click();
  assert.deepEqual(await points("B"),[[7,0],[7,3],[4,0]]);
  await l("reference").click();await verify(0,7,"Exact square filled","None");
  assert.deepEqual(await points("A"),[[3,3],[6,3],[6,6],[3,6]]);
  await l("reset").click();await verify(0,1,"Not filled","None");
  await page.goto(url+"work.html");await page.locator('a[href="bench.html?study=overlap"]').click();
  await page.waitForURL(url+"bench.html?study=overlap");
  await page.waitForFunction(()=>document.getElementById("pairs")?.textContent==="A–B");
  await verify(1,7,"Not filled","A–B");
  assert.equal((await page.goto(url+"missing")).status(),404);await fit();
  assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,
    args:["--no-sandbox"]});
  try{const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [320,390,768,1280])for(const motion of ["reduce","no-preference"])
      await journey(browser,url,width,motion);
    console.log("Eight virtual paper assembly journeys passed");
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
