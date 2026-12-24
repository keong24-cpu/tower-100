import * as T from 'three';
import {paint,halo} from './stadium.js';

const pi=Math.PI, tau=2*pi;
const teams=[0xd97757,0x10a37f], accent=[0xff9563,0x39ffbd], dark=[0x462236,0x102741];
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

function shirt(n){
  return new T.MeshBasicMaterial({map:paint(128,128,c=>{
    c.textAlign='center'; c.font='1000 120px Arial'; c.lineWidth=7;
    c.strokeStyle='#152431a3';c.strokeText(n,64,110);
    c.fillStyle='#fff';c.fillText(n,64,110);
  }),alphaTest:.3});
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
  const numbers=Array.from({length:5},(_,i)=>shirt(i+1));
  const models=[];
  for(let i=0;i<10;i++){
    const team=i<5?0:1,n=i%5, keeper=n===0;
    const kit=keeper?dark[team]:teams[team],trim=keeper?teams[team]:ivory;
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
    const label=mesh(body,disc,numbers[n],0,.334,-.168,.265,.315);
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
      const leg=part(root,.115*s,-.01,0);
      tube(leg,dark[team],0,-.088,0,.23,.25,.262);
      tube(leg,trim,0,-.21,0,.221,.027,.247);
      tube(leg,flesh,0,-.30,0,.158,.178,.18);
      const shin=part(leg,0,-.394,0);
      round(shin,flesh,0,0,0,.152,.14,.15);
      tube(shin,kit,0,-.196,0,.138,.34,.149);
      tube(shin,ivory,0,-.075,0,.145,.037,.154);
      round(shin,black,0,-.372,.066,.174,.15,.315);
      block(shin,i%3===2?0xd6ff59:ivory,0,-.416,.069,.143,.038,.236);
      limbs.push({s,arm,elbow,leg,shin});
    }
    const pieces=[];base.traverse(node=>{if(node.userData.batch)pieces.push(node);});
    models.push({base,root,body,limbs,pieces,circle});
  }

  const down=new T.Vector3(0,-1,0),aim=new T.Vector3(),reach=new T.Quaternion();
  return (frame,time)=>{
    for(const [i,m] of models.entries()){
      const {root,base,body,limbs}=m,p=frame.players[i];
      base.position.set(p.x,0,-p.y);
      m.circle.scale.setScalar(p.has?1.24:1);
      const sprint=Math.min(1,p.speed/6.5),phase=tau*p.stride;
      const celebrating=p.state==='celebrate',tackling=p.state==='tackle';
      const dive=p.state.startsWith('dive')? Math.sin(Math.min(1,p.dive)*pi*.71):0;
      const rise=celebrating?Math.abs(Math.sin(time*6+i))*.24:0;
      const hip=.861+rise+.053*sprint*Math.abs(Math.cos(phase))-(tackling?.15:0)+dive*Math.min(.085,(p.targetZ-1.35)*.47);
      root.position.y=hip;
      root.rotation.order='YXZ';
      root.rotation.y=pi/2-p.yaw;
      if(dive)root.rotation.y=i===0?pi/2:-pi/2;
      root.rotation.z=-p.dir*dive*(p.targetZ>1.1?1.09:1.48);
      body.rotation.x=.07+.28*sprint+(tackling?.38:0)+.19*p.kick;
      body.rotation.y=.16*Math.cos(phase)*sprint;
      for(const {s,arm,leg,elbow,shin} of limbs){
        const swing=s*Math.sin(phase)*sprint;
        const strike=s===p.foot?Math.sin(pi*Math.pow(p.kick,1.5)):0;
        leg.rotation.x=-.12-.74*swing-1.03*strike-(tackling&&s===p.foot?.88:0);
        leg.rotation.z=s*(.092+.29*dive);
        shin.rotation.x=.17+.96*Math.max(0,-s*Math.cos(phase))*sprint+.14*dive;
        arm.rotation.set(.21+.68*swing+strike*.47,0,0);
        arm.rotation.z=s*(.18+.19*sprint+.63*strike+(celebrating?2.31:0)+dive*2.25);
        elbow.rotation.x=-.39-.84*sprint-.34*p.kick;
        if(dive){
          // Convert the engine's predicted contact point into shoulder space.
          const blend=Math.min(1,p.dive*3.2);
          aim.set(p.x+(i===0?.39:-.39),p.targetZ+.065*s,-p.targetY+.07*s);
          body.worldToLocal(aim).sub(arm.position).normalize();
          arm.quaternion.slerp(reach.setFromUnitVectors(down,aim),blend);
          elbow.rotation.x*=(1-blend);
        }
      }
      base.updateMatrixWorld(true);
      for(const node of m.pieces)node.userData.batch.setMatrixAt(node.userData.index,node.matrixWorld);
    }
    for(const group of batches)group.instanceMatrix.needsUpdate=true;
  };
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
    rgb.push(a,a*.94,a*.47,a,a*.81,a*.23);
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
