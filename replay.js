import {standings,spotlight,bookend,keeperLabel} from './broadcast.js?match=ep1';
import match,{frames,sample,goals,lineup,interval} from './match.js?match=ep1';
import {viewer} from './view.js?match=ep1';

const $=id=>document.getElementById(id);
const teams=match.summary.teams, last=frames.length-1;
const names=['TV BROADCAST','TOP TACTICAL','BEHIND GOAL','FREE 3D ORBIT'];
const stamps=seconds=>[Math.floor(seconds/60),Math.floor(seconds%60)].map(x=>String(x).padStart(2,'0')).join(':');
let time=0,active=-1,playing=false,changed=true,prior=null,resume=false;
const invalidate=()=>{changed=true;};
const query=new URLSearchParams(location.search);
let format='interactive',overlay='none',featured=-1;
const pregame=['intro','rules','lineups'];
const overlays=['none',...pregame,'ht','ft'];
const starts={intro:0,rules:4,lineups:9};
let flight=0,autoStart=null;
const clean=()=>format!=='interactive';
const vertical=()=>format==='shorts9x16';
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
for(const badge of document.querySelectorAll('.verified'))set(badge,'MATCH 01 · SEASON 1 · SHA-256 VERIFIED');
$('seek').max=last;
const windowID=i=>'W'+String(i+1).padStart(2,'0');
function trigger(summary){
  const reason=summary.split('|')[1]||summary;
  if(/10s/i.test(reason))return 'LIVE CHECK';
  return reason.match(/box entry|save|parry|goal|shot|kickoff|half time|post/i)?.[0].toUpperCase()||'LIVE CHECK';
}
function svgNode(parent,type,props,text){
  const item=document.createElementNS('http://www.w3.org/2000/svg',type);
  for(const [k,v] of Object.entries(props))item.setAttribute(k,v);
  if(text!==undefined)item.textContent=text;
  parent.append(item);
  return item;
}
const words=v=>v==='QUICK_ONE_TWO'?'QUICK 1-2':v.replaceAll('_',' ');
const stance=t=>t?.keeper_plan??'STAY_HOME';
function formation(parent,t,side){
  const col=add(parent,'div',undefined,'formation');
  const plan=stance(t),rush=plan==='SWEEPER_RUSH';
  const svg=svgNode(col,'svg',{viewBox:'0 0 136 132',role:'img',
    'aria-label':t.formation+' · '+t.focus_flank+' attack · GK '+words(plan)});
  const shape=(...args)=>svgNode(svg,...args);
  shape('path',{d:'M4 4H132V128H4Z M4 66H132 M39 4V22H97V4 M39 128V110H97V128',class:'lines'});
  shape('circle',{cx:68,cy:66,r:15,class:'lines'});
  const lane={LEFT:17,CENTER:68,RIGHT:119}[t.focus_flank];
  const rows=t.formation.split('-').map(Number);
  const short=lane===68&&rows.at(-1)===1;
  shape('path',{d:'M-9 9L0 1L9 9 M0 3V'+(short?'13':'28'),transform:'translate('+lane+' 6)',class:'flank'});
  const numbers=[4,7,10,9];
  function dot(group,x,y,number){
    svgNode(group,'circle',{cx:x,cy:y,r:12.5,class:'dot'});
    svgNode(group,'text',{x,y:y+5.3,'text-anchor':'middle'},number);
  }
  rows.forEach((count,row)=>{
    const y=32+(rows.length-1-row)*(rows.length===3?28:49);
    for(let k=0;k<count;k++){
      // The sweeper needs room between the backs in a three-player row.
      let x=68+(k-(count-1)/2)*(count===2?60:40);
      const centerBack=rush&&row===0&&x===68;
      if(centerBack&&count===1)x-=26;
      dot(svg,x,centerBack&&count===3?66:y,numbers.shift());
    }
  });
  const keeper=shape('g',{class:'keeper'});
  if(rush)svgNode(keeper,'path',{class:'arc',d:'M-17 3Q-15 -20 0 -17Q15 -20 17 3 M-6 17V24 M6 17V24'});
  if(plan.startsWith('PROTECT'))svgNode(keeper,'path',{class:'arc',d:'M-17 4V-12L0 -18L17 -12V4'});
  dot(keeper,0,0,1);
  const post=plan==='PROTECT_NEAR'?1:plan==='PROTECT_FAR'?-1:0;
  keeper.setAttribute('transform','translate(68 '+(rush?100:116)+')');
  const caption=add(col,'div',undefined,'shape');
  add(caption,'b',t.formation);
  const gauge=add(caption,'div',undefined,'gauge');
  col.dataset.press=t.pressing;
  for(let n=0;n<3;n++)add(gauge,'i',undefined,n<=['LOW','MID','HIGH'].indexOf(t.pressing)?'lit':'');
  add(col,'small',t.pressing==='LOW'?'LOW BLOCK':t.pressing+' PRESS');
  if(post)return f=>{
    const near=-Math.sign(f.ball.y||1)*side*(f.half===2?-1:1);
    keeper.setAttribute('transform','translate('+(68+post*near*23)+' 116)');
  };
}
const icons={
  attack_style:'M3 18L10 11L14 15L22 5M14 5H22V13',
  ball_intent:'M3 5L10 12L3 19M12 5L19 12L12 19',
  mark_target:'M12 4a8 8 0 1 0 .01 0M12 1V7M12 17V23M1 12H7M17 12H23M11 12H13',
  keeper_plan:'M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM8 12L11 15L16 9'
};
const displays=[];
export function coaching(seg){
  if(active===seg)return;
  active=seg;
  const s=match.segments[seg];
  cards.forEach((a,i)=>{
    const t=s.coaches[i].tactic,prev=match.segments[seg-1]?.coaches[i].tactic;
    const changed=k=>Object.hasOwn(s.coaches[i].changed_fields,k);
    a.replaceChildren();
    const track=formation(a,t,i?-1:1);
    const head=add(a,'div',undefined,'coachHead');
    add(head,'strong',clubs[i]);add(head,'small',models[i]);
    const check=add(a,'div',undefined,'check');
    add(check,'span',trigger(s.trigger_summary));
    const order=add(a,'div',undefined,'order');
    add(order,'div','“'+t.coaching_callout+'”');
    const tags=add(a,'div',undefined,'tags');
    const labels={formation:t.formation,pressing:t.pressing+' PRESS'};
    for(const key of Object.keys(icons)){
      const target=match.rosters[teams[1-i]].players.find(p=>p.jersey===t.mark_target);
      const label=key==='mark_target'?(target?'MARK #'+target.jersey+' '+target.name:'ZONAL'):
        key==='keeper_plan'?keeperLabel(t):words(t[key]);
      labels[key]=label;
      const pill=add(tags,'span',undefined,changed(key)?'changed':'held');
      if(key==='keeper_plan'){
        pill.classList.add('gk');
        pill.classList.toggle('lit',stance(t)!=='STAY_HOME'||changed(key));
      }
      pill.title=words(key).toUpperCase();
      const icon=svgNode(pill,'svg',{viewBox:'0 0 24 24','aria-hidden':'true'});
      svgNode(icon,'path',{d:icons[key]});
      add(add(pill,'b'),'em',label);
    }
    const exec=add(a,'div',undefined,'execution');
    add(exec,'strong','LIVE:');
    const code=add(add(exec,'code'),'span');
    // A keeper change always leads the switch graphic.
    const keys=['formation','keeper_plan','pressing','ball_intent','attack_style'].filter(changed);
    const alert=keys.length&&prev?add(a,'div',undefined,'switch'):null;
    if(alert){
      const line=add(alert,'div');
      const keeper=keys.includes('keeper_plan');
      add(line,'strong',clean()?'AI TACTIC SWITCH':clubs[i]+' SWITCH');
      if(!vertical()||keeper)add(line,'b',' · '+(keeper?labels.keeper_plan:labels[keys[0]]));
    }
    displays[i]={track,code,alert};
    fitCard(a);
  });
}
// Preserve the full source quote. Condense only if it needs a third line.
function fitCard(a){
  for(const wrap of a.querySelectorAll('.order,.tags b,.switch')){
    if(!wrap.clientWidth)continue;
    const quote=wrap.firstChild;
    quote.style.cssText='';
    const max=(vertical()&&wrap.matches(".order")?3:2)*parseFloat(getComputedStyle(quote).lineHeight)+1;
    const width=wrap.clientWidth-2*parseFloat(getComputedStyle(wrap).paddingLeft);
    if(quote.offsetHeight>max||quote.scrollWidth>width){
      let w=Math.max(width,quote.scrollWidth);
      do { w+=2;quote.style.width=w+'px'; } while(quote.offsetHeight>max&&w<width*3);
      quote.style.transform='scaleX('+width/w+')';
    }
  }
}
function fitAction(text){
  const scale=Math.min(1,text.parentNode.clientWidth/text.offsetWidth);
  text.style.transform='scaleX('+scale+')';
}
window.addEventListener('resize',()=>cards.forEach(a=>{
  if(a.children.length){fitCard(a);fitAction(a.querySelector('code span'));}
}));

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
export function updateCards(f,tick=toAir(match.segments[f.seg].start_frame)){
  coaching(f.seg);
  const age=(tick-toAir(match.segments[f.seg].start_frame))/match.hz;
  displays.forEach(({track,code,alert},i)=>{
    const action=f.engine_exec[teams[i]].replace(" -> "," → ");
    if(code.textContent!==action){
      set(code,action);
      fitAction(code);
    }
    track?.(f);
    if(alert){
      alert.hidden=age>=2.2;
      if(!alert.hidden)alert.style.opacity=Math.max(0,Math.min(1,.2+age*7,(2.2-age)*4));
    }
    if(document.body.classList.contains('recording')){
      cards[i].style.setProperty('--lane',(-1.5+1.5*Math.cos(tick*.17))+'px');
      cards[i].style.setProperty('--pop',age<.38?1+.025*Math.sin(age*Math.PI/.38):1);
    }
  });
}
function hud({live:f,scene,replay,angle,halfTime,clock}){
  const i=Math.floor(time),final=time===last,e=f.last,goal=e?.event==='Goal';
  set($('score'),f.score.join(' – '));set($('clock'),stamps(f.clock));$('interval').hidden=!halfTime;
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
  const previous=featured,segment=active;
  if(vertical())featured=spotlight(i,cards);
  updateCards(f,toAir(time));
  if(vertical()&&(previous!==featured||segment!==active))fitCard(cards[featured]);
  if(clean())set($('rule'),vertical()?'·  100% BLIND AI':'5v5');
}
function draw(){
  changed=false;
  const b=broadcast(time);
  hud(b);
  if(pregame.includes(overlay))view.draw(frames[0],0,null,0,vertical(),flight);
  else if(overlay==='ht'||overlay==='ft'){
    const at=overlay==='ht'?interval:last;
    view.draw(frames[at],at,null,0,vertical());
  }else view.draw(sample(b.scene),b.scene,b.replay,b.angle,vertical());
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
  if(autoStart!==null){
    const seconds=Math.max(0,(now-autoStart)/1000);
    if(query.get('prematch')!=='1'){
      const end=({intro:4,rules:9,lineups:14})[overlay];
      flight=Math.min(end,starts[overlay]+seconds)/14;
      if(flight>=end/14)autoStart=null;
      invalidate();
    }else if(seconds>=14){autoStart=null;setOverlay('none');play(true);}
    else{
      const next=seconds<4?'intro':seconds<9?'rules':'lineups';
      if(next!==overlay)showCard(next);
      flight=seconds/14;invalidate();
    }
  }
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
for(const e of [...goals,{frame:interval}].sort((a,b)=>a.frame-b.frame)){
  if(e.frame===interval){
    const ht=add($('markers'),'button','HT','half');
    ht.style.left=(interval*100/last)+'%';
    ht.title='04:00 · Half-time · Ends switched';
    ht.onclick=()=>seek(interval);
    continue;
  }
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
  director=clean()||!!on;$('director').setAttribute('aria-pressed',director);
  if(director)camera(0,true);
  invalidate();
}
$('director').onclick=()=>setDirector(true);
function camera(i,automatic=false){
  if(clean()&&!automatic)return;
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
match.segments.forEach((s,i)=>add($('windows'),'option',windowID(i)+' · '+stamps(s.clock)));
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
  if(clean()||$('brain').open||e.target.tagName==='SELECT'||e.altKey||e.ctrlKey||e.metaKey)return;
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
  standings);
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
document.addEventListener('click',e=>{if(!clean()&&!audio&&e.target!==$('sound'))toggle(true);},{capture:true});
$('sound').onclick=()=>toggle(!enabled);

function renderAt(f){
  if(!Number.isFinite(f))throw Error('Expected a finite frame');
  autoStart=null;seek(f);document.body.classList.add('recording');return draw();
}
function setMode(next){
  if(!['interactive','youtube16x9','shorts9x16'].includes(next))throw Error('Unknown mode');
  format=next;
  document.body.dataset.mode=next;
  document.body.classList.toggle('broadcast',clean());
  const bar=document.querySelector('.scorebar');
  const pill=bar.querySelector('.subpill');
  if(vertical()&&!pill){
    const badge=document.querySelector('#brand .lockup').cloneNode(true);
    add(bar,'div',undefined,'subpill').append($('clock'),badge,$('rule'));
  }
  if(!vertical()&&pill)pill.replaceWith($('clock'),$('rule'));
  if(clean()){
    if($('brain').open)$('brain').close();
    $('speed').value='1';
    setDirector(true);
  }else{autoStart=null;showCard('none');}
  active=featured=-1;
  cards.forEach(c=>c.hidden=false);
  view.resize();
  return draw();
}
function showCard(next){
  if(!overlays.includes(next))throw Error('Unknown overlay');
  overlay=next;
  bookend(next,add,table,stamps);
  // The stadium changes aspect while the card covers the dock.
  if(next==='none')active=-1;
  view.resize();
  invalidate();
}
function setOverlay(next){
  autoStart=null;
  if(overlay!==next)showCard(next);
  return draw();
}
function setFlyoverProgress(t){
  if(!Number.isFinite(t))throw Error('Expected finite flyover progress');
  autoStart=null;
  flight=Math.max(0,Math.min(1,t));
  return draw();
}
function setCaption(text){
  set($('caption'),String(text??'').trim());
  $('caption').hidden=!$('caption').textContent;
}
window.__ARENA_RECORD__={
  setMode,setOverlay,setCaption,setFlyoverProgress,
  seekTimelineTick(t){return renderAt(fromAir(t));},
  getTimelineLength(){return toAir(last)+1;},
  getGoalWindows(){return goals.map(g=>{
    const tick=toAir(g.frame);
    return {frame:g.frame,tick,goalX:g.x,scorer:g.name,assister:g.assister??null,
      behindStart:tick+hold,closeStart:tick+hold+angleTicks,endExclusive:tick+hold+inset};
  });},
  getState(){return {mode:format,overlay,caption:$('caption').textContent,playing,director,frame:time,tick:toAir(time),flyoverProgress:flight,half:frames[Math.floor(time)].half,secondHalfFrame:interval,scene:broadcast(time).scene,angle:broadcast(time).angle};},
  pause(){autoStart=null;play(false);},seekFrame:renderAt,renderAt,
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
const requested=query.get('record');
if(['1','youtube','16x9'].includes(requested))setMode('youtube16x9');
else if(['shorts','9x16'].includes(requested))setMode('shorts9x16');
else camera(0,true);
setCaption(query.get('caption'));
const initial=query.get('overlay');
if(query.get('prematch')==='1'){
  setOverlay('intro');autoStart=performance.now();
}else if(initial&&initial!=='none'&&overlays.includes(initial)){
  flight=(starts[initial]??0)/14;
  setOverlay(initial);
  if(pregame.includes(initial))autoStart=performance.now();
}else play(true);
requestAnimationFrame(animate);
