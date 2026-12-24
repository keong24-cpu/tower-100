import match,{frames,sample} from './match.js?match=3';
import {viewer} from './view.js?match=3';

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
const fields=['formation','pressing','focus_flank','mark_target','attack_style','ball_intent'];
const windowID=i=>'W'+String(i+1).padStart(2,'0');
function entry(parent,index,i,cls){
  const s=match.segments[index];
  const line=add(parent,'div',undefined,cls);
  if(!s)return;
  add(line,'time','['+stamps(s.clock)+']');
  add(line,'span','“'+s.coaches[i].tactic.coaching_callout+'”');
}
export function coaching(seg){
  if(active===seg)return;
  active=seg;
  const s=match.segments[seg];
  cards.forEach((a,i)=>{
    const c=s.coaches[i];
    a.replaceChildren();
    const head=add(a,'div',undefined,'coachHead');
    add(head,'strong',teams[i]+' COACH');
    add(head,'b','LIVE PROMPT · '+windowID(seg)+'/99');
    add(head,'span',s.trigger_summary);
    const feed=add(a,'div',undefined,'feed');
    entry(feed,seg,i,'order');
    const tags=add(feed,'div',undefined,'tags');
    for(const key of fields){
      const value=c.tactic[key],newOrder=Object.hasOwn(c.changed_fields,key);
      const label=key==='mark_target'?(value?'MARK #'+value:'NO MARK'):
        key==='pressing'?value+' PRESS':value;
      const pill=add(tags,'span',label,newOrder?'changed':'held');
      pill.title=key+' = '+JSON.stringify(value)+(newOrder?' (changed)':' (held)');
    }
    entry(feed,seg-1,i,'previous');
    const exec=add(a,'div',undefined,'execution');
    add(exec,'strong','ENGINE EXEC:');
    add(exec,'code');
    add(exec,'small',Object.keys(c.changed_fields).length+' CHANGED');
    add(a,'div',undefined,'flash');
  });
}

function teamExec(f,i){
  const team=teams[i];
  if(f.engine_exec.startsWith(team))return f.engine_exec;
  const squad=f.players.slice(i*5,i*5+5);
  if(squad[0].dive>0.05)return team+' #1 -> DIVING SAVE';
  let best=2,bestD=1e9,bestSpeed=0;
  for(let k=1;k<5;k++){
    const p=squad[k],d=Math.hypot(p.x-f.ball.x,p.y-f.ball.y);
    if(d<bestD){bestD=d;best=k+1;bestSpeed=p.speed;}
  }
  const t=match.segments[f.seg].coaches[i].tactic;
  if(bestD<5.5&&bestSpeed>2.5)return team+' #'+best+' -> PRESSING BALL';
  if(t.pressing==='HIGH')return team+' #'+best+' -> HIGH PRESS'+(t.mark_target?' · MARK #'+t.mark_target:'');
  if(t.pressing==='LOW'||t.formation==='3-1')return team+' -> LOW BLOCK ('+t.formation+')';
  return team+' #'+best+' -> TRACKING · '+(t.mark_target?'MARK #'+t.mark_target:t.formation);
}

function hud(f,i){
  const final=i===last,goal=f.last?.event==='Goal';
  set($('score'),f.score.join(' – '));set($('clock'),stamps(f.clock));
  set($('rule'),final?'FULL TIME':'5v5');
  set($('frame'),'F '+String(i).padStart(5,'0'));
  set($('touch'),teams[+(f.ball.touch>=5)]+'  #'+(f.ball.touch%5+1));
  $('seek').value=i;$('fill').style.width=(time*100/last)+'%';
  $('seek').setAttribute('aria-valuetext',stamps(f.clock)+' frame '+i);
  const m=$('moment');
  m.hidden=!f.last||i-f.last.frame>(goal?75:24);
  if(!m.hidden){
    m.classList.toggle('saving',!goal);
    const [title,body,caption]=m.children;
    set(title,f.last.team+'  #'+f.last.num);
    set(body,f.last.event.toUpperCase()+'!');
    caption.hidden=!goal;
    set(caption,f.score.join(' – ')+(final?'   FULL TIME':''));
  }
  coaching(f.seg);
  cards.forEach((a,idx)=>set(a.querySelector('code'),teamExec(f,idx)));
}
function play(on){
  if(on&&time===last)time=0;
  playing=on;prior=null;invalidate();
  $('play').setAttribute('aria-label',on?'Pause':time===last?'Replay':'Play');
  $('play').innerHTML='<svg viewBox="0 0 24 24"><path d="'+(on?'M5 4h5v16H5zm9 0h5v16h-5z':'M6 3v18l15-9z')+'"/></svg>';
}
function seek(index){
  time=Math.max(0,Math.min(last,index));play(false);
}
function animate(now){
  if(playing&&prior!==null){
    time=Math.min(last,time+(now-prior)*.001*match.hz*Number($('speed').value));
    if(time===last)play(false);
  }
  prior=now;
  if(changed||playing){
    changed=false;
    const f=sample(time);
    hud(f,Math.floor(time));view.draw(f,time);
    $('loading').hidden=true;
  }
  requestAnimationFrame(animate);
}
document.addEventListener('visibilitychange',()=>{prior=null;});
$('play').onclick=()=>play(!playing);
$('seek').oninput=e=>seek(+e.target.value);
const jumps=[0];
for(const s of match.segments){
  const tick=add($('markers'),'i');
  tick.style.left=(s.start_frame*100/last)+'%';
}
for(const e of match.events.filter(e=>e.event==='Goal')){
  const frame=e.frame,score=frames[frame].score.join('–');
  const b=add($('markers'),'button',stamps(e.clock)+' · '+score,'goal '+(e.team==='GPT'?'green':'orange'));
  b.style.left=(frame*100/last)+'%';
  b.dataset.frame=frame;
  b.title=stamps(e.clock)+' · '+e.team+' '+score;
  b.setAttribute('aria-label',b.title);
  b.onclick=()=>seek(frame);
  jumps.push(frame);
}
jumps.push(frames.findIndex(f=>f.clock>=465));
Array.from($('jumps').children).forEach((b,i)=>b.onclick=()=>seek(jumps[i]));
function goalLabel(side){set($('end'),(side>0?'RIGHT':'LEFT')+' GOAL ⇄');}
function camera(i){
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
    const col=add($('submissions'),'div',undefined,i?'green':'orange');
    add(col,'h2',teams[i]+' COACH  /  '+windowID(index));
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
match.segments.forEach((s,i)=>add($('windows'),'option',windowID(i)+'/99 · '+stamps(s.clock)));
$('windows').onchange=()=>log($('windows').selectedIndex);
$('back').onclick=()=>log($('windows').selectedIndex-1);
$('next').onclick=()=>log($('windows').selectedIndex+1);
$('watch').onclick=()=>{
  seek(match.segments[$('windows').selectedIndex].start_frame);
  resume=true;$('brain').close();
};
$('inspect').onclick=()=>{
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
camera(0);play(true);requestAnimationFrame(animate);
