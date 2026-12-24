import match,{frames,sample} from './match.js';
import {viewer} from './view.js';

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
function coaching(seg){
  if(active===seg)return;
  active=seg;
  document.querySelectorAll('article').forEach((a,i)=>{
    const t=match.segments[seg].coaches[i].tactic;
    a.replaceChildren();
    const row=add(a,'div');
    add(row,'strong',t.coach+' COACH');
    for(const v of [t.formation,t.pressing+' PRESS',t.attack_style.replaceAll('_',' ')])add(row,'span',v);
    add(a,'p',t.coaching_callout);
  });
}
Array.from($('coachTabs').children).forEach((b,i)=>{
  b.onclick=()=>{select($('coachTabs'),i);document.querySelectorAll('article').forEach((a,j)=>a.classList.toggle('selected',i===j));};
});

function hud(f,i){
  const final=i===last,goal=f.last?.event==='Goal';
  set($('score'),f.score.join(' – '));set($('clock'),stamps(f.clock));
  set($('rule'),final?'FULL TIME':'FIRST TO 3');
  set($('frame'),'F '+String(i).padStart(4,'0'));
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
const media=matchMedia('(max-width:790px)');
function markers(){
  $('markers').replaceChildren();
  const groups=Map.groupBy(match.events.filter(e=>['Goal','Save','Parry','Tactical Switch'].includes(e.event)),e=>e.frame);
  for(const [frame,events] of groups){
    const e=events[0],f=frames[frame],goal=e.event==='Goal',sw=e.event==='Tactical Switch';
    const score=f.score.join('–');
    const tag=goal?score:sw?(media.matches?'T':'TACTIC ')+(f.seg+1):e.event.toUpperCase();
    const cls=goal?'goal '+(e.team==='GPT'?'green':'orange'):sw?'minor':'minor stop';
    const b=add($('markers'),'button',tag,cls);
    b.style.left=(frame*100/last)+'%';
    b.dataset.frame=frame;
    if(frame===0&&!media.matches)b.style.transform='translateX(-18%)';
    b.title=stamps(e.clock)+' • '+events.map(v=>v.team).join(' + ')+' '+e.event+(goal?' '+score:'')+' • F'+frame;
    b.setAttribute('aria-label',b.title);
    b.onclick=()=>seek(frame);
  }
}
media.addEventListener('change',markers);markers();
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
  select($('segments'),index);
  $('submissions').replaceChildren();$('context').replaceChildren();
  $('logBody').scrollTop=0;
  for(const [i,c] of seg.coaches.entries()){
    const col=add($('submissions'),'div',undefined,i?'green':'orange');
    add(col,'h2',teams[i]+' COACH　 /　 '+c.tactic.formation);
    add(col,'p',c.tactic.reasoning);
    disclosure(col,'Raw submission · JSON',c.raw,true);
    disclosure(col,'Public stats seen by '+teams[i],JSON.stringify(c.stats,null,2));
    disclosure(col,'Full prompt',c.prompt);
    disclosure(col,'Submission SHA-256',c.sha256);
  }
  disclosure($('context'),'Segment '+(index+1)+' SHA-256',seg.head);
  disclosure($('context'),'Proof manifest',JSON.stringify(match.proof,null,2));
  disclosure($('context'),'Final match summary',JSON.stringify(match.summary,null,2));
}
$('checksum').querySelector('code').textContent=match.proof.head_sha256;
match.segments.forEach((s,i)=>{
  const b=add($('segments'),'button','S'+(i+1));
  b.title='Segment '+(i+1)+' • '+stamps(frames[s.start].clock);
  b.onclick=()=>log(i);
});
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
camera(0);play(false);requestAnimationFrame(animate);
