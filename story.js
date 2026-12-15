(()=>{
"use strict";
const $=id=>document.getElementById(id);
const root=$("storyMode"),canvas=$("storyCanvas");
if(!root||!canvas)return;
// Detect touch hardware directly so the movement joystick is not hidden by desktop-mode media queries.
if((navigator.maxTouchPoints||0)>0||("ontouchstart" in window))root.classList.add("story-touch-device");
const chapters=[
 {name:"The Entry",tag:"01 / INVASION",title:"Enter through the mouth",desc:"You are Virus X, a newly imagined virus. Find the glowing passage at the back of the mouth and enter the body.",goal:"Reach the glowing throat passage.",hint:"Move with W A S D or the arrow keys. The camera follows you."},
 {name:"First Contact",tag:"02 / CELL MEMBRANE",title:"Breach the cell membrane",desc:"A nearby cell stands between you and the bloodstream. Reach its membrane and interact to begin a fictional infection.",goal:"Approach the cell and press E to infect its membrane.",hint:"Move close to the large cyan cell, then press E or tap INTERACT."},
 {name:"Hidden Code",tag:"03 / DNA ALTERATION",title:"Rewrite the genetic signal",desc:"Inside the cell, reach the DNA core. Change the fictional genetic signal so the immune system has trouble recognizing you.",goal:"Reach the DNA core and interact.",hint:"The DNA core is the bright double-helix marker in the center."},
 {name:"Take Resources",tag:"04 / CELLULAR RESOURCES",title:"Drain the organelles",desc:"Collect energy from the mitochondria and resources from the vacuoles. These fictional resources help Virus X reproduce.",goal:"Collect 3 organelle energy orbs.",hint:"Find the three glowing resource orbs and press E near each one."},
 {name:"A Ride Through Blood",tag:"05 / RED BLOOD CELL",title:"Travel with a red blood cell",desc:"A red blood cell becomes your transport through the bloodstream. Find it and board to move toward new cells.",goal:"Find the red blood cell and press E to board.",hint:"Look for the large red disc drifting through the vessel."},
 {name:"Outbreak",tag:"06 / REPLICATION",title:"Spread through the body",desc:"You have reached the bloodstream. Infect five target cells while avoiding the roaming antibody sentinels. This is a fictional game simulation.",goal:"Infect 5 target cells. Avoid antibody sentinels.",hint:"Move close to a target cell and press E. Antibodies drain your stability on contact."}
];
let THREE,renderer,scene,camera,clock,player,playerGlow,targets=[],orbs=[],antibodies=[],rbc,stage=0,energy=0,infected=0,stability=100,done=false,started=false,keys={},yaw=0,pitch=0,lastTime=0,frame=0,toastTimer=0,fpsFrames=0,fpsLast=0,baseObjects=new Set(),touchLook=null,moveStick={x:0,y:0},stickPointer=null;
const saveKey="virusX_story_progress_v1";
const startButton=$("startStory");
if(startButton){startButton.type="button";startButton.addEventListener("click",e=>{e.preventDefault();show()},{capture:true});}
try{const saved=JSON.parse(localStorage.getItem(saveKey)||"{}");stage=Math.min(5,Math.max(0,saved.stage||0));}catch(e){}
function show(){root.classList.remove("hidden");root.setAttribute("aria-hidden","false");document.body.classList.add("story-open");if((navigator.maxTouchPoints||0)>0||("ontouchstart" in window)){root.classList.add("story-touch-device");const stick=$("storyJoystick"),ring=stick?.querySelector(".story-joystick-ring"),knob=$("storyJoystickKnob");if(stick){Object.assign(stick.style,{display:"block",visibility:"visible",position:"absolute",zIndex:"999",pointerEvents:"auto",touchAction:"none"});if(ring)Object.assign(ring.style,{display:"grid",visibility:"visible",border:"2px solid rgba(140,232,255,.9)",borderRadius:"50%",background:"radial-gradient(circle,rgba(24,59,85,.9),rgba(11,28,45,.95))",placeItems:"center"});if(knob)Object.assign(knob.style,{display:"block",visibility:"visible",width:"54px",height:"54px",border:"2px solid #d4faff",borderRadius:"50%",background:"linear-gradient(145deg,#64dfff,#23618d)",pointerEvents:"none"});applyMobileLayout();}}if(!started)boot();else{resize();if(renderer)renderer.setAnimationLoop(loop)}updateHUD()}
window.startVirusXStory=show;
const keybindStorageKey="virusX_story_interact_key_v1";
const sensitivityStorageKey="virusX_story_look_sensitivity_v1";
let interactKey="KeyE",lookSensitivity=1,keybindCaptureActive=false;
try{const savedKey=localStorage.getItem(keybindStorageKey);if(savedKey)interactKey=savedKey;const savedSensitivity=Number(localStorage.getItem(sensitivityStorageKey));if(Number.isFinite(savedSensitivity)&&savedSensitivity>=.5&&savedSensitivity<=3)lookSensitivity=savedSensitivity;}catch(e){}
function keyLabel(code){const names={Space:"Space",Enter:"Enter",ShiftLeft:"Left Shift",ShiftRight:"Right Shift",ControlLeft:"Left Ctrl",ControlRight:"Right Ctrl",AltLeft:"Left Alt",AltRight:"Right Alt"};if(names[code])return names[code];if(/^Key[A-Z]$/.test(code))return code.slice(3);if(/^Digit[0-9]$/.test(code))return code.slice(5);return code.replace(/^Numpad/,"Num ");}
function refreshKeybind(){const el=$("storyKeybindValue");if(el)el.textContent=keyLabel(interactKey);const capture=$("storyKeybindCapture");if(capture)capture.textContent=keybindCaptureActive?"Press a key…":"Change key";}
function saveLookSensitivity(){try{localStorage.setItem(sensitivityStorageKey,String(lookSensitivity))}catch(e){}$("storySensitivity").value=String(Math.round(lookSensitivity*100));$("storySensitivityValue").textContent=lookSensitivity.toFixed(1)+"×";}
$("storyKeybindOpen").addEventListener("click",()=>{$("storyKeybindPanel").classList.remove("hidden");$("storySensitivityPanel").classList.add("hidden");refreshKeybind()});
$("storyKeybindClose").addEventListener("click",()=>{$("storyKeybindPanel").classList.add("hidden");keybindCaptureActive=false;refreshKeybind()});
$("storyKeybindCapture").addEventListener("click",()=>{keybindCaptureActive=true;refreshKeybind();$("storyKeybindHint").textContent="Press any key except WASD, arrows, or Escape."});
$("storyKeybindReset").addEventListener("click",()=>{interactKey="KeyE";try{localStorage.removeItem(keybindStorageKey)}catch(e){}keybindCaptureActive=false;refreshKeybind();$("storyKeybindHint").textContent="Press a key to assign it. WASD and arrow keys are reserved for movement."});
$("storySensitivityOpen").addEventListener("click",()=>{$("storySensitivityPanel").classList.remove("hidden");$("storyKeybindPanel").classList.add("hidden");saveLookSensitivity()});
$("storySensitivityClose").addEventListener("click",()=>$("storySensitivityPanel").classList.add("hidden"));
$("storySensitivity").addEventListener("input",e=>{lookSensitivity=Number(e.target.value)/100;$("storySensitivityValue").textContent=lookSensitivity.toFixed(1)+"×";try{localStorage.setItem(sensitivityStorageKey,String(lookSensitivity))}catch(e){}});
$("storySensitivityReset").addEventListener("click",()=>{lookSensitivity=1;saveLookSensitivity()});
refreshKeybind();saveLookSensitivity();
 const layoutKey="virusX_story_mobile_layout_v1";
const layoutDefaults={joystick:{x:12,y:82,size:100,opacity:90},interact:{x:87,y:86,size:100,opacity:95}};
let mobileLayout=JSON.parse(JSON.stringify(layoutDefaults));
try{const saved=JSON.parse(localStorage.getItem(layoutKey)||"null");if(saved)for(const key of ["joystick","interact"])if(saved[key])mobileLayout[key]={...layoutDefaults[key],...saved[key]};}catch(e){}
function applyMobileLayout(){
 for(const [key,id] of [["joystick","storyJoystick"],["interact","storyInteract"]]){
  const el=$(id),v=mobileLayout[key];if(!el)continue;
  el.style.position="absolute";el.style.left=v.x+"%";el.style.top=v.y+"%";el.style.right="auto";el.style.bottom="auto";
  el.style.transform="translate(-50%,-50%) scale("+Math.max(.6,Math.min(1.6,v.size/100))+")";
  el.style.transformOrigin="center center";el.style.opacity=String(v.opacity/100);el.style.zIndex="999";el.style.visibility="visible";
  if(key==="joystick"){el.style.width="132px";el.style.height="132px";el.style.aspectRatio="1 / 1";el.style.flex="0 0 132px";el.style.borderRadius="50%";el.style.boxSizing="border-box";}
 }
}
function saveMobileLayout(){try{localStorage.setItem(layoutKey,JSON.stringify(mobileLayout))}catch(e){}applyMobileLayout()}
function refreshLayoutEditor(){
 const key=$("storyLayoutTarget").value,v=mobileLayout[key];
 for(const [id,value,label] of [["storyLayoutSize",v.size,"storyLayoutSizeValue"],["storyLayoutOpacity",v.opacity,"storyLayoutOpacityValue"],["storyLayoutX",v.x,"storyLayoutXValue"],["storyLayoutY",v.y,"storyLayoutYValue"]]){
  $(id).value=String(value);$(label).textContent=value+"%";
 }
}
const layoutEditor=$("storyLayoutEditor");
$("storyLayoutOpen").addEventListener("click",()=>{layoutEditor.classList.remove("hidden");refreshLayoutEditor()});
function closeLayoutEditor(){layoutEditor.classList.add("hidden")}
$("storyLayoutClose").addEventListener("click",closeLayoutEditor);$("storyLayoutDone").addEventListener("click",closeLayoutEditor);
$("storyLayoutTarget").addEventListener("change",refreshLayoutEditor);
for(const [id,field] of [["storyLayoutSize","size"],["storyLayoutOpacity","opacity"],["storyLayoutX","x"],["storyLayoutY","y"]]){
 $(id).addEventListener("input",e=>{const key=$("storyLayoutTarget").value;mobileLayout[key][field]=Number(e.target.value);$(id==="storyLayoutSize"?"storyLayoutSizeValue":id==="storyLayoutOpacity"?"storyLayoutOpacityValue":id==="storyLayoutX"?"storyLayoutXValue":"storyLayoutYValue").textContent=e.target.value+"%";saveMobileLayout()});
}
$("storyLayoutReset").addEventListener("click",()=>{mobileLayout=JSON.parse(JSON.stringify(layoutDefaults));try{localStorage.removeItem(layoutKey)}catch(e){}refreshLayoutEditor();applyMobileLayout()});
function hide(){root.classList.add("hidden");root.setAttribute("aria-hidden","true");document.body.classList.remove("story-open");if(renderer)renderer.setAnimationLoop(null);keys={}}
function msg(s){$("storyToast").textContent=s;$("storyToast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("storyToast").classList.remove("show"),2200)}
function updateHealthHUD(){
 const value=Math.max(0,Math.min(100,stability));
 const bar=$("storyHealthFill"),label=$("storyHealthValue");
 if(bar)bar.style.width=value+"%";
 if(label)label.textContent=Math.round(value)+"%";
 const health=$("storyHealth");if(health)health.classList.toggle("low",value<=30);
}
function updateHUD(){
 const c=chapters[stage];$("storyChapter").textContent=c.tag;$("storyHudChapter").textContent=c.tag;updateHealthHUD();$("storyTitle").textContent=c.title;$("storyDesc").textContent=c.desc;$("storyGoal").textContent=c.goal;$("storyHint").textContent=c.hint;
 $("storyProgress").style.width=((stage)/6*100)+"%";$("storyEnergy").textContent=energy;updateHealthHUD();$("storyInfected").textContent=infected;$("storyStability").textContent=Math.max(0,Math.round(stability))+"%";
 $("storyChapterCount").textContent=(stage+1)+" / 6";
}
function boot(){
 if(typeof window.THREE==="undefined"){msg("3D engine could not load. Check your internet connection and refresh.");return}
 THREE=window.THREE;started=true;
 try{
 renderer=new THREE.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:"high-performance"});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1));renderer.setSize(canvas.clientWidth||900,canvas.clientHeight||560,false);renderer.shadowMap.enabled=false;
 scene=new THREE.Scene();scene.background=new THREE.Color(0x07111c);scene.fog=new THREE.FogExp2(0x07111c,.026);
 camera=new THREE.PerspectiveCamera(62,1,.1,180);camera.position.set(0,7,13);
 clock=new THREE.Clock();
 scene.add(new THREE.HemisphereLight(0x9bdcff,0x120d28,2.0));
 const key=new THREE.DirectionalLight(0xc5f4ff,2.3);key.position.set(-7,13,8);key.castShadow=false;scene.add(key);
 const purple=new THREE.PointLight(0x9b55ff,36,35);purple.position.set(4,5,-4);scene.add(purple);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(90,90),new THREE.MeshStandardMaterial({color:0x102b3a,roughness:.9,metalness:.05}));floor.rotation.x=-Math.PI/2;floor.position.y=-2.2;floor.receiveShadow=true;scene.add(floor);
 for(let i=0;i<24;i++){const g=new THREE.SphereGeometry(.08+Math.random()*.17,6,5),m=new THREE.MeshStandardMaterial({color:[0x1b6375,0x3b2c77,0x176b65][i%3],emissive:0x071b31,roughness:.65});const p=new THREE.Mesh(g,m);p.position.set((Math.random()-.5)*42,Math.random()*12-1,(Math.random()-.5)*55);scene.add(p)}
 makePlayer();baseObjects=new Set(scene.children);buildStage();resize();renderer.setAnimationLoop(loop);updateHUD();
 }catch(e){console.error(e);msg("Could not start the 3D scene on this device.");}
}
function makeVirus(){
 const group=new THREE.Group();
 const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.62,2),new THREE.MeshPhongMaterial({color:0x7836b8,emissive:0x35105d,emissiveIntensity:.7,shininess:42}));group.add(core);
 const shell=new THREE.Mesh(new THREE.IcosahedronGeometry(.76,1),new THREE.MeshBasicMaterial({color:0xc18aff,wireframe:true,transparent:true,opacity:.22}));group.add(shell);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.88,.035,6,24),new THREE.MeshBasicMaterial({color:0xd8a6ff}));ring.rotation.x=Math.PI/2;group.add(ring);
 for(let i=0;i<12;i++){const a=i*Math.PI*2/12,dir=new THREE.Vector3(Math.cos(a),Math.sin(a),.15*Math.sin(a*2)).normalize();const spike=new THREE.Mesh(new THREE.ConeGeometry(.13,.42,5),new THREE.MeshPhongMaterial({color:0xb978e8,emissive:0x35105d,shininess:30}));spike.position.copy(dir.clone().multiplyScalar(.78));spike.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);group.add(spike);const tip=new THREE.Mesh(new THREE.SphereGeometry(.075,6,5),new THREE.MeshBasicMaterial({color:0xf0d6ff}));tip.position.copy(dir.clone().multiplyScalar(1.0));group.add(tip)}
 return group;
}
function makePlayer(){player=makeVirus();player.position.set(0,0,10);scene.add(player);playerGlow=new THREE.PointLight(0xa45cff,4,8);player.add(playerGlow)}
function makeCell(pos,color=0x1c8192,size=2.3){
 const group=new THREE.Group();
 const shell=new THREE.Mesh(new THREE.IcosahedronGeometry(size,2),new THREE.MeshPhongMaterial({color,transparent:true,opacity:.24,shininess:65,side:THREE.DoubleSide,depthWrite:false}));group.add(shell);
 const membrane=new THREE.Mesh(new THREE.IcosahedronGeometry(size*.96,1),new THREE.MeshBasicMaterial({color:0x70e8e2,wireframe:true,transparent:true,opacity:.16}));group.add(membrane);
 const nucleus=new THREE.Mesh(new THREE.IcosahedronGeometry(size*.34,2),new THREE.MeshPhongMaterial({color:0x354b9d,emissive:0x14265e,shininess:55}));nucleus.position.set(.2,.1,0);group.add(nucleus);
 for(let i=0;i<5;i++){const mito=new THREE.Mesh(new THREE.CapsuleGeometry(.11,.42,2,5),new THREE.MeshPhongMaterial({color:0xe69a55,emissive:0x572711,shininess:22}));mito.position.set(Math.cos(i*1.25)*size*.67,Math.sin(i*1.25)*size*.58,.1);mito.rotation.z=i*.8;group.add(mito)}
 group.position.copy(pos);scene.add(group);return group;
}
function marker(pos,color=0x62e2dc,scale=.6){const g=new THREE.Group();const ball=new THREE.Mesh(new THREE.IcosahedronGeometry(scale,1),new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:1.5,roughness:.2}));g.add(ball);const halo=new THREE.Mesh(new THREE.TorusGeometry(scale*1.45,.035,8,32),new THREE.MeshBasicMaterial({color}));halo.rotation.x=Math.PI/2;g.add(halo);g.position.copy(pos);scene.add(g);return g}
function makeAntibody(pos){const g=new THREE.Group(),mat=new THREE.MeshPhongMaterial({color:0xe7f4ff,emissive:0x263d5b,shininess:70});
 const stem=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.82,2,5),mat);stem.position.y=-.18;g.add(stem);
 for(const s of [-1,1]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.66,2,5),mat);arm.position.set(s*.34,.42,0);arm.rotation.z=s*.58;g.add(arm);const tip=new THREE.Mesh(new THREE.SphereGeometry(.17,6,5),new THREE.MeshBasicMaterial({color:0x9de9ff}));tip.position.set(s*.62,.76,0);g.add(tip)}
 const core=new THREE.Mesh(new THREE.SphereGeometry(.2,7,6),new THREE.MeshBasicMaterial({color:0x7dc9ff}));core.position.y=-.66;g.add(core);g.position.copy(pos);scene.add(g);return g;}
function clearStage(){scene.children.slice().forEach(o=>{if(!baseObjects.has(o))scene.remove(o)});targets=[];orbs=[];antibodies=[];rbc=null}
function applyStageEnvironment(){
 const palettes=[
  {bg:0x2a101e,fog:0x4b1e35,floor:0x57283a,light:0xffb1a1,accent:0xff6f91},
  {bg:0x071d27,fog:0x123b45,floor:0x103b43,light:0x8df5e4,accent:0x48c9bd},
  {bg:0x10122f,fog:0x25245b,floor:0x191d49,light:0x9baaff,accent:0x8e91ff},
  {bg:0x17241c,fog:0x304d32,floor:0x263d2a,light:0xb7ed9b,accent:0x9bdc75},
  {bg:0x260d19,fog:0x4b1727,floor:0x351522,light:0xff8c9c,accent:0xff526f},
  {bg:0x071b2a,fog:0x12384c,floor:0x0d2b3b,light:0x78d9ed,accent:0x45c7e8}
 ];
 const p=palettes[stage];scene.background.setHex(p.bg);scene.fog.color.setHex(p.fog);
 const floor=scene.children.find(o=>o.geometry&&o.geometry.type==="PlaneGeometry"&&o.geometry.parameters.width===90);
 if(floor)floor.material.color.setHex(p.floor);
 scene.children.filter(o=>o.isLight&&o.type==="DirectionalLight").forEach(o=>o.color.setHex(p.light));
 // Sparse silhouettes and drifting vesicles create a distinct sense of place without expensive textures.
 const rng=(n)=>{const x=Math.sin((stage+3)*127.1+n*311.7)*43758.5453;return x-Math.floor(x)};
 for(let i=0;i<15;i++){
  const x=(rng(i+1)-.5)*42,z=-3-rng(i+29)*38,y=-1+rng(i+53)*8;
  const geo=stage===4?new THREE.SphereGeometry(.32+rng(i+71)*.18,7,5):new THREE.IcosahedronGeometry(.55+rng(i+71)*.55,1);
  const mat=new THREE.MeshPhongMaterial({color:p.accent,emissive:p.accent,emissiveIntensity:.08,transparent:true,opacity:.12,wireframe:stage===2});
  const prop=new THREE.Mesh(geo,mat);prop.position.set(x,y,z);scene.add(prop);
 }
 if(stage===0||stage===4||stage===5){
  const tube=new THREE.Mesh(new THREE.CylinderGeometry(13,13,48,16,1,true),new THREE.MeshPhongMaterial({color:p.accent,transparent:true,opacity:.055,side:THREE.DoubleSide,depthWrite:false}));
  tube.rotation.x=Math.PI/2;tube.position.set(0,0,-13);scene.add(tube);
 }
}
function buildStage(){
 clearStage();player.position.set(0,0,10);stability=100;done=false;applyStageEnvironment();
 if(stage===0){for(let i=0;i<7;i++){const c=new THREE.Mesh(new THREE.SphereGeometry(2.4,12,10),new THREE.MeshStandardMaterial({color:0x873c64,roughness:.5,emissive:0x3b112e,emissiveIntensity:.45}));c.position.set(Math.sin(i*.7)*3,-.1,-i*3);scene.add(c);targets.push(c)}targets.push(marker(new THREE.Vector3(0,0,-15),0x63f2d8,1.0))}
 if(stage===1){targets.push(makeCell(new THREE.Vector3(0,0,-3),0x168a9a,3.1));targets.push(marker(new THREE.Vector3(0,0,-3),0x68f1e0,.8))}
 if(stage===2){const nucleus=new THREE.Mesh(new THREE.SphereGeometry(2.7,16,12),new THREE.MeshPhysicalMaterial({color:0x293f9c,emissive:0x162a8a,emissiveIntensity:.7,transparent:true,opacity:.65}));nucleus.position.set(0,0,-4);scene.add(nucleus);targets.push(nucleus);for(let i=0;i<8;i++){const helix=new THREE.Mesh(new THREE.TorusGeometry(1.2,.07,8,40),new THREE.MeshBasicMaterial({color:i%2?0x55e8ff:0xd56bff}));helix.position.set(Math.sin(i*.65)*.7,Math.cos(i*.65)*.7,-4);helix.rotation.set(i*.4,i*.5,0);scene.add(helix);targets.push(helix)}targets.push(marker(new THREE.Vector3(0,0,-4),0xd56bff,.7))}
 if(stage===3){for(let i=0;i<3;i++){const p=new THREE.Vector3((i-1)*5,0,-4-Math.sin(i)*3);orbs.push(marker(p,i===1?0x65e8ff:0xffa24b,.72))}} // Chapter 4 contains only the three resource orbs; no background cells.
 if(stage===4){rbc=new THREE.Group();const disc=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,.34,24),new THREE.MeshPhongMaterial({color:0xc93650,shininess:38}));disc.rotation.x=Math.PI/2;rbc.add(disc);const dimple=new THREE.Mesh(new THREE.SphereGeometry(1.35,12,8),new THREE.MeshPhongMaterial({color:0x7d203d,shininess:24}));dimple.scale.set(1,.12,.72);dimple.position.z=.22;rbc.add(dimple);const rim=new THREE.Mesh(new THREE.TorusGeometry(1.72,.16,5,24),new THREE.MeshBasicMaterial({color:0xf06a78,transparent:true,opacity:.48}));rbc.add(rim);rbc.position.set(0,0,-7);scene.add(rbc);targets.push(rbc);for(let i=0;i<9;i++)makeCell(new THREE.Vector3((Math.random()-.5)*24,-.5,-14-i*3),0x226a81,1.3)}
 if(stage===5){for(let i=0;i<8;i++){const x=(i%4-1.5)*5,z=-5-Math.floor(i/4)*9;targets.push(makeCell(new THREE.Vector3(x,-.3,z),0x278a91,1.45))}}
 // Antibodies patrol every chapter and actively hunt the player. The final chapter is more dangerous.
 const hunterCount=stage===5?3:(stage>=2?2:1);for(let i=0;i<hunterCount;i++){const side=i%2===0?-1:1;antibodies.push(makeAntibody(new THREE.Vector3(side*(9+Math.random()*4),1,-8-i*6)))}
 updateHUD();msg("Chapter "+(stage+1)+": "+chapters[stage].name);
}
function nextStage(){if(stage<5){stage++;try{localStorage.setItem(saveKey,JSON.stringify({stage}))}catch(e){}buildStage()}else{stage=5;done=true;antibodies.forEach(a=>scene.remove(a));antibodies=[];$("storyGoal").textContent="Campaign complete — you have created the Virus X outbreak.";msg("STORY COMPLETE — You spread Virus X through the body.");$("storyNext").textContent="Play again";$("storyNext").classList.remove("hidden");try{localStorage.removeItem(saveKey)}catch(e){}}}
function interact(){
 if(done){stage=0;energy=0;infected=0;$("storyNext").classList.add("hidden");buildStage();return}
 const p=player.position;
 if(stage===0){if(p.z< -12){nextStage();return}}
 if(stage===1||stage===2||stage===4){const t=targets[targets.length-1];if(t&&p.distanceTo(t.position)<5){if(stage===1)msg("Membrane breached. Fictional infection established.");if(stage===2)msg("Genetic signal altered. Your signature is harder to recognize.");if(stage===4)msg("You boarded the red blood cell. It carries you through the vessel.");nextStage();return}}
 if(stage===3){const idx=orbs.findIndex(o=>p.distanceTo(o.position)<2.7);if(idx>=0){scene.remove(orbs[idx]);orbs.splice(idx,1);energy++;$("storyEnergy").textContent=energy;if(energy>=3)nextStage();else msg("Resource collected: "+energy+"/3");return}}
 if(stage===5){const t=targets.find(o=>p.distanceTo(o.position)<3.2);if(t){scene.remove(t);targets=targets.filter(x=>x!==t);infected++;$("storyInfected").textContent=infected;if(infected>=5)nextStage();else msg("Cell infected: "+infected+"/5");return}}
 msg("Move closer to the highlighted target.");
}
function move(dt){
 if(done)return;
 const forward=new THREE.Vector3(Math.sin(yaw),0,-Math.cos(yaw)),right=new THREE.Vector3(Math.cos(yaw),0,Math.sin(yaw));const dir=new THREE.Vector3();
 if(keys.KeyW||keys.ArrowUp)dir.add(forward);if(keys.KeyS||keys.ArrowDown)dir.sub(forward);if(keys.KeyD||keys.ArrowRight)dir.add(right);if(keys.KeyA||keys.ArrowLeft)dir.sub(right);
 dir.addScaledVector(forward,moveStick.y);dir.addScaledVector(right,moveStick.x);
 if(dir.lengthSq()>1)dir.normalize();if(dir.lengthSq()>0.0001){player.position.addScaledVector(dir,dt*7.5);player.rotation.y=Math.atan2(dir.x,dir.z)}
 player.position.x=THREE.MathUtils.clamp(player.position.x,-19,19);player.position.z=THREE.MathUtils.clamp(player.position.z,-25,14);player.position.y=0;
 let caught=false;
 antibodies.forEach((a,i)=>{
   const dx=player.position.x-a.position.x,dz=player.position.z-a.position.z;
   const distance=Math.hypot(dx,dz);
   // They only pursue while the player is nearby; beyond this range they lose the trail.
   if(distance<16&&distance>0.001){
     const speed=stage===5?2.7:3.2;
     a.position.x+=(dx/distance)*speed*dt;
     a.position.z+=(dz/distance)*speed*dt;
   }else if(distance>=16){
     // Slow patrol while searching, instead of homing in from anywhere on the map.
     a.position.x+=Math.sin(performance.now()*.00045+i*2)*dt*.55;
   }
   a.position.y=1+Math.sin(performance.now()*.004+a.position.x)*.18;
   a.lookAt(player.position.x,1,player.position.z);
   if(distance<1.65){stability-=dt*18;if(stability<=0)caught=true}
 });
 if(caught){
   stage=0;energy=0;infected=0;stability=100;done=false;
   try{localStorage.removeItem(saveKey)}catch(e){}
   if($("storyNext"))$("storyNext").classList.add("hidden");
   buildStage();
   msg("YOU DIED — An antibody caught you. The entire campaign has restarted from Chapter 1.");
 }
}
function loop(){
 if(!renderer||root.classList.contains("hidden"))return;
 const dt=Math.min(clock.getDelta(),.04);move(dt);
 camera.position.set(player.position.x,player.position.y+1.05,player.position.z);const forward=new THREE.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));camera.lookAt(camera.position.clone().add(forward));
 scene.children.forEach(o=>{if(o.userData.float)o.position.y=Math.sin(performance.now()*.001+o.position.x)*.4});
 if(stage===4&&rbc){rbc.position.x=Math.sin(performance.now()*.0005)*2;rbc.position.z=-7+Math.sin(performance.now()*.0003)*2}
 player.rotation.z=0;
 renderer.render(scene,camera);frame++;fpsFrames++;const now=performance.now();if(now-fpsLast>=500){const fps=Math.round(fpsFrames*1000/(now-fpsLast));const fpsEl=$("storyFps");if(fpsEl)fpsEl.textContent=String(fps);fpsFrames=0;fpsLast=now}if(frame%3===0){$("storyStability").textContent=Math.max(0,Math.round(stability))+"%";updateHealthHUD()}
}
function resize(){if(!renderer||!camera)return;const w=Math.max(320,canvas.clientWidth),h=Math.max(240,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
window.addEventListener("resize",resize);
document.addEventListener("keydown",e=>{if(root.classList.contains("hidden"))return;if(keybindCaptureActive){e.preventDefault();e.stopPropagation();if(e.code==="Escape"){keybindCaptureActive=false;refreshKeybind();$("storyKeybindHint").textContent="Key assignment cancelled." ;return}if(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)){$("storyKeybindHint").textContent="That key is reserved for movement. Choose another key.";return}interactKey=e.code;try{localStorage.setItem(keybindStorageKey,interactKey)}catch(_){}keybindCaptureActive=false;refreshKeybind();$("storyKeybindHint").textContent="Interact is now bound to "+keyLabel(interactKey)+".";return}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)||e.code===interactKey)e.preventDefault();keys[e.code]=true;if(e.code===interactKey||e.code==="Space")interact()});
document.addEventListener("keyup",e=>{keys[e.code]=false});
canvas.addEventListener("click",()=>{if(document.pointerLockElement!==canvas&&!root.classList.contains("hidden")&&matchMedia("(hover:hover) and (pointer:fine)").matches)canvas.requestPointerLock?.()});document.addEventListener("mousemove",e=>{if(document.pointerLockElement!==canvas)return;yaw+=e.movementX*.0022*lookSensitivity;pitch=THREE.MathUtils.clamp(pitch-e.movementY*.0022*lookSensitivity,-1.25,1.25)});canvas.addEventListener("pointerdown",e=>{if(e.pointerType==="touch"){touchLook={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture?.(e.pointerId)}});canvas.addEventListener("pointermove",e=>{if(!touchLook||e.pointerId!==touchLook.id)return;const dx=e.clientX-touchLook.x,dy=e.clientY-touchLook.y;yaw+=dx*.006*lookSensitivity;pitch=THREE.MathUtils.clamp(pitch-dy*.006*lookSensitivity,-1.25,1.25);touchLook.x=e.clientX;touchLook.y=e.clientY});const endTouchLook=e=>{if(touchLook&&e.pointerId===touchLook.id)touchLook=null};canvas.addEventListener("pointerup",endTouchLook);canvas.addEventListener("pointercancel",endTouchLook);
let touchInteractActive=false,lastTouchInteract=0;
const interactButton=$("storyInteract");
interactButton.style.touchAction="none";
interactButton.addEventListener("pointerdown",e=>{
 if(e.pointerType!=="touch")return;
 e.preventDefault();e.stopPropagation();
 if(touchInteractActive)return;
 touchInteractActive=true;lastTouchInteract=Date.now();
 try{interactButton.setPointerCapture(e.pointerId)}catch(_){}
 interact();
});
const releaseInteract=e=>{if(e.pointerType==="touch")touchInteractActive=false};
interactButton.addEventListener("pointerup",releaseInteract);
interactButton.addEventListener("pointercancel",releaseInteract);
interactButton.addEventListener("lostpointercapture",()=>{touchInteractActive=false});
interactButton.addEventListener("click",e=>{
 if(Date.now()-lastTouchInteract<800){e.preventDefault();e.stopPropagation();return}
 interact();
});$("storyFullscreen").addEventListener("click",async()=>{try{if(document.fullscreenElement!==root)await root.requestFullscreen();else await document.exitFullscreen();resize();}catch(e){msg("Fullscreen is unavailable in this browser.")}});document.addEventListener("fullscreenchange",()=>{resize();const b=$("storyFullscreen");if(b)b.textContent=document.fullscreenElement===root?"⤢ Exit game fullscreen":"⛶ Fullscreen game";});
$("storyExit").addEventListener("click",hide);
$("storyNext").addEventListener("click",()=>{if(done){stage=0;energy=0;infected=0;done=false;buildStage()}else msg("Complete the current objective to unlock the next chapter.")});
$("storyResetTop").addEventListener("click",()=>$("storyReset").click());
$("storyReset").addEventListener("click",()=>{if(confirm("Restart the Virus X story from Chapter 1?")){stage=0;energy=0;infected=0;done=false;try{localStorage.removeItem(saveKey)}catch(e){}buildStage()}});
document.querySelectorAll("[data-story-key]").forEach(b=>{const code=b.dataset.storyKey;b.addEventListener("pointerdown",e=>{e.preventDefault();keys[code]=true});["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,()=>keys[code]=false))});
const joystick=$("storyJoystick"),joystickKnob=$("storyJoystickKnob");
if(joystick&&joystickKnob){
 const updateStick=e=>{const r=joystick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,max=Math.max(1,r.width*.34),len=Math.hypot(dx,dy),scale=len>max?max/len:1;moveStick.x=THREE.MathUtils.clamp(dx*scale/max,-1,1);moveStick.y=THREE.MathUtils.clamp(-dy*scale/max,-1,1);joystickKnob.style.transform="translate("+dx*scale+"px,"+dy*scale+"px)";};
 const releaseStick=e=>{if(stickPointer!==e.pointerId)return;stickPointer=null;moveStick.x=0;moveStick.y=0;joystickKnob.style.transform="translate(0px,0px)";};
 joystick.addEventListener("pointerdown",e=>{e.preventDefault();if(stickPointer!==null)return;stickPointer=e.pointerId;joystick.setPointerCapture?.(e.pointerId);updateStick(e)});
 joystick.addEventListener("pointermove",e=>{if(stickPointer===e.pointerId){e.preventDefault();updateStick(e)}});
 joystick.addEventListener("pointerup",releaseStick);joystick.addEventListener("pointercancel",releaseStick);joystick.addEventListener("lostpointercapture",releaseStick);
}

})();
