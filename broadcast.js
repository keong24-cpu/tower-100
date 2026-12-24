import match,{frames,goals,interval} from './match.js?match=ep1';

const {teams,score}=match.summary;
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
    const keeper=segment.coaches.findIndex(c=>Object.hasOwn(c.changed_fields,"keeper_plan"));
    if(keeper>=0)active=keeper;
    else if(changes[holder])active=holder;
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
  const text='vs '+clubs[j]+'  ·  '+t.formation+' '+t.pressing+'  ·  '+mark+'  ·  '+keeperLabel(t);
  if(strip.textContent!==text){
    strip.className=colors[j];
    strip.textContent=text;
  }
  return i;
}

export function keeperLabel(t){
  return 'GK: '+({PROTECT_NEAR:'NEAR POST',PROTECT_FAR:'FAR POST',SWEEPER_RUSH:'SWEEPER RUSH',STAY_HOME:'STAY HOME'})[t.keeper_plan];
}

export function intervalData(){
  const end=frames[interval];
  const events=match.events.filter(e=>e.frame<=interval);
  const count=(j,...types)=>events.filter(e=>side(e)===j&&types.includes(e.event)).length;
  const saves=clubs.map((_,i)=>count(i,'Save','Parry'));
  // Count last touch once per live simulation tick. Goal holds repeat the clock.
  const live=frames.slice(0,interval+1).filter((f,i)=>f.tick!==frames[i-1]?.tick);
  const blue=live.filter(f=>f.ball.touch<5).length;
  const possession=[blue,live.length-blue].map(n=>+(100*n/live.length).toFixed(1));
  return {score:end.score,rows:[
    ['Shots',...clubs.map((_,i)=>count(i,'Shot'))],
    ['On target',...clubs.map((_,i)=>count(i,'Goal')+saves[other(i)])],
    ['Keeper saves + parries',...saves],
    ['AI coaching switches',...clubs.map((_,i)=>count(i,'Tactical Switch'))],
    ['Possession',...possession]
  ]};
}
const rules=[
  ['5 v 5','CAGE ARENA FOOTBALL','M12 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6M7 21v-4a5 5 0 0 1 10 0v4M4 7a2.5 2.5 0 1 0 .01 5A2.5 2.5 0 0 0 4 7M1 20v-2q0-3 3-3M20 7a2.5 2.5 0 1 0 .01 5A2.5 2.5 0 0 0 20 7M23 20v-2q0-3-3-3'],
  ['FIRST TO 3','OR 8:00 LIMIT · HT SWITCH AT 04:00','M12 5a8.5 8.5 0 1 0 .01 0M9 1h6M12 1v4M19 7l2-2M12 9v5l4 2'],
  ['NO OFFSIDE','NONSTOP ATTACKING PLAY','M5 22V3l15 4-15 5M2 2l20 20'],
  ['NO OUT OF PLAY','BALL REBOUNDS LIVE OFF WALLS','M22 2v20M2 4l16 8L5 20M7 13l-3 7 8 1']
];
function ruleTiles(panel,add){
  const grid=add(panel,'div',undefined,'ruleGrid');
  for(const [title,sub,path] of rules){
    const tile=add(grid,'div');
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');
    const glyph=document.createElementNS(svg.namespaceURI,'path');
    glyph.setAttribute('d',path);
    svg.append(glyph);tile.append(svg);
    add(tile,'strong',title);
    add(tile,'small',sub);
  }
}
function teamSheets(panel,add){
  const pair=add(panel,'div',undefined,'lineups');
  teams.forEach((team,i)=>{
    const squad=add(pair,'div',undefined,colors[i]);
    const title=add(squad,'div',clubs[i],'clubTitle');
    add(title,'small',i?'6.3 ASTRA':'CARBON');
    add(title,'b',match.segments[0].coaches[i].tactic.formation);
    const grass=add(squad,'div',undefined,'formationPitch');
    add(grass,'i');
    for(const p of match.rosters[team].players){
      const player=add(grass,'div',undefined,'shirt n'+p.jersey);
      add(player,'b','#'+p.jersey);
      const label=add(player,'strong',p.name);
      add(label,'small',({PLAYMAKER:'PM',STRIKER:'ST'})[p.role]||p.role);
    }
  });
}
export function bookend(type,add,table,stamps){
  const panel=document.getElementById('bookend');
  panel.replaceChildren();
  panel.dataset.card=type;
  panel.hidden=type==='none';
  document.body.classList.toggle('covered',!panel.hidden);
  if(panel.hidden)return;
  const ht=type==='ht'?intervalData():null,intro=type==='intro';
  const heading=add(panel,'div',undefined,'headline');
  heading.append(document.querySelector('#brand .lockup').cloneNode(true));
  add(heading,'span','· '+({intro:'MATCHDAY 01',rules:'MATCH RULES',lineups:'STARTING LINEUPS',ht:'HALF-TIME · 04:00',ft:'FULL TIME'})[type]);
  if(type==='rules')return ruleTiles(panel,add);
  if(type==='lineups')return teamSheets(panel,add);
  const row=add(panel,'div',undefined,'matchup');
  for(const [i,club] of clubs.entries()){
    if(i)add(row,'strong',intro?'VS':(ht?.score??score).join(' – '));
    const name=add(row,'div',club,colors[i]);
    add(name,'small',i?'6.3 ASTRA':'CARBON');
  }
  let note;
  if(intro){
    note='REAL 3D PHYSICS · 100% BLIND LIVE AI COACHING';
  }else if(ht){
    for(const [label,a,b] of ht.rows){
      const row=add(panel,'div',undefined,'metric'),suffix=label==='Possession'?'%':'';
      add(row,'b',a+suffix,'blue');add(row,'strong',label);add(row,'b',b+suffix,'green');
      const bar=add(row,'div');
      bar.style.setProperty('--share',(a+b?a*100/(a+b):50)+'%');
    }
    note='ENDS SWITCHED FOR 2ND HALF';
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
