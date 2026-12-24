import match,{frames,sample,goals,lineup,interval} from './match.js?match=4v2';
import {viewer} from './view.js?match=4v2';

const $=id=>document.getElementById(id);
const teams=match.summary.teams, last=frames.length-1;
const names=['TV BROADCAST','TOP TACTICAL','BEHIND GOAL','FREE 3D ORBIT'];
const stamps=seconds=>[Math.floor(seconds/60),Math.floor(seconds%60)].map(x=>String(x).padStart(2,'0')).join(':');
let time=0,active=-1,playing=false,changed=true,prior=null,resume=false;
const invalidate=()=>{changed=true;};
const view=viewer($('pitch'),invalidate);
function set(el,value){if(el.textContent!==value)el.textContent=value;}
function add(parent,tag,value,cls){
  const el=document.createElement(tag);parent.append(el);if(cls)el.className=cls;
  if(value!==undefined)el.textContent=value;
  return el;
}
function select(parent,i){
  Array.from(parent.children).forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
}
const cards=document.querySelectorAll('article');
const clubs=['GEMINI','GPT'],models=['CARBON','6.3 ASTRA'];
const windows=match.segments.length;
for(const badge of document.querySelectorAll('.verified'))set(badge,'MATCH 01 · '+windows+' WINDOWS · SHA-256 VERIFIED');
$('seek').max=last;
const windowID=i=>'W'+String(i+1).padStart(2,'0');
function trigger(summary){
  const reason=summary.split('|')[1]||summary;
  if(/10s/i.test(reason))return '10s CHECK';
  return reason.match(/box entry|save|parry|goal|shot|kickoff|half time|post/i)?.[0].toUpperCase()||'CHECK';
}
function formation(parent,t){
  const col=add(parent,'div',undefined,'formation');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 92 102');
  svg.setAttribute('role','img');
  svg.setAttribute('aria-label',t.formation+' · '+t.focus_flank+' attack');
  col.append(svg);
  function shape(type,props,content){
    const item=document.createElementNS(svg.namespaceURI,type);
    for(const [k,v] of Object.entries(props))item.setAttribute(k,v);
    if(content!==undefined)item.textContent=content;
    svg.append(item);
  }
  shape('path',{d:'M4 4H88V98H4Z M4 51H88 M26 4V17H66V4 M26 98V85H66V98',class:'lines'});
  shape('circle',{cx:46,cy:51,r:11,class:'lines'});
  const lane={LEFT:11,CENTER:46,RIGHT:81}[t.focus_flank];
  const length=lane!==46?47:t.formation.endsWith('-2')?25:10;
  shape('path',{d:'M0 '+length+'V0 M-5 6L0 0L5 6',transform:'translate('+lane+' 6)',class:'flank'});
  const rows=[1,...t.formation.split('-').map(Number)];
  const numbers=[1,4,7,10,9];
  rows.forEach((count,row)=>{
    for(let k=1;k<=count;k++){
      const x=k*92/(count+1),y=90-row*64/(rows.length-1);
      shape('circle',{cx:x,cy:y,r:7.7,class:'dot'});
      shape('text',{x,y:y+3.3,'text-anchor':'middle'},numbers.shift());
    }
  });
  add(col,'b',t.formation);
  const gauge=add(col,'div',undefined,'gauge');
  for(let n=0;n<3;n++)add(gauge,'i',undefined,n<=['LOW','MID','HIGH'].indexOf(t.pressing)?'lit':'');
  add(col,'small',t.pressing+' PRESS');
}
export function coaching(seg){
  if(active===seg)return;
  active=seg;
  const s=match.segments[seg];
  cards.forEach((a,i)=>{
    const c=s.coaches[i],t=c.tactic;
    a.replaceChildren();
    formation(a,t);
    const feed=add(a,'div',undefined,'feed');
    const head=add(feed,'div',undefined,'coachHead');
    add(head,'strong',clubs[i]);add(head,'small',models[i]);
    add(head,'b',windowID(seg)+'/'+windows);
    add(head,'span',trigger(s.trigger_summary));
    add(feed,'div','“'+t.coaching_callout+'”','order');
    const previous=match.segments[seg-1]?.coaches[i].tactic.coaching_callout;
    const sub=add(feed,'div',previous?'“'+previous+'”':'','previous');
    if(previous)sub.title=previous;
    const tags=add(feed,'div',undefined,'tags');
    for(const key of ['attack_style','ball_intent','mark_target']){
      const value=t[key];
      const target=key==='mark_target'&&match.rosters[teams[1-i]].players.find(p=>p.jersey===value);
      const label=key==='mark_target'?(target?'MARK #'+value+' '+target.name:'ZONAL'):value.replaceAll('_',' ');
      const pill=add(tags,'span',label,Object.hasOwn(c.changed_fields,key)?'changed':'held');
      pill.title=key.replaceAll('_',' ').toUpperCase();
    }
    const exec=add(feed,'div',undefined,'execution');
    add(exec,'strong','LIVE:');add(exec,'code');
  });
}

// Expand the stopped tail of each goal without consuming kickoff frames.
let director=true,mode=0;
const hold=42,angleTicks=69,inset=2*angleTicks,tail=75-hold,extra=inset-tail;
function toAir(f){
  return f+goals.reduce((sum,e)=>sum+extra*Math.min(1,Math.max(0,(f-e.frame-hold)/tail)),0);
}
function fromAir(t){
  for(const g of goals){
    if(t<=g.frame+hold)break;
    if(t<g.frame+hold+inset)return g.frame+hold+(t-g.frame-hold)*tail/inset;
    t-=extra;
  }
  return t;
}
const breakFrame=interval??frames.findIndex(f=>f.half===2);
export function atHalfTime(f,start=breakFrame){
  return start>=0&&f>=start&&f<start+75;
}
export function broadcast(f,on=director){
  const live=frames[Math.floor(f)],e=live.last;
  const ticks=toAir(f),age=e?ticks-toAir(e.frame):Infinity;
  const phase=age-hold;
  const replay=on&&e?.event==='Goal'&&phase>=0&&phase<inset?e:null;
  const angle=replay?(phase<angleTicks?1:2):0;
  // Each pass begins before the longest strike (10 frames) and ends in the net.
  const scene=replay?e.frame-16+(phase-(angle-1)*angleTicks)*.38:f;
  const halfTime=atHalfTime(f)&&!replay;
  return {live,scene,replay,angle,halfTime,clock:(ticks+1)/match.hz};
}
export function updateCards(f){
  coaching(f.seg);
  cards.forEach((a,i)=>set(a.querySelector('code'),f.engine_exec[teams[i]].replace(" -> "," → ")));
}
function hud({live:f,scene,replay,angle,halfTime,clock}){
  const i=Math.floor(time),final=time===last,e=f.last,goal=e?.event==='Goal';
  set($('score'),f.score.join(' – '));set($('clock'),stamps(clock));$('interval').hidden=!halfTime;
  $('clock').classList.toggle('air',director);
  set($('rule'),final?'FT':breakFrame>=0?(halfTime?'HT':f.half===2?'2H':'1H'):f.score.every(n=>n===2)?'NEXT GOAL':'5v5');
  set($('frame'),'F '+String(i).padStart(4,'0'));
  const player=lineup[frames[Math.floor(scene)].ball.touch];
  set($('touch'),'#'+player.jersey+' '+player.name);
  set($('view').lastElementChild,angle===2?'CLOSE-UP FINISH':replay?names[2]:names[mode]);
  $('view').classList.toggle('replaying',!!replay);
  $('replayFlag').hidden=!replay;
  if(replay)set($('replayFlag'),'REPLAY · ANGLE '+angle+'/2 · '+(angle===1?'BEHIND GOAL':'CLOSE-UP FINISH')+' (0.38×)');
  $('seek').value=i;$('fill').style.width=(time*100/last)+'%';
  $('seek').setAttribute('aria-valuetext',stamps(f.clock)+' frame '+i);
  const m=$('moment');
  m.hidden=halfTime||!!replay||!e||(i-e.frame>=(goal?hold:24)&&!(final&&goal&&i-e.frame===75));
  if(!m.hidden){
    m.className=e.team===teams[0]?'blue':'green';
    const [title,body,caption,score]=m.children;
    set(title,e.event.toUpperCase()+'!');
    set(body,'#'+e.num+' '+e.name+' · '+stamps(e.clock));
    set(caption,e.assist?'ASSIST: #'+e.assist+' '+e.assister:goal&&breakFrame<0&&e===goals.at(-1)?'SUDDEN DEATH · WINNER':clubs[teams.indexOf(e.team)]);
    score.hidden=!goal;
    set(score,(final?'FULL TIME   ·   ':'')+clubs[0]+'  '+f.score.join(' – ')+'  '+clubs[1]);
  }
  updateCards(f);
}
function draw(){
  changed=false;
  const b=broadcast(time);
  hud(b);
  view.draw(sample(b.scene),b.scene,b.replay,b.angle);
  $('loading').hidden=true;
  return {frame:time,scene:b.scene,clock:b.clock,replay:!!b.replay,angle:b.angle};
}
function play(on){
  if(on&&time===last)time=0;
  playing=on;prior=null;invalidate();
  if(on)document.body.classList.remove('recording');
  bed();
  $('play').setAttribute('aria-label',on?'Pause':time===last?'Replay':'Play');
  $('play').innerHTML='<svg viewBox="0 0 24 24"><path d="'+(on?'M5 4h5v16H5zm9 0h5v16h-5z':'M6 3v18l15-9z')+'"/></svg>';
}
function seek(index){
  time=Math.max(0,Math.min(last,index));play(false);
}
function animate(now){
  if(playing&&prior!==null){
    const dt=(now-prior)*.001*match.hz*Number($('speed').value);
    const old=time;
    time=Math.min(last,fromAir(toAir(time)+dt));
    sounds(old,time);
    if(time===last)play(false);
  }
  prior=now;
  if(changed||playing)draw();
  requestAnimationFrame(animate);
}
document.addEventListener('visibilitychange',()=>{prior=null;});
$('play').onclick=()=>play(!playing);
$('seek').oninput=e=>seek(+e.target.value);
$('jumps').firstElementChild.onclick=()=>seek(0);
for(const s of match.segments){
  const tick=add($('markers'),'i');
  tick.style.left=(s.start_frame*100/last)+'%';
}
for(const e of goals){
  const frame=e.frame,score=frames[frame].score.join('–');
  const b=add($('markers'),'button',score,'goal '+(e.team===teams[1]?'green':'blue'));
  b.style.left=(frame*100/last)+'%';
  b.dataset.frame=frame;
  b.title=stamps(e.clock)+' · '+clubs[teams.indexOf(e.team)]+' '+score+' · #'+e.num+' '+e.name;
  b.setAttribute('aria-label',b.title);
  b.onclick=()=>{seek(frame-75);setDirector(true);play(true);};
}
function goalLabel(side){set($('end'),(side>0?'RIGHT':'LEFT')+' GOAL ⇄');}
function setDirector(on){
  director=!!on;$('director').setAttribute('aria-pressed',director);
  if(director)camera(0,true);
  invalidate();
}
$('director').onclick=()=>setDirector(true);
function camera(i,automatic=false){
  if(!automatic&&director)setDirector(false);
  mode=i;
  select($('cameras'),i);set($('view').lastElementChild,names[i]);
  $('end').hidden=i!==2;$('reset').hidden=i!==3;
  goalLabel(view.setCamera(i,frames[Math.floor(time)]));
}
Array.from($('cameras').children).forEach((b,i)=>b.onclick=()=>camera(i));
$('end').onclick=()=>goalLabel(view.flip());
$('reset').onclick=()=>camera(3);

function disclosure(parent,title,text,open=false){
  const box=add(parent,'details');box.open=open;
  add(box,'summary',title);add(box,'pre',text);
}
function log(index){
  const seg=match.segments[index];
  $('windows').selectedIndex=index;
  $('back').disabled=!index;
  $('next').disabled=index===match.segments.length-1;
  $('submissions').replaceChildren();$('context').replaceChildren();
  $('logBody').scrollTop=0;
  for(const [i,c] of seg.coaches.entries()){
    const col=add($('submissions'),'div',undefined,i?'green':'blue');
    add(col,'h2',clubs[i]+' / '+models[i]+' COACH  /  '+windowID(index));
    disclosure(col,'Prompt received',c.prompt,true);
    disclosure(col,'Coach response · JSON',c.raw,true);
    disclosure(col,'Changed fields',JSON.stringify(c.changed_fields,null,2));
    disclosure(col,'Prompt and response SHA-256',c.prompt_sha256+'\n'+c.sha256);
  }
  disclosure($('context'),'Window chain · SHA-256',JSON.stringify({
    segment:seg.segment,start_frame:seg.start_frame,end_frame:seg.end_frame,
    trigger_summary:seg.trigger_summary,stop_summary:seg.stop_summary,
    previous_sha256:seg.previous_sha256,head_sha256:seg.head_sha256
  },null,2),true);
  disclosure($('context'),'Proof manifest',JSON.stringify(match.proof,null,2));
  disclosure($('context'),'Final match summary',JSON.stringify(match.summary,null,2));
}
$('checksum').querySelector('code').textContent=match.proof.head_sha256;
match.segments.forEach((s,i)=>add($('windows'),'option',windowID(i)+'/'+windows+' · '+stamps(s.clock)));
$('windows').onchange=()=>log($('windows').selectedIndex);
$('back').onclick=()=>log($('windows').selectedIndex-1);
$('next').onclick=()=>log($('windows').selectedIndex+1);
$('watch').onclick=()=>{
  seek(match.segments[$('windows').selectedIndex].start_frame);
  resume=true;$('brain').close();
};
function tab(stats){
  $('logTab').setAttribute('aria-pressed',!stats);$('statsTab').setAttribute('aria-pressed',stats);
  $('scores').hidden=!stats;$('logBody').hidden=$('segments').hidden=stats;
}
$('logTab').onclick=()=>tab(false);
$('statsTab').onclick=()=>tab(true);
$('inspect').onclick=$('stats').onclick=e=>{
  tab(e.currentTarget===$('stats'));
  resume=playing;play(false);log(frames[Math.floor(time)].seg);$('brain').showModal();
};
$('close').onclick=()=>$('brain').close();
$('brain').onclose=()=>{if(resume)play(true);};
$('brain').onclick=e=>{
  if(e.target!==$('brain'))return;
  const r=$('brain').getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('brain').close();
};
document.addEventListener('keydown',e=>{
  if($('brain').open||e.target.tagName==='SELECT'||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();play(!playing);}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();seek(Math.floor(time)+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?30:1));
  }
  if(/^[1-4]$/.test(e.key))camera(+e.key-1);
});

const summary=match.summary;
function table(parent,title,columns,rows){
  const group=add(parent,'div');
  add(group,'h2',title);
  const table=add(group,'table');
  for(const [i,row] of [columns,...rows].entries()){
    const tr=add(table,'tr');
    if(i)tr.className=row[0].startsWith(clubs[0])?'blue':row[0].startsWith(clubs[1])?'green':'';
    for(const value of row)add(tr,i?'td':'th',value);
  }
}
add($('scores'),'strong',clubs[0]+'　'+summary.score.join(' – ')+'　'+clubs[1]+'　 · 　FT　'+stamps(summary.seconds));
const pair=add($('scores'),'div',undefined,'pair');
table(pair,'MATCH 01  /  BOX SCORE',['Club','Ball','Shots','Passes','Saves','Parries'],
  teams.map(t=>{const s=summary.stats[t];return [clubs[teams.indexOf(t)],s.possession_pct+'%',s.shots,s.completed+'/'+s.passes,s.saves,s.parries];}));
table(pair,'SEASON 1  /  STANDINGS',['Club','MP','W','D','L','GD','Pts'],
  [[clubs[1],1,1,0,0,'+1',3],['CLAUDE OPUS',0,0,0,0,0,0],[clubs[0],1,0,0,1,-1,0]]);
const stats=teams.flatMap(team=>Object.values(summary.player_stats[team]).map(p=>({...p,team})));
stats.sort((a,b)=>b.goals-a.goals||b.assists-a.assists||b.parries-a.parries||b.interceptions-a.interceptions);
table($('scores'),'PLAYER STATS',['Player','G','A','Shots','Passes','Int','Tkl','Saves','Parries'],
  stats.map(p=>[clubs[teams.indexOf(p.team)]+'  #'+p.jersey+' '+p.name,p.goals,p.assists,p.shots,p.passes_completed+'/'+p.passes_attempted,
    p.interceptions,p.tackles,p.saves,p.parries]));

// Procedural stadium effects. Only a user gesture can start the context.
let audio,bus,crowd,noise,enabled=false;
function source(hz,filter){
  if(hz){
    const o=audio.createOscillator();o.frequency.value=hz;return [o,o];
  }
  const n=audio.createBufferSource();n.buffer=noise;n.loop=true;
  const band=audio.createBiquadFilter();band.type='bandpass';band.frequency.value=filter;band.Q.value=.64;
  n.connect(band);return [n,band];
}
function effect(freq,duration,amp,filter=1100,delay=0,tail=freq){
  const t=audio.currentTime+delay,[o,out]=source(freq,filter),vol=audio.createGain();
  if(freq)o.frequency.exponentialRampToValueAtTime(tail,t+duration);
  vol.gain.setValueAtTime(.0001,t);vol.gain.linearRampToValueAtTime(amp,t+.008);
  vol.gain.exponentialRampToValueAtTime(.0001,t+duration);
  out.connect(vol).connect(bus);o.start(t);o.stop(t+duration);
}
function bed(){
  if(!audio)return;
  const t=audio.currentTime;
  bus.gain.setTargetAtTime(enabled?.64:0,t,.015);
  crowd.gain.cancelScheduledValues(t);
  crowd.gain.setTargetAtTime(playing?.056:0,t,.08);
}
function toggle(on){
  if(!audio){
    audio=new AudioContext();
    bus=audio.createGain();bus.gain.value=0;bus.connect(audio.destination);
    noise=audio.createBuffer(1,audio.sampleRate*5,audio.sampleRate);
    const data=noise.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
    const [n,out]=source(0,690);crowd=audio.createGain();crowd.gain.value=0;
    out.connect(crowd).connect(bus);n.start();
  }
  audio.resume();enabled=on;$('sound').setAttribute('aria-pressed',on);bed();
  if(on&&time<30)whistle();
}
function whistle(delay=0){
  effect(2310,.48,.055,0,delay,2190);effect(2440,.36,.035,0,delay,2370);
}
function sounds(old,f){
  if(!enabled)return;
  const now=audio.currentTime;
  for(const e of match.events){
    if(e.frame<=old||e.frame>f)continue;
    if(['Pass','Shot','Through Ball'].includes(e.event)){
      effect(161,.19,.47,0,0,48);effect(0,.12,.23,1460);
    }
    if(['Save','Parry'].includes(e.event)){effect(0,.19,.53,2100);effect(205,.16,.31,0,0,64);}
    if(e.event==='Shot'||e.event==='Goal'){
      const goal=e.event==='Goal';
      crowd.gain.cancelScheduledValues(now);crowd.gain.setTargetAtTime(goal?.55:.23,now,.13);
      crowd.gain.setTargetAtTime(.056,now+(goal?1.9:.42),goal?1.1:.53);
      if(goal){effect(0,.64,.39,4400);whistle(.32);}
    }
    if(e.event==='Tactical Switch'&&e.team===teams[0]){
      effect(970,.065,.063,0,0,1240);
      if(frames[e.frame].play!==frames[e.frame-1]?.play)whistle();
    }
  }
  if(f===last){whistle();whistle(.36);whistle(.76);}
}
document.addEventListener('click',e=>{if(!audio&&e.target!==$('sound'))toggle(true);},{capture:true});
$('sound').onclick=()=>toggle(!enabled);

function renderAt(f){
  if(!Number.isFinite(f))throw Error('Expected a finite frame');
  seek(f);document.body.classList.add('recording');return draw();
}
window.__ARENA_RECORD__={
  pause(){play(false);},seekFrame:renderAt,renderAt,
  renderTick(t){return renderAt(fromAir(t));},
  get totalTicks(){return toAir(last)+1;},
  setCamera(name){
    const i=typeof name==='number'?name:['TV','TOP','GOAL','FREE'].indexOf(name.toUpperCase());
    if(!Number.isInteger(i)||i<0||i>3)throw Error('Unknown camera');
    camera(i);return draw();
  },
  setDirector(on){setDirector(on);return draw();}
};
export const measure=()=>{const result=view.measure();draw();return result;};
camera(0,true);play(true);requestAnimationFrame(animate);
