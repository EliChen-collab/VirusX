(()=>{
"use strict";
const $=id=>document.getElementById(id);
const root=$("storyMode"),canvas=$("storyCanvas");
if(!root||!canvas)return;
// Detect touch hardware directly so the movement joystick is not hidden by desktop-mode media queries.
if((navigator.maxTouchPoints||0)>0||("ontouchstart" in window))root.classList.add("story-touch-device");
const chapters=[
 {name:"The Entry",tag:"01 / EXPOSURE",title:"Survive the mouth's first defenses",desc:"Virus X enters through the mouth. Cross saliva and mucus, avoid the cilia that sweep trapped particles away, and reach the throat.",goal:"Pass the mucus barrier, then reach the throat.",hint:"Mucus traps many microbes; ciliated epithelial cells move it toward the throat. Find the marked passage."},
 {name:"First Contact",tag:"02 / CELL MEMBRANE",title:"Find a matching membrane receptor",desc:"A virus does not infect a membrane as if it were a cell. Its surface proteins bind a compatible receptor, then the cell may take it in by endocytosis or membrane fusion.",goal:"Identify a receptor, then attach to the cell membrane.",hint:"First approach the receptor marker, then the membrane entry point. Not every cell has a receptor Virus X can use."},
 {name:"Hidden Code",tag:"03 / GENETIC HIJACK",title:"Deliver the viral genome",desc:"Reach the cytoplasm and then the nucleus. Virus X carries genetic instructions; some real viruses enter the nucleus, while others copy their genomes elsewhere. It does not simply rewrite all host DNA.",goal:"Cross the cytoplasm and reach the nucleus.",hint:"The nucleus stores most human-cell DNA. Viral instructions can redirect cell activity without necessarily changing the host DNA sequence."},
 {name:"Cell Factory",tag:"04 / ORGANELLES",title:"Hijack the cell's machinery",desc:"Explore the cytoplasm, mitochondria, vacuoles or vesicles and ribosomes. Virus X redirects host resources, copies its genome and assembles new particles using host machinery.",goal:"Collect five science targets and observe new virus assembly.",hint:"Mitochondria make much of the cell's ATP; ribosomes build proteins; vesicles transport or digest material. Viruses depend on host machinery."},
 {name:"A Ride Through Blood",tag:"05 / SPECIALIZED CELLS",title:"Ride the red blood cell",desc:"Virus X tries to request resources from the blood and hitch a ride on a red blood cell. Red blood cells carry oxygen, but mature human red blood cells lack a nucleus, mitochondria and ribosomes, so they cannot serve as a normal virus-replication factory. The ride is fictional.",goal:"Study a platelet, then board the red blood cell.",hint:"Look for the red biconcave disc. Platelets help clotting; white blood cells detect and attack threats."},
 {name:"Outbreak",tag:"06 / TISSUE SPREAD",title:"Infect different specialized cells",desc:"Virus X reaches tissues and attempts to infect cells with compatible entry receptors. Encounter ciliated airway cells, neurons, muscle cells and immune cells while killer T cells and antibodies respond.",goal:"Infect five target cells while avoiding immune defenses.",hint:"Different cell types have different jobs and adaptations. Infection is not automatic: receptor compatibility and immune defenses matter."},
 {name:"The Final Battle",tag:"07 / HOST–PATHOGEN BATTLE",title:"Defend the tissue. Stop the invasion.",desc:"The infection reaches its peak. Virus X spreads between vulnerable cells while innate and adaptive immune defenses converge. Fight through the outbreak, protect healthy tissue, and survive the counterattack.",goal:"Defeat the opposing forces and bring the tissue under control.",hint:"Move strategically and use Interact to attack nearby opponents. Avoid being surrounded; the battle ends when one side is overwhelmed."}
];
const immuneChapters=[
{name:"The Alarm",tag:"IMMUNE 01 / SENTINEL",title:"Detect the first sign of invasion",desc:"You are a tissue-resident macrophage. Viral particles cross the airway barrier and damaged cells release alarm signals. Follow the danger signal to the site of infection.",goal:"Follow the inflammatory signal, then reach the resident macrophage checkpoint.",hint:"Cytokines and chemokines recruit and coordinate immune cells."},
{name:"Pattern Recognition",tag:"IMMUNE 02 / INNATE DEFENSE",title:"Recognize a pathogen signature",desc:"Innate immune receptors recognize common molecular patterns from microbes. Your macrophage detects viral material and begins an antiviral response.",goal:"Inspect the pattern-recognition receptor, then identify the viral signal.",hint:"Pattern-recognition receptors detect broad pathogen-associated patterns, not one unique virus like an antibody."},
{name:"Engulf & Digest",tag:"IMMUNE 03 / PHAGOCYTOSIS",title:"Capture viral particles",desc:"Extend pseudopodia around extracellular viral particles. A phagosome forms and can fuse with lysosomes, whose enzymes break down captured material.",goal:"Engulf three viral particles.",hint:"Macrophages and neutrophils engulf microbes. Phagocytosis differs from a virus entering a host cell to replicate."},
{name:"Raise the Alarm",tag:"IMMUNE 04 / ANTIGEN PRESENTATION",title:"Present evidence to a helper T cell",desc:"After processing captured material, an antigen-presenting cell displays peptide fragments on MHC class II. A matching helper T cell can activate with the right co-stimulation.",goal:"Visit the antigen-presenting cell, then activate the matching helper T cell.",hint:"Antigen presentation lets adaptive immune cells inspect pathogen fragments. T-cell activation also requires co-stimulatory signals."},
{name:"Build the Antibody Response",tag:"IMMUNE 05 / B CELL",title:"Activate B cells and make antibodies",desc:"A matching B cell receives antigen and helper-T-cell signals, then proliferates and differentiates. Plasma cells secrete antibodies that bind viral antigens.",goal:"Find the activated B cell, then reach the plasma-cell response.",hint:"Antibodies can neutralize viruses, block attachment, and tag particles for clearance. B cells can also form memory cells."},
{name:"Target Infected Cells",tag:"IMMUNE 06 / CYTOTOXIC T CELL",title:"Stop virus production inside cells",desc:"Some infected cells display viral peptides on MHC class I. Cytotoxic CD8 T cells recognize the peptide-MHC complex and trigger infected cells to undergo apoptosis.",goal:"Identify and clear three infected cells.",hint:"Cytotoxic T cells kill infected host cells; they do not simply eat free virus particles. Perforin and granzymes help trigger apoptosis."},
{name:"The Final Battle",tag:"IMMUNE 07 / HOST–PATHOGEN BATTLE",title:"Lead the immune response",desc:"Virus X launches a final tissue-wide invasion. As a frontline immune cell, fight alongside the coordinated defenses of antibodies and cytotoxic T cells. Contain infected areas and stop the viral advance before healthy tissue is overwhelmed.",goal:"Defeat the invading Virus X forces and protect the tissue.",hint:"Move strategically and use Interact to attack nearby viral particles. Avoid being surrounded and clear the outbreak."}
];
const immuneMissionPlans=[
["Follow the danger signal","Reach the resident macrophage checkpoint"],
["Inspect the pattern-recognition receptor","Identify the viral molecular signal"],
["Engulf viral particle 1/3","Engulf viral particle 2/3","Engulf viral particle 3/3"],
["Visit the antigen-presenting cell","Activate the matching helper T cell"],
["Find the activated B cell","Reach the plasma-cell antibody response"],
["Clear infected cell 1/3","Clear infected cell 2/3","Clear infected cell 3/3"],
["Defeat invading Virus X particles","Clear the remaining viral forces","Protect the tissue from further infection"]
];
const immuneScienceBriefs=[
["INNATE IMMUNITY & CYTOKINES","Macrophages are tissue-resident phagocytes and sentinels. Cytokines and chemokines coordinate local inflammation and recruit other immune cells. Innate immunity acts quickly and recognizes broad classes of danger."],
["PATTERN-RECOGNITION RECEPTORS","Toll-like receptors and RIG-I-like receptors detect conserved microbial molecules or viral nucleic acids. This can trigger interferon and other antiviral programs that help neighboring cells resist infection."],
["PHAGOCYTOSIS & LYSOSOMES","A phagocyte surrounds a particle with its membrane, forming a phagosome. Fusion with lysosomes exposes captured material to acidic conditions and digestive enzymes. Some viruses evade or disrupt these pathways."],
["ANTIGEN PRESENTATION","Antigen-presenting cells process proteins into peptides. MHC class II presents peptides to CD4 helper T cells; co-stimulation and cytokines help determine activation. MHC class I presents intracellular peptides to CD8 T cells."],
["B CELLS & ANTIBODIES","Activated B cells can become plasma cells that secrete antibodies. Antibodies bind specific antigens and may neutralize viruses, promote phagocytosis, or activate complement. Memory B cells can persist after infection."],
["CYTOTOXIC T CELLS","CD8 cytotoxic T cells inspect peptide-MHC I complexes on host cells. When they recognize an infected cell, they can release perforin and granzymes to trigger apoptosis, limiting production of new virus particles."],
["IMMUNE MEMORY & RESOLUTION","Regulatory signals help inflammation resolve and limit collateral tissue damage. Memory B and T cells remain after many infections and can mount a quicker response to a familiar pathogen."]
];
function activeChapters(){return campaignSide==="immune"?immuneChapters:chapters}
function activeMissionPlans(){return campaignSide==="immune"?immuneMissionPlans:missionPlans}
function activeScienceBriefs(){return campaignSide==="immune"?immuneScienceBriefs:scienceBriefs}
const missionPlans=[
 ["Pass the mucus barrier","Reach the throat and enter the airway"],
 ["Identify a compatible cell-surface receptor","Bind the membrane entry site"],
 ["Move through the cytoplasm","Reach the nucleus and deliver the viral genome"],
 ["Inspect the mitochondrion","Collect a transport vesicle","Study a ribosome","Enter the cytoplasm's assembly zone","Observe new virus particles assembling"],
 ["Study a platelet and clotting","Board the red blood cell transport route"],
 ["Infect a ciliated airway cell","Infect a neuron","Infect a muscle cell","Infect a liver cell","Infect a skin cell"],
 ["Defeat the immune defenders","Overwhelm the remaining immune forces","Secure the infected tissue"]
];
const scienceBriefs=[
 ["CELL THEORY & FIRST DEFENSE","Cell theory: living things are made of cells; cells are the basic unit of life; and cells come from pre-existing cells. Viruses are acellular and cannot reproduce independently, so they are generally not considered living cells. Mucus and cilia form an airway defense."],
 ["CELL MEMBRANE","The cell membrane is a selective phospholipid bilayer that controls what enters and leaves. Viral surface proteins bind specific receptors; entry may occur by endocytosis or membrane fusion. The membrane itself is not the infected organism."],
 ["NUCLEUS & GENETIC INFORMATION","The nucleus stores most human DNA and controls gene expression. Viral genomes provide instructions that hijack cell processes. Some viruses integrate genetic material or alter gene expression, but most do not simply rewrite the host's entire DNA. Mutations or protein masking can help some viruses evade antibodies."],
 ["CYTOPLASM, RIBOSOMES & MITOCHONDRIA","Cytoplasm is the fluid-filled region where many reactions occur. Ribosomes translate messenger RNA into proteins; viruses use host ribosomes to make viral proteins. Mitochondria generate much of the cell's ATP and also help coordinate antiviral signaling. Viruses can alter metabolism and immune signaling."],
 ["SPECIALIZED BLOOD CELLS","Red blood cells carry oxygen using hemoglobin and their biconcave shape. Virus X can pretend to request resources or hitch a ride in this story, but mature human red blood cells have no nucleus, mitochondria or ribosomes and cannot replicate it. Platelets help clotting; white blood cells defend the body."],
 ["SPECIALIZED CELLS & IMMUNITY","Ciliated airway epithelial cells move mucus; neurons transmit electrical signals; muscle cells contract; liver cells process nutrients and chemicals; skin cells form a protective barrier. Macrophages and neutrophils engulf threats, antibodies bind antigens, and cytotoxic T cells kill infected cells. Inflammation and fever are additional defenses."],
 ["SCIENTIFIC THINKING: TREATMENT & EVOLUTION","A useful strategy blocks viral attachment with neutralizing antibodies and selectively inhibits a viral replication enzyme. Broadly shutting down host ribosomes would damage healthy cells. Viral mutations can alter surface antigens or drug targets, so combination strategies and monitoring resistance matter."]
];
let THREE,renderer,scene,camera,clock,player,playerGlow,insaneDetailRoot=null,targets=[],orbs=[],antibodies=[],obstacles=[],floatObjects=[],environmentObjects=[],rbc,graphicsMode="high",cameraMode="first",difficulty="medium",stageBackground=0x07111c,stageFog=0x12384c,stage=0,energy=0,infected=0,stability=100,done=false,started=false,keys={},yaw=0,pitch=0,lastTime=0,frame=0,toastTimer=0,fpsFrames=0,fpsLast=0,baseObjects=new Set(),touchLook=null,moveStick={x:0,y:0},stickPointer=null;
let moveForward,moveRight,moveDir,moveStep,cameraForward,cameraTarget;
let navigationGuide=null,navigationLine=null,navigationDots=[];
let battleEnemies=[],battleCooldown=0,battleActive=false;
let stageBuildToken=0,environmentBuiltStage=-1,insaneBuiltStage=-1,renderChunks=[],missionStep=0,missionMarkers=[];
let campaignSide="virus";let saveKey="virusX_story_progress_v1";
const graphicsKey="virusX_story_graphics_mode_v1";
const cameraKey="virusX_story_camera_mode_v1";
const difficultyKey="virusX_story_difficulty_v1";
try{const savedDifficulty=localStorage.getItem(difficultyKey);if(["easy","medium","hard"].includes(savedDifficulty))difficulty=savedDifficulty}catch(e){}
try{const savedGraphics=localStorage.getItem(graphicsKey);if(savedGraphics==="low"||savedGraphics==="high"||savedGraphics==="insane")graphicsMode=savedGraphics}catch(e){}
try{const savedCamera=localStorage.getItem(cameraKey);if(savedCamera==="third")cameraMode="third"}catch(e){}
const startButton=$("startStory");
if(startButton){startButton.type="button";startButton.addEventListener("click",e=>{e.preventDefault();openDifficulty()},{capture:true});}
try{const saved=JSON.parse(localStorage.getItem(saveKey)||"{}");stage=Math.min(6,Math.max(0,saved.stage||0));}catch(e){}
function openDifficulty(){const dialog=$("storyDifficultyDialog");if(dialog&&typeof dialog.showModal==="function")dialog.showModal();else chooseDifficulty(difficulty)}
function chooseDifficulty(value){if(!["easy","medium","hard"].includes(value))return;difficulty=value;campaignSide=$("storyCampaignSide")?.value==="immune"?"immune":"virus";saveKey=campaignSide==="immune"?"virusX_story_immune_progress_v1":"virusX_story_progress_v1";try{localStorage.setItem(difficultyKey,difficulty)}catch(e){}try{const saved=JSON.parse(localStorage.getItem(saveKey)||"{}");stage=Math.min(6,Math.max(0,saved.stage||0))}catch(e){stage=0}const dialog=$("storyDifficultyDialog");if(dialog&&dialog.open)dialog.close();if(scene&&started){if(player)scene.remove(player);makePlayer();player.position.set(0,0,10);buildStage()}show()}
const difficultyDialog=$("storyDifficultyDialog");
function handleDifficultyChoice(event){
 const button=event.currentTarget;
 const value=button&&button.getAttribute("data-story-difficulty");
 if(!value)return;
 event.preventDefault();
 chooseDifficulty(value);
}
if(difficultyDialog){
 // Bind directly to each option: desktop mouse clicks and touch-generated clicks
 // both reach the actual button, without relying on dialog-level event delegation.
 difficultyDialog.querySelectorAll("button[data-story-difficulty]").forEach(button=>{
  button.type="button";
  button.addEventListener("click",handleDifficultyChoice);
  button.addEventListener("pointerup",event=>{
   if(event.pointerType==="mouse"&&event.button===0){
    event.preventDefault();
    chooseDifficulty(button.getAttribute("data-story-difficulty"));
   }
  });
 });
}
const difficultyCancel=$("storyDifficultyCancel");if(difficultyCancel)difficultyCancel.addEventListener("click",()=> $("storyDifficultyDialog").close());
function show(){root.classList.remove("hidden");root.setAttribute("aria-hidden","false");document.body.classList.add("story-open");if((navigator.maxTouchPoints||0)>0||("ontouchstart" in window)){root.classList.add("story-touch-device");const stick=$("storyJoystick"),ring=stick?.querySelector(".story-joystick-ring"),knob=$("storyJoystickKnob");if(stick){Object.assign(stick.style,{display:"block",visibility:"visible",position:"absolute",zIndex:"999",pointerEvents:"auto",touchAction:"none"});if(ring)Object.assign(ring.style,{display:"grid",visibility:"visible",border:"2px solid rgba(140,232,255,.9)",borderRadius:"50%",background:"radial-gradient(circle,rgba(24,59,85,.9),rgba(11,28,45,.95))",placeItems:"center"});if(knob)Object.assign(knob.style,{display:"block",visibility:"visible",width:"54px",height:"54px",border:"2px solid #d4faff",borderRadius:"50%",background:"linear-gradient(145deg,#64dfff,#23618d)",pointerEvents:"none"});applyMobileLayout();}}if(!started)boot();else{resize();if(renderer)renderer.setAnimationLoop(loop)}updateHUD()}
window.startVirusXStory=openDifficulty;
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
function nextStage(){
 if(stage>=6){msg("Final chapter reached. Complete the final battle.");return}
 stage++;
 energy=0;
 missionStep=0;
 try{localStorage.setItem(saveKey,JSON.stringify({stage}))}catch(e){}
 buildStage();
 msg((campaignSide==="immune"?"Immune mission ":"Chapter ")+(stage+1)+": "+activeChapters()[stage].name);
}
function updateHealthHUD(){
 const value=Math.max(0,Math.min(100,stability));
 const bar=$("storyHealthFill"),label=$("storyHealthValue");
 if(bar)bar.style.width=value+"%";
 if(label)label.textContent=Math.round(value)+"%";
 const health=$("storyHealth");if(health)health.classList.toggle("low",value<=30);
}
function updateGraphicsUI(){for(const [id,mode] of [["storyGraphicsLow","low"],["storyGraphicsHigh","high"],["storyGraphicsInsane","insane"]]){const el=$(id);if(el){el.classList.toggle("active",graphicsMode===mode);el.setAttribute("aria-pressed",String(graphicsMode===mode))}}}
function updateCameraUI(){const button=$("storyCameraToggle");if(!button)return;button.textContent=cameraMode==="third"?"3rd Person":"1st Person";button.setAttribute("aria-pressed",String(cameraMode==="third"));button.title=cameraMode==="third"?"Switch to first-person camera":"Switch to third-person camera";}
function setCameraMode(mode){if(mode!=="first"&&mode!=="third")return;cameraMode=mode;try{localStorage.setItem(cameraKey,mode)}catch(e){}updateCameraUI();msg(mode==="third"?"Third-person camera enabled.":"First-person camera enabled.");}
function makeRenderChunks(parent,objects,chunkSize=12){
 const buckets=new Map();
 for(const object of objects){if(!object||!object.parent)continue;const z=object.position?object.position.z:0,key=Math.floor(z/chunkSize);if(!buckets.has(key)){const group=new THREE.Group();group.name="Map chunk "+key;group.userData.mapChunk=true;group.userData.chunkCenterZ=(key+.5)*chunkSize;parent.add(group);buckets.set(key,group)}buckets.get(key).add(object)}
 return [...buckets.values()];
}
function updateRenderChunks(){if(!player||!renderChunks.length)return;const z=player.position.z,range=25;for(const chunk of renderChunks)chunk.visible=Math.abs(chunk.userData.chunkCenterZ-z)<=range+6}
let insaneEnvironmentMap=null;
function buildInsaneEnvironmentMap(){
 if(insaneEnvironmentMap)return insaneEnvironmentMap;
 // Procedural studio HDRI-style cube: broad softboxes create readable wet-surface reflections.
 const faces=[];
 for(let face=0;face<6;face++){
  const c=document.createElement("canvas");c.width=c.height=256;const ctx=c.getContext("2d");
  const g=ctx.createLinearGradient(0,0,0,256);g.addColorStop(0,"#9bb7c8");g.addColorStop(.34,"#526b7b");g.addColorStop(1,"#101d2a");ctx.fillStyle=g;ctx.fillRect(0,0,256,256);
  const lights=face===0?[[128,72,86,30],[38,142,34,72],[220,180,22,48]]:[[128,62,58,20],[210,148,26,44]];
  for(const [x,y,w,h] of lights){const glow=ctx.createRadialGradient(x,y,2,x,y,w);glow.addColorStop(0,"rgba(255,255,255,.96)");glow.addColorStop(.35,"rgba(207,239,255,.34)");glow.addColorStop(1,"rgba(180,220,255,0)");ctx.fillStyle=glow;ctx.fillRect(x-w,y-w,w*2,w*2);ctx.fillStyle="rgba(240,250,255,.5)";ctx.fillRect(x-w*.22,y-h*.5,w*.44,h)}
  faces.push(c);
 }
 insaneEnvironmentMap=new THREE.CubeTexture(faces);insaneEnvironmentMap.colorSpace=THREE.SRGBColorSpace;insaneEnvironmentMap.needsUpdate=true;return insaneEnvironmentMap;
}
function applyGraphicsMode(){
 const low=graphicsMode==="low",insane=graphicsMode==="insane";
 if(scene){scene.background.setHex(low?stageFog:stageBackground);scene.fog=new THREE.FogExp2(stageFog,low?.052:insane?.027:.026);scene.environment=insane?buildInsaneEnvironmentMap():null;if("environmentIntensity" in scene)scene.environmentIntensity=insane?1.25:1}
 for(let i=0;i<environmentObjects.length;i++)environmentObjects[i].visible=graphicsMode==="high";
 if(scene){const floor=scene.children.find(o=>o.geometry&&o.geometry.type==="PlaneGeometry"&&o.geometry.parameters.width===90);if(floor)floor.visible=!insane;}
 if(scene)for(const obj of scene.children){if(obj.userData&&obj.userData.insaneDetail)obj.visible=insane;if(obj.userData&&obj.userData.insaneReplacementOriginal)obj.visible=!insane;if(obj.userData&&obj.userData.backgroundDecoration)obj.visible=graphicsMode==="high";if(obj.isDirectionalLight){obj.castShadow=insane;if(insane&&obj.shadow){obj.shadow.mapSize.set(1024,1024);obj.shadow.camera.left=-24;obj.shadow.camera.right=24;obj.shadow.camera.top=24;obj.shadow.camera.bottom=-24;obj.shadow.camera.near=.5;obj.shadow.camera.far=65;obj.shadow.bias=-.00025;obj.shadow.needsUpdate=true}}if(obj.traverse)obj.traverse(child=>{if(child.userData&&child.userData.insaneReplacementOriginal)child.visible=!insane;if(child.userData&&child.userData.insaneOnly)child.visible=insane;if(child.userData&&child.userData.lowDetail)child.visible=graphicsMode==="high";if(child.userData&&child.userData.insaneDetail)child.visible=graphicsMode==="insane";if(child.isMesh){const mats=Array.isArray(child.material)?child.material:[child.material];const solid=mats.some(m=>m&&!m.transparent&&m.opacity>=.95);child.castShadow=insane&&solid;child.receiveShadow=insane&&solid}})}
 if(renderer){renderer.setPixelRatio(low?.62:Math.min(devicePixelRatio||1,insane?1.35:1));renderer.shadowMap.enabled=insane;if(renderer.toneMapping!==undefined)renderer.toneMapping=insane&&THREE.ACESFilmicToneMapping!==undefined?THREE.ACESFilmicToneMapping:THREE.NoToneMapping;if(renderer.toneMappingExposure!==undefined)renderer.toneMappingExposure=insane?1.18:1;resize()}
 updateGraphicsUI();
}
function setGraphicsMode(mode){
 if(!["low","high","insane"].includes(mode))return;
 graphicsMode=mode;try{localStorage.setItem(graphicsKey,mode)}catch(e){}
 if(mode==="high"&&scene&&environmentBuiltStage!==stage)applyStageEnvironment();
 applyGraphicsMode();
 if(mode==="insane")scheduleInsaneDetails(stageBuildToken);
 msg(mode==="low"?"Low Graphics: unnecessary environment meshes skipped.":mode==="insane"?"Insane Graphics: building enhanced biological details.":"High Quality: detailed stage environment restored.");
}
$("storyGraphicsLow").addEventListener("click",()=>setGraphicsMode("low"));
$("storyGraphicsHigh").addEventListener("click",()=>setGraphicsMode("high"));
$("storyGraphicsInsane").addEventListener("click",()=>setGraphicsMode("insane"));
const cameraToggle=$("storyCameraToggle");if(cameraToggle)cameraToggle.addEventListener("click",()=>setCameraMode(cameraMode==="first"?"third":"first"));
function updateHUD(){
 syncObjectiveOutlines();
 const chapterSet=activeChapters(),planSet=activeMissionPlans(),briefSet=activeScienceBriefs(),c=chapterSet[stage],plan=planSet[stage]||[],objective=plan[missionStep]||c.goal,brief=briefSet[stage]||["FIELD NOTES",c.desc];
 $("storyChapter").textContent=c.tag;$("storyHudChapter").textContent=c.tag;updateHealthHUD();$("storyTitle").textContent=c.title;$("storyDesc").textContent=c.desc;$("storyGoal").textContent=objective;$("storyHint").textContent=c.hint;
 $("storyProgress").style.width=((stage+missionStep/Math.max(1,plan.length))/chapterSet.length*100)+"%";$("storyEnergy").textContent=energy;updateHealthHUD();$("storyInfected").textContent=infected;$("storyStability").textContent=Math.max(0,Math.round(stability))+"%";
 $("storyChapterCount").textContent=(stage+1)+" / "+chapterSet.length;
 const scienceTitle=$("storyScienceTitle"),scienceText=$("storyScienceText");if(scienceTitle)scienceTitle.textContent=brief[0];if(scienceText)scienceText.textContent=brief[1];const brandSmall=root.querySelector(".story-brand small");if(brandSmall)brandSmall.textContent=campaignSide==="immune"?"IMMUNE SYSTEM CAMPAIGN":"VIRUS INVASION CAMPAIGN";
}
function boot(){
 if(typeof window.THREE==="undefined"){msg("3D engine could not load. Check your internet connection and refresh.");return}
 THREE=window.THREE;moveForward=new THREE.Vector3();moveRight=new THREE.Vector3();moveDir=new THREE.Vector3();moveStep=new THREE.Vector3();cameraForward=new THREE.Vector3();cameraTarget=new THREE.Vector3();started=true;
 try{
 renderer=new THREE.WebGLRenderer({canvas,antialias:graphicsMode==="insane",alpha:false,powerPreference:"high-performance",stencil:false,depth:true});renderer.setPixelRatio(graphicsMode==="low"?.7:Math.min(devicePixelRatio||1,graphicsMode==="insane"?1.35:1));renderer.setSize(canvas.clientWidth||900,canvas.clientHeight||560,false);renderer.shadowMap.enabled=graphicsMode==="insane";if(renderer.shadowMap.enabled){renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false}if("outputColorSpace" in renderer)renderer.outputColorSpace=THREE.SRGBColorSpace;else if(renderer.outputEncoding!==undefined&&THREE.sRGBEncoding!==undefined)renderer.outputEncoding=THREE.sRGBEncoding;if("physicallyCorrectLights" in renderer)renderer.physicallyCorrectLights=true;if(graphicsMode==="insane"&&THREE.ACESFilmicToneMapping!==undefined){renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18}
 scene=new THREE.Scene();scene.background=new THREE.Color(0x07111c);scene.fog=new THREE.FogExp2(0x07111c,.026);
 camera=new THREE.PerspectiveCamera(62,1,.1,180);camera.position.set(0,7,13);
 clock=new THREE.Clock();
 scene.add(new THREE.HemisphereLight(0x9bdcff,0x120d28,2.0));
 const key=new THREE.DirectionalLight(0xc5f4ff,2.3);key.position.set(-7,13,8);key.castShadow=graphicsMode==="insane";if(key.castShadow){key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-24;key.shadow.camera.right=24;key.shadow.camera.top=24;key.shadow.camera.bottom=-24;key.shadow.camera.near=.5;key.shadow.camera.far=65;key.shadow.bias=-.00025}scene.add(key);
 const purple=new THREE.PointLight(0x9b55ff,36,35);purple.position.set(4,5,-4);scene.add(purple);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(90,90),new THREE.MeshStandardMaterial({color:0x102b3a,roughness:.9,metalness:.05}));floor.rotation.x=-Math.PI/2;floor.position.y=-2.2;floor.receiveShadow=true;scene.add(floor);
 for(let i=0;i<24;i++){const g=new THREE.SphereGeometry(.08+Math.random()*.17,6,5),m=new THREE.MeshStandardMaterial({color:[0x1b6375,0x3b2c77,0x176b65][i%3],emissive:0x071b31,roughness:.65});const p=new THREE.Mesh(g,m);p.userData.backgroundDecoration=true;p.position.set((Math.random()-.5)*42,Math.random()*12-1,(Math.random()-.5)*55);scene.add(p)}
 makePlayer();createNavigationGuide();baseObjects=new Set(scene.children);buildStage();resize();renderer.setAnimationLoop(loop);updateHUD();updateGraphicsUI();updateCameraUI();
 }catch(e){console.error(e);msg("Could not start the 3D scene on this device.");}
}
function makeVirus(){
 const group=new THREE.Group();
 const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.58,2),new THREE.MeshPhongMaterial({color:0x7136a9,emissive:0x260b48,emissiveIntensity:.42,shininess:24,flatShading:true}));group.add(core);
 const envelope=new THREE.Mesh(new THREE.IcosahedronGeometry(.72,2),new THREE.MeshPhongMaterial({color:0x9b61c5,transparent:true,opacity:.28,side:THREE.DoubleSide,shininess:55,depthWrite:false}));group.add(envelope);
 const shell=new THREE.Mesh(new THREE.IcosahedronGeometry(.74,1),new THREE.MeshBasicMaterial({color:0xd2a4ff,wireframe:true,transparent:true,opacity:.13}));group.add(shell);
 // Repeating envelope glycoproteins: short stalks, bulb heads and fine tips.
 const count=18;
 for(let i=0;i<count;i++){
  const y=1-2*(i+.5)/count,rad=Math.sqrt(1-y*y),a=i*2.39996323;
  const dir=new THREE.Vector3(Math.cos(a)*rad,y,Math.sin(a)*rad);
  const stalk=new THREE.Mesh(new THREE.CylinderGeometry(.035,.055,.22,5),new THREE.MeshPhongMaterial({color:0xb78bd8,shininess:30}));
  stalk.position.copy(dir.clone().multiplyScalar(.77));stalk.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);stalk.userData.lowDetail=true;group.add(stalk);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.085,7,5),new THREE.MeshPhongMaterial({color:i%3===0?0xf0b4e9:0xd6b4f2,emissive:0x31123f,shininess:45}));
  head.position.copy(dir.clone().multiplyScalar(.91));head.userData.lowDetail=true;group.add(head);
 }
 // A compact genome coil is visible through the translucent capsid.
 const genome=new THREE.Mesh(new THREE.TorusKnotGeometry(.24,.035,48,5,2,3),new THREE.MeshPhongMaterial({color:0x55d7d0,emissive:0x155d63,shininess:40}));
 genome.scale.set(.9,.8,.9);genome.userData.lowDetail=true;group.add(genome);
 return group;
}
function buildImmuneStage(){
 const blue=0x72e8d5,gold=0xffd27a,red=0xf36b7f,purple=0xb69aff;
 const place=(x,z,label,color=blue)=>{const m=marker(new THREE.Vector3(x,0,z),color,.82,label);missionMarkers.push(m);return m};
 if(stage===0){place(-3,-5,"Inflammatory signal",gold);place(3,-14,"Resident macrophage",blue);for(let i=0;i<8;i++)targets.push(marker(new THREE.Vector3((i%4-1.5)*3.3,.5,-2-Math.floor(i/4)*5),red,.28,"Viral particle"))}
 if(stage===1){place(-4,-4,"Pattern-recognition receptor",purple);place(3,-13,"Viral RNA signal",red);for(let i=0;i<8;i++)makeObstacle(new THREE.Vector3((i%4-1.5)*4,-.1,-3-Math.floor(i/4)*8),.9,i%2)}
 if(stage===2){for(let i=0;i<3;i++)targets.push(marker(new THREE.Vector3((i-1)*4,0,-5-i*4),red,.7,"Virus particle "+(i+1)));place(0,-17,"Phagosome / lysosome",gold)}
 if(stage===3){place(-3,-5,"Antigen-presenting cell",blue);place(3,-14,"Helper T cell · CD4",purple);for(let i=0;i<7;i++)makeObstacle(new THREE.Vector3((i%3-1)*4,-.1,-2-Math.floor(i/3)*5),.9,i%2)}
 if(stage===4){place(-3,-5,"Activated B cell",gold);place(3,-14,"Plasma cell",purple);for(let i=0;i<12;i++){const a=i/12*Math.PI*2,ab=marker(new THREE.Vector3(Math.cos(a)*6,1.1,-10+Math.sin(a)*4),gold,.22,"Antibody");ab.userData.float=true;floatObjects.push(ab)}}
 if(stage===5){for(let i=0;i<3;i++){const cell=makeCell(new THREE.Vector3((i-1)*5,-.2,-5-i*5),0x9a536f,1.6);targets.push(cell);addTargetName(cell,"Infected host cell "+(i+1),2.2)}place(0,-19,"Cytotoxic T cell · CD8",blue);for(let i=0;i<8;i++)makeObstacle(new THREE.Vector3((i%4-1.5)*4,-.1,-2-Math.floor(i/4)*9),.82,i%2)}
 if(stage===6){/* Final battle arena is built by buildFinalBattle(). */}
}
function makeImmuneCell(){
 const g=new THREE.Group();g.name="Player · macrophage";
 const membrane=new THREE.MeshPhysicalMaterial({color:0x75c9ad,roughness:.3,clearcoat:.8,clearcoatRoughness:.2});
 const nucleusMat=new THREE.MeshPhysicalMaterial({color:0x4a4a9b,roughness:.28,clearcoat:.65});
 const body=new THREE.Mesh(new THREE.SphereGeometry(.72,24,18),membrane);body.scale.set(1.12,.92,1);g.add(body);
 const nucleus=new THREE.Mesh(new THREE.SphereGeometry(.38,20,16),nucleusMat);nucleus.scale.set(1.1,.8,1);nucleus.position.set(.08,.05,.1);g.add(nucleus);
 const granuleMat=new THREE.MeshPhysicalMaterial({color:0xe5a66c,roughness:.34,clearcoat:.55});
 for(let i=0;i<20;i++){const y=1-2*(i+.5)/20,r=Math.sqrt(1-y*y),a=i*2.39996323,d=new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r),micro=new THREE.Mesh(new THREE.ConeGeometry(.045,.22,6),membrane);micro.position.copy(d.clone().multiplyScalar(.82));micro.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d);g.add(micro)}
 for(let i=0;i<8;i++){const granule=new THREE.Mesh(new THREE.SphereGeometry(.075,8,6),granuleMat),a=i*2.39996323;granule.position.set(Math.cos(a)*.42,Math.sin(a)*.32,.2+Math.sin(a)*.16);g.add(granule)}
 return g;
}
function makePlayer(){player=campaignSide==="immune"?makeImmuneCell():makeVirus();player.position.set(0,0,10);scene.add(player);playerGlow=new THREE.PointLight(campaignSide==="immune"?0x6ce7bb:0xa45cff,4,8);player.add(playerGlow)}
function makeCell(pos,color=0x1c8192,size=2.3){
 const group=new THREE.Group();group.userData.objectiveRadius=size*1.12;group.userData.objectiveRingDrop=size*.78;
 const membraneMat=new THREE.MeshPhongMaterial({color,transparent:true,opacity:.32,shininess:38,side:THREE.DoubleSide,depthWrite:false});
 const shell=new THREE.Mesh(new THREE.IcosahedronGeometry(size,2),membraneMat);shell.scale.set(1,.88,1.04);group.add(shell);
 const innerMembrane=new THREE.Mesh(new THREE.IcosahedronGeometry(size*.94,1),new THREE.MeshPhongMaterial({color:0x8ce6dc,transparent:true,opacity:.09,side:THREE.DoubleSide,depthWrite:false}));innerMembrane.scale.copy(shell.scale);innerMembrane.userData.lowDetail=true;group.add(innerMembrane);
 // Sparse membrane receptors and channel proteins.
 for(let i=0;i<12;i++){
  const y=1-2*(i+.5)/12,rad=Math.sqrt(1-y*y),a=i*2.399963;
  const dir=new THREE.Vector3(Math.cos(a)*rad,y,Math.sin(a)*rad);
  const receptor=new THREE.Mesh(new THREE.CapsuleGeometry(.045,.17,2,5),new THREE.MeshPhongMaterial({color:0xb5f5ed,emissive:0x174e50,shininess:35}));
  receptor.position.copy(dir.clone().multiplyScalar(size*.98));receptor.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);receptor.userData.lowDetail=true;group.add(receptor);
 }
 const nucleus=new THREE.Mesh(new THREE.SphereGeometry(size*.34,12,9),new THREE.MeshPhongMaterial({color:0x354b9d,emissive:0x101d59,shininess:48,transparent:true,opacity:.9}));nucleus.position.set(.2,.1,0);group.add(nucleus);
 const nucleolus=new THREE.Mesh(new THREE.SphereGeometry(size*.105,8,6),new THREE.MeshPhongMaterial({color:0xb47bd8,emissive:0x482b70,shininess:35}));nucleolus.position.set(.32,.16,size*.08);group.add(nucleolus);
 // Five mitochondria with visible inner-membrane cristae.
 for(let i=0;i<5;i++){
  const mito=new THREE.Group(),body=new THREE.Mesh(new THREE.SphereGeometry(.22,8,6),new THREE.MeshPhongMaterial({color:0xd78c4e,emissive:0x49220e,shininess:28}));
  body.scale.set(1.55,.72,.7);body.userData.lowDetail=true;mito.add(body);
  for(let k=-1;k<=1;k++){const crista=new THREE.Mesh(new THREE.TorusGeometry(.105,.018,4,9),new THREE.MeshBasicMaterial({color:0xffd18a}));crista.position.set(k*.105,0,.045);crista.rotation.y=Math.PI/2;mito.add(crista)}
  const a=i*1.256;mito.position.set(Math.cos(a)*size*.58,Math.sin(a)*size*.5,.12);mito.rotation.z=a;mito.userData.lowDetail=true;group.add(mito);
 }
 // Golgi cisternae: a small stack of curved flattened sacs.
 for(let i=0;i<4;i++){const sac=new THREE.Mesh(new THREE.TorusGeometry(.27-i*.025,.045,4,12,Math.PI*1.45),new THREE.MeshPhongMaterial({color:0xd9a2e9,emissive:0x42214d,shininess:25}));sac.position.set(-size*.43+i*.035,-size*.18,.2+i*.025);sac.rotation.z=-.4;group.add(sac)}
 group.position.copy(pos);scene.add(group);return group;
}
function addTargetName(target,name,height=2){if(!target)return null;const c=document.createElement("canvas");c.width=512;c.height=128;const ctx=c.getContext("2d");ctx.clearRect(0,0,512,128);ctx.fillStyle="rgba(4,17,29,.88)";ctx.strokeStyle="rgba(124,226,239,.95)";ctx.lineWidth=5;const x=12,y=12,w=488,h=104,r=24;ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();ctx.fill();ctx.stroke();ctx.font="700 43px Inter,Arial,sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle="#f0fcff";ctx.shadowColor="#48d9e8";ctx.shadowBlur=10;ctx.fillText(name,256,66,455);const texture=new THREE.CanvasTexture(c);texture.minFilter=THREE.LinearFilter;const material=new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false,depthWrite:false});const sprite=new THREE.Sprite(material);sprite.name="Objective name: "+name;sprite.position.set(0,height,0);sprite.scale.set(4.8,1.2,1);sprite.renderOrder=60;target.add(sprite);return sprite}
function marker(pos,color=0x62e2dc,scale=.6,label=null){const g=new THREE.Group();g.userData.objectiveRadius=scale*1.45;g.userData.objectiveRingDrop=.12;const ball=new THREE.Mesh(new THREE.IcosahedronGeometry(scale,1),new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:1.5,roughness:.2}));g.add(ball);const halo=new THREE.Mesh(new THREE.TorusGeometry(scale*1.45,.035,8,32),new THREE.MeshBasicMaterial({color}));halo.rotation.x=Math.PI/2;g.add(halo);g.position.copy(pos);scene.add(g);if(label){addTargetName(g,label,Math.max(1.75,scale+1.2))}return g}
function makeObstacle(pos,radius=1.15,kind=0){
 const g=new THREE.Group(),mat=new THREE.MeshPhongMaterial({color:kind===0?0x397e91:0x6557a8,emissive:kind===0?0x123b48:0x241b55,shininess:38,flatShading:true});
 const body=new THREE.Mesh(new THREE.IcosahedronGeometry(radius,1),mat);body.scale.set(1,.82,1.08);g.add(body);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(radius*.83,.055,5,18),new THREE.MeshBasicMaterial({color:kind===0?0x64d9d2:0xa99bff,transparent:true,opacity:.7}));ring.rotation.x=Math.PI/2;g.add(ring);
 for(let i=0;i<3;i++){const spike=new THREE.Mesh(new THREE.ConeGeometry(.18,.65,5),mat);const a=i*2.094;spike.position.set(Math.cos(a)*radius*.7,.12,Math.sin(a)*radius*.7);spike.rotation.z=-Math.cos(a)*.8;spike.rotation.x=Math.sin(a)*.8;g.add(spike)}
 g.position.copy(pos);scene.add(g);obstacles.push({mesh:g,x:pos.x,z:pos.z,r:radius*.86});return g;
}
function makeKillerTCell(pos){
 const g=new THREE.Group();
 g.name="Cytotoxic killer T cell";
 const membrane=new THREE.MeshPhysicalMaterial({color:0x48a98b,roughness:.32,metalness:.02,clearcoat:.55,clearcoatRoughness:.28});
 const nucleusMat=new THREE.MeshPhysicalMaterial({color:0x574a9d,roughness:.3,clearcoat:.4,emissive:0x17123c});
 const body=new THREE.Mesh(new THREE.SphereGeometry(1.08,16,12),new THREE.MeshPhongMaterial({color:0x42a887,emissive:0x092d27,shininess:28,flatShading:true}));
 body.scale.set(1.08,.9,1);g.add(body);g.userData.cellBody=body;
 const nucleus=new THREE.Mesh(new THREE.SphereGeometry(.48,12,9),nucleusMat);nucleus.position.set(0,.06,.12);nucleus.scale.set(1,.78,.9);g.add(nucleus);
 // High Quality: a soft outer membrane, T-cell receptors and cytotoxic granules.
 const shell=new THREE.Mesh(new THREE.SphereGeometry(1.12,24,18),new THREE.MeshPhysicalMaterial({color:0x83d9b2,roughness:.24,transparent:true,opacity:.18,side:THREE.DoubleSide,clearcoat:.8,depthWrite:false}));
 shell.scale.set(1.08,.9,1);shell.userData.lowDetail=true;g.add(shell);
 const receptorMat=new THREE.MeshPhongMaterial({color:0xd8f5d7,emissive:0x315d48,shininess:65});
 const granuleMats=[0xf2b45e,0xd96e83,0x8f8be6].map(color=>new THREE.MeshPhongMaterial({color,emissive:0x3b1d35,shininess:48}));
 for(let i=0;i<18;i++){
  const y=1-2*(i+.5)/18,rad=Math.sqrt(1-y*y),a=i*2.39996323;
  const dir=new THREE.Vector3(Math.cos(a)*rad,y,Math.sin(a)*rad);
  const receptor=new THREE.Group();receptor.position.copy(dir.clone().multiplyScalar(1.02));receptor.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.025,.035,.16,5),receptorMat);stem.position.y=.06;receptor.add(stem);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.055,6,5),receptorMat);head.position.y=.15;receptor.add(head);
  receptor.userData.lowDetail=true;g.add(receptor);
 }
 for(let i=0;i<12;i++){
  const a=i*2.39996323,r=.2+((i*7)%5)*.045,y=((i%4)-1.5)*.13;
  const granule=new THREE.Mesh(new THREE.SphereGeometry(.075+(i%3)*.012,7,6),granuleMats[i%granuleMats.length]);
  granule.position.set(Math.cos(a)*r,y,Math.sin(a)*r+.12);granule.userData.lowDetail=true;g.add(granule);
 }
 // Insane: dense microvilli, extra membrane folds and a larger granzyme/perforin store.
 const insaneMat=new THREE.MeshPhysicalMaterial({color:0x9be4bc,roughness:.22,clearcoat:.9,emissive:0x174b39});
 for(let i=0;i<84;i++){
  const y=1-2*(i+.5)/84,rad=Math.sqrt(1-y*y),a=i*2.39996323;
  const dir=new THREE.Vector3(Math.cos(a)*rad,y,Math.sin(a)*rad);
  const length=.12+(i%5)*.025;
  const micro=new THREE.Mesh(new THREE.ConeGeometry(.025,length,5),insaneMat);
  micro.position.copy(dir.clone().multiplyScalar(1.08+length*.35));micro.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);
  micro.userData.insaneOnly=true;g.add(micro);
 }
 const granuleCore=new THREE.Group();granuleCore.name="Cytotoxic granule cluster";
 for(let i=0;i<22;i++){
  const a=i*2.39996323,r=.24+((i*3)%7)*.045,y=((i%5)-2)*.11;
  const granule=new THREE.Mesh(new THREE.SphereGeometry(.055+(i%4)*.012,8,6),granuleMats[(i+1)%granuleMats.length]);
  granule.position.set(Math.cos(a)*r,y,Math.sin(a)*r+.18);granule.userData.insaneOnly=true;granuleCore.add(granule);
 }
 g.add(granuleCore);g.userData.granuleCore=granuleCore;
 const halo=new THREE.Mesh(new THREE.TorusGeometry(1.22,.018,5,48),new THREE.MeshBasicMaterial({color:0x8dffd0,transparent:true,opacity:.42}));
 halo.rotation.x=Math.PI/2;halo.userData.insaneOnly=true;g.add(halo);
 g.position.copy(pos);scene.add(g);return g;
}
function disposeStageObject(object){
 const disposedMaterials=new Set(),disposedGeometries=new Set(),disposedTextures=new Set();
 object.traverse(child=>{
  if(child.geometry&&!disposedGeometries.has(child.geometry)){disposedGeometries.add(child.geometry);child.geometry.dispose()}
  const materials=Array.isArray(child.material)?child.material:(child.material?[child.material]:[]);
  for(const material of materials){
   if(disposedMaterials.has(material))continue;
   disposedMaterials.add(material);
   for(const key in material){const value=material[key];if(value&&value.isTexture&&!disposedTextures.has(value)){disposedTextures.add(value);value.dispose()}}
   material.dispose();
  }
 });
}
function clearStage(){
 scene.children.slice().forEach(o=>{if(!baseObjects.has(o)){scene.remove(o);disposeStageObject(o)}});
 targets=[];orbs=[];antibodies=[];obstacles=[];battleEnemies=[];battleActive=false;battleCooldown=0;rbc=null;insaneDetailRoot=null;
 environmentObjects=[];environmentBuiltStage=-1;insaneBuiltStage=-1;renderChunks=[];floatObjects=[];
}
function createInsaneDetails(){
 // Insane is a separate art direction: hide the stylized scene dressing and build a new
 // tissue/cellular environment with procedural albedo + bump textures and dense organic meshes.
 const root=new THREE.Group();root.name="Insane photobiology environment";root.userData.insaneDetail=true;scene.add(root);insaneDetailRoot=root;
 const canvasTexture=(base,accent,seed=1)=>{
  // Coherent biological albedo: layered tissue mottling, pores and collagen-like fibres.
  const c=document.createElement("canvas");c.width=c.height=512;const ctx=c.getContext("2d");
  const image=ctx.createImageData(512,512),data=image.data;
  const channel=(hex,shift)=>(hex>>shift)&255,br=[channel(base,16),channel(base,8),channel(base,0)],ac=[channel(accent,16),channel(accent,8),channel(accent,0)];
  let state=seed>>>0;const rand=()=>{state=(state*1664525+1013904223)>>>0;return state/4294967296};
  for(let y=0;y<512;y++)for(let x=0;x<512;x++){
   const u=x/512,v=y/512;
   const broad=Math.sin(u*17+Math.sin(v*11+seed)*2.1)*Math.cos(v*19-u*5);
   const medium=Math.sin(u*73+Math.cos(v*47+seed))*Math.cos(v*61+Math.sin(u*39));
   const fine=Math.sin(x*1.71+Math.sin(y*.93+seed)*2.4)*Math.cos(y*1.37-x*.51);
   const n=Math.max(0,Math.min(1,.5+broad*.17+medium*.09+fine*.035+(rand()-.5)*.09)),i=(y*512+x)*4;
   data[i]=br[0]+(ac[0]-br[0])*n;data[i+1]=br[1]+(ac[1]-br[1])*n;data[i+2]=br[2]+(ac[2]-br[2])*n;data[i+3]=255;
  }
  ctx.putImageData(image,0,0);
  for(let i=0;i<115;i++){let x=rand()*512,y=rand()*512;ctx.beginPath();ctx.moveTo(x,y);const bend=(rand()-.5)*42;ctx.bezierCurveTo(x+bend,y+rand()*70,x-bend,y+rand()*110,x+(rand()-.5)*150,y+(rand()-.5)*150);ctx.strokeStyle=i%4===0?"rgba(255,238,225,.13)":"rgba(24,32,46,.09)";ctx.lineWidth=.35+rand()*1.5;ctx.stroke()}
  for(let i=0;i<1350;i++){const x=rand()*512,y=rand()*512,r=.25+rand()*1.15;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=rand()>.5?"rgba(255,255,255,.12)":"rgba(8,18,30,.12)";ctx.fill()}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());t.colorSpace=THREE.SRGBColorSpace;return t;
 };
 const add=(p,g,m,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o};
 const tube=(p,pts,r,m,seg=64)=>{const path=new THREE.CatmullRomCurve3(pts.map(v=>new THREE.Vector3(v[0],v[1],v[2])));const o=new THREE.Mesh(new THREE.TubeGeometry(path,seg,r,8,false),m);p.add(o);return o};
 const mat=(color,roughness,texture,extra={})=>new THREE.MeshPhysicalMaterial({color,roughness,map:texture,bumpMap:texture,bumpScale:.055,clearcoat:.72,clearcoatRoughness:.22,ior:1.38,sheen:.24,sheenColor:new THREE.Color(color),sheenRoughness:.58,envMapIntensity:1.15,...extra});
 const skinTex=canvasTexture(0x783b4b,0xc77a88,stage+11),cellTex=canvasTexture(0x315e68,0x9ac6b8,stage+23),bloodTex=canvasTexture(0x681b2b,0xd94b60,stage+37),matrixTex=canvasTexture(0x263d52,0x7895a2,stage+51);
 const skin=mat(0xc47786,.34,skinTex),wet=mat(0xe7a4ae,.16,skinTex,{transparent:true,opacity:.72}),cellMat=mat(0x75a99e,.3,cellTex,{transparent:true,opacity:.94}),cellInner=mat(0x466c91,.36,matrixTex),nucleusMat=mat(0x4659a5,.22,canvasTexture(0x242e68,0x8994cf,stage+63),{clearcoat:.8}),red=mat(0xb52d46,.28,bloodTex),redLight=mat(0xe46a78,.22,bloodTex),fiber=mat(0x7aa4a5,.55,matrixTex);
 const rng=(i)=>{const v=Math.sin((stage+9)*127.1+i*311.7)*43758.5453;return v-Math.floor(v)};
 const sphere=new THREE.SphereGeometry(1,48,32);
 // Replace each playable cell's old low-poly contents with a new membrane and organelle model.
 for(const target of scene.children.filter(o=>o&&o.isGroup&&o!==rbc)){
  if(!target||!target.isGroup)continue;
  const first=target.children[0],detail=first&&first.geometry&&first.geometry.parameters&&first.geometry.parameters.detail;
  if(detail!==2)continue;
  const radius=first.geometry.parameters.radius||2.3;
  target.children.forEach(ch=>{if(!ch.userData.isObjectiveOutline){ch.userData.insaneReplacementOriginal=true;ch.visible=false}});
  const model=new THREE.Group();model.userData.insaneOnly=true;target.add(model);
  const shell=add(model,new THREE.SphereGeometry(radius,64,48),cellMat,0,0,0,1,.88,1.04);
  const inner=add(model,new THREE.SphereGeometry(radius*.88,48,32),cellInner,0,0,0,.96,.86,.98);
  // Irregular microvilli and membrane glycoprotein complexes.
  for(let i=0;i<190;i++){const y=1-2*(i+.5)/190,a=i*2.399963,rr=Math.sqrt(1-y*y),d=new THREE.Vector3(Math.cos(a)*rr,y,Math.sin(a)*rr),h=.06+rng(i)*.2;
   const stem=add(model,new THREE.CylinderGeometry(.012,.025,h,6),i%4?cellMat:wet,d.x*radius,d.y*radius*.88,d.z*radius*1.04);stem.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d);
   if(i%3===0)add(model,new THREE.SphereGeometry(.045+rng(i+500)*.035,8,6),wet,d.x*(radius+h),d.y*(radius*.88+h),d.z*(radius*1.04+h));
  }
  const nucleus=add(model,new THREE.SphereGeometry(radius*.32,48,32),nucleusMat,radius*.12,.05,0,1.08,.94,1);
  add(model,new THREE.SphereGeometry(radius*.105,32,24),mat(0x9c78b6,.25,matrixTex),radius*.2,.08,radius*.09);
  // Mitochondria: smooth outer membranes, matrix, and folded inner cristae.
  for(let i=0;i<Math.max(3,Math.round(radius*2));i++){
   const a=i*2.399963,mito=new THREE.Group();mito.position.set(Math.cos(a)*radius*.56,Math.sin(a*1.7)*radius*.42,Math.sin(a)*radius*.56);mito.rotation.set(a*.3,a,a*.7);model.add(mito);
   add(mito,new THREE.SphereGeometry(.28,24,16),mat(0xb36b43,.28,bloodTex),0,0,0,1.65,.72,.78);
   for(let k=0;k<5;k++){const z=-.19+k*.095;const pts=[[-.37,0,z],[-.2,.13,z+.04],[0,-.11,z-.03],[.2,.13,z+.03],[.37,0,z]];tube(mito,pts,.022,redLight,18)}
  }
  // Rough endoplasmic reticulum and ribosome particles.
  for(let k=0;k<4;k++){const pts=[];for(let j=0;j<24;j++){const t=j/23;pts.push([Math.sin(t*9+k)*radius*.52,Math.cos(t*13+k)*radius*.4,-radius*.7+t*radius*1.4])}tube(model,pts,.035,fiber,48)}
  for(let i=0;i<170;i++){const a=rng(i+800)*Math.PI*2,r=.55+ rng(i+900)*radius*.85,y=(rng(i+1000)-.5)*radius*.9;add(model,new THREE.SphereGeometry(.018+rng(i+1100)*.018,6,5),cellInner,Math.cos(a)*r,y,Math.sin(a)*r)}
 }
 if(campaignSide==="immune"){
  const matrix=mat(0x4c9b80,.48,matrixTex,{transparent:true,opacity:.34,side:THREE.DoubleSide});
  const membrane=mat(0x78c9a9,.27,cellTex,{transparent:true,opacity:.78});
  const immuneBlue=mat(0x5479b8,.3,matrixTex),immuneGold=mat(0xe0b76b,.3,bloodTex);
  // Independent immune-system art direction for Insane quality.
  if(stage===0){
   add(root,new THREE.SphereGeometry(1,64,40),matrix,0,0,-13,15,7,27);
   for(let i=0;i<9;i++){const z=-3-i*3.5;add(root,new THREE.TorusGeometry(8,.16,10,72),membrane,0,Math.sin(i*.6)*1.4,z,Math.PI/2,0,0,1,.78,1)}
   for(let i=0;i<24;i++)add(root,new THREE.SphereGeometry(.18+(i%4)*.07,12,9),immuneGold,Math.sin(i*2.4)*8,(i%5-2)*1.1,-3-i*1.2);
  }else if(stage===1){
   add(root,new THREE.SphereGeometry(1,64,40),mat(0x347b79,.3,cellTex,{transparent:true,opacity:.4,side:THREE.BackSide}),0,0,-12,16,9,30);
   for(let i=0;i<32;i++){const x=(i%8-3.5)*2.1,z=-3-Math.floor(i/8)*6.5;add(root,new THREE.CylinderGeometry(.07,.12,.8,10),immuneGold,x,1.1,z);add(root,new THREE.SphereGeometry(.2,12,9),immuneGold,x,1.55,z)}
  }else if(stage===2){
   add(root,new THREE.SphereGeometry(1,64,40),membrane,0,0,-12,16,9,28);
   add(root,new THREE.SphereGeometry(3.8,48,32),mat(0x4a8d82,.25,cellTex,{transparent:true,opacity:.62}),0,0,-12,1,1,.72);
   add(root,new THREE.TorusGeometry(3.5,.18,12,64),immuneGold,0,0,-12,Math.PI/2);
   for(let i=0;i<16;i++)add(root,new THREE.SphereGeometry(.18+(i%3)*.08,12,9),immuneBlue,Math.sin(i*2.4)*2.7,Math.cos(i*1.7)*2.1,-12+Math.sin(i)*1.5);
  }else if(stage===3){
   add(root,new THREE.SphereGeometry(1,64,40),matrix,0,0,-12,15,8,28);
   add(root,new THREE.SphereGeometry(3.2,48,32),membrane,-3,0,-10,1.3,1,.9);
   for(let i=0;i<9;i++)add(root,new THREE.BoxGeometry(.18,.55,.24),immuneGold,-3+(i%3-1)*.7,2.6,-10+Math.floor(i/3)*.45);
   add(root,new THREE.SphereGeometry(1.5,32,24),immuneBlue,3,0,-15,1.1,1,1);
  }else if(stage===4){
   add(root,new THREE.SphereGeometry(1,64,40),matrix,0,0,-13,16,9,30);
   for(let i=0;i<7;i++){const x=(i%3-1)*4.2,z=-6-Math.floor(i/3)*6;add(root,new THREE.SphereGeometry(1.5,24,18),membrane,x,0,z,1.3,1,1.1)}
   for(let i=0;i<18;i++){const g=new THREE.Group(),x=(i%6-2.5)*2.4,z=-5-Math.floor(i/6)*6;add(g,new THREE.CylinderGeometry(.055,.07,.65,8),immuneGold,0,-.1,0);for(const side of [-1,1]){const arm=add(g,new THREE.CylinderGeometry(.05,.06,.42,8),immuneGold,side*.16,.2,0);arm.rotation.z=side*.7}g.position.set(x,1.8,z);root.add(g)}
  }else if(stage===5){
   add(root,new THREE.SphereGeometry(1,64,40),matrix,0,0,-14,16,9,30);
   for(let i=0;i<5;i++){const x=(i%3-1)*5,z=-5-Math.floor(i/3)*8;add(root,new THREE.SphereGeometry(2.2,32,24),mat(0x9d536d,.3,bloodTex,{transparent:true,opacity:.72}),x,0,z,1.15,.9,1)}
   add(root,new THREE.SphereGeometry(1.45,32,24),immuneBlue,0,1.8,-19,1,1,1);
  }else{
   add(root,new THREE.SphereGeometry(1,64,40),matrix,0,0,-14,16,9,30);
   for(let i=0;i<24;i++){const z=-3-i*1.2,x=Math.sin(i*.72)*8,y=Math.cos(i*.51)*3;tube(root,[[x-1,y,z],[x-.2,y+.45,z-1],[x+.6,y-.35,z-2],[x+1,y,z-3]],.055,fiber,18)}
   for(let i=0;i<12;i++)add(root,new THREE.SphereGeometry(.55,18,14),membrane,Math.sin(i*2.4)*7,(i%5-2)*1.1,-5-i*2.1);
  }
  const immuneChunks=makeRenderChunks(root,root.children.slice());renderChunks=renderChunks.concat(immuneChunks);root.visible=graphicsMode==="insane";insaneBuiltStage=stage;return;
 }
 if(stage===0){
  // New oral cavity: curved mucosal tunnel, wet tongue, palatal rugae, gingiva and enamel.
  add(root,new THREE.SphereGeometry(1,64,40),skin,0,4,-13,10,5.2,25);
  add(root,new THREE.SphereGeometry(1,64,40),wet,0,-3.5,-14,8.5,1.45,24);
  for(let row=0;row<12;row++){const z=4-row*3.1,pts=[];for(let j=0;j<=32;j++){const x=-8+j*.5;pts.push([x,3.4+Math.sin(j*.29+row*.4)*.18+Math.sin(j*.83)*.07,z])}tube(root,pts,.09+(row%3)*.025,wet,72)}
  for(const side of [-1,1])for(let i=0;i<13;i++){const z=3-i*2.5,x=side*(4.6+Math.sin(i*.43)*.2);add(root,new THREE.SphereGeometry(1,24,16),mat(0xe8dfd0,.2,skinTex),x,-1.1,z,.43,.62,.38);add(root,new THREE.SphereGeometry(1,20,12),skin,x,-1.65,z,.52,.22,.45)}
  for(let i=0;i<90;i++){const x=(rng(i)-.5)*14,z=-3-rng(i+100)*27,y=-1.8+rng(i+200)*.35;add(root,new THREE.SphereGeometry(.025+rng(i+300)*.04,7,5),wet,x,y,z)}
 }else if(stage===1||stage===2||stage===3){
  // New cytoplasm chamber: suspended extracellular matrix, membrane sheets and organelles.
  const wall=add(root,new THREE.SphereGeometry(1,48,32),mat(0x285a62,.4,cellTex,{transparent:true,opacity:.18,side:THREE.BackSide}),0,0,-12,18,10,32);
  for(let i=0;i<28;i++){const pts=[];for(let j=0;j<18;j++){const t=j/17;pts.push([(rng(i*30+j)-.5)*24,(rng(i*30+j+700)-.5)*11,-2-t*34])}tube(root,pts,.025+rng(i+300)*.045,fiber,36)}
  for(let i=0;i<18;i++){const x=(rng(i+400)-.5)*17,y=(rng(i+500)-.5)*7,z=-4-rng(i+600)*30;add(root,new THREE.SphereGeometry(.35+rng(i+700)*.6,28,18),mat(0x638f7d,.36,cellTex),x,y,z,1.5,.7,.9)}
  if(stage===2){const nuc=add(root,new THREE.SphereGeometry(1,64,48),nucleusMat,0,.1,-5,5.8,4.4,7);add(root,new THREE.SphereGeometry(1,48,32),mat(0x7383c0,.3,matrixTex,{transparent:true,opacity:.22}),0,.1,-5,5.95,4.55,7.15);for(let i=0;i<80;i++){const a=i*2.399963,yy=Math.sin(a)*3.5,xx=Math.cos(a)*4.5,zz=-5+Math.sin(a*1.7)*5;tube(root,[[xx,yy,zz],[xx*1.03,yy+.18,zz+.3],[xx*.97,yy-.15,zz-.3]],.035,redLight,16)}}
  if(stage===3){for(let i=0;i<14;i++){const x=(i%2?1:-1)*(3.4+(i%5)*1.25),y=(i%3-1)*1.6,z=-4-Math.floor(i/2)*4.6;const m=new THREE.Group();m.position.set(x,y,z);root.add(m);add(m,new THREE.SphereGeometry(1,40,28),mat(0xb47a48,.27,bloodTex),0,0,0,1.8,.72,.82);for(let k=0;k<12;k++){const zz=-.48+k*.08;tube(m,[[-1.2,.05,zz],[-.55,.35,zz+.08],[0,-.28,zz-.05],[.6,.28,zz+.04],[1.2,.02,zz]],.035,redLight,24)}}}
 }else if(stage===6){
  // A dedicated research lab finale, visually separate from the bloodstream.
  add(root,new THREE.SphereGeometry(1,48,32),mat(0x294b68,.5,matrixTex,{transparent:true,opacity:.22,side:THREE.BackSide}),0,0,-12,18,10,32);
  for(let i=0;i<7;i++){const x=-9+i*3,z=-8-(i%3)*6;add(root,new THREE.BoxGeometry(1.7,1.2,1.2),mat(0x527d9b,.28,matrixTex),x,-1,z);add(root,new THREE.BoxGeometry(1.25,.08,.08),mat(0x7ee5ed,.2,cellTex),x,.0,z)}
  for(let i=0;i<24;i++){const x=(rng(i+1800)-.5)*22,y=(rng(i+1900)-.5)*8,z=-3-rng(i+2000)*30;add(root,new THREE.SphereGeometry(.06,8,6),mat(0x8fd9ee,.2,matrixTex),x,y,z)}
 }else{
  // New vascular lumen: layered endothelium and deformable biconcave erythrocytes.
  const vessel=add(root,new THREE.CylinderGeometry(12.2,12.2,52,64,1,true),mat(0x8f3449,.3,skinTex,{side:THREE.BackSide}),0,0,-13);vessel.rotation.x=Math.PI/2;
  for(let side of [-1,1])for(let k=0;k<5;k++){const pts=[];for(let j=0;j<=28;j++){const z=11-j*1.55,theta=j*.18+k*.35;pts.push([side*(11.6+Math.sin(theta)*.22),Math.sin(theta*1.3)*.55+(k-2)*.19,z])}tube(root,pts,.16,skin,64)}
  for(let i=0;i<48;i++){const x=(rng(i+1200)-.5)*19,y=(rng(i+1300)-.5)*7,z=-2-rng(i+1400)*42,g=new THREE.Group();g.position.set(x,y,z);g.rotation.set(rng(i+1500)*.35,rng(i+1600)*6,rng(i+1700)*.35);root.add(g);
   const profile=[];for(let j=0;j<=24;j++){const r=j/24;const h=.34*(1-r*r)-.16*Math.exp(-r*r/.12);profile.push(new THREE.Vector2(1.12*r,h))}
   const disc=add(g,new THREE.LatheGeometry(profile,48),red);disc.rotation.x=Math.PI/2;
   add(g,new THREE.TorusGeometry(.82,.055,10,64),redLight,0,0,0,1,.35,.9);
   for(let k=0;k<36;k++){const a=k/36*Math.PI*2;add(g,new THREE.SphereGeometry(.018,6,5),redLight,Math.cos(a)*.96,.05,Math.sin(a)*.78)}
  }
 }
 // Biological microarchitecture: real tissue is layered, fibrous and full of fluid-scale detail.
 if(stage===0){
  // Tongue papillae and saliva films give the oral cavity a living mucosal surface.
  const papillaMat=mat(0xc77d8a,.28,skinTex,{clearcoat:.88});
  for(let i=0;i<260;i++){
   const u=(rng(i+2300)-.5)*7.6,z=-7-rng(i+2400)*13;
   const edge=Math.sqrt(Math.max(.08,1-(u/4.3)*(u/4.3)));
   const y=-2.12+edge*.18;
   const h=.035+rng(i+2500)*.11;
   const papilla=add(root,new THREE.ConeGeometry(.025+rng(i+2600)*.035,h,5),papillaMat,u,y,z);
   papilla.rotation.z=(rng(i+2700)-.5)*.5;
  }
  for(let i=0;i<34;i++){
   const x=(rng(i+2800)-.5)*10,y=-1.45+rng(i+2900)*.35,z=-4-rng(i+3000)*22;
   const droplet=add(root,new THREE.SphereGeometry(.045+rng(i+3100)*.055,10,8),wet,x,y,z,1,1.4,1);
   droplet.userData.insaneOnly=true;
  }
 }
 if(stage===4||stage===5){
  // Endothelial lining: flattened cells and nuclei follow the curved vessel wall.
  const endo=mat(0x9c5965,.3,skinTex,{transparent:true,opacity:.86,side:THREE.DoubleSide,clearcoat:.9});
  const endoNucleus=mat(0x51364e,.24,matrixTex,{clearcoat:.8});
  for(let ring=0;ring<2;ring++)for(let i=0;i<26;i++){
   const a=i/26*Math.PI*2+ring*.12,z=-2-(i%13)*3.05-ring*1.45,r=11.72;
   const x=Math.cos(a)*r,y=Math.sin(a)*r;
   const cell=add(root,new THREE.SphereGeometry(1,18,12),endo,x,y,z,.72,.2,1.28);
   cell.rotation.z=a;cell.rotation.y=-a;
   add(root,new THREE.SphereGeometry(.18,12,8),endoNucleus,x*.985,y*.985,z,.24,.11,.34);
  }
  // Plasma proteins and dissolved particles create scale and depth inside the lumen.
  const positions=new Float32Array(720*3),colors=new Float32Array(720*3);
  for(let i=0;i<720;i++){
   const a=rng(i+3200)*Math.PI*2,r=Math.sqrt(rng(i+3300))*9.7;
   positions[i*3]=Math.cos(a)*r;positions[i*3+1]=Math.sin(a)*r;positions[i*3+2]=-2-rng(i+3400)*39;
   const warm=.55+rng(i+3500)*.4;colors[i*3]=warm;colors[i*3+1]=.62+rng(i+3600)*.28;colors[i*3+2]=.68+rng(i+3700)*.25;
  }
  const plasmaGeometry=new THREE.BufferGeometry();plasmaGeometry.setAttribute("position",new THREE.BufferAttribute(positions,3));plasmaGeometry.setAttribute("color",new THREE.BufferAttribute(colors,3));
  const plasma=new THREE.Points(plasmaGeometry,new THREE.PointsMaterial({size:.035,vertexColors:true,transparent:true,opacity:.52,depthWrite:false,sizeAttenuation:true}));
  plasma.name="Suspended plasma proteins";root.add(plasma);
  // Delicate elastin/collagen strands beneath the endothelial surface.
  for(let i=0;i<18;i++){
   const a=i/18*Math.PI*2,pts=[];
   for(let j=0;j<24;j++){const z=8-j*1.9,theta=a+Math.sin(j*.38+i)*.045;pts.push([Math.cos(theta)*12.08,Math.sin(theta)*12.08,z])}
   tube(root,pts,.018+(i%3)*.006,fiber,52);
  }
 }
 // Soft subsurface-style rim illumination separates translucent membranes from their interiors.
 const rimA=new THREE.PointLight(stage===0?0xffa0a8:0x9bdde4,18,24);rimA.position.set(-9,7,-15);root.add(rimA);
 const rimB=new THREE.PointLight(stage===4||stage===5?0xff7184:0x83baff,13,22);rimB.position.set(8,-5,-23);root.add(rimB);
 // Rebuild playable red blood cell with a new biconcave, high-resolution model.
 if(rbc&&rbc.isGroup){rbc.children.forEach(ch=>{if(!ch.userData.isObjectiveOutline){ch.userData.insaneReplacementOriginal=true;ch.visible=false}});const discGroup=new THREE.Group();discGroup.userData.insaneOnly=true;rbc.add(discGroup);const profile=[];for(let j=0;j<=40;j++){const r=j/40;profile.push(new THREE.Vector2(2.2*r,.48*(1-r*r)-.22*Math.exp(-r*r/.1)))}const disc=add(discGroup,new THREE.LatheGeometry(profile,64),red);disc.rotation.x=Math.PI/2;add(discGroup,new THREE.TorusGeometry(1.85,.09,12,72),redLight,0,0,0,1,.35,.9);}
 const insaneChunks=makeRenderChunks(root,root.children.slice());renderChunks=renderChunks.concat(insaneChunks);root.visible=graphicsMode==="insane";insaneBuiltStage=stage;
}
function scheduleInsaneDetails(token=stageBuildToken){
 if(graphicsMode!=="insane"||insaneBuiltStage===stage)return;
 requestAnimationFrame(()=>{
  if(token!==stageBuildToken||graphicsMode!=="insane"||insaneBuiltStage===stage||!scene)return;
  createInsaneDetails();
  applyGraphicsMode();
 });
}
function applyStageEnvironment(){
 const palettes=[
  {bg:0x2a101e,fog:0x4b1e35,floor:0x57283a,light:0xffb1a1,accent:0xff6f91},
  {bg:0x071d27,fog:0x123b45,floor:0x103b43,light:0x8df5e4,accent:0x48c9bd},
  {bg:0x10122f,fog:0x25245b,floor:0x191d49,light:0x9baaff,accent:0x8e91ff},
  {bg:0x17241c,fog:0x304d32,floor:0x263d2a,light:0xb7ed9b,accent:0x9bdc75},
  {bg:0x260d19,fog:0x4b1727,floor:0x351522,light:0xff8c9c,accent:0xff526f},
  {bg:0x071b2a,fog:0x12384c,floor:0x0d2b3b,light:0x78d9ed,accent:0x45c7e8},
  {bg:0x101a2a,fog:0x253b55,floor:0x1a2b40,light:0x9ad8ff,accent:0x7eabff}
 ];
 const immunePalettes=[
  {bg:0x062a2b,fog:0x0d5550,floor:0x123c37,light:0x9fffe0,accent:0x43d6b1},
  {bg:0x082d36,fog:0x14596a,floor:0x123c49,light:0x9cefff,accent:0x58dce8},
  {bg:0x102b2b,fog:0x1a6254,floor:0x17463b,light:0xb5ffd2,accent:0x6ce7a5},
  {bg:0x102b38,fog:0x1b6170,floor:0x174450,light:0x9eeaff,accent:0x5bd8d2},
  {bg:0x17302d,fog:0x356b4f,floor:0x204a39,light:0xc1ffb2,accent:0x8de77a},
  {bg:0x102a36,fog:0x205b6d,floor:0x174451,light:0x9be9ff,accent:0x61cde8},
  {bg:0x102e2b,fog:0x27634f,floor:0x1c493a,light:0xc4ffd1,accent:0x82e9a6}
 ];
 const p=campaignSide==="immune"?immunePalettes[stage]:palettes[stage];stageBackground=p.bg;stageFog=p.fog;scene.background.setHex(p.bg);scene.fog=new THREE.FogExp2(p.fog,graphicsMode==="low"?.052:.026);const envStart=scene.children.length;
 const floor=scene.children.find(o=>o.geometry&&o.geometry.type==="PlaneGeometry"&&o.geometry.parameters.width===90);
 if(floor){floor.material.color.setHex(p.floor);floor.visible=graphicsMode!=="insane";}
 scene.children.filter(o=>o.isLight&&o.type==="DirectionalLight").forEach(o=>o.color.setHex(p.light));
 if(campaignSide==="immune"){
  if(graphicsMode!=="high"){environmentObjects=[];environmentBuiltStage=-1;return}
  if(environmentBuiltStage===stage)return;
  const soft=new THREE.MeshPhongMaterial({color:p.accent,emissive:p.accent,emissiveIntensity:.08,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false});
  const deep=new THREE.MeshPhongMaterial({color:0x236b62,emissive:0x0b2928,transparent:true,opacity:.34,side:THREE.DoubleSide,depthWrite:false});
  for(let i=0;i<18;i++){
   const side=i%2===0?-1:1,x=side*(8+(i%4)*1.8),z=-2-Math.floor(i/2)*4.5,y=(i%3-1)*2.2;
   const tissue=new THREE.Mesh(new THREE.SphereGeometry(1,9,7),i%3===0?soft:deep);
   tissue.position.set(x,y,z);tissue.scale.set(2.4+(i%3)*.4,1.4+(i%2)*.5,3.2);scene.add(tissue);
  }
  for(let i=0;i<28;i++){
   const particle=new THREE.Mesh(new THREE.SphereGeometry(.12+(i%4)*.035,7,5),new THREE.MeshBasicMaterial({color:i%3===0?0xb5ffd8:0x62c9bc,transparent:true,opacity:.38,depthWrite:false}));
   particle.position.set(Math.sin(i*2.4)*10,(i%7-3)*1.35,-2-i*1.25);scene.add(particle);
  }
  environmentObjects=scene.children.slice(envStart);renderChunks=makeRenderChunks(scene,environmentObjects);environmentObjects=renderChunks;environmentBuiltStage=stage;return;
 }
 // The detailed stage dressing is only used in High Quality. Low and Insane
 // have their own lighter / replacement environments, so don't build hidden meshes.
 if(graphicsMode!=="high"){environmentObjects=[];environmentBuiltStage=-1;return}
 if(environmentBuiltStage===stage)return;
 const rng=(n)=>{const x=Math.sin((stage+3)*127.1+n*311.7)*43758.5453;return x-Math.floor(x)};
 const phong=(color,emissive=color,opacity=1)=>new THREE.MeshPhongMaterial({color,emissive,emissiveIntensity:.12,transparent:opacity<1,opacity,side:THREE.DoubleSide,depthWrite:opacity===1});
 const add=(geo,mat,x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.set(sx,sy,sz);scene.add(m);return m};
 // Low-poly environmental dressing: all scenery is visual-only and uses no real-time shadows.
 const soft=phong(p.accent,p.accent,.13),deep=phong(p.floor,p.accent,.32),glow=new THREE.MeshBasicMaterial({color:p.light,transparent:true,opacity:.18});
 for(let i=0;i<12;i++){
  const x=(rng(i+1)-.5)*38,z=-4-rng(i+29)*38,y=-1+rng(i+53)*8;
  const geo=stage===4?new THREE.SphereGeometry(.42+rng(i+71)*.2,7,5):new THREE.IcosahedronGeometry(.7+rng(i+71)*.6,1);
  add(geo,soft,x,y,z,0,0,0,1.2,.8,1);
 }
 if(stage===0){
  // Mouth and throat: fleshy palate, curved tissue folds and tooth-like enamel forms.
  add(new THREE.SphereGeometry(1,12,8),phong(0x9e4567,0x4b142d,.55),0,5,-7,0,0,0,7,.65,13);
  for(let i=0;i<7;i++){
   const z=-2-i*4;
   const fold=add(new THREE.TorusGeometry(5.8,.22,5,24),phong(0xc66b85,0x64243e,.48),0,0,z,Math.PI/2,0,0,1,.72,1);
   fold.scale.set(1,.72,1);
   for(const side of [-1,1])add(new THREE.ConeGeometry(.48,1.35,6),phong(0xe9c6b8,0x6a3b46,.9),side*4.4,-1.7,z,Math.PI,0,side*.12);
  }
 }else if(stage===1){
  // Cell membrane chamber: layered translucent membrane sheets and receptor stalks.
  for(const side of [-1,1]){
   add(new THREE.SphereGeometry(1,12,8),deep,side*10,0,-9,0,0,side*.12,2.1,5.5,18);
   for(let i=0;i<9;i++){
    const z=7-i*3.8;
    add(new THREE.CylinderGeometry(.12,.2,1.4,5),soft,side*(8.2+rng(i+side*17)*.5),.2,z,0,0,side*.35);
    add(new THREE.SphereGeometry(.34,6,5),glow,side*8.2,1,z);
   }
  }
  for(let i=0;i<5;i++)add(new THREE.TorusGeometry(7.2,.12,5,28),soft,0,0,-18+i*5,Math.PI/2,0,0,1,.78,1);
 }else if(stage===2){
  // Nucleus / DNA vault: oversized nuclear envelope and luminous chromatin ribbons.
  add(new THREE.SphereGeometry(1,16,10),phong(0x333b9c,0x3e42db,.16),0,0,-7,0,0,0,10,6,10);
  for(let strand=0;strand<3;strand++){
   const pts=[];for(let j=0;j<28;j++){const t=j/27;pts.push(new THREE.Vector3(Math.sin(t*12+strand*2.1)*(4.5+strand*.55),Math.cos(t*12+strand*2.1)*2.8,-22+t*30))}
   const curve=new THREE.CatmullRomCurve3(pts);
   add(new THREE.TubeGeometry(curve,44,.075,4,false),new THREE.MeshBasicMaterial({color:strand%2?0x65cfff:0xc17aff,transparent:true,opacity:.55}),0,0,0);
  }
  for(let i=0;i<8;i++)add(new THREE.SphereGeometry(.55,7,5),phong(0x6669b9,0x4d51d8,.38),(rng(i+8)-.5)*15,(rng(i+28)-.5)*7,-20+rng(i+48)*30);
 }else if(stage===3){
  // Resource chamber: giant mitochondria with cristae, vacuoles and soft bioluminescence.
  for(let i=0;i<6;i++){
   const side=i%2?1:-1,z=-5-Math.floor(i/2)*10,y=(i%3-1)*2.1;
   add(new THREE.SphereGeometry(1,12,8),phong(0x668c48,0x294c26,.48),side*(7.5+rng(i+3)*1.2),y,z,.0,0,0,2.5,1.25,1.15);
   for(let k=0;k<4;k++)add(new THREE.TorusGeometry(.65+k*.13,.045,4,12),phong(0xb4dc79,0x527d38,.65),side*(7.5+rng(i+3)*1.2),y+(k-1.5)*.25,z,0,Math.PI/2,k*.4,.8,1,.8);
  }
  for(let i=0;i<10;i++)add(new THREE.SphereGeometry(.55+rng(i+40)*.65,7,5),phong(0xa5d77b,0x456c38,.2), (rng(i+70)-.5)*22,(rng(i+90)-.5)*8,-3-rng(i+110)*30);
 }else if(stage===4){
  // Bloodstream: vessel wall rings and drifting biconcave red blood cells.
  for(let i=0;i<10;i++)add(new THREE.TorusGeometry(10.8,.48,6,24),phong(0x9b3c52,0x4d1728,.34),0,0,8-i*5,Math.PI/2,0,0,1,.82,1);
  for(let i=0;i<9;i++){
   const x=(rng(i+2)-.5)*15,y=(rng(i+22)-.5)*6,z=-2-rng(i+42)*34;
   const cell=add(new THREE.SphereGeometry(1,12,8),phong(0xc63e55,0x5e172b,.62),x,y,z,0,0,rng(i+62)*Math.PI,1.35,.3,1.05);
   add(new THREE.TorusGeometry(.83,.09,5,16),phong(0xf07882,0x72283a,.65),x,y+.08,z,0,0,0,1.15,.3,.9);
  }
 }else if(stage===5){
  // Outbreak tissue battlefield: vessel branches, layered cell clusters and immune signal nodes.
  for(let side of [-1,1]){
   for(let i=0;i<5;i++){
    const z=-4-i*7,y=(i%2?1.8:-1.8);
    add(new THREE.SphereGeometry(1,10,7),phong(0x276e83,0x164052,.42),side*(8.5+rng(i+side*20)),y,z,0,0,0,2.5,2,2.2);
    add(new THREE.TorusGeometry(2.1,.16,5,16),glow,side*8.5,y,z,Math.PI/2,0,0,1,.8,1);
   }
  }
  for(let i=0;i<12;i++){
   const x=(rng(i+130)-.5)*26,y=(rng(i+150)-.5)*7,z=-4-rng(i+170)*32;
   add(new THREE.OctahedronGeometry(.35,0),glow,x,y,z,rng(i+190)*3,rng(i+210)*3,0);
  }
 }
 // Medium-detail biological surface pass: irregular tissue, extracellular fibers and layered membranes.
 const tissue=(color,roughness=.82,opacity=1)=>new THREE.MeshStandardMaterial({color,roughness,metalness:0,transparent:opacity<1,opacity,side:THREE.DoubleSide,depthWrite:opacity===1});
 const fiber=(points,radius,material,segments=28)=>{const curve=new THREE.CatmullRomCurve3(points.map(v=>new THREE.Vector3(v[0],v[1],v[2])));return add(new THREE.TubeGeometry(curve,segments,radius,5,false),material,0,0,0)};
 const organic=(x,y,z,sx,sy,sz,color,opacity=1)=>add(new THREE.SphereGeometry(1,12,9),tissue(color,.9,opacity),x,y,z,0,0,0,sx,sy,sz);
 const collagen=tissue(stage===0?0x9f526a:stage===4?0x8d3549:0x397b8a,.94,.48);
 const membrane=tissue(stage===0?0xb45b76:stage===4?0xa94359:0x347e83,.76,.3);
 if(stage===0){
  // Mucosal folds with uneven contours and fine connective-tissue strands.
  for(let row=0;row<4;row++){
   const z=-5-row*8,pts=[];
   for(let j=0;j<=10;j++){const x=-9+j*1.8;pts.push([x,2.2+Math.sin(j*.8+row)*.42,z+Math.sin(j*.55)*.35])}
   fiber(pts,.24,collagen,32);
   for(let j=0;j<8;j++)organic(-7+j*2,2.15+Math.sin(j*.8+row)*.4,z-.1,.35,.22,.55,0xc4778d,.55);
  }
  for(let side of [-1,1])for(let i=0;i<5;i++)organic(side*(3.6+i*.24),-1.85,-3-i*6,.42,.7,.55,0xe7c9b8,.92);
  fiber([[-5,-.9,2],[-3,-.55,-3],[0,-.72,-7],[3,-.5,-11],[5,-.8,-16]],.12,membrane,38);
 }else if(stage===1){
  // Lipid-bilayer-like sheets with uneven protein channels and extracellular fibers.
  for(let side of [-1,1]){
   for(let layer=0;layer<3;layer++){
    const pts=[];for(let j=0;j<=12;j++){const z=9-j*3.1;pts.push([side*(9.2+Math.sin(j*.9+layer)*.48),-1.15+layer*.22+Math.sin(j*.7)*.22,z])}
    fiber(pts,.18-layer*.025,membrane,36);
   }
   for(let i=0;i<12;i++){const z=8-i*2.6,y=-.7+Math.sin(i*1.4)*.8;organic(side*(8.8+Math.sin(i*.9)*.35),y,z,.2,.38,.22,0x71c6bb,.7)}
  }
  for(let i=0;i<9;i++){const z=7-i*3.5;fiber([[-7,2.2,z],[0,2.7+Math.sin(i)*.3,z-1],[7,2.1,z]],.07,collagen,24)}
 }else if(stage===2){
  // Nuclear lamina, chromatin bundles and a few nucleolar bodies.
  organic(0,.1,-8,8.8,5.2,8.8,0x414caa,.11);
  for(let i=0;i<7;i++){
   const y=-2.6+i*.82,pts=[];
   for(let j=0;j<=18;j++){const z=7-j*1.9,x=Math.sin(j*.72+i*1.13)*4.7+Math.cos(j*.31+i)*.7;pts.push([x,y+Math.sin(j*.8+i)*.38,z])}
   fiber(pts,.045+(i%3)*.018,i%2?phong(0x7c8be8,0x303d9a,.7):phong(0xb47ce0,0x53368e,.68),42);
  }
  for(let i=0;i<6;i++)organic((rng(i+250)-.5)*10,(rng(i+270)-.5)*4,-12-rng(i+290)*18,.45,.35,.5,0x7777c6,.65);
 }else if(stage===3){
  // Mitochondrial outer membranes and folded inner membranes, with realistic cristae.
  for(let i=0;i<5;i++){
   const x=(i%2?1:-1)*(5.5+(i%3)*1.1),y=(i%3-1)*1.8,z=-7-Math.floor(i/2)*8;
   organic(x,y,z,2.25,.82,.95,0x648d4c,.72);
   for(let k=0;k<5;k++){const zz=z-.62+k*.3;fiber([[x-1.55,y+.05,zz],[x-.65,y+.42,zz+.18],[x+.1,y-.25,zz-.12],[x+1.45,y+.05,zz]],.065,phong(0xb5d77b,0x526d36,.9),20)}
  }
  for(let i=0;i<14;i++)organic((rng(i+310)-.5)*20,(rng(i+330)-.5)*5,-3-rng(i+350)*28,.3,.22,.3,0xb6d78c,.35);
 }else if(stage===4){
  // Vessel endothelium: continuous curved wall layers and red-cell membrane detail.
  for(let side of [-1,1]){
   const pts=[];for(let j=0;j<=16;j++){const z=10-j*2.7;pts.push([side*(10.3+Math.sin(j*.55)*.32),-1.1+Math.sin(j*.8)*.28,z])}
   fiber(pts,.48,collagen,48);
   const inner=[];for(let j=0;j<=16;j++){const z=10-j*2.7;inner.push([side*(9.85+Math.sin(j*.55)*.32),1.05+Math.sin(j*.8)*.24,z])}
   fiber(inner,.3,membrane,48);
  }
  for(let i=0;i<7;i++){const x=(rng(i+370)-.5)*13,y=(rng(i+390)-.5)*4,z=-4-rng(i+410)*30;organic(x,y,z,1.05,.24,.72,0xd34a5b,.38)}
 }else if(stage===5){
  // Interconnected tissue matrix and branching capillary-like fibers around target cells.
  for(let side of [-1,1]){
   for(let i=0;i<5;i++){
    const z=-4-i*7,y=(i%2?2.2:-2.2),x=side*(8.2+Math.sin(i)*.7);
    organic(x,y,z,2.1,1.65,2.25,0x28677b,.4);
    fiber([[side*5,y,z+2],[side*7,y+.8,z],[side*9,y-.4,z-2],[side*11,y,z-4]],.12,collagen,26);
   }
  }
  for(let i=0;i<18;i++){const x=(rng(i+430)-.5)*22,y=(rng(i+450)-.5)*6,z=-3-rng(i+470)*34;organic(x,y,z,.18,.14,.2,0x62b4c2,.5)}
 }
 if(stage===0||stage===4||stage===5){
  const tube=new THREE.Mesh(new THREE.CylinderGeometry(13,13,48,16,1,true),new THREE.MeshPhongMaterial({color:p.accent,transparent:true,opacity:.045,side:THREE.DoubleSide,depthWrite:false}));
  tube.rotation.x=Math.PI/2;tube.position.set(0,0,-13);scene.add(tube);
 }
 environmentObjects=scene.children.slice(envStart);renderChunks=makeRenderChunks(scene,environmentObjects);environmentObjects=renderChunks;for(let i=0;i<environmentObjects.length;i++)environmentObjects[i].visible=true;
 environmentBuiltStage=stage;
}
function currentObjectiveTargets(){
 const desired=[],add=obj=>{if(obj&&obj.parent&&!desired.includes(obj))desired.push(obj)};
 if(campaignSide==="immune"){
  if(stage===2||stage===5)targets.forEach(add);else add(missionMarkers[missionStep]);
 }else{
  if(stage===0){if(missionStep===0)add(missionMarkers[0]);else add(targets[targets.length-1])}
  else if(stage===1)add(missionMarkers[missionStep]);
  else if(stage===2){if(missionStep===0)add(missionMarkers[0]);else add(targets[targets.length-1])}
  else if(stage===3)orbs.forEach(add);
  else if(stage===4){if(missionStep===0)add(missionMarkers[0]);else add(targets[0])}
  else if(stage===5)targets.forEach(add);
  else if(stage===6)add(targets[missionStep]||targets[0]);
 }
 return desired;
}
function syncObjectiveOutlines(){
 if(!scene||!THREE)return;
 const active=new Set(currentObjectiveTargets());
 for(const obj of targets.concat(missionMarkers,orbs)){
  if(!obj||!obj.children)continue;
  let ring=obj.userData.objectiveOutline;
  if(!ring){const radius=obj.userData.objectiveRadius||1.15;ring=new THREE.Mesh(new THREE.TorusGeometry(radius*1.22,.055,8,48),new THREE.MeshBasicMaterial({color:campaignSide==="immune"?0x48f0c5:0xff334f,transparent:true,opacity:.98,depthTest:false,depthWrite:false}));ring.name="Objective outline";ring.userData.isObjectiveOutline=true;ring.rotation.x=Math.PI/2;ring.position.y=-(obj.userData.objectiveRingDrop||.75);ring.renderOrder=80;obj.add(ring);obj.userData.objectiveOutline=ring}
  ring.visible=active.has(obj);ring.material.color.setHex(campaignSide==="immune"?0x48f0c5:0xff334f);
 }
}
function createNavigationGuide(){
 if(!scene||!THREE||navigationGuide)return;
 navigationGuide=new THREE.Group();navigationGuide.name="Animated objective navigation path";navigationGuide.renderOrder=70;
 const geometry=new THREE.BufferGeometry();geometry.setAttribute("position",new THREE.BufferAttribute(new Float32Array(28*3),3));
 const color=campaignSide==="immune"?0x42f5c5:0xff405b;
 navigationLine=new THREE.Line(geometry,new THREE.LineBasicMaterial({color,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}));
 navigationLine.frustumCulled=false;navigationGuide.add(navigationLine);navigationDots=[];
 const dotGeo=new THREE.SphereGeometry(.075,7,6);
 for(let i=0;i<12;i++){const dot=new THREE.Mesh(dotGeo,new THREE.MeshBasicMaterial({color,transparent:true,opacity:.95,depthWrite:false,blending:THREE.AdditiveBlending}));dot.renderOrder=72;navigationGuide.add(dot);navigationDots.push(dot)}
 scene.add(navigationGuide);
}
function updateNavigationGuide(now){
 if(!navigationGuide||!player||!scene)return;
 const candidates=currentObjectiveTargets().filter(o=>o&&o.parent);
 if(!candidates.length){navigationGuide.visible=false;return}
 const target=candidates.length===1?candidates[0]:candidates.reduce((best,o)=>player.position.distanceToSquared(o.position)<player.position.distanceToSquared(best.position)?o:best,candidates[0]);
 const start=player.position.clone();start.y=Math.max(.22,player.position.y+.12);
 const end=target.getWorldPosition(new THREE.Vector3());end.y=Math.max(.28,end.y+(target.userData.objectiveRadius||.6)*.35);
 if(start.distanceToSquared(end)<1.8){navigationGuide.visible=false;return}
 navigationGuide.visible=true;
 const mid=start.clone().lerp(end,.5);mid.y=Math.max(start.y,end.y)+.7;
 const curve=new THREE.QuadraticBezierCurve3(start,mid,end),attr=navigationLine.geometry.attributes.position;
 for(let i=0;i<attr.count;i++){const p=curve.getPoint(i/(attr.count-1));attr.setXYZ(i,p.x,p.y,p.z)}
 attr.needsUpdate=true;navigationLine.geometry.computeBoundingSphere();
 const color=campaignSide==="immune"?0x42f5c5:0xff405b;navigationLine.material.color.setHex(color);
 for(let i=0;i<navigationDots.length;i++){const t=(i/navigationDots.length+now*.00016)%1,p=curve.getPoint(t);navigationDots[i].position.copy(p);navigationDots[i].scale.setScalar(.65+.35*Math.sin(now*.008+i*1.7));navigationDots[i].material.color.setHex(color)}
}
function buildFinalBattle(){
 battleActive=true;stability=100;const immuneSide=campaignSide==="immune",count=immuneSide?(difficulty==="easy"?5:difficulty==="hard"?9:7):(difficulty==="easy"?4:difficulty==="hard"?6:5);
 for(let i=0;i<count;i++){const x=((i%3)-1)*5.2+(Math.floor(i/3)%2)*1.4,z=-5-Math.floor(i/3)*5.2;const enemy=immuneSide?makeVirus():makeKillerTCell(new THREE.Vector3(x,0,z));if(immuneSide){enemy.position.set(x,0,z);scene.add(enemy)}enemy.userData.battleHP=immuneSide?2:2;enemy.userData.battleMaxHP=enemy.userData.battleHP;const aura=new THREE.Mesh(new THREE.TorusGeometry(1.25,.045,6,28),new THREE.MeshBasicMaterial({color:immuneSide?0xc45cff:0x55f2c1,transparent:true,opacity:.8}));aura.rotation.x=Math.PI/2;aura.position.y=-.55;enemy.add(aura);battleEnemies.push(enemy)}
 msg(immuneSide?"FINAL BATTLE — stop the invading Virus X particles!":"FINAL BATTLE — survive the cytotoxic immune-cell assault!");
}
function finishBattle(won){battleActive=false;done=true;battleEnemies.forEach(e=>{if(e.parent)scene.remove(e)});battleEnemies=[];$("storyGoal").textContent=won?"Victory — the battle is over and the tissue is under control.":"Defeat — the opposing side overwhelmed the tissue.";$("storyNext").textContent="Play again";$("storyNext").classList.remove("hidden");msg(won?(campaignSide==="immune"?"IMMUNE SYSTEM VICTORY — Virus X has been contained.":"VIRUS X VICTORY — the immune defenses have been overwhelmed."):"BATTLE LOST — the opposing side took control of the tissue.");try{localStorage.removeItem(saveKey)}catch(e){}}
function attackBattleTarget(){if(!battleActive||battleCooldown>0)return;let target=null,best=14.44;for(const enemy of battleEnemies){if(!enemy.parent)continue;const d=player.position.distanceToSquared(enemy.position);if(d<best){best=d;target=enemy}}if(!target){msg("Move closer to an opponent to attack.");return}battleCooldown=.48;target.userData.battleHP--;target.scale.setScalar(target.userData.battleHP/target.userData.battleMaxHP*.12+.88);if(target.userData.battleHP<=0){scene.remove(target);battleEnemies=battleEnemies.filter(e=>e!==target);energy++;missionStep=energy;$("storyEnergy").textContent=energy;updateHUD();msg("Opponent defeated — "+battleEnemies.length+" remaining.");if(!battleEnemies.length)finishBattle(true)}else msg(campaignSide==="immune"?"Immune attack hit. Keep pressure on the virus!":"Viral attack hit. Keep pushing through the immune cells!")}
function buildStage(){
 stageBuildToken++;missionStep=0;missionMarkers=[];
 clearStage();floatObjects=scene.children.filter(o=>o.userData.float);player.position.set(0,0,10);stability=100;done=false;applyStageEnvironment();
 if(campaignSide==="immune"){buildImmuneStage()}else{
  if(stage===0){for(let i=0;i<7;i++){const c=makeCell(new THREE.Vector3(Math.sin(i*.7)*3,-.1,-i*3),0x873c64,2.4);targets.push(c)}missionMarkers.push(marker(new THREE.Vector3(0,0,-7),0x78e9d4,.82,"Mucus barrier"));targets.push(marker(new THREE.Vector3(4.2,0,-17),0x63f2d8,1.15,"Throat cell"))}
 if(stage===1){targets.push(makeCell(new THREE.Vector3(0,0,-3),0x168a9a,3.1));missionMarkers.push(marker(new THREE.Vector3(-4,0,-1),0xffc86b,.72,"Matching receptor"));missionMarkers.push(marker(new THREE.Vector3(0,0,-3),0x68f1e0,.8,"Membrane entry"));targets.push(marker(new THREE.Vector3(0,0,-3),0x68f1e0,.8,"Cell membrane"));[[-5.5,6.5],[0,6.5],[5.5,6.5],[-5.5,3.2],[2.5,3.2],[7,3.2],[-5.5,0],[0,0],[5.5,0],[-5.5,-2.1],[2.5,-2.1],[7,-2.1]].forEach((p,i)=>makeObstacle(new THREE.Vector3(p[0],i%3===0?.2:-.1,p[1]),i%5===0?1.45:1.25,i%2))}
 if(stage===2){missionMarkers.push(marker(new THREE.Vector3(0,0,-1),0x65d9ce,.72,"Cytoplasm"));[[-5.5,7], [0,7],[5.5,7],[-5.5,4],[2.5,4],[7,4],[-5.5,1],[0,1],[5.5,1],[-5.5,-2],[2.5,-2],[7,-2]].forEach((p,i)=>makeObstacle(new THREE.Vector3(p[0],i%4===0?.25:-.1,p[1]),i%4===0?1.5:1.3,i%2));const nucleus=new THREE.Mesh(new THREE.SphereGeometry(2.7,16,12),new THREE.MeshPhysicalMaterial({color:0x293f9c,emissive:0x162a8a,emissiveIntensity:.7,transparent:true,opacity:.65}));nucleus.position.set(0,0,-4);scene.add(nucleus);targets.push(nucleus);for(let i=0;i<8;i++){const helix=new THREE.Mesh(new THREE.TorusGeometry(1.2,.07,8,40),new THREE.MeshBasicMaterial({color:i%2?0x55e8ff:0xd56bff}));helix.position.set(Math.sin(i*.65)*.7,Math.cos(i*.65)*.7,-4);helix.rotation.set(i*.4,i*.5,0);scene.add(helix);targets.push(helix)}targets.push(marker(new THREE.Vector3(0,0,-4),0xd56bff,.7,"Nucleus"))}
 if(stage===3){const organelles=[["Mitochondrion",0x65e8ff],["Vacuole / vesicle",0xffa24b],["Ribosome",0x9f82ff],["Cytoplasm",0x7bd6a0],["Assembly site",0xffd16b]];for(let i=0;i<organelles.length;i++){const p=new THREE.Vector3((i%2?1:-1)*4,0,-3-Math.floor(i/2)*6);orbs.push(marker(p,organelles[i][1],.72,organelles[i][0]))}[[ -6,7],[-1,7],[4,7],[7,4],[-3,4],[2,4],[-6,1],[-1,1],[4,1]].forEach((p,i)=>makeObstacle(new THREE.Vector3(p[0],i%3===0?.25:-.1,p[1]),i%3===0?1.55:1.35,i%2))} // Chapter 4: staggered protein-debris maze before the resource chamber.
 if(stage===4){missionMarkers.push(marker(new THREE.Vector3(-5,0,-4),0xf1c46b,.68,"Platelet"));rbc=new THREE.Group();const profile=[];for(let i=0;i<=12;i++){const r=2.2*i/12;const y=.32*(1-Math.pow(r/2.2,2))-.19*Math.exp(-Math.pow(r/.72,2));profile.push(new THREE.Vector2(r,y))}const disc=new THREE.Mesh(new THREE.LatheGeometry(profile,28),new THREE.MeshPhongMaterial({color:0xb92743,shininess:22,roughness:.48,side:THREE.DoubleSide}));disc.rotation.x=Math.PI/2;rbc.add(disc);const rim=new THREE.Mesh(new THREE.TorusGeometry(1.88,.12,5,28),new THREE.MeshPhongMaterial({color:0xe65a69,shininess:28}));rbc.add(rim);rbc.position.set(0,0,-7);rbc.userData.objectiveRadius=2.35;rbc.userData.objectiveRingDrop=.6;scene.add(rbc);targets.push(rbc);addTargetName(rbc,"Red blood cell",3.0);for(let i=0;i<9;i++)makeCell(new THREE.Vector3((Math.random()-.5)*24,-.5,-14-i*3),0x226a81,1.3)}
 if(stage===5){const cellNames=["Ciliated airway cell","Neuron","Muscle cell","Liver cell","Skin cell","Macrophage","Platelet","Body cell"];for(let i=0;i<8;i++){const x=(i%4-1.5)*5,z=-5-Math.floor(i/4)*9;const bodyCell=makeCell(new THREE.Vector3(x,-.3,z),0x278a91,1.45);targets.push(bodyCell);addTargetName(bodyCell,cellNames[i],2.45);}
  // Visible Y-shaped antibodies represent antigen binding; they are immune proteins, not killer cells.
  for(let i=0;i<7;i++){
   const antibody=new THREE.Group(),protein=new THREE.MeshStandardMaterial({color:0xf0d18b,roughness:.38,emissive:0x33240b});
   const stem=new THREE.Mesh(new THREE.CylinderGeometry(.055,.07,.48,7),protein);stem.position.y=-.1;antibody.add(stem);
   for(const side of [-1,1]){const arm=new THREE.Mesh(new THREE.CylinderGeometry(.05,.065,.34,7),protein);arm.position.set(side*.12,.18,0);arm.rotation.z=side*.72;antibody.add(arm)}
   antibody.position.set((i%4-1.5)*4.6,1.1,-3-Math.floor(i/4)*10);antibody.userData.float=true;scene.add(antibody);floatObjects.push(antibody);
  }
  // Inflammatory signal markers show a local immune response around infected tissue.
  for(let i=0;i<5;i++){const signal=new THREE.Mesh(new THREE.SphereGeometry(.22,8,6),new THREE.MeshBasicMaterial({color:0xff765f,transparent:true,opacity:.68}));signal.position.set((i-2)*3.1,1.8,-7-(i%2)*8);signal.userData.float=true;scene.add(signal);floatObjects.push(signal)}
 // Final-round obstacle course: staggered tissue-debris pillars leave winding but navigable gaps between target cells.
 [[-5,5],[1,5],[7,1],[-7,0],[-1,-2],[5,-3],[-5,-8],[1,-9],[7,-11],[-2,-13]].forEach((p,i)=>makeObstacle(new THREE.Vector3(p[0],i%3===0?.2:-.1,p[1]),i%3===0?1.35:1.15,i%2))}
 if(stage===6){/* final battle arena is created below */}
 }
 const baseHunterCount=stage===5?4:(stage>=2?3:(stage===1?2:1));
 const hunterCount=campaignSide==="immune"||stage===6?0:(difficulty==="easy"?Math.max(1,baseHunterCount-1):difficulty==="hard"?Math.min(5,baseHunterCount+1):baseHunterCount);
 for(let i=0;i<hunterCount;i++){const side=i%2===0?-1:1,spawnX=side*(5.5+Math.random()*1.5),spawnZ=9-i*2.5;antibodies.push(makeKillerTCell(new THREE.Vector3(spawnX,1,spawnZ)))}
 if(stage===6)buildFinalBattle();
 applyGraphicsMode();updateHUD();msg((campaignSide==="immune"?"Immune mission ":"Chapter ")+(stage+1)+": "+activeChapters()[stage].name);scheduleInsaneDetails(stageBuildToken);
}
function interactImmuneCampaign(p){
 const near=(obj,r=3.8)=>obj&&p.distanceTo(obj.position)<r;
 if(stage===0||stage===1||stage===3||stage===4){
  const target=missionMarkers[missionStep];
  if(near(target,4.2)){
   missionStep++;
   const messages=[
    ["Danger signal detected. Chemokines recruit immune cells toward infected tissue.","Macrophage reached. It can engulf microbes and coordinate local defense."],
    ["Pattern-recognition receptor engaged. Innate sensors detect broad microbial signatures.","Viral RNA signal detected. Interferon pathways can help neighboring cells resist infection."],
    [],["Antigen processed and displayed on MHC class II.","Helper T cell activated with antigen recognition and co-stimulation."],
    ["B cell recognizes its matching antigen and receives helper-T-cell signals.","Plasma cell reached. Antibodies are now being secreted against the viral antigen."],
    [],[]
   ];
   const message=messages[stage]?.[missionStep-1]||"Immune checkpoint complete.";
   if(missionStep>=missionMarkers.length){msg(message);nextStage()}else{msg(message);updateHUD()}
   return;
  }
 }
 if(stage===2||stage===5){
  const target=targets.find(o=>near(o,3.8));
  if(target){scene.remove(target);targets=targets.filter(o=>o!==target);energy++;missionStep=energy;msg(stage===2?"Particle engulfed. The phagosome can fuse with a lysosome for enzymatic digestion.":"Infected cell cleared. Cytotoxic T cells can trigger apoptosis using perforin and granzymes.");if(energy>=3)nextStage();else updateHUD();return}
 }
 msg("Move closer to the highlighted immune-system target.");
}
function interact(){
 if(done){stage=0;energy=0;infected=0;missionStep=0;$("storyNext").classList.add("hidden");try{localStorage.removeItem(saveKey)}catch(e){}buildStage();return}
 const p=player.position;
 if(stage===6&&battleActive){attackBattleTarget();return}
 if(campaignSide==="immune"){interactImmuneCampaign(p);return}
 if(stage===0){
  if(missionStep===0&&missionMarkers[0]&&p.distanceTo(missionMarkers[0].position)<3){missionStep=1;msg("Mucus crossed. In real airways, cilia sweep trapped particles toward the throat.");updateHUD();return}
  if(missionStep===1){const throat=targets[targets.length-1];if(throat&&p.distanceTo(throat.position)<4.8){msg("Throat reached. You passed the airway barrier and entered the throat.");nextStage();return}}
 }
 if(stage===1){
  const t=missionMarkers[missionStep];if(t&&p.distanceTo(t.position)<3.2){if(missionStep===0){missionStep=1;msg("Receptor identified. Viral attachment depends on a compatible receptor.");updateHUD()}else{msg("Membrane entry complete. The virus entered the cell; the membrane itself was not infected.");nextStage()}return}
 }
 if(stage===2){
  if(missionStep===0&&missionMarkers[0]&&p.distanceTo(missionMarkers[0].position)<3){missionStep=1;msg("Cytoplasm reached. Viral instructions can use host cell machinery here.");updateHUD();return}
  const nucleus=targets[targets.length-1];if(missionStep===1&&nucleus&&p.distanceTo(nucleus.position)<4.5){msg("Genome delivered. Some viruses use the nucleus; others replicate in the cytoplasm. Host DNA is not automatically rewritten.");nextStage();return}
 }
 if(stage===3){const idx=orbs.findIndex(o=>p.distanceTo(o.position)<2.7);if(idx>=0){const label=["Mitochondrion","Transport vesicle","Ribosome","Cytoplasm"][energy]||"Cell resource";scene.remove(orbs[idx]);orbs.splice(idx,1);energy++;$("storyEnergy").textContent=energy;if(energy>=5)nextStage();else{missionStep=energy;msg(label+" studied: "+energy+"/5. Mitochondria make ATP; ribosomes build proteins.");updateHUD()}return}}
 if(stage===4){if(missionStep===0&&missionMarkers[0]&&p.distanceTo(missionMarkers[0].position)<3){missionStep=1;msg("Platelet studied: platelets are cell fragments that help form blood clots and limit bleeding.");updateHUD();return}const t=targets[0];if(missionStep===1&&t&&p.distanceTo(t.position)<5){msg("Boarded the red blood cell. Mature human red blood cells lack a nucleus, mitochondria and ribosomes, so Virus X cannot reproduce inside this transport cell. It is a fictional ride, not a viral factory.");nextStage();return}}
 if(stage===5){const t=targets.find(o=>p.distanceTo(o.position)<3.2);if(t){scene.remove(t);targets=targets.filter(x=>x!==t);infected++;$("storyInfected").textContent=infected;missionStep=infected;if(infected>=5)nextStage();else{msg("Specialized cell encountered. Receptor compatibility determines whether infection can begin.");updateHUD()}return}}

 msg("Move closer to the highlighted target.");
}
function move(dt){
 if(done)return;
 if(battleCooldown>0)battleCooldown=Math.max(0,battleCooldown-dt);
 const sy=Math.sin(yaw),cy=Math.cos(yaw);
 moveForward.set(sy,0,-cy);moveRight.set(cy,0,sy);moveDir.set(0,0,0);
 if(keys.KeyW||keys.ArrowUp)moveDir.add(moveForward);if(keys.KeyS||keys.ArrowDown)moveDir.sub(moveForward);if(keys.KeyD||keys.ArrowRight)moveDir.add(moveRight);if(keys.KeyA||keys.ArrowLeft)moveDir.sub(moveRight);
 moveDir.addScaledVector(moveForward,moveStick.y);moveDir.addScaledVector(moveRight,moveStick.x);
 const lenSq=moveDir.lengthSq();
 if(lenSq>1)moveDir.multiplyScalar(1/Math.sqrt(lenSq));
 if(lenSq>0.0001){
  moveStep.copy(moveDir).multiplyScalar(dt*7.5);
  const oldX=player.position.x,oldZ=player.position.z;let nx=oldX+moveStep.x,nz=oldZ+moveStep.z;
  const blocked=(x,z)=>{for(let j=0;j<obstacles.length;j++){const o=obstacles[j],dx=x-o.x,dz=z-o.z;if(dx*dx+dz*dz<(o.r+.48)*(o.r+.48))return true}return false};
  if(blocked(nx,nz)){if(!blocked(nx,oldZ))nz=oldZ;else if(!blocked(oldX,nz))nx=oldX;else{nx=oldX;nz=oldZ}}
  player.position.x=nx;player.position.z=nz;player.rotation.y=Math.atan2(moveDir.x,moveDir.z);
 }
 const narrow=stage===1||stage===2||stage===3;
 player.position.x=THREE.MathUtils.clamp(player.position.x,narrow?-8.5:-19,narrow?8.5:19);player.position.z=THREE.MathUtils.clamp(player.position.z,-25,14);player.position.y=0;
 // Automatically enter Chapter 2 when Virus X reaches the throat passage.
 if(campaignSide==="virus"&&stage===0){const throat=targets[targets.length-1];if(throat){const throatPosition=throat.getWorldPosition?throat.getWorldPosition(new THREE.Vector3()):throat.position;if(player.position.distanceTo(throatPosition)<1.55){missionStep=1;msg("Throat cell reached — entering the airway.");nextStage();return}}}
 let caught=false;const now=performance.now(),patrolPhase=now*.00045,hoverPhase=now*.004,px=player.position.x,pz=player.position.z;
  if(battleActive){for(let i=0;i<battleEnemies.length;i++){const enemy=battleEnemies[i];if(!enemy.parent)continue;const dx=px-enemy.position.x,dz=pz-enemy.position.z,d=Math.hypot(dx,dz)||1,speed=(campaignSide==="immune"?2.05:1.55)*(difficulty==="hard"?1.12:difficulty==="easy"?.78:1);if(d>1.75){enemy.position.x+=dx/d*speed*dt;enemy.position.z+=dz/d*speed*dt}enemy.position.y=.12+Math.sin(now*.004+i)*.12;enemy.lookAt(px,enemy.position.y,pz);if(d<2.15){stability-=dt*(campaignSide==="virus"?(difficulty==="hard"?10:difficulty==="easy"?4:6):(difficulty==="hard"?17:difficulty==="easy"?7:11));if(stability<=0)caught=true}}if(frame%8===0)updateHealthHUD()}
 for(let i=0;i<antibodies.length;i++){
  const a=antibodies[i],dx=px-a.position.x,dz=pz-a.position.z,d2=dx*dx+dz*dz;
  if(d2<441&&d2>.000001){
   const inv=1/Math.sqrt(d2),speed=(stage===5?4:4.3)*(difficulty==="easy"?.78:difficulty==="hard"?1.22:1)*dt;a.position.x+=dx*inv*speed;a.position.z+=dz*inv*speed;
  }else if(d2>=441){a.position.x+=Math.sin(patrolPhase+i*2)*dt*.85}
  a.position.y=1+Math.sin(hoverPhase+a.position.x)*.18;a.lookAt(px,1,pz);if(a.userData.cellBody){const pulse=1+Math.sin(hoverPhase*1.7+i)*.025;a.userData.cellBody.scale.set(1.08*pulse,.9/pulse,pulse);}if(a.userData.granuleCore)a.userData.granuleCore.rotation.y=hoverPhase*.22;
  const contactRadius=difficulty==="easy"?1.8:difficulty==="hard"?2.25:2.05;if(d2<contactRadius*contactRadius){stability-=dt*(difficulty==="easy"?18:difficulty==="hard"?48:33);if(stability<=0)caught=true}
 }
 if(caught&&battleActive){finishBattle(false);return}
 if(caught&&battleActive){finishBattle(false);return}
 if(caught){
   stage=0;energy=0;infected=0;stability=100;done=false;
   try{localStorage.removeItem(saveKey)}catch(e){}
   if($("storyNext"))$("storyNext").classList.add("hidden");
   buildStage();
   msg("YOU DIED — A killer T cell caught you. The entire campaign has restarted from Chapter 1.");
 }
}
function loop(){
 if(!renderer||root.classList.contains("hidden"))return;
 const dt=Math.min(clock.getDelta(),.04);move(dt);
 const cp=Math.cos(pitch);cameraForward.set(Math.sin(yaw)*cp,Math.sin(pitch),-Math.cos(yaw)*cp);if(cameraMode==="third"){camera.position.set(player.position.x,player.position.y+1.05,player.position.z).addScaledVector(cameraForward,-5.5);cameraTarget.copy(player.position).setY(player.position.y+1.05).addScaledVector(cameraForward,1.2)}else{camera.position.set(player.position.x,player.position.y+1.05,player.position.z);cameraTarget.copy(camera.position).add(cameraForward)}camera.lookAt(cameraTarget);
 updateRenderChunks();const now=performance.now();updateNavigationGuide(now);for(let i=0;i<floatObjects.length;i++){const o=floatObjects[i];o.position.y=Math.sin(now*.001+o.position.x)*.4}
 if(stage===4&&rbc){rbc.position.x=Math.sin(performance.now()*.0005)*2;rbc.position.z=-7+Math.sin(performance.now()*.0003)*2}
 player.rotation.z=0;
 renderer.render(scene,camera);frame++;fpsFrames++;if(now-fpsLast>=500){const fps=Math.round(fpsFrames*1000/(now-fpsLast));const fpsEl=$("storyFps");if(fpsEl)fpsEl.textContent=String(fps);fpsFrames=0;fpsLast=now}if(frame%3===0){$("storyStability").textContent=Math.max(0,Math.round(stability))+"%";updateHealthHUD()}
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
$("storyNext").addEventListener("click",()=>{if(done){stage=0;energy=0;infected=0;missionStep=0;done=false;buildStage()}else msg("Complete the current objective to unlock the next chapter.")});
$("storyResetTop").addEventListener("click",()=>$("storyReset").click());
$("storyReset").addEventListener("click",()=>{if(confirm("Restart the Virus X story from Chapter 1?")){stage=0;energy=0;infected=0;missionStep=0;done=false;try{localStorage.removeItem(saveKey)}catch(e){}buildStage()}});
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
