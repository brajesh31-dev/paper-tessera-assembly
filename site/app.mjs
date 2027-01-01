import {pieces,presets,move,report} from "./model.mjs";
const $=id=>document.getElementById(id),ns="http://www.w3.org/2000/svg";
let state=presets.spread,history=[];
function draw(tag,attrs,text){
  const e=document.createElementNS(ns,tag);
  for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);
  if(text!==undefined)e.textContent=text;
  $("drawing").append(e);
}
function render(){
  const r=report(state),selected=$("piece").value;
  $("drawing").replaceChildren();
  for(const p of r.polygons){
    const cx=p.points.reduce((s,v)=>s+v[0],0)/p.points.length;
    const cy=p.points.reduce((s,v)=>s+v[1],0)/p.points.length;
    draw("polygon",{points:p.points.map(v=>v.join(",")).join(" "),fill:p.color,
      stroke:"#23323a","stroke-width":p.id===selected?".14":".05",
      "fill-opacity":".88","data-piece":p.id});
    draw("text",{x:cx,y:cy,"text-anchor":"middle","dominant-baseline":"central",
      "font-size":".48",fill:"#23323a","pointer-events":"none"},p.id);
  }
  $("overlaps").textContent=String(r.pairs.length);
  $("pairs").textContent=r.pairs.map(pair=>pair.join("–")).join(", ")||"None";
  $("inside").textContent=r.insideCount+" / 7";
  $("filled").textContent=r.filled?"Exact square filled":"Not filled";
  $("undo").disabled=!history.length;
}
function sync(){
  const p=state.find(p=>p.id===$("piece").value);
  $("x").value=p.x;$("y").value=p.y;$("rotation").value=p.r;
  $("status").textContent="Applied arrangement";render();
}
$("piece").addEventListener("change",sync);
for(const k of ["x","y","rotation"])$(k).addEventListener("input",()=>{
  $("status").textContent="Draft not applied";
});
$("apply").addEventListener("click",()=>{
  if(!$("x").reportValidity()||!$("y").reportValidity())return;
  const next=move(state,$("piece").value,$("x").valueAsNumber,$("y").valueAsNumber,
    Number($("rotation").value));
  if(!next){$("status").textContent="Piece would leave board";return}
  if(JSON.stringify(next)!==JSON.stringify(state)){history.push(state);
    if(history.length>20)history.shift();state=next}
  sync();
});
$("undo").addEventListener("click",()=>{if(history.length){state=history.pop();sync()}});
$("reset").addEventListener("click",()=>{state=presets.spread;history=[];$("piece").value="A";sync()});
$("reference").addEventListener("click",()=>{
  history.push(state);if(history.length>20)history.shift();state=presets.reference;sync();
});
const study=new URLSearchParams(location.search).get("study");
if(Object.hasOwn(presets,study))state=presets[study];
sync();
