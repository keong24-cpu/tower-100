import packed from './match4_replay_data.js?match=4v6';
const archive=Uint8Array.from(atob(packed),c=>c.charCodeAt(0));
const source=new Blob([archive]).stream().pipeThrough(new DecompressionStream('gzip'));
const raw=await new Response(source).arrayBuffer();
const start=4+new DataView(raw).getUint32(0,true);
const match=JSON.parse(new TextDecoder().decode(new Uint8Array(raw,4,start-4)));
export default match;
const columns=new Uint8Array(raw,start);
const bytes = new Uint8Array(columns.length);
const count = match.summary.frames;
for(let field=0;field<match.record;field++){
  for(let i=0;i<count;i++)bytes[i*match.record+field]=columns[field*count+i];
}
const stream=new DataView(bytes.buffer);
let offset=0;
function byte(){return stream.getUint8(offset++);}
function sign(){return stream.getInt8(offset++);}
function int16(){offset+=2;return stream.getInt16(offset-2,true);}
function number(){return int16()/10000;}
function micro(){return int()/1e6;}
function stride(){offset+=8;return Number(stream.getBigInt64(offset-8,true))/1e7;}
function int(){offset+=4;return stream.getInt32(offset-4,true);}
for(const segment of match.segments)for(const c of segment.coaches)c.tactic=JSON.parse(c.raw);
export const frames=[];
let action=0,last=null,pass=null,rx=0,ry=0,rz=0;
const byFrame=new Map();
for(const e of match.events){
  if(!byFrame.has(e.frame))byFrame.set(e.frame,[]);
  byFrame.get(e.frame).push(e);
}
export const lineup=match.summary.teams.flatMap(t=>match.rosters[t].players);
export const goals=match.events.filter(e=>e.event==='Goal');
for(const e of goals)e.assister=match.rosters[e.team].players.find(p=>p.jersey===e.assist)?.name;
const restart=(a,b)=>a?.play!==b?.play;
// The archive stores absolute field coordinates. Do not mirror players again.
export const interval=match.events.find(e=>/^half[ _-]?time$/i.test(e.event))?.frame;
let play=0,half=1;
for(let i=0;i<match.summary.frames;i++){
  const clock=int()/10000;
  const x=int()/1e4,y=int()/1e4,z=int()/1e4,vx=int()/1e5,vy=int()/1e5,vz=int()/1e5;
  const spin_x=int()/1e4,spin_y=int()/1e4,spin_z=int()/1e4;
  rx+=spin_x/30;ry+=spin_y/30;rz+=spin_z/30;
  const score=[byte(),byte()],seg=byte()-1,flag=byte(),touch=flag%10;
  const cut=byte();
  const second=i>=match.second_half_frame||match.segments[seg].half===2||byFrame.get(i)?.some(e=>e.half===2)||
    (i>interval&&cut)||clock>240;
  if(cut||second&&half===1)play++;
  if(second)half=2;
  const players=[];
  for(let j=0;j<10;j++){
    players.push({...lineup[j],x:micro(),y:micro(),yaw:micro(),stride:stride(),speed:micro(),vx:micro(),vy:micro(),foot:sign(),dir:sign(),
      kick:number(),dive:number(),targetY:number(),targetZ:number(),state:match.states[byte()],stamina:int16()/100,has:!!byte()});
  }
  if(restart(frames.at(-1),{play})){last=null;pass=null;}
  for(const e of byFrame.get(i)||[]){
    if(['Goal','Parry','Save'].includes(e.event))last=e;
    if(e.event!=='Tactical Switch')pass=['Pass','Through Ball'].includes(e.event)?e:null;
  }
  if(pass&&(i-pass.frame>65||touch!==lineup.findIndex(p=>p.name===pass.name)))pass=null;
  const ball={x,y,z,vx,vy,vz,spin_x,spin_y,spin_z,rx,ry,rz,trail:flag>=10||!!pass,touch};
  if(match.engine_exec[action+1]?.[0]===i)action++;
  frames.push({half,play,engine_exec:match.engine_exec[action][1],clock,score,seg,ball,players,last,pass});
}
if(offset!==bytes.length||offset!==match.summary.frames*match.record)throw Error('Invalid replay length');
// A symmetric window follows the ball without introducing lag or panning
// across the pitch between a goal and the next kickoff.
frames.forEach((f,i)=>{
  let x=0,y=0,w=0;
  for(let d=-24;d<=24;d++){
    const p=frames[i+d];
    if(!p||restart(i+d<i?p:f,i+d<i?f:p))continue;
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
  if(t===0||!b||restart(a,b))return a;
  const ball={...a.ball};
  for(const key of ['x','y','z','rx','ry','rz'])ball[key]=mix(a.ball[key],b.ball[key],t);
  const players=a.players.map((p,j)=>{
    const q=b.players[j],out={...p};
    for(const key of ['x','y','speed','vx','vy','kick','dive','stride','phase','turn'])out[key]=mix(p[key],q[key],t);
    out.yaw=periodic(p.yaw,q.yaw,t,2*Math.PI);

    return out;
  });
  return {...a,ball,players,focus:{x:mix(a.focus.x,b.focus.x,t),y:mix(a.focus.y,b.focus.y,t)}};
}
