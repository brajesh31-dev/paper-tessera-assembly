export const pieces=[
  {id:"A",color:"#e36c55",vertices:[[0,0],[3,0],[3,3],[0,3]]},
  {id:"B",color:"#3f8d91",vertices:[[0,0],[3,0],[0,3]]},
  {id:"C",color:"#efc66b",vertices:[[3,0],[3,3],[0,3]]},
  {id:"D",color:"#a8b85a",vertices:[[0,0],[3,0],[3,3]]},
  {id:"E",color:"#765f91",vertices:[[0,0],[3,3],[0,3]]},
  {id:"F",color:"#5c91c1",vertices:[[0,0],[3,0],[3,1],[0,1]]},
  {id:"G",color:"#d7a38a",vertices:[[0,0],[3,0],[3,2],[0,2]]}
];
const positions=arr=>arr.map(([x,y,r=0],i)=>({id:pieces[i].id,x,y,r}));
export const presets={
  spread:positions([[0,0],[4,0],[8,0],[0,4],[4,4],[8,4],[8,7]]),
  reference:positions([[3,3],[6,3],[6,3],[3,6],[3,6],[6,6],[6,7]]),
  rotated:positions([[0,0],[4,0,1],[8,0,2],[0,4,3],[4,4],[8,4,1],[8,7,1]]),
  overlap:positions([[3,3],[3,3],[6,3],[3,6],[3,6],[6,6],[6,7]])
};
export function polygon(piece,pose){
  let vertices=piece.vertices.map(p=>p.slice());
  for(let i=0;i<pose.r;i++)vertices=vertices.map(([x,y])=>[-y,x]);
  const minX=Math.min(...vertices.map(p=>p[0])),minY=Math.min(...vertices.map(p=>p[1]));
  return vertices.map(([x,y])=>[x-minX+pose.x,y-minY+pose.y]);
}
export function interiorOverlap(a,b){
  for(const p of [a,b])for(const [i,v] of p.entries()){
    const w=p[(i+1)%p.length],normal=[v[1]-w[1],w[0]-v[0]];
    const dot=([x,y])=>x*normal[0]+y*normal[1];
    const aa=a.map(dot),bb=b.map(dot);
    if(Math.max(...aa)<=Math.min(...bb)||Math.max(...bb)<=Math.min(...aa))return false;
  }
  return true;
}
export const inside=(poly,lo=0,hi=12)=>poly.every(p=>p.every(v=>v>=lo&&v<=hi));
export function move(state,id,x,y,r){
  const p=pieces.find(p=>p.id===id);
  if(!p||![x,y,r].every(Number.isInteger)||r<0||r>3)return null;
  const pose={id,x,y,r};
  if(!inside(polygon(p,pose)))return null;
  return state.map(old=>old.id===id?pose:old);
}
export function report(state){
  const polygons=pieces.map(p=>({id:p.id,color:p.color,
    points:polygon(p,state.find(s=>s.id===p.id))}));
  const pairs=[];
  for(let i=0;i<polygons.length;i++)for(let j=i+1;j<polygons.length;j++){
    if(interiorOverlap(polygons[i].points,polygons[j].points))pairs.push([polygons[i].id,polygons[j].id]);
  }
  return {polygons,pairs,insideCount:polygons.filter(p=>inside(p.points,3,9)).length,
    filled:pairs.length===0&&polygons.every(p=>inside(p.points,3,9))};
}
