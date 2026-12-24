import * as T from 'three';
import {OrbitControls} from './vendor3d/OrbitControls.js';
import {stadium,paint} from './stadium.js';
import {football,players} from './squad.js';
import match,{frames} from './match.js';

function tactical(scene){
  const group=new T.Group();scene.add(group);
  const labels=[];
  const colors=['#ff936f','#46e6b4'];
  const shapes={'1-2-1':[[1,2],[1,3],[2,4],[3,4]],'2-1-1':[[1,2],[1,3],[2,3],[3,4]],
    '1-1-2':[[1,2],[2,3],[2,4],[3,4]],'2-2':[[1,2],[2,4],[4,3],[3,1]],'3-1':[[1,2],[2,3],[3,4],[4,1]]};
  const links=[];
  for(let j=0;j<2;j++){
    const mat=new T.LineDashedMaterial({color:colors[j],transparent:true,opacity:.85,dashSize:.35,gapSize:.19});
    const geom=new T.BufferGeometry();
    geom.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(24),3));
    const link=new T.LineSegments(geom,mat);link.frustumCulled=false;group.add(link);links.push(link);
    for(let n=1;n<=5;n++){
      const map=paint(96,96,c=>{
        c.beginPath();c.arc(48,48,43,0,Math.PI*2);c.fillStyle='#071625';c.fill();
        c.strokeStyle=colors[j];c.lineWidth=7;c.stroke();c.textAlign='center';
        c.fillStyle='white';c.font='bold 60px Arial';c.fillText(n,48,69);
      });
      const tag=new T.Sprite(new T.SpriteMaterial({map,depthTest:false,depthWrite:false}));
      tag.renderOrder=5;tag.scale.setScalar(.84);group.add(tag);labels.push(tag);
    }
  }
  const pointer=new T.ArrowHelper(new T.Vector3(1,0,0),new T.Vector3(),1,0xe8ff5d);
  group.add(pointer);
  return (frame,on,mobile)=>{
    group.visible=on;
    if(!on)return;
    const {players,pass}=frame;
    labels.forEach((tag,i)=>{
      const p=players[i];
      tag.position.set(p.x+(mobile?1:0),1.9,-p.y-(mobile?0:.64));
      tag.scale.setScalar(mobile?1.04:.81);
    });
    for(let j=0;j<2;j++){
      const shape=match.segments[frame.seg].coaches[j].tactic.formation;
      const line=links[j],attr=line.geometry.attributes.position;
      shapes[shape].flat().forEach((n,k)=>{
        const p=players[n+j*5];attr.setXYZ(k,p.x,.044,-p.y);
      });
      attr.needsUpdate=true;line.computeLineDistances();
    }
    pointer.visible=!!pass;
    if(pass){
      const p=players[(pass.team==='GPT'?5:0)+pass.target-1];
      pointer.position.set(pass.x,.06,-pass.y);
      const dir=new T.Vector3(p.x-pass.x,0,pass.y-p.y);
      pointer.setLength(dir.length(),.57,.47);pointer.setDirection(dir.normalize());
    }
  };
}

export function viewer(canvas,invalidate){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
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
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.75,Math.sqrt(2600000/(w*h))));
    renderer.setSize(w,h,false);
    perspective.aspect=ratio;perspective.updateProjectionMatrix();invalidate();
  }
  new ResizeObserver(resize).observe(canvas);resize();
  function free(frame){
    const x=frame.focus.x*.78,z=-frame.focus.y*.68;
    const sign=x>=0?1:-1;
    orbit.target.set(x,.73,z);
    perspective.position.set(x-9*sign,6.1,z+10.7);
    perspective.fov=mobile?57:42;perspective.updateProjectionMatrix();orbit.update();
  }
  function setCamera(next,frame){
    mode=next;orbit.enabled=mode===3;
    if(mode===2)end=frame.focus.x<0?-1:1;
    if(mode===3)free(frame);
    invalidate();return end;
  }
  function draw(frame,time){
    const {focus:{x,y}}=frame;
    let camera=perspective;
    if(mode===1){
      camera=overhead;
      const h=mobile?Math.max(27.9,14/ratio):Math.max(14.2,22.6/ratio);
      Object.assign(camera,{left:-h*ratio,right:h*ratio,top:h,bottom:-h});
      camera.position.set(0,34,mobile?.01:5);
      camera.up.set(mobile?1:0,0,mobile?0:-1);camera.lookAt(0,0,0);camera.updateProjectionMatrix();
    }else if(mode===0){
      const track=mobile?.89:.68;
      camera.fov=mobile?54:Math.max(38,Math.min(50,74/ratio));
      camera.position.set(x*track*.78,mobile?11.6:12.4,18.2-y*.25);
      camera.lookAt(x*track,.34,-y*.67);camera.updateProjectionMatrix();
    }else if(mode===2){
      camera.fov=mobile?61:48;
      camera.position.set(end*(mobile?26.1:24.5),mobile?2.06:1.62,-y*.17);
      camera.lookAt(end*13,1.48,-y*.42);camera.updateProjectionMatrix();
    }else{
      orbit.update();
    }
    stadiumView(camera);pose(frame,time/match.hz);ball(frame,Math.floor(time),camera);
    map(frame,mode===1,mobile);renderer.render(scene,camera);
  }
  return {setCamera,draw,flip(){end*=-1;invalidate();return end;}};
}
