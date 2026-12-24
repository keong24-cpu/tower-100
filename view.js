import * as T from 'three';
import {OrbitControls} from './vendor3d/OrbitControls.js';
import {stadium,paint} from './stadium.js?match=4';
import {football,players} from './squad.js?match=4';
import match,{frames,lineup} from './match.js?match=4';

function tactical(scene){
  const teams=match.summary.teams,pi=Math.PI;
  function decal(map,w,h,y){
    const obj=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
    obj.rotation.order='YXZ';obj.rotation.x=-pi/2;obj.position.y=y;scene.add(obj);return obj;
  }
  const tags=lineup.map(({jersey,name},i)=>{
    const map=paint(384,84,c=>{
      c.fillStyle='#081423f2';c.beginPath();c.roundRect(2,1,380,80,14);c.fill();
      c.fillStyle=match.rosters[teams[+(i>=5)]].accent;c.fillRect(10,12,8,58);
      c.fillStyle='white';c.font='bold 53px Arial';c.textAlign='center';c.fillText('#'+jersey+' '+name,198,60);
    });
    const t=new T.Sprite(new T.SpriteMaterial({map,depthTest:false,depthWrite:false}));scene.add(t);
    t.renderOrder=6;return t;
  });
  const guides=teams.map((team,j)=>{
    const color=match.rosters[team].accent;
    const arrow=decal(paint(1024,128,c=>{
      const grad=c.createLinearGradient(0,0,0,128);
      grad.addColorStop(0,color+'00');grad.addColorStop(.5,color+'6a');grad.addColorStop(1,color+'00');
      c.fillStyle=grad;c.fillRect(0,0,1024,128);c.strokeStyle=color;c.lineWidth=12;
      c.lineCap='round';c.shadowBlur=16;c.shadowColor=color;
      c.setLineDash([6,42]);c.beginPath();c.moveTo(15,64);c.lineTo(938,64);c.stroke();
      c.setLineDash([]);c.beginPath();c.moveTo(927,22);c.lineTo(994,64);c.lineTo(927,106);c.stroke();
    }),8,1.64,.016);
    const depth=decal(paint(32,512,c=>{
      c.fillStyle=color;c.fillRect(0,0,32,512);
    }),.068,19,.012);
    const ring=decal(paint(256,256,c=>{
      c.strokeStyle=color;c.lineWidth=10;c.shadowColor='#021631';c.shadowBlur=6;
      for(let i=0;i<4;i++){c.beginPath();c.arc(128,128,111,i*pi/2+.14,(i+1)*pi/2-.14);c.stroke();}
    }),1.63,1.63,.028);
    const marks=new Map();
    return (frame,time,angle,mobile,camera)=>{
      const t=match.segments[frame.seg].coaches[j].tactic,side=j?-1:1;
      const flank={LEFT:-1,CENTER:0,RIGHT:1}[t.focus_flank];
      const span={SHORT_PASS:6,WING_OVERLOAD:9,LONG_COUNTER:12,SHOOT_ON_SIGHT:7}[t.attack_style];
      arrow.position.x=side*(span*.5+1.5);arrow.position.z=flank*7*side+side*.62;
      arrow.scale.x=span/8;arrow.rotation.y=j*pi;
      arrow.material.opacity=.61+.17*Math.cos(time*.14);
      depth.visible=t.pressing!=='MID';depth.position.x=side*(t.pressing==='HIGH'?6:-11);
      depth.material.opacity=.52;
      for(const m of marks.values())m.visible=false;
      const target=frame.players.find((p,i)=>(i>=5)!==!!j&&p.jersey===t.mark_target);
      ring.visible=!!target;
      if(!target)return;
      ring.position.set(target.x,.028,-target.y);ring.scale.setScalar(1+.065*Math.sin(time*.17));
      if(!marks.has(t.mark_target)){
        marks.set(t.mark_target,decal(paint(384,96,c=>{
          c.fillStyle='#06131cd6';c.beginPath();c.roundRect(1,1,382,94,20);c.fill();
          c.font='bold 64px Arial';c.fillStyle=color;c.textAlign='center';c.fillText('MARK #'+t.mark_target,192,70);
        }),2.08,.63,.033));
      }
      const m=marks.get(t.mark_target);
      m.visible=angle===0||angle===1;
      m.position.set(target.x,.033,-target.y+1.15);
      if(angle===0&&Math.abs(ring.position.clone().project(camera).x)>.95)m.visible=false;
      if(angle===0&&m.visible){
        // Keep the text outside the silhouettes. Retain the ring alone
        // in a crowded box if there is no clear patch of turf nearby.
        m.visible=false;
        for(const [dx,dz] of [[0,1.2],[1.6,.83],[-1.6,.83],[1.92,0],[-1.92,0]]){
          m.position.set(target.x+dx,.033,-target.y+dz);
          const pt=m.position.clone().project(camera);
          if(pt.y<-.81||pt.y>.69||Math.abs(pt.x)>.89)continue;
          if(frame.players.some(p=>p!==target&&Math.abs(p.x-m.position.x)<1.55&&
            -p.y>m.position.z-.47&&-p.y<m.position.z+2.9))continue;
          m.visible=true;break;
        }
      }
      m.scale.setScalar(mobile?1.13:1);
      m.rotation.y=angle===1&&mobile?-pi/2:0;
    };
  });
  return (frame,time,angle,mobile,camera)=>{
    tags.forEach((t,i)=>{
      const p=frame.players[i];t.visible=p.has&&angle!==3;
      if(!t.visible)return;
      t.position.set(p.x,mobile?2.54:2.29,-p.y);
      if(angle===1)t.position[mobile?'x':'z']-=mobile?-1.4:1.4;
      const w=angle===1?3:Math.max(1.42,t.position.distanceTo(camera.position)*(mobile?.218:.091));
      t.scale.set(w,w*.22,1);
      if(angle===0){
        // Slide the carrier label sideways when another player is behind it.
        const center=t.position.clone().project(camera);
        const radius=w*camera.projectionMatrix.elements[0]/(-2*t.position.clone().applyMatrix4(camera.matrixWorldInverse).z);
        const vertical=radius*camera.aspect*.22;
        const players=frame.players.filter(q=>q!==p).map(q=>({
          top:new T.Vector3(q.x,1.93,-q.y).project(camera),
          bottom:new T.Vector3(q.x,0,-q.y).project(camera)
        }));
        for(const offset of [0,-.9,.9,-1.36,1.36]){
          const x=center.x+offset*radius;
          if(Math.abs(x)+radius>.98)continue;
          if(players.some(({top,bottom})=>Math.abs(x-top.x)<radius*1.24&&center.y+vertical>bottom.y&&center.y-vertical<top.y))continue;
          t.position.copy(center);t.position.x=x;t.position.unproject(camera);break;
        }
      }
    });
    for(const guide of guides)guide(frame,time,angle,mobile,camera);
  };
}

export function viewer(canvas,invalidate){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'default'});
  const scene=new T.Scene(),stadiumView=stadium(scene),pose=players(scene),ball=football(scene,frames),map=tactical(scene);
  const perspective=new T.PerspectiveCamera(43,1,.08,150);
  const overhead=new T.OrthographicCamera(-22,22,13,-13,.1,130);
  const orbit=new OrbitControls(perspective,canvas);
  orbit.enabled=false;orbit.maxDistance=57;orbit.minDistance=2.2;
  orbit.maxPolarAngle=Math.PI*.482;orbit.minPolarAngle=.04;orbit.screenSpacePanning=false;
  orbit.addEventListener('change',invalidate);
  let mode=0,end=1,mobile,ratio;
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    mobile=w/h<1.08;ratio=w/h;
    renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(2600000/(w*h))));
    renderer.setSize(w,h,false);
    perspective.aspect=ratio;perspective.updateProjectionMatrix();invalidate();
  }
  new ResizeObserver(resize).observe(canvas);resize();
  function free(frame){
    const p=frame.players.find(q=>q.has)||frame.players[frame.ball.touch];
    const x=p.x,z=-p.y;
    orbit.target.set(x,.89,z);
    perspective.position.set(x-3.84*Math.cos(p.yaw)+.56*Math.sin(p.yaw),1.18,z+3.84*Math.sin(p.yaw)+.56*Math.cos(p.yaw));
    // Rotate the starting orbit away from players standing between
    // the lens and the carrier. Leave subsequent manual input untouched.
    const ray=new T.Vector3(),other=new T.Vector3();
    for(const a of [0,.38,-.38,.74,-.74,1.04,-1.04]){
      ray.set(-Math.cos(p.yaw+a),0,Math.sin(p.yaw+a));
      if(frame.players.some(q=>{
        other.set(q.x-p.x,0,p.y-q.y);
        const d=other.dot(ray);
        return d>.15&&d<4.45&&other.addScaledVector(ray,-d).length()<.54+d*.23;
      }))continue;
      perspective.position.set(x+ray.x*3.65,1.31,z+ray.z*3.65);
      break;
    }
    perspective.fov=mobile?54:42;perspective.updateProjectionMatrix();orbit.update();
  }
  function setCamera(next,frame){
    mode=next;orbit.enabled=mode===3;
    if(mode===2)end=frame.focus.x<0?-1:1;
    if(mode===3)free(frame);
    invalidate();return end;
  }
  function draw(frame,time,replay){
    const angle=replay?2:mode;
    const {focus:{x,y}}=frame;
    let camera=perspective;
    if(angle===1){
      camera=overhead;
      const h=mobile?Math.max(27.9,14/ratio):Math.max(1555/100,22.6/ratio);
      Object.assign(camera,{left:-h*ratio,right:h*ratio,top:h,bottom:-h});
      camera.position.set(0,34,mobile?.01:5);
      camera.up.set(mobile?1:0,0,mobile?0:-1);camera.lookAt(0,0,0);camera.updateProjectionMatrix();
    }else if(angle===0){
      const attack=T.MathUtils.smoothstep(Math.abs(x),7,19);
      const narrow=mobile||canvas.clientWidth<790;
      const track=narrow?.89:.68;
      camera.fov=(narrow?47:Math.max(35,Math.min(50,83/ratio)))-attack*4;
      camera.position.set(x*track*.81,(narrow?10:11.7)-attack*1.8,(narrow?16:18)-y*.32-attack*1.8);
      camera.lookAt(x*track,.5,-y*.67);camera.updateProjectionMatrix();
    }else if(angle===2){
      const side=replay?Math.sign(replay.x):end;
      camera.fov=mobile?61:44;
      camera.position.set(side*(mobile?131/5:24.6),mobile?2.06:1.54,replay?-replay.y*.46:-y*.17);
      camera.lookAt(side*13,1.29,-y*.42);camera.updateProjectionMatrix();
    }else{
      orbit.update();
    }
    camera.updateMatrixWorld();
    stadiumView(camera,frame,time);pose(frame,time/match.hz);ball(frame,Math.floor(time),camera);
    map(frame,time,angle,mobile||angle===0&&canvas.clientWidth<790,camera);renderer.render(scene,camera);
  }
  return {setCamera,draw,measure:pose.measure,flip(){end*=-1;invalidate();return end;}};
}
