import * as T from 'three';
import {paint,halo} from './stadium.js?match=4v3';
import match,{frames,lineup} from './match.js?match=4v3';

const pi=Math.PI, tau=2*pi;
const palette=k=>match.summary.teams.map(t=>parseInt(match.rosters[t][k].slice(1),16));
const teams=palette('primary'),accent=palette('accent'),dark=palette('dark');
const ivory=0xf9fcf8, black=0x091320;
const skin=[0x955231,0xd39461,0x673925,0xe4b789,0xaf663f];
const hair=[0x170f0a,0x382117,0x0e1017,0x56331d,0x21120d];
const lambert=new T.MeshLambertMaterial();
const unlit=new T.MeshBasicMaterial({side:T.DoubleSide});
const disc=new T.PlaneGeometry();
const point=new T.Vector3(), color=new T.Color();
const shadowMap=paint(128,128,halo);
const shadow=new T.MeshBasicMaterial({color:0x010a10,map:shadowMap,transparent:true,depthWrite:false,opacity:.88});

function part(parent,x,y,z){
  const bone=new T.Object3D();
  bone.position.set(x,y,z);parent.add(bone);
  return bone;
}
function mesh(parent,geometry,material,x,y,z,w=1,h=1,d=1){
  const object=new T.Mesh(geometry,material);
  object.scale.set(w,h,d);object.position.set(x,y,z);parent.add(object);
  return object;
}

function shirt({name,jersey}){
  return new T.MeshBasicMaterial({map:paint(384,384,c=>{
    c.textAlign='center';c.strokeStyle='#08172c';c.fillStyle='#fff';
    for(const [txt,size,y] of [[name,65,65],[jersey,308,354]]){
      c.font='900 '+size+'px Arial';c.lineWidth=size*.056;
      c.strokeText(txt,192,y,370);c.fillText(txt,192,y,370);
    }
  }),alphaTest:.26});
}

// Cache contacts by displacement, independent of render order, FPS or seeks.
// Each step spans one stance and the other leg's swing. Shorten only long
// running steps to fit the rig. Extra turn travel drives small pivot steps.
function contacts(i){
  let phase=0,prev,steps;
  for(const [n,f] of frames.entries()){
    const p=f.players[i],cut=f.play!==frames[n-1]?.play;
    if(cut){phase=0;steps=new Map();prev=p;}
    const delta=p.yaw-prev.yaw;
    const turn=Math.atan2(Math.sin(delta),Math.cos(delta));
    const stride=Math.max(0,p.stride-prev.stride);
    phase+=Math.max(stride*(1+Math.min(.35,p.speed*.06)),p.speed<.8?Math.abs(turn)*1.65:0);
    p.phase=phase;p.turn=turn;p.steps=steps;
    const k=Math.floor(phase);
    let step=steps.get(k);
    if(!step){
      const v=Math.hypot(p.vx,p.vy)||1;
      const lead=(.275+.45*T.MathUtils.clamp((p.speed-.6)/5.4,0,1))*(.5-phase+k)*2/1.35;
      step={x:p.x+lead*p.vx/v,z:-p.y-lead*p.vy/v,yaw:p.yaw,start:p,end:p};
      steps.set(k,step);
    }
    step.end=p;
    prev=p;
    // Continue the keeper's momentum after a goal when the engine
    // immediately clears its dive flag for the dead-ball interval.
    if(p.dive&&f.last?.frame===n&&f.last.event==='Goal'){
      for(let d=1;d<=20;d++){
        const q=frames[n+d].players[i];
        q.recovery={dir:p.dir,amount:Math.min(1,p.dive*4+d*.16)*Math.min(1,(21-d)/10)};
      }
    }
    if(p.kick===1){
      for(let d=-6;d<=10;d++){
        const q=frames[n+d];
        if(q?.play===f.play){q.players[i].strike=d;q.players[i].kicker=p.foot;}
      }
    }
  }
  // Reconcile predicted landings against the observed path through cuts.
  const seen=new Set();
  for(const f of frames){
    const steps=f.players[i].steps;
    if(seen.has(steps))continue;
    seen.add(steps);
    for(const step of steps.values()){
      const {start:a,end:b}=step;
      step.x=.22*step.x+.39*(a.x+b.x);step.z=.22*step.z-.39*(a.y+b.y);
      step.yaw+=.5*Math.atan2(Math.sin(b.yaw-a.yaw),Math.cos(b.yaw-a.yaw));
    }
  }
}
lineup.forEach((_,i)=>contacts(i));

const down=new T.Vector3(0,-1,0),aim=new T.Vector3(),reach=new T.Quaternion();
const hipPoint=new T.Vector3(),knee=new T.Vector3(),axis=new T.Vector3(),pole=new T.Vector3();
const L=.475;
function solve({socket,leg,shin,boot,target,pitch,yaw},p){
  socket.getWorldPosition(hipPoint);
  axis.subVectors(target,hipPoint);
  const d=axis.length();axis.normalize();
  pole.set(Math.cos(p.yaw),0,-Math.sin(p.yaw));
  pole.addScaledVector(axis,-pole.dot(axis)).normalize();
  knee.copy(hipPoint).addScaledVector(axis,d/2).addScaledVector(pole,Math.sqrt(Math.max(0,L*L-d*d/4)));
  for(const [bone,a,b] of [[leg,hipPoint,knee],[shin,knee,target]]){
    bone.position.copy(a);
    bone.quaternion.setFromUnitVectors(down,aim.subVectors(b,a).normalize());
    bone.scale.y=a.distanceTo(b)/.394;
  }
  boot.position.copy(target);
  boot.rotation.set(pitch,pi/2+yaw,0,'YXZ');
}

// Reuse one draw per shape for all ten skeletons, including kit details.
export function players(scene){
  const batches=[];
  function batch(geometry,max=120,material=lambert){
    const group=new T.InstancedMesh(geometry,material,max);
    group.frustumCulled=false;group.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(group);batches.push(group);group.count=0;
    return (parent,tint,x,y,z,w,h,d)=>{
      if(group.count>=max)throw Error("Instance capacity exceeded");
      const node=part(parent,x,y,z);node.scale.set(w,h,d);
      group.setColorAt(group.count,color.setHex(tint));
      node.userData.batch=group;node.userData.index=group.count++;
      return node;
    };
  }
  const round=batch(new T.SphereGeometry(.5,12,9),255);
  const tube=batch(new T.CylinderGeometry(.51,.455,1,10),260);
  const block=batch(new T.BoxGeometry(),130);
  const ring=batch(new T.RingGeometry(.405,.445,48),10,unlit);
  const shade=batch(disc,30,shadow);
  const numbers=lineup.map(shirt);
  const models=[];
  for(let i=0;i<10;i++){
    const team=i<5?0:1,n=i%5, keeper=n===0;
    const kit=keeper?[0xffb01d,0xe64174][team]:teams[team],trim=keeper?teams[team]:ivory;
    const shadeIndex=(n+team*2)%5,flesh=skin[shadeIndex];
    const base=new T.Group();scene.add(base);
    const circle=ring(base,accent[team],0,.016,0,1,1,1);
    circle.rotation.x=-pi/2;
    const smear=shade(base,ivory,-.2,.009,-.21,1.32,1.85,1);
    smear.rotation.set(-pi/2,0,-.6);
    shade(base,ivory,0,.01,0,1.02,.73,1).rotation.x=-pi/2;
    const root=part(base,0,.89,0);
    const body=part(root,0,0,0);
    tube(body,kit,0,.29,0,.49,.56,.319);
    round(body,kit,0,.539,0,.514,.17,.312);
    tube(body,trim,0,.565,0,.241,.045,.25);
    tube(body,flesh,0,.61,0,.155,.18,.16);
    const head=part(body,0,.783,.025);
    round(head,flesh,0,0,0,.315,.374,.32);
    round(head,hair[shadeIndex],0,.096,-.025,.339,.213+.022*(i%3),.334);
    round(head,hair[shadeIndex],0,.03,-.088,.307,.25,.188);
    if(n===3)round(head,hair[shadeIndex],0,.156,-.126,.14,.165,.14);
    round(head,flesh,0,-.018,.149,.059,.071,.056);
    round(root,dark[team],0,.01,0,.47,.238,.312);
    block(body,trim,.12,.415,.135,.067,.078,.018).rotation.y=.36;
    const label=mesh(body,disc,numbers[i],0,.327,-.166,.387,.406);
    label.rotation.y=pi;
    const limbs=[];
    for(const s of [-1,1]){
      round(head,hair[shadeIndex],s*.059,.003,.148,.027,.022,.017);
      round(head,flesh,.15*s,0,0,.045,.096,.068);
      const arm=part(body,.235*s,.494,0);
      round(arm,kit,0,0,0,.195,.19,.202);
      tube(arm,kit,0,-.098,0,.19,.203,.188);
      tube(arm,trim,0,-.194,0,.178,.035,.178);
      tube(arm,keeper?kit:flesh,0,-.265,0,.123,.148,.125);
      const elbow=part(arm,0,-.325,0);
      tube(elbow,keeper?kit:flesh,0,-.125,0,.11,.27,.115);
      round(elbow,keeper?0xe1ff88:flesh,0,-.302,0,keeper?.164:.11,.164,.127);
      const socket=part(root,.115*s,-.01,0),leg=part(scene,0,0,0);
      tube(leg,dark[team],0,-.088,0,.23,.25,.262);
      tube(leg,trim,0,-.21,0,.221,.027,.247);
      tube(leg,flesh,0,-.30,0,.158,.178,.18);
      const shin=part(scene,0,0,0),boot=part(scene,0,0,0);
      round(shin,flesh,0,0,0,.152,.14,.15);
      tube(shin,kit,0,-.196,0,.138,.34,.149);
      tube(shin,ivory,0,-.075,0,.145,.037,.154);
      round(boot,black,0,-.011,.056,.174,.132,.315);
      const sole=block(boot,i%3===2?0xd6ff59:ivory,0,-.055,.061,.149,.033,.263);
      limbs.push({s,arm,elbow,leg,shin,socket,boot,sole,target:new T.Vector3()});
    }
    const pieces=[]; for(const o of [base,...limbs.flatMap(l=>[l.leg,l.shin,l.boot])])o.traverse(node=>{if(node.userData.batch)pieces.push(node);});
    models.push({base,root,body,limbs,pieces,circle});
  }

  function pose(frame,time){
    for(const [i,m] of models.entries()){
      const {root,base,body,limbs}=m,p=frame.players[i];
      base.position.set(p.x,0,-p.y);
      m.circle.scale.setScalar(p.has?1.38:.001);
      const speed=Math.min(1,p.speed/7),k=Math.floor(p.phase),u=p.phase-k;
      const step=p.steps.get(k),sprint=speed,phase=pi*p.phase;
      const celebrating=p.state==='celebrate',tackling=p.state==='tackle';
      const dive=p.recovery?.amount??(p.state.startsWith('dive')?Math.min(1,p.dive*4,(1.08-p.dive)*4):0);
      const dir=p.recovery?.dir??p.dir;
      const rise=celebrating?Math.abs(Math.sin(time*6+i))*.19:0;
      let hip=.87+rise+.044*speed*Math.sin(pi*u)-(tackling?.13:0);
      root.rotation.set(0,pi/2+p.yaw,-dir*dive*1.27,'YXZ');
      if(dive)root.rotation.y=(i===0?1:-1)*(frame.half===2?-1:1)*pi/2;
      body.rotation.set(.055+.26*speed+(tackling?.38:0)+.19*p.kick,.15*Math.cos(phase)*speed,
        T.MathUtils.clamp(-p.turn*speed*1.5,-.25,.25));
      for(const l of limbs){
        const {s,arm,elbow,target}=l;
        const stance=(k%2?-1:1)===s;
        const swing=s*Math.sin(phase)*sprint;
        const a=stance?step:p.steps.get(k-1)||step,b=stance?step:p.steps.get(k+1)||step;
        const t=u*u*(3-2*u),arc=stance?0:Math.sin(pi*u);
        const offset=-.134*s;
        const x=c=>c.x+offset*Math.sin(c.yaw),z=c=>c.z+offset*Math.cos(c.yaw);
        const turn=b.yaw-a.yaw;
        l.yaw=a.yaw+t*Math.atan2(Math.sin(turn),Math.cos(turn));
        l.pitch=arc*(.36-.58*u);
        const lift=p.speed<.8?Math.min(.14,.17*p.speed+.6*Math.abs(p.turn)):.14+.14*speed;
        if(lift<.01)l.pitch=0;
        target.set(x(a)+(x(b)-x(a))*t,.09+lift*arc+rise,z(a)+(z(b)-z(a))*t);
        let strike=0;
        const d=p.strike;
        if(s===p.kicker&&d!==undefined){
          const w=Math.sin(pi*(d+6)/16);
          strike=w*T.MathUtils.clamp((d+3)/4,-1,1);
          target.x+=w*(p.x+offset*Math.sin(p.yaw)-target.x)+.64*strike*Math.cos(p.yaw);
          target.z+=w*(-p.y+offset*Math.cos(p.yaw)-target.z)-.64*strike*Math.sin(p.yaw);
          target.y+=w*(d>0?.32:.12);l.pitch=-.34*strike;
        }
        if(dive){
          target.set(p.x+(i===0?-.32:.32)*dive,.1+.37*dive+(s+1)*.09,
            -p.y+s*.19+(i===0?1:-1)*dir*dive*.62);
        }else{
          const r2=(target.x-p.x+.115*s*Math.sin(p.yaw))**2+(target.z+p.y+.115*s*Math.cos(p.yaw))**2;
          hip=Math.min(hip,target.y+.01+Math.sqrt(Math.max(.31,4*L*L-r2)));
        }
        l.plant=stance&&!dive&&!celebrating&&s!==p.kicker?step:null;
        arm.rotation.set(.21-.68*swing+strike*.47,0,0);
        arm.rotation.z=s*(.18+.19*sprint+.63*Math.abs(strike)+(celebrating?2.31:0)+dive*2.25);
        elbow.rotation.x=-.39-.84*sprint-.34*p.kick;
        root.position.y=dive?hip-dive*Math.max(.12,.63-p.targetZ*.3):hip;
        if(dive){
          // Convert the engine's predicted contact point into shoulder space.
          const blend=dive;
          aim.set(p.x+(i===0?.39:-.39),p.targetZ+.065*s,-p.targetY+.07*s);
          body.worldToLocal(aim).sub(arm.position).normalize();
          arm.quaternion.slerp(reach.setFromUnitVectors(down,aim),blend);
          elbow.rotation.x*=(1-blend);
        }
      }
      base.updateMatrixWorld(true);
      for(const l of limbs){
        solve(l,p);
        for(const o of [l.leg,l.shin,l.boot])o.updateMatrixWorld(true);
      }
      for(const node of m.pieces)node.userData.batch.setMatrixAt(node.userData.index,node.matrixWorld);
    }
    for(const group of batches)group.instanceMatrix.needsUpdate=true;
  }
  // Read back the actual boot sole instance matrices consumed by WebGL.
  pose.measure=()=>{
    const samples=[],height=[],matrix=new T.Matrix4(),pt=new T.Vector3();
    frames.forEach((frame,n)=>{
      pose(frame,n/30);
      for(const m of models)for(const l of m.limbs){
        const {batch,index}=l.sole.userData;
        batch.getMatrixAt(index,matrix);pt.setFromMatrixPosition(matrix);
        if(l.plant&&l.plant===l.lastPlant){
          samples.push(pt.distanceTo(l.previous)*30);height.push(Math.abs(pt.y-.035));
        }
        l.previous=pt.clone();l.lastPlant=l.plant;
      }
    });
    samples.sort((a,b)=>a-b);
    return {samples:samples.length,median_mps:samples[samples.length>>1],p95_mps:samples[Math.floor(samples.length*.95)],
      max_mps:samples.at(-1),max_height_error_m:Math.max(...height)};
  };
  return pose;
}

function ballTexture(c,w,h){
  c.fillStyle='#fafafa';c.fillRect(0,0,w,h);
  for(let j=0;j<5;j++)for(let i=-1;i<9;i++){
    const x=(i+.5*(j%2))*w/8,y=(j+.5)*h/5;
    c.fillStyle='#0b1e33'; c.beginPath();
    for(let k=0;k<5;k++){
      const a=k*tau/5+j*.8;
      c.lineTo(x+Math.sin(a)*34,y+Math.cos(a)*28);
    }
    c.fill();
  }
}

export function football(scene,frames){
  const object=mesh(scene,new T.SphereGeometry(.124,24,16),new T.MeshLambertMaterial({map:paint(1024,512,ballTexture)}),0,0,0);
  const drop=mesh(scene,disc,shadow.clone(),0,.019,0,.5,.46);drop.rotation.x=-pi/2;
  const glow=new T.Sprite(new T.SpriteMaterial({map:shadowMap,color:0xfffca5,opacity:.35,blending:T.AdditiveBlending,depthWrite:false}));
  glow.scale.setScalar(.62);scene.add(glow);
  const tail=new T.BufferGeometry(), steps=16;
  const coords=new T.BufferAttribute(new Float32Array(steps*6),3);
  const rgb=[],indexes=[];
  for(let i=0;i<steps;i++){
    const a=(1-i/steps)**1.25;
    rgb.push(a,a,a,a,a,a);
    const j=i*2;
    if(i>0)indexes.push(j-2,j-1,j,j,j-1,j+1);
  }
  tail.setAttribute('position',coords);tail.setAttribute('color',new T.Float32BufferAttribute(rgb,3));tail.setIndex(indexes);
  const haze=mesh(scene,tail,new T.MeshBasicMaterial({vertexColors:true,blending:T.AdditiveBlending,
    transparent:true,side:T.DoubleSide,depthWrite:false,opacity:.21}),0,.055,0);
  haze.frustumCulled=false;
  const trail=mesh(scene,tail,new T.MeshBasicMaterial({vertexColors:true,blending:T.AdditiveBlending,
    transparent:true,side:T.DoubleSide,depthWrite:false}),0,0,0);
  trail.frustumCulled=false;
  const path=new T.Vector3(),width=new T.Vector3();
  return (frame,index,camera)=>{
    const b=frame.ball,pos=object.position;
    pos.set(b.x,b.z,-b.y);glow.position.copy(pos);object.rotation.set(b.rx,b.rz,-b.ry);
    drop.position.set(b.x,.018,-b.y); drop.material.opacity=.94-.22*b.z;
    const tint=teams[b.touch<5?0:1];
    trail.material.color.setHex(tint).multiplyScalar(3);haze.material.color.setHex(tint);
    let used=0,span=1;
    while(span<steps&&frames[index-span]?.seg===frame.seg&&frames[index-span].ball.trail)span++;
    for(let i=0;i<steps;i++){
      const k=index-i;
      if(k<0||frames[k].seg!==frame.seg)break;
      const sample=i?frames[k].ball:b;
      if(i&&!sample.trail)break;
      point.set(sample.x,sample.z,-sample.y);
      const back=frames[Math.max(0,k-1)].ball;
      path.set(sample.x-back.x,sample.z-back.z,back.y-sample.y);
      width.subVectors(camera.position,point).cross(path).normalize().multiplyScalar(.081*(1-i/span));
      coords.setXYZ(2*i,point.x-width.x,point.y-width.y,point.z-width.z);
      coords.setXYZ(2*i+1,point.x+width.x,point.y+width.y,point.z+width.z);
      used++;
    }
    haze.visible=trail.visible=used>1;tail.setDrawRange(0,Math.max(0,used-1)*6);coords.needsUpdate=true;
  };
}
