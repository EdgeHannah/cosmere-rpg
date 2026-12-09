import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import AtlasPanel from './AtlasPanel';
import type { Place } from './content';

type Engine = { move:(x:number,y:number)=>void; look:(x:number,y:number)=>void; zoom:(n:number)=>void; interact:()=>void; dispose:()=>void };
function createWorld(host:HTMLDivElement, onStatus:(s:string)=>void):Engine {
 const scene=new THREE.Scene(); scene.background=new THREE.Color('#17151a'); scene.fog=new THREE.FogExp2('#211d22',.012);
 const camera=new THREE.PerspectiveCamera(58,1,.1,700); let yaw=0, pitch=.32, distance=11, moveX=0,moveY=0, time=0;
 const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'}); renderer.setPixelRatio(Math.min(devicePixelRatio,1.7)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.18; host.appendChild(renderer.domElement);
 scene.add(new THREE.HemisphereLight('#c9b8aa','#29232a',1.65));
 const sun=new THREE.DirectionalLight('#e3b58b',2.1); sun.position.set(-35,65,20); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.camera.left=-100; sun.shadow.camera.right=100; sun.shadow.camera.top=100; sun.shadow.camera.bottom=-100; scene.add(sun);
 const fill=new THREE.PointLight('#8e718b',38,100); fill.position.set(0,17,-20); scene.add(fill);
 const mat=(color:string,roughness=.92)=>new THREE.MeshStandardMaterial({color,roughness});
 const basalt=mat('#39343a'), ashStone=mat('#5a5153'), darkStone=mat('#29262d'), roofMat=mat('#29252c'), brass=mat('#98704b'), windowMat=new THREE.MeshStandardMaterial({color:'#d59b65',emissive:'#a95b32',emissiveIntensity:.45,roughness:.4});
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(500,500),mat('#28252a')); ground.rotation.x=-Math.PI/2; ground.position.y=-.12; ground.receiveShadow=true; scene.add(ground);
 // Channerel: dark slow river crossing the city, edged with stone quays.
 const river=new THREE.Mesh(new THREE.PlaneGeometry(16,260),new THREE.MeshStandardMaterial({color:'#252b32',roughness:.22,metalness:.25})); river.rotation.x=-Math.PI/2; river.position.set(27,.015,0); scene.add(river);
 for(let z=-105;z<110;z+=18){const quay=new THREE.Mesh(new THREE.BoxGeometry(2,.55,17),ashStone);quay.position.set(17,.2,z);quay.castShadow=true;scene.add(quay);const q2=quay.clone();q2.position.x=37;scene.add(q2);}
 // Street grid, dense blocks with narrow alleys and varied rooflines.
 let seed=417; const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 function building(x:number,z:number,w:number,d:number,h:number,rich=false){
  const g=new THREE.Group(); const body=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),rich?ashStone:basalt); body.position.y=h/2; body.castShadow=true;body.receiveShadow=true;g.add(body);
  const roof=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*.78,Math.max(1.8,h*.18),4),rich?darkStone:roofMat);roof.position.y=h+.8;roof.rotation.y=Math.PI/4;roof.castShadow=true;g.add(roof);
  const floors=Math.max(2,Math.floor(h/3.5)); for(let f=0;f<floors;f++) for(let side of [-1,1]){const win=new THREE.Mesh(new THREE.BoxGeometry(.55,1.05,.12),windowMat);win.position.set(side*w*.24,2.2+f*3.2,d/2+.07);g.add(win);}
  const trim=new THREE.Mesh(new THREE.BoxGeometry(w+.25,.22,d+.25),darkStone);trim.position.y=h*.72;g.add(trim);
  g.position.set(x,0,z);scene.add(g);
  if(rand()>.45){const chimney=new THREE.Mesh(new THREE.BoxGeometry(.65,2,.65),darkStone);chimney.position.set(x+w*.25,h+1.7,z-d*.2);chimney.castShadow=true;scene.add(chimney);}
 }
 for(let x=-95;x<=95;x+=13)for(let z=-105;z<=105;z+=15){if(Math.abs(x-27)<13)continue;if(Math.abs(x)<13&&Math.abs(z)<16)continue;const w=8+rand()*3,d=9+rand()*4,h=9+rand()*15;building(x+(rand()-.5)*2,z+(rand()-.5)*2,w,d,h,rand()>.86);}
 // Great House keeps and fortified precincts.
 for(let i=0;i<10;i++){const a=i*Math.PI/5, x=Math.cos(a)*57,z=Math.sin(a)*65;building(x,z,17,18,22+rand()*9,true);for(let j=0;j<4;j++){const t=j*Math.PI/2;const tower=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.5,13,8),darkStone);tower.position.set(x+Math.cos(t)*8,18,z+Math.sin(t)*8);tower.castShadow=true;scene.add(tower);}}
 // Kredik Shaw dominates the skyline at the imperial heart.
 const palace=new THREE.Group();const keep=new THREE.Mesh(new THREE.BoxGeometry(29,30,25),darkStone);keep.position.y=15;keep.castShadow=true;palace.add(keep);
 for(let i=0;i<9;i++){const h=24+(i%3)*12;const tower=new THREE.Mesh(new THREE.CylinderGeometry(.75,2.2,h,7),darkStone);tower.position.set((i%3-1)*9,30+h/2-2, (Math.floor(i/3)-1)*8);tower.castShadow=true;palace.add(tower);const tip=new THREE.Mesh(new THREE.ConeGeometry(.85,6,7),brass);tip.position.set(tower.position.x,30+h+1,tower.position.z);palace.add(tip);}
 palace.position.set(0,0,-38);scene.add(palace);
 // Gatehouse and market stalls add human scale.
 for(let i=0;i<14;i++){const x=-34+(i%7)*9,z=10+Math.floor(i/7)*8;const table=new THREE.Mesh(new THREE.BoxGeometry(4,.8,2),brass);table.position.set(x,1,z);table.castShadow=true;scene.add(table);const canopy=new THREE.Mesh(new THREE.BoxGeometry(4,.18,2.8),mat(i%2?'#55414a':'#6a4c3e'));canopy.position.set(x,3,z);scene.add(canopy);}
 // Street lanterns, soot and scattered ash drift.
 for(let i=0;i<38;i++){const x=(rand()-.5)*180,z=(rand()-.5)*190;if(Math.abs(x-27)<11)continue;const pole=new THREE.Mesh(new THREE.CylinderGeometry(.09,.14,5,6),darkStone);pole.position.set(x,2.5,z);scene.add(pole);const lamp=new THREE.Mesh(new THREE.SphereGeometry(.32,8,8),windowMat);lamp.position.set(x,5.2,z);scene.add(lamp);}
 const ashGeo=new THREE.BufferGeometry(), ashCount=900, positions=new Float32Array(ashCount*3);for(let i=0;i<ashCount;i++){positions[i*3]=(rand()-.5)*170;positions[i*3+1]=rand()*36;positions[i*3+2]=(rand()-.5)*170;}ashGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));const ash=new THREE.Points(ashGeo,new THREE.PointsMaterial({color:'#b9a7a0',size:.12,transparent:true,opacity:.46}));scene.add(ash);
 // Player silhouette: dark-haired skaa thief with a many-strip mistcloak.
 const vin=new THREE.Group(); const skin=mat('#a66e50'),cloth=mat('#211d24'),leather=mat('#49352e'),hair=mat('#17151a');
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.48,.9,5,8),cloth);torso.position.y=1.55;torso.castShadow=true;vin.add(torso);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.34,14,12),skin);head.position.y=2.42;vin.add(head);
 const hairCap=new THREE.Mesh(new THREE.SphereGeometry(.37,12,8,0,Math.PI*2,0,Math.PI*.56),hair);hairCap.position.y=2.55;hairCap.scale.set(1.05,1.1,1.05);vin.add(hairCap);
 for(let i=0;i<8;i++){const strand=new THREE.Mesh(new THREE.CylinderGeometry(.025,.045,.75,5),hair);strand.position.set((i-3.5)*.085,2.25,-.22);strand.rotation.x=-.28;vin.add(strand);}
 const legs:THREE.Mesh[]=[];for(let s of [-1,1]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.16,.75,4,6),leather);leg.position.set(s*.22,.58,0);vin.add(leg);legs.push(leg);const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.62,4,6),cloth);arm.position.set(s*.57,1.62,0);arm.rotation.z=s*.12;vin.add(arm);}
 for(let i=0;i<19;i++){const ribbon=new THREE.Mesh(new THREE.PlaneGeometry(.18,2.25+rand()*.5),new THREE.MeshStandardMaterial({color:i%3===0?'#3b333c':'#17151c',side:THREE.DoubleSide,roughness:1}));ribbon.position.set((i-9)*.12,1.25,-.24);ribbon.rotation.y=(i-9)*.035;ribbon.rotation.x=-.12;vin.add(ribbon);}
 vin.position.set(-2,0,9);scene.add(vin);
 // Named locals make the streets feel inhabited and provide the first interaction targets.
 const interactables:{name:string;kind:string;position:THREE.Vector3;line:string}[]=[];
 const locals=[{name:'Street Urchin',x:-5,z:7,line:'“You looking for someone? Camon’s lot? Never heard of them.”'},{name:'Mara Venn',x:5,z:12,line:'“If you want a quiet drink, try the Black River. If you want trouble, keep asking questions.”'},{name:'Sella',x:-13,z:17,line:'“Ashcakes are two clips. Three if you want the gossip with them.”'},{name:'Dockhand Harl',x:18,z:5,line:'“The river patrol changed shifts. Nobody told the crews why.”'},{name:'Ministry Clerk',x:-24,z:-9,line:'“This office is closed. Move along.”'}];
 for(const local of locals){const person=new THREE.Group();const coat=new THREE.Mesh(new THREE.CapsuleGeometry(.3,.8,4,7),mat('#51434a'));coat.position.y=1.05;person.add(coat);const face=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),mat('#9b705a'));face.position.y=1.72;person.add(face);const hood=new THREE.Mesh(new THREE.SphereGeometry(.24,8,6,0,Math.PI*2,0,Math.PI*.55),mat('#28232a'));hood.position.y=1.82;person.add(hood);person.position.set(local.x,0,local.z);scene.add(person);interactables.push({name:local.name,kind:'person',position:person.position,line:local.line});}
 const landmarks=[{name:'Cinder Market',x:-28,z:18,line:'Canvas awnings snap in the river wind. Traders watch you with practiced indifference.'},{name:'Camon’s Hideout',x:-2,z:26,line:'A shuttered counting house. You can hear voices upstairs, and one of them sounds angry.'},{name:'The Black River Taproom',x:13,z:13,line:'Warm lamplight spills from the taproom door. A few dockhands turn to look at you.'}];
 for(const place of landmarks){const marker=new THREE.Mesh(new THREE.BoxGeometry(2.2,2.8,.28),brass);marker.position.set(place.x,1.4,place.z);scene.add(marker);interactables.push({name:place.name,kind:'place',position:new THREE.Vector3(place.x,0,place.z),line:place.line});}
 const clock=new THREE.Clock();
 function resize(){const w=host.clientWidth,h=host.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);}
 const ro=new ResizeObserver(resize);ro.observe(host);resize();
 let worldFrame=0; function frame(){const dt=Math.min(clock.getDelta(),.04);time+=dt;const forward=new THREE.Vector3(Math.sin(yaw),0,-Math.cos(yaw));const side=new THREE.Vector3(Math.cos(yaw),0,Math.sin(yaw));const velocity=forward.multiplyScalar(-moveY).add(side.multiplyScalar(moveX));if(velocity.lengthSq()>.001){velocity.normalize().multiplyScalar(7*dt);vin.position.add(velocity);vin.rotation.y=Math.atan2(velocity.x,velocity.z);legs.forEach((l,i)=>l.rotation.x=Math.sin(time*11+i*Math.PI)*.5);}else legs.forEach(l=>l.rotation.x*=.8);
  const target=vin.position.clone().add(new THREE.Vector3(0,1.4,0));const horiz=Math.cos(pitch)*distance;camera.position.set(target.x+Math.sin(yaw)*horiz,target.y+Math.sin(pitch)*distance+2,target.z+Math.cos(yaw)*horiz);camera.lookAt(target);ash.rotation.y=time*.015;const p=ash.geometry.attributes.position as THREE.BufferAttribute;for(let i=0;i<ashCount;i++){p.array[i*3+1]-=dt*.8;if(p.array[i*3+1]<0)p.array[i*3+1]=36;}p.needsUpdate=true;renderer.render(scene,camera);worldFrame=requestAnimationFrame(frame);}
 worldFrame=requestAnimationFrame(frame);
 return {move:(x,y)=>{moveX=x;moveY=y;},look:(x,y)=>{yaw-=x*.006;pitch=THREE.MathUtils.clamp(pitch+y*.004,-.15,.85);},zoom:(n)=>{distance=THREE.MathUtils.clamp(distance+n,5,25);},interact:()=>{let nearest=interactables[0],best=Infinity;for(const target of interactables){const d=vin.position.distanceTo(target.position);if(d<best){best=d;nearest=target;}}onStatus(best<6?`${nearest.name}: ${nearest.line}`:'The ash settles. Nothing nearby answers.');},dispose:()=>{cancelAnimationFrame(worldFrame);ro.disconnect();renderer.dispose();renderer.domElement.remove();}};
}
export default function App(){
 const host=useRef<HTMLDivElement>(null),engine=useRef<Engine|null>(null),drag=useRef<{x:number;y:number}|null>(null),joy=useRef<HTMLDivElement>(null),keys=useRef(new Set<string>());
 const [status,setStatus]=useState('Luthadel • The Final Empire');const [chapter,setChapter]=useState('A Crew of Thieves');const [menu,setMenu]=useState(false);const [atlas,setAtlas]=useState(false);
 useEffect(()=>{if(!host.current)return;engine.current=createWorld(host.current,setStatus);const down=(e:KeyboardEvent)=>{keys.current.add(e.key.toLowerCase());};const up=(e:KeyboardEvent)=>keys.current.delete(e.key.toLowerCase());const wheel=(e:WheelEvent)=>engine.current?.zoom(e.deltaY>0?1:-1);window.addEventListener('keydown',down);window.addEventListener('keyup',up);host.current.addEventListener('wheel',wheel,{passive:true});let raf=0;const tick=()=>{const k=keys.current;engine.current?.move((k.has('d')||k.has('arrowright')?1:0)-(k.has('a')||k.has('arrowleft')?1:0),(k.has('s')||k.has('arrowdown')?1:0)-(k.has('w')||k.has('arrowup')?1:0));raf=requestAnimationFrame(tick);};tick();return()=>{cancelAnimationFrame(raf);engine.current?.dispose();engine.current=null;window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);};},[]);
 const pointerStart=(e:React.PointerEvent)=>{drag.current={x:e.clientX,y:e.clientY};(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);};
 const pointerMove=(e:React.PointerEvent)=>{if(!drag.current)return;const dx=e.clientX-drag.current.x,dy=e.clientY-drag.current.y;drag.current={x:e.clientX,y:e.clientY};engine.current?.look(dx,dy);};
 const pointerEnd=()=>{drag.current=null;};
 const joyMove=(e:React.PointerEvent)=>{if(!joy.current)return;const r=joy.current.getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2);engine.current?.move(Math.max(-1,Math.min(1,x)),Math.max(-1,Math.min(1,y)));};
 return <main className="game-shell"><div className="world" ref={host} onPointerDown={pointerStart} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd}/><header className="topbar"><div className="brand"><span className="sigil">✦</span><div><b>COSMERE</b><small>THE FINAL EMPIRE</small></div></div><div className="location"><span>SCADRIAL</span><b>LUTHADEL</b></div><div className="header-actions"><button className="atlas-open" onClick={()=>setAtlas(true)}>ATLAS</button><button className="menu-btn" onClick={()=>setMenu(!menu)}>☰</button></div></header>
 <section className="quest"><small>ACTIVE OBJECTIVE</small><b>Find Camon's crew</b><span>Return to the hideout in the eastern quarter.</span></section>
 <div className="compass"><span>N</span><i>◆</i><small>ASHFALL</small></div>
 <div className="bottom-left"><div className="portrait">V</div><div className="vitals"><b>VIN</b><div className="bar health"><i/></div><small>LEVEL 01 · SKAA THIEF</small></div></div>
 <div className="controls"><div className="joystick" ref={joy} onPointerDown={e=>{e.stopPropagation();(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);joyMove(e);}} onPointerMove={e=>{if(e.buttons)joyMove(e);}} onPointerUp={()=>engine.current?.move(0,0)} onPointerCancel={()=>engine.current?.move(0,0)}><span/></div><div className="actions"><button onClick={()=>engine.current?.zoom(-1.5)}>＋</button><button onClick={()=>engine.current?.zoom(1.5)}>−</button><button className="action-main" onClick={()=>engine.current?.interact()}>E</button></div></div>
 <div className="bottom-right"><span>DRAG TO LOOK</span><span>WASD / ARROWS TO MOVE</span></div>
 {menu&&<aside className="menu-panel"><button className="close" onClick={()=>setMenu(false)}>×</button><small>CAMPAIGN JOURNAL</small><h2>The Final Empire</h2><button className="atlas-menu-link" onClick={()=>{setAtlas(true);setMenu(false);}}>OPEN CITY ATLAS · 27 PLACES</button><p>Chapter One</p><button className={chapter==='A Crew of Thieves'?'selected':''} onClick={()=>setChapter('A Crew of Thieves')}>01 · A Crew of Thieves</button><button onClick={()=>setStatus('Chapter locked — complete the opening scene first.')}>02 · The Survivor <em>LOCKED</em></button><button onClick={()=>setStatus('Chapter locked.')}>03 · Lessons in Metal <em>LOCKED</em></button><hr/><p className="note">Original connective scenes and dialogue. Canon events remain intact.</p></aside>}
 {atlas&&<AtlasPanel onClose={()=>setAtlas(false)} onTravel={(place:Place)=>{setStatus(`Destination set: ${place.name} · ${place.district}`);setAtlas(false);}}/>}<div className="toast">{status}</div>
 </main>;
}