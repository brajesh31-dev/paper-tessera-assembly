import {test} from "node:test";
import assert from "node:assert/strict";
import {pieces,presets,polygon,interiorOverlap,move,report} from "../site/model.mjs";
const cross=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
function area(poly){
  return Math.abs(poly.reduce((s,p,i)=>{
    const q=poly[(i+1)%poly.length];return s+p[0]*q[1]-p[1]*q[0];
  },0))/2;
}
// Independent convex clipping: a positive intersection area is interior overlap.
function clip(subject,clipper){
  let out=subject;
  for(const [i,a] of clipper.entries()){
    const b=clipper[(i+1)%clipper.length],input=out;out=[];
    for(const [j,p] of input.entries()){
      const q=input[(j+1)%input.length],dp=cross(a,b,p),dq=cross(a,b,q);
      if(dp>=0)out.push(p);
      if((dp<0)!==(dq<0)){
        const t=dp/(dp-dq);out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);
      }
    }
  }
  return out;
}
function independent(p,x,y,r){
  const w=Math.max(...p.vertices.map(v=>v[0])),h=Math.max(...p.vertices.map(v=>v[1]));
  return p.vertices.map(([a,b])=>[[a,b],[h-b,a],[w-a,h-b],[b,w-a]][r])
    .map(([a,b])=>[a+x,b+y]);
}
test("independent convex clipping and quarter-turn oracle",()=>{
  let cases=0;
  for(const p of pieces)for(const q of pieces)for(let r=0;r<4;r++)for(let s=0;s<4;s++)
    for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++){
      const a=polygon(p,{x:0,y:0,r}),b=polygon(q,{x,y,r:s});
      assert.deepEqual(a,independent(p,0,0,r));assert.deepEqual(b,independent(q,x,y,s));
      assert.equal(interiorOverlap(a,b),area(clip(a,b))>1e-9);cases++;
    }
  assert.equal(cases,63504);
});
test("target coverage, bounds and touching",()=>{
  assert.equal(pieces.reduce((s,p)=>s+area(p.vertices),0),36);
  assert.equal(report(presets.reference).filled,true);
  assert.equal(report(presets.reference).insideCount,7);
  assert.deepEqual(report(presets.reference).pairs,[]);
  assert.equal(report(presets.spread).filled,false);
  assert.deepEqual(report(presets.overlap).pairs,[["A","B"]]);
  assert.equal(move(presets.spread,"A",11,0,0),null);
  assert.equal(move(presets.spread,"A",1.5,0,0),null);
  assert.equal(move(presets.spread,"A",0,0,4),null);
  assert.deepEqual(report(move(presets.spread,"A",4,0,0)).pairs,[["A","B"]]);
});
