import * as THREE from 'three';

export function createVin(): { vin: THREE.Group; legs: THREE.Mesh[] } {
  const vin = new THREE.Group();
  const mat = (color: string, roughness = .82, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness });
  // Small procedural maps give skin and cloth real surface response without external assets.
  const makeTexture = (kind: 'skin'|'cloth') => {
    const canvas=document.createElement('canvas'); canvas.width=256; canvas.height=256;
    const ctx=canvas.getContext('2d')!;
    ctx.fillStyle=kind==='skin'?'#b77e62':'#29252e'; ctx.fillRect(0,0,256,256);
    let seed=kind==='skin'?871:1931;
    const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
    for(let i=0;i<(kind==='skin'?1900:6200);i++){
      const x=rnd()*256,y=rnd()*256,r=kind==='skin'?.35+rnd()*1.1:.25+rnd()*.65;
      const alpha=kind==='skin'?.025+rnd()*.075:.035+rnd()*.12;
      ctx.fillStyle=kind==='skin'?(rnd()>.5?'rgba(75,39,34,'+alpha+')':'rgba(245,190,151,'+alpha+')'):(rnd()>.5?'rgba(125,112,130,'+alpha+')':'rgba(0,0,0,'+alpha+')');
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
    }
    if(kind==='cloth'){
      ctx.strokeStyle='rgba(160,145,160,.12)';ctx.lineWidth=1;
      for(let i=0;i<256;i+=4){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,256);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(256,i);ctx.stroke();}
    }
    const tex=new THREE.CanvasTexture(canvas);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;return tex;
  };
  const skinMap=makeTexture('skin'), clothMap=makeTexture('cloth');
  const skin = new THREE.MeshStandardMaterial({ color: '#ffffff', map: skinMap, bumpMap: skinMap, bumpScale: .025, roughness: .78 });
  const skinShadow = mat('#875944');
  const cloth = new THREE.MeshStandardMaterial({color:'#d4cbd5',map:clothMap,bumpMap:clothMap,bumpScale:.035,roughness:.96});
  const clothMid = new THREE.MeshStandardMaterial({color:'#b8aab9',map:clothMap,bumpMap:clothMap,bumpScale:.045,roughness:1});
  const leather = mat('#382b29');
  const hair = mat('#171318', .94);
  const hairLight = mat('#292129');
  const metal = mat('#76604a', .48, .55);
  const add = <T extends THREE.Object3D>(parent: THREE.Object3D, object: T, x=0, y=0, z=0): T => {
    object.position.set(x,y,z); if (object instanceof THREE.Mesh) { object.castShadow = true; object.receiveShadow = true; } parent.add(object); return object;
  };
  const sphere = (parent: THREE.Object3D, material: THREE.Material, x:number,y:number,z:number,sx:number,sy:number,sz:number) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1,24,18), material);
    m.scale.set(sx,sy,sz); return add(parent,m,x,y,z);
  };
  // Lean, layered silhouette beneath the cloak.
  const pelvis = add(vin,new THREE.Mesh(new THREE.CapsuleGeometry(.29,.27,5,12),leather),0,1.02,0);
  const torso = add(vin,new THREE.Mesh(new THREE.CapsuleGeometry(.34,.72,8,16),cloth),0,1.62,0);
  torso.scale.set(1.05,1, .78);
  const chest = sphere(vin,clothMid,0,1.83,-.015,.34,.29,.29);
  const collar = add(vin,new THREE.Mesh(new THREE.TorusGeometry(.27,.055,8,24),leather),0,2.13,0);
  collar.rotation.x=Math.PI/2;
  // Neck and shaped face.
  add(vin,new THREE.Mesh(new THREE.CylinderGeometry(.105,.13,.25,16),skin),0,2.22,0);
  const face = sphere(vin,skin,0,2.48,0,.255,.34,.235);
  face.scale.set(.255,.34,.235);
  // Jaw and cheek planes.
  sphere(vin,skin,0,2.30,.015,.205,.17,.205);
  sphere(vin,skin, -.17,2.49,.155,.09,.12,.075);
  sphere(vin,skin, .17,2.49,.155,.09,.12,.075);
  // Ears.
  for(const s of [-1,1]){
    sphere(vin,skin,s*.255,2.48,0,.055,.105,.065);
    sphere(vin,skinShadow,s*.277,2.48,.035,.018,.05,.025);
  }
  // Eyes, irises, pupils, eyelids and brows face forward (+Z).
  const eyeWhite = mat('#ded0c2',.42), iris = mat('#5b4939',.38), pupil=mat('#171419',.22), brow=mat('#33252a');
  for(const s of [-1,1]){
    sphere(vin,eyeWhite,s*.103,2.535,.202,.071,.039,.025);
    sphere(vin,iris,s*.103,2.535,.225,.027,.03,.012);
    sphere(vin,pupil,s*.103,2.535,.235,.012,.019,.008);
    sphere(vin,mat('#f5e8d9',.2),s*.094,2.548,.242,.007,.007,.004);
    const browMesh=add(vin,new THREE.Mesh(new THREE.CapsuleGeometry(.018,.105,3,8),brow),s*.105,2.603,.195);
    browMesh.rotation.z=s*.16;
    const lid=add(vin,new THREE.Mesh(new THREE.TorusGeometry(.069,.009,5,20,Math.PI),skinShadow),s*.103,2.536,.214);
    lid.rotation.z=Math.PI;
  }
  // Narrow nose bridge, tip, nostrils and restrained lips.
  const nose=add(vin,new THREE.Mesh(new THREE.ConeGeometry(.052,.17,8),skin),0,2.475,.225);
  nose.rotation.x=Math.PI;
  sphere(vin,skin,0,2.405,.245,.045,.035,.045);
  sphere(vin,skinShadow,-.032,2.397,.24,.018,.012,.015);
  sphere(vin,skinShadow,.032,2.397,.24,.018,.012,.015);
  sphere(vin,mat('#805247'),0,2.345,.207,.073,.018,.018);
  sphere(vin,mat('#a66a5e'),0,2.326,.207,.064,.012,.018);
  // Dark hair cap and swept-back mass.
  sphere(vin,hair,0,2.69,-.025,.285,.23,.26);
  sphere(vin,hair,0,2.60,-.15,.29,.30,.25);
  // Hair locks: tapered, curved tubes framing the face and trailing behind.
  const lockMat=[hair,hairLight,hair];
  for(let i=0;i<23;i++){
    const s=i%2===0?-1:1, row=Math.floor(i/2), x=s*(.055+row*.017);
    const pts=[
      new THREE.Vector3(x,2.82,.02),
      new THREE.Vector3(x+s*.035,2.72,.19),
      new THREE.Vector3(x+s*.045,2.48,.20),
      new THREE.Vector3(x+s*.08,2.24,.12)
    ];
    const curve=new THREE.CatmullRomCurve3(pts);
    const strand=add(vin,new THREE.Mesh(new THREE.TubeGeometry(curve,14,.012+(i%3)*.003,6,false),lockMat[i%3]));
    strand.castShadow=true;
  }
  for(let i=0;i<17;i++){
    const x=(i-8)*.025;
    const curve=new THREE.CatmullRomCurve3([
      new THREE.Vector3(x*.45,2.82,-.12),
      new THREE.Vector3(x,2.78,-.24),
      new THREE.Vector3(x*1.4,2.62,-.34),
      new THREE.Vector3(x*1.7,2.36,-.38)
    ]);
    add(vin,new THREE.Mesh(new THREE.TubeGeometry(curve,16,.014,6,false),lockMat[i%3]));
  }
  // Practical fitted sleeves, forearms, gloves and articulated hands.
  for(const s of [-1,1]){
    const shoulder=add(vin,new THREE.Mesh(new THREE.SphereGeometry(.17,16,12),clothMid),s*.36,1.99,0);
    const upper=add(vin,new THREE.Mesh(new THREE.CapsuleGeometry(.105,.39,5,10),cloth),s*.43,1.72,.015);
    upper.rotation.z=-s*.12;
    const fore=add(vin,new THREE.Mesh(new THREE.CapsuleGeometry(.082,.34,5,10),leather),s*.49,1.36,.04);
    fore.rotation.z=-s*.08;
    add(vin,new THREE.Mesh(new THREE.BoxGeometry(.13,.15,.11),leather),s*.50,1.12,.055);
    for(let f=0;f<4;f++) add(vin,new THREE.Mesh(new THREE.CapsuleGeometry(.012,.075,3,5),skin),s*(.46+f*.024),1.055,.09);
    // Belt, buckle, knife sheath.
    const belt=add(vin,new THREE.Mesh(new THREE.CylinderGeometry(.31,.31,.075,24),leather),0,1.16,0);
    belt.scale.z=.82;
  }
  const buckle=add(vin,new THREE.Mesh(new THREE.BoxGeometry(.10,.09,.025),metal),0,1.16,.27);
  // Trouser legs and tall worn boots, retained as animation handles.
  const legs: THREE.Mesh[]=[];
  for(const s of [-1,1]){
    const thigh=add(vin,new THREE.Mesh(new THREE.CapsuleGeometry(.135,.39,6,10),cloth),s*.16,.76,0);
    const shin=add(vin,new THREE.Mesh(new THREE.CapsuleGeometry(.105,.34,6,10),leather),s*.17,.36,.015);
    const boot=add(vin,new THREE.Mesh(new THREE.BoxGeometry(.19,.13,.34),leather),s*.17,.105,.075);
    boot.rotation.x=-.04;
    const knee=add(vin,new THREE.Mesh(new THREE.SphereGeometry(.12,12,10),clothMid),s*.16,.72,.02);
    legs.push(thigh);
  }
  // Mistcloak shoulder mantle with layered, individually modeled ragged strips.
  const mantle=add(vin,new THREE.Mesh(new THREE.SphereGeometry(1,24,16),clothMid),0,1.98,-.10);
  mantle.scale.set(.52,.23,.39);
  const rng=(n:number)=>{const v=Math.sin(n*127.1+31.7)*43758.5453;return v-Math.floor(v);};
  for(let i=0;i<68;i++){
    const side=i%2===0?-1:1, row=Math.floor(i/2);
    const x=side*(.04+(row%9)*.052);
    const length=1.25+rng(i)*.72;
    const width=.055+rng(i+91)*.035;
    const points=[
      new THREE.Vector3(x*.72,2.02,-.20),
      new THREE.Vector3(x,1.72,-.27),
      new THREE.Vector3(x*1.18,1.18-length*.48,-.34),
      new THREE.Vector3(x*1.28,1.02-length,-.22)
    ];
    const curve=new THREE.CatmullRomCurve3(points);
    const strip=new THREE.Mesh(new THREE.TubeGeometry(curve,12,width*.20,5,false),
      i%5===0?clothMid:cloth);
    add(vin,strip);
    // Broad fabric ribbon following the same fall, with subtle irregular edges.
    const geo=new THREE.BufferGeometry();
    const verts:number[]=[]; const indices:number[]=[];
    for(let j=0;j<=8;j++){
      const t=j/8, p=curve.getPoint(t), tangent=curve.getTangent(t);
      const normal=new THREE.Vector3(1,0,0).cross(tangent).normalize();
      const w=width*(1-.22*t)+Math.sin(t*Math.PI*5+i)*.008;
      verts.push(p.x-normal.x*w,p.y-normal.y*w,p.z-normal.z*w,p.x+normal.x*w,p.y+normal.y*w,p.z+normal.z*w);
      if(j<8){const k=j*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);}
    }
    geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();
    const ribbon=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:i%7===0?'#4a414b':i%3===0?'#302a34':'#1c1920',roughness:1,side:THREE.DoubleSide}));
    add(vin,ribbon);
  }
  // A few heavier outer cloak panels give the silhouette a readable shape.
  for(const s of [-1,1]){
    const panel=add(vin,new THREE.Mesh(new THREE.PlaneGeometry(.72,1.75,5,12),new THREE.MeshStandardMaterial({color:'#211e26',roughness:1,side:THREE.DoubleSide})),s*.37,1.10,-.30);
    panel.rotation.x=-.10;panel.rotation.z=s*.12;
  }
  vin.position.set(-2,0,-4);
  return {vin,legs};
}
