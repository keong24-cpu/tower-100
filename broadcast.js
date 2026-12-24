import match,{frames,goals,interval} from './match.js?match=4v6';

const {teams,score,stats}=match.summary;
const clubs=['GEMINI','GPT'],colors=['blue','green'];
const side=e=>teams.indexOf(e.team);
const other=i=>1-i;
const signed=n=>n>0?'+'+n:String(n);
export const standings=clubs.map((club,i)=>{
  const gd=score[i]-score[other(i)];
  return [club,1,+(gd>0),+(gd===0),+(gd<0),signed(gd),gd>0?3:gd===0?1:0];
}).concat([['CLAUDE OPUS',0,0,0,0,0,0]]).sort((a,b)=>b[6]-a[6]||b[5]-a[5]);

// Resolve simultaneous orders in favour of the team with the ball.
// Cache at source frame resolution so a scrub has the same result as playback.
const switches=new Set(['formation','pressing','ball_intent','attack_style','keeper_plan']);
const focus=new Uint8Array(frames.length);
let active=0,cursor=0;
frames.forEach((f,i)=>{
  const holder=+(f.ball.touch>=5),segment=match.segments[f.seg];
  if(i===segment.start_frame){
    const changes=segment.coaches.map(c=>Object.keys(c.changed_fields).some(k=>switches.has(k)));
    if(changes[holder])active=holder;
    else if(changes[other(holder)])active=other(holder);
  }
  while(match.events[cursor]?.frame===i){
    const e=match.events[cursor++];
    if(['Shot','Goal','Save','Parry'].includes(e.event))active=side(e);
  }
  focus[i]=active;
});
export function spotlight(index,cards){
  const i=focus[index],j=other(i);
  cards[i].hidden=false;
  cards[j].hidden=true;
  const strip=document.getElementById('opponent');
  const t=match.segments[frames[index].seg].coaches[j].tactic;
  const target=match.rosters[teams[i]].players.find(p=>p.jersey===t.mark_target);
  const mark=target?'MARK #'+target.jersey+' '+target.name:'ZONAL';
  const text='vs '+clubs[j]+'   ·   '+t.formation+' '+t.pressing+(t.pressing==='LOW'?' BLOCK':' PRESS')+'   ·   '+mark;
  if(strip.textContent!==text){
    strip.className=colors[j];
    strip.textContent=text;
  }
  return i;
}

function intervalData(){
  const cutoff=interval??frames.findLastIndex(f=>f.clock<=240);
  const end=frames[cutoff],early=end.clock<240&&interval==null&&cutoff===frames.length-1;
  const events=match.events.filter(e=>e.frame<=cutoff);
  const count=(j,...types)=>events.filter(e=>side(e)===j&&types.includes(e.event)).length;
  const saves=clubs.map((_,i)=>count(i,'Save','Parry'));
  const windows=match.segments.filter(s=>s.start_frame<=cutoff);
  const held=frames.slice(0,cutoff+1).filter(f=>f.players.some(p=>p.has));
  const blue=held.filter(f=>f.players.slice(0,5).some(p=>p.has)).length;
  const possession=cutoff===frames.length-1?teams.map(t=>stats[t].possession_pct):
    [blue,held.length-blue].map(n=>+(100*n/Math.max(held.length,1)).toFixed(1));
  return {early,score:end.score,rows:[
    ['Shots',...clubs.map((_,i)=>count(i,'Shot'))],
    ['On target',...clubs.map((_,i)=>count(i,'Goal')+saves[other(i)])],
    ['Keeper saves',...saves],
    ['AI coaching windows',...clubs.map((_,i)=>windows.filter(s=>s.coaches[i]).length)],
    ['Possession',...possession]
  ]};
}
export function bookend(type,add,table,stamps){
  const panel=document.getElementById('bookend');
  panel.replaceChildren();
  panel.hidden=type==='none';
  document.body.classList.toggle('covered',!panel.hidden);
  if(panel.hidden)return;
  const ht=type==='ht'?intervalData():null,intro=type==='intro';
  const heading=add(panel,'div',undefined,'headline');
  heading.append(document.querySelector('#brand .lockup').cloneNode(true));
  add(heading,'span',intro?'· SEASON 1':ht?'· HALF-TIME · 04:00':'· FULL TIME');
  const row=add(panel,'div',undefined,'matchup');
  for(const [i,club] of clubs.entries()){
    if(i)add(row,'strong',intro?'VS':(ht?.score??score).join(' – '));
    const name=add(row,'div',club,colors[i]);
    add(name,'small',i?'6.3 ASTRA':'CARBON');
  }
  let note;
  if(intro){
    const lineups=add(panel,'div',undefined,'lineups');
    teams.forEach((team,i)=>{
      const list=add(lineups,'div',undefined,colors[i]);
      for(const p of match.rosters[team].players){
        const player=add(list,'div');
        add(player,'b','#'+p.jersey);
        add(player,'strong',p.name);
        add(player,'span',({PLAYMAKER:'PM',STRIKER:'ST'})[p.role]||p.role);
      }
    });
    note='FIRST TO 3 GOALS  ·  8:00 LIMIT  ·  100% BLIND AI COACHING';
  }else if(ht){
    if(ht.early)add(panel,'div','PREVIEW   /   MATCH ENDED AT '+stamps(match.summary.seconds)+' BEFORE HALF-TIME','ribbon');
    for(const [label,a,b] of ht.rows){
      const row=add(panel,'div',undefined,'metric'),suffix=label==='Possession'?'%':'';
      add(row,'b',a+suffix,'blue');add(row,'strong',label);add(row,'b',b+suffix,'green');
      const bar=add(row,'div');
      bar.style.setProperty('--share',(a+b?a*100/(a+b):50)+'%');
    }
    note='ENDS SWITCHED FOR 2ND HALF'+(ht.early?'  ·  RULE PREVIEW':'');
  }else{
    const winner=+(score[1]>score[0]);
    add(panel,'div',score[0]===score[1]?'DRAW':clubs[winner]+' WINS '+[score[winner],score[other(winner)]].join('–'),'ribbon');
    const wrap=add(panel,'div',undefined,'results');
    const timeline=add(wrap,'div',undefined,'scorers');
    add(timeline,'h2','GOAL SCORERS');
    for(const goal of goals){
      const entry=add(timeline,'div',undefined,colors[side(goal)]);
      add(entry,'time',stamps(goal.clock));
      add(entry,'strong','#'+goal.num+' '+goal.name);
      add(entry,'b',frames[goal.frame].score.join('–'));
    }
    table(wrap,'SEASON 1  /  LEAGUE TABLE',['CLUB','MP','W','D','L','GD','PTS'],standings);
    note='INTERACTIVE 3D REPLAY + AI BRAIN LOG IN DESCRIPTION';
  }
  add(panel,'div',note,'footnote');
}
