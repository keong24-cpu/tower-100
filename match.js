import match from './match2_replay_data.js';
export default match;
const bytes=Uint8Array.from(atob(match.data),c=>c.charCodeAt(0));
delete match.data;
const stream=new DataView(bytes.buffer);
let offset=0;
function byte(){return stream.getUint8(offset++);}
function sign(){return stream.getInt8(offset++);}
function number(){offset+=2;return stream.getInt16(offset-2,true)/1000;}
function int(){offset+=4;return stream.getInt32(offset-4,true);}
for(const segment of match.segments)for(const c of segment.coaches)c.tactic=JSON.parse(c.raw);
export const frames=[];
let last=null,pass=null,rx=0,ry=0,rz=0;
const byFrame=Map.groupBy(match.events,e=>e.frame);
for(let i=0;i<match.summary.frames;i++){
  const clock=int()/10000;
  const x=number(),y=number(),z=number();
  rx+=int()/30000;ry+=int()/30000;rz+=int()/30000;
  const score=[byte(),byte()],seg=byte()-1,flag=byte(),touch=flag%10;
  const players=[];
  for(let j=0;j<10;j++){
    players.push({x:number(),y:number(),yaw:number(),stride:number(),speed:number(),foot:sign(),dir:sign(),
      kick:number(),dive:number(),targetY:number(),targetZ:number(),state:match.states[byte()],stamina:byte(),has:!!byte()});
  }
  if(seg!==frames.at(-1)?.seg){last=null;pass=null;}
  for(const e of byFrame.get(i)||[]){
    if(['Goal','Parry','Save'].includes(e.event))last=e;
    pass=['Pass','Through Ball'].includes(e.event)?e:null;
  }
  if(pass&&(i-pass.frame>65||touch!==pass.num-1+(pass.team==='GPT'?5:0)))pass=null;
  const ball={x,y,z,rx,ry,rz,trail:flag>=10||!!pass,touch};
  frames.push({clock,score,seg,ball,players,last,pass});
}
if(offset!==bytes.length||offset!==match.summary.frames*match.record)throw Error('Invalid replay length');
// A symmetric window follows the ball without introducing lag or panning
// across the pitch between a goal and the next kickoff.
frames.forEach((f,i)=>{
  let x=0,y=0,w=0;
  for(let d=-24;d<=24;d++){
    const p=frames[i+d];
    if(p?.seg!==f.seg)continue;
    x+=p.ball.x*(25-Math.abs(d));y+=p.ball.y*(25-Math.abs(d));w+=25-Math.abs(d);
  }
  f.focus={x:x/w,y:y/w};
});

function mix(a,b,t){return a+(b-a)*t;}
function periodic(a,b,t,period){
  const d=b-a;return a+(d-period*Math.round(d/period))*t;
}
export function sample(time){
  const i=Math.floor(time),t=time-i,a=frames[i],b=frames[i+1];
  if(t===0||a.seg!==b?.seg)return a;
  const ball={...a.ball};
  for(const key of ['x','y','z','rx','ry','rz'])ball[key]=mix(a.ball[key],b.ball[key],t);
  const players=a.players.map((p,j)=>{
    const q=b.players[j],out={...p};
    for(const key of ['x','y','speed','kick','dive'])out[key]=mix(p[key],q[key],t);
    out.yaw=periodic(p.yaw,q.yaw,t,2*Math.PI);
    out.stride=periodic(p.stride,q.stride,t,1);
    return out;
  });
  return {...a,ball,players,focus:{x:mix(a.focus.x,b.focus.x,t),y:mix(a.focus.y,b.focus.y,t)}};
}
