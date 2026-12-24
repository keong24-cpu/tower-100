import * as T from 'three';

const white = 0xe7f2fc, pi = Math.PI;
import match from './match.js?match=4v5';
let seed = 7401;
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}

export function paint(w,h,draw) {
  const tile = document.createElement('canvas');
  tile.width=w; tile.height=h;
  draw(tile.getContext('2d'),w,h);
  const map = new T.CanvasTexture(tile);
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=4;
  return map;
}

function grass(c,w,h) {
  c.fillStyle='#157453'; c.fillRect(0,0,w,h);
  const lawn=c.createImageData(w,h);
  for(let y=0,k=0;y<h;y++) for(let x=0;x<w;x++) {
    const u=(x/w-.5)*44, v=(y/h-.5)*26;
    const stripe=Math.floor(u/2)%2===0 ? 1.062 : .94;
    const halo=1-.34*(u*u/500+v*v/180)+.07*Math.cos(v*.55);
    const grain=(random()-.5)*29+Math.sin(x*1.12)*2;
    const light=halo*stripe;
    lawn.data[k++]=31*light+grain*.7;
    lawn.data[k++]=146*light+grain;
    lawn.data[k++]=91*light+grain*.8;
    lawn.data[k++]=255;
  }
  c.putImageData(lawn,0,0);
  c.scale(w/44,h/26); c.translate(22,13);
  c.strokeStyle='#edfff0ed'; c.fillStyle='#e5ffec'; c.lineWidth=.085;
  const arc=(x,y,r,a=0,b=2*pi,dot=false)=>{
    c.beginPath(); c.arc(x,y,r,a,b); if(dot)c.fill();else c.stroke();
  };
  c.strokeRect(-20,-11,40,22);
  c.fillRect(-.042,-11,.084,22);
  arc(0,0,3); arc(0,0,.13,0,2*pi,true);
  for(const side of [-1,1]){
    c.save(); c.scale(side,1);
    c.strokeRect(14,-11/2,6,11); c.strokeRect(17.65,-3.35,2.35,6.7);
    arc(31/2,0,.11,0,2*pi,true); arc(31/2,0,2.75,pi-.99,pi+.99);
    arc(20,-11,.68,pi/2,pi); arc(20,11,.68,pi,1.5*pi);
    c.restore();
  }
}

function audience(c,w,h) {
  c.fillStyle='#0b1728'; c.fillRect(0,0,w,h);
  const jerseys=['#23334c','#134544','#273650','#42546d','#3158a2','#6c7482','#1d3850','#1f263a','#3f4b5e'];
  for(let y=1;y<22;y++) {
    const row=y*23;
    c.fillStyle='#0b101a'; c.fillRect(0,row+15,w,6);
    for(let i=0;i<186;i++) {
      const x=i*11+random()*4;
      if(i%31<3){c.fillStyle='#536177'; c.fillRect(x,row+12,10,3);continue;}
      const top=row-random()*7;
      c.fillStyle=jerseys[Math.floor(random()*jerseys.length)]; c.fillRect(x,top,9,14);
      c.fillStyle=random()>.5?'#997767':'#64534a'; c.fillRect(x+2,top-5,5,6);
      if(random()<.027) {
        c.fillStyle='#bdeaff'; c.fillRect(x,top,3,3);
      }
    }
  }
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#06101ee6');g.addColorStop(1,'#101d3540'); c.fillStyle=g;c.fillRect(0,0,w,h);
}
function led(c,w,h,event){
  const club=event&&match.rosters[event.team];
  c.fillStyle=club?.primary||'#081423'; c.fillRect(0,0,w,h);
  c.fillStyle=club?.accent||'#b7f949';c.fillRect(0,0,w,4);
  const text=event?event.event.toUpperCase()+'!!  #'+event.num+' '+event.name:'AI SPORTS STADIUM · SEASON 1 · GEMINI / CARBON vs GPT / 6.3 ASTRA';
  c.fillStyle='white';c.font='italic 900 '+(event?90:74)+'px Arial';c.textAlign='center';
  c.shadowColor='#081525';c.shadowBlur=8;c.fillText(text,w/2,92,w-92);c.shadowBlur=0;
  c.fillStyle='#14264736';for(let y=0;y<h;y+=4)c.fillRect(0,y,w,1);
}
function lamps(c,w,h) {
  c.fillStyle='#253b57';c.fillRect(0,0,w,h);
  c.fillStyle='#faffff';c.shadowColor='#c0f5ff'; c.shadowBlur=13;
  for(let x=4;x<w;x+=42)for(let y=3;y<h;y+=32)c.fillRect(x,y,34,25);
}
export function halo(c,w,h){
  const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
  g.addColorStop(0,'white');g.addColorStop(.3,'#ffffffad');g.addColorStop(.7,'#ffffff22');g.addColorStop(1,'#fff0');
  c.fillStyle=g;c.fillRect(0,0,w,h);
}
const plane=new T.PlaneGeometry(), box=new T.BoxGeometry();
function shape(parent,geom,mat,x,y,z,w=1,h=1,d=1){
  const o=new T.Mesh(geom,mat);o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o);return o;
}
function basic(color,opts={}){return new T.MeshBasicMaterial({color,...opts});}
function mapped(draw,w,h,repeat=1) {
  const map=paint(w,h,draw);map.wrapS=T.RepeatWrapping; map.repeat.x=repeat;return basic(0xffffff,{map});
}

function goal(scene,side) {
  const g=new T.Group();scene.add(g);g.position.x=side*20;g.rotation.y=side*pi/2;
  const post=new T.MeshLambertMaterial({color:white});
  const pole=new T.CylinderGeometry(.058,.058,1,12);
  for(const x of [-2.2,2.2]){
    shape(g,pole,post,x,1.1,0,1,2.26,1);
    shape(g,pole,post,x,.035,.78,.65,1.56,.65).rotation.x=pi/2;
    shape(g,pole,post,x,1.1,1.31,.55,2.25,.55).rotation.x=-.225;
    shape(g,pole,post,x,2.2,.53,.55,1.06,.55).rotation.x=pi/2;
  }
  shape(g,pole,post,0,2.2,0,1,4.48,1).rotation.z=pi/2;
  const coords=[];
  const line=(...v)=>coords.push(...v);
  for(let i=0;i<=32;i++){
    const x=i/32*4.4-2.2;
    line(x,2.2,1.06,x,2.2,0);
    for(let j=0;j<16;j++)line(x,j*.1375,1.56-.5*j/16,x,(j+1)*.1375,1.56-.5*(j+1)/16);
  }
  for(let i=0;i<=16;i++){
    const y=2.2*i/16,z=1.56-.5*i/16;
    for(let j=0;j<32;j++)line(-2.2+j*.1375,y,z,-2.2+(j+1)*.1375,y,z);
    for(const x of [-2.2,2.2])line(x,y,z,x,y,0);
  }
  for(let i=0;i<9;i++){
    const a=i/9;
    line(-2.2,2.2,1.06*a,2.2,2.2,1.06*a);
    for(const x of [-2.2,2.2])line(x,0,1.56*a,x,2.2,1.06*a);
  }
  const geom=new T.BufferGeometry();
  geom.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  const net=new T.LineBasicMaterial({color:0xcbe7ff,transparent:true,opacity:.52,depthWrite:false});
  g.add(new T.LineSegments(geom,net));
  const pos=geom.attributes.position;
  let active=false;
  return (camera,e,age)=>{
    const hit=e?.event==='Goal'&&Math.sign(e.x)===side&&age>=1&&age<64;
    net.opacity=camera.position.x*side>20?(hit?.31:.125):.56;
    if(!hit&&!active)return;
    active=hit;
    const t=(age-1)/30;
    for(let j=0;j<pos.count;j++){
      const x=coords[3*j],y=coords[3*j+1],z=coords[3*j+2];
      const r=hit?Math.hypot(x-e.y*side,y-e.z):0;
      const a=t-r*.14;
      const edge=Math.min(1,(2.2-Math.abs(x))*3,y*4,(2.2-y)*4);
      const wave=hit&&a>0&&z>=1.05?edge*.71*Math.sin(15*a)*Math.exp(-3.7*a-1.16*r):0;
      pos.setZ(j,z+wave);
    }
    pos.needsUpdate=true;
  };
}

export function stadium(scene){
  scene.background=new T.Color(0x091525);scene.fog=new T.FogExp2(0x0c1a31,.011);
  scene.add(new T.HemisphereLight(0xfcfdff,0x9cb4bb,1.72));
  const sun=new T.DirectionalLight(0xfffafa,1.98);
  sun.position.set(-8,16,7);scene.add(sun);
  const rim=new T.DirectionalLight(0xc5edff,1.1);rim.position.set(5,6,-13);scene.add(rim);
  shape(scene,plane,basic(0x112331),0,-.04,0,120,100).rotation.x=-pi/2;
  shape(scene,plane,mapped(grass,3072,1816),0,0,0,44,26).rotation.x=-pi/2;
  const nets=[goal(scene,-1),goal(scene,1)];
  const dark=basic(0x101c2d),strip=basic(0x91c4df), f=basic(0xdcff5f);
  const glow=paint(128,128,halo);
  const flood=mapped(lamps,504,96);
  const crowd=mapped(audience,2048,512,2);
  const ad=mapped(led,2048,128,2);
  const banks=[],stands=[];
  const crowdGrid=new T.PlaneGeometry(1,1,96,8);
  let lastAd=null;
  const beam=paint(128,256,(c,w,h)=>{
    const grad=c.createLinearGradient(0,0,0,h);
    grad.addColorStop(0,'#cee7ff6b');grad.addColorStop(1,'#8dcaff00');c.fillStyle=grad;c.fillRect(0,0,w,h);
  });
  for(const x of [-22,22])for(const z of [-13,13]){
    const tower=new T.Group();scene.add(tower);tower.position.set(x,0,z);tower.lookAt(0,0,0);
    shape(tower,box,dark,0,6,0,.29,12,.29);
    shape(tower,plane,flood,0,12,0,4,1.5).rotation.x=.7;
    const cone=shape(tower,new T.CylinderGeometry(.95,5,18,40,1,true),basic(0xb4d9ff,
      {map:beam,transparent:true,opacity:.29,blending:T.AdditiveBlending,depthWrite:false}),0,6.6,7.2);
    cone.rotation.x=-.927;
  }
  for(let j=0;j<4;j++){
    const bank=new T.Group();scene.add(bank);
    const end=j%2===1,span=end?26:44, setback=end?22.8:13;
    bank.rotation.y=j*pi/2;
    bank.translateZ(-setback);
    const board=shape(bank,plane,ad,0,.45,0,span,.9);
    if(end)board.scale.x=26;
    shape(bank,box,dark,0,.43,-.11,span,.92,.20);
    shape(bank,box,dark,0,1.02,-2.4,span+4,2.04,1.4);
    for(let tier=0;tier<2;tier++){
      const y=4.76+tier*635/100,z=-6.5-9*tier;
      const stand=shape(bank,crowdGrid,crowd,0,y,z,span+17+tier*19,9.7);
      stand.rotation.x=-.97;stands.push(stand);
      shape(bank,box,dark,0,y+2.86,z-4.35,span+25+tier*18,.91,.4);
      shape(bank,box,strip,0,y+2.62,z-4.12,span+25+tier*18,.06,.05);
    }
    shape(bank,box,dark,0,15,-18,span+39,.52,6);
    for(let i=-2;i<=2;i++){
      const x=i*span*.32;
      shape(bank,plane,flood,x,10,-11.5,25/4,1.15).rotation.x=.5;
      const light=new T.Sprite(new T.SpriteMaterial({map:glow,blending:T.AdditiveBlending,opacity:.55,color:0x9bcfff,depthWrite:false}));
      light.position.set(x,10,-11.2);light.scale.set(15,6,1);bank.add(light);

    }
    banks.push(bank);
  }
  for(const x of [-20,20])for(const z of [-11,11]){
    shape(scene,box,basic(white),x,.57,z,.038,1.14,.038);
    shape(scene,plane,f,x+.17,1.06,z,.34,.23).material.side=T.DoubleSide;
  }
  return (camera,frame,time)=>{
    const e=frame.last,age=time-(e?.frame??-500),goal=e?.event==='Goal';
    const event=age<(goal?76:39)?e:null;
    if(lastAd!==event){
      const c=ad.map.image;led(c.getContext('2d'),c.width,c.height,event);
      ad.map.repeat.x=event?4:2;ad.map.needsUpdate=true;lastAd=event;
    }
    ad.map.offset.x=time*(event?.003:.00093);
    ad.color.setScalar(event?.75+1.15*Math.sin(age*.38)**2:1);
    const grid=crowdGrid.attributes.position;
    if((event&&goal)||crowdGrid.userData.active){
      crowdGrid.userData.active=!!(event&&goal);
      for(let n=0;n<grid.count;n++){
        const x=grid.getX(n),v=Math.floor(n/97)/8;
        const lift=event&&goal?.063*Math.sin(pi*v)*Math.max(0,Math.cos(x*24-age*.23+v*3))**2:0;
        grid.setY(n,.5-v+lift);
      }
      grid.needsUpdate=true;
    }
    for(let i=0;i<4;i++){
      const local=banks[i].worldToLocal(camera.position.clone());
      banks[i].visible=local.z>-.1||local.y>18;
    }
    for(const net of nets)net(camera,e,age);
  };
}
