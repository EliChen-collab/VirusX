const $=id=>document.getElementById(id);
let soundEnabled=true,soundContext=null;
try{soundEnabled=localStorage.getItem("virusX_sound_enabled")!=="false"}catch(e){}
function updateSoundButton(){
 const button=$("soundToggle");if(!button)return;
 const lang=$("languageSelect")?.value||"en";
 const labels=lang==="zh-CN"?["♫ 音效：开","♫ 音效：关"]:lang==="fr"?["♫ Son : activé","♫ Son : coupé"]:["♫ Sound: On","♫ Sound: Off"];
 button.textContent=soundEnabled?labels[0]:labels[1];
 button.setAttribute("aria-pressed",String(soundEnabled));
 button.title=soundEnabled?"Turn sound effects off":"Turn sound effects on";
}
function playSound(type){
 if(!soundEnabled)return;
 const AudioCtor=window.AudioContext||window.webkitAudioContext;if(!AudioCtor)return;
 try{
  if(!soundContext)soundContext=new AudioCtor();
  if(soundContext.state==="suspended")soundContext.resume();
  const now=soundContext.currentTime;
  const patterns={
   click:[[520,.045,"sine",0,.025]],
   infect:[[190,.11,"triangle",0,.055],[115,.16,"sawtooth",.07,.035]],
   takeover:[[105,.22,"sawtooth",0,.07],[78,.24,"triangle",.12,.055]],
   scan:[[680,.07,"sine",0,.035],[920,.09,"sine",.075,.025]],
   hit:[[520,.09,"triangle",0,.05],[780,.14,"sine",.08,.04]],
   weak:[[330,.08,"triangle",0,.035],[440,.1,"triangle",.09,.03]],
   miss:[[260,.12,"sine",0,.025]],
   reveal:[[660,.1,"sine",0,.04],[880,.12,"sine",.12,.045],[1180,.18,"sine",.25,.04]],
   win:[[523,.14,"sine",0,.045],[659,.14,"sine",.13,.045],[784,.2,"sine",.26,.05],[1047,.3,"sine",.44,.045]],
   lose:[[392,.16,"triangle",0,.04],[330,.18,"triangle",.16,.035],[247,.3,"triangle",.34,.03]]
  };
  (patterns[type]||patterns.click).forEach(([freq,duration,wave,delay,volume])=>{
   const osc=soundContext.createOscillator(),gain=soundContext.createGain();
   osc.type=wave;osc.frequency.setValueAtTime(freq,now+delay);
   gain.gain.setValueAtTime(.0001,now+delay);
   gain.gain.exponentialRampToValueAtTime(volume,now+delay+.012);
   gain.gain.exponentialRampToValueAtTime(.0001,now+delay+duration);
   osc.connect(gain);gain.connect(soundContext.destination);
   osc.start(now+delay);osc.stop(now+delay+duration+.02);
  });
 }catch(e){}
}
function playStateUpdateSound(previous,next){
 if(!previous||!next)return;
 if(next.gameOver&&!previous.gameOver){
  playSound(next.winner===role?"win":next.winner==="draw"?"weak":"lose");
  return;
 }
 const oldLog=Array.isArray(previous.log)?previous.log:[];
 const newLog=Array.isArray(next.log)?next.log:[];
 const latest=newLog.length>oldLog.length?newLog[newLog.length-1]:"";
 if(latest&&latest!==oldLog[oldLog.length-1]){
  if(latest.startsWith("Virus took over protected cell "))playSound("takeover");
  else if(latest.startsWith("Virus infected "))playSound("infect");
  else if(latest.startsWith("Immune hit taken-over cell "))playSound("weak");
  else if(latest.startsWith("Immune detected "))playSound("hit");
  else if(latest.startsWith("Immune scan missed "))playSound("miss");
 }
 if(next.revealCell&&next.revealCell!==previous.revealCell)playSound("reveal");
}
const regions=[["Head","head"],["Left arm","leftArm"],["Right arm","rightArm"],["Body","body"],["Left leg","leftLeg"],["Right leg","rightLeg"]];
const cells=[];
function rect(id,region,x1,y1,x2,y2){cells.push({id,region,points:[[x1,y1],[x2,y1],[x2,y2],[x1,y2]]})}
function poly(id,region,points){cells.push({id,region,points})}
rect("H1","head",405,84,515,183);rect("H2","head",515,84,625,183);rect("H3","head",405,183,515,279);rect("H4","head",515,183,625,279);
rect("N1","head",466,279,568,358);
let n=1;for(const [y1,y2] of [[357,528],[528,628],[628,727],[727,831]]){rect("B"+n++,"body",397,y1,517,y2);rect("B"+n++,"body",517,y1,638,y2)}
rect("W1","leftLeg",339,831,459,935);rect("W2","body",459,831,579,935);rect("W3","rightLeg",579,831,704,935);
const legYs=[935,1056,1160,1272,1377,1464];for(let i=0;i<5;i++){rect("LL"+(i+1),"leftLeg",355,legYs[i],478,legYs[i+1]);rect("RL"+(i+1),"rightLeg",566,legYs[i],685,legYs[i+1])}
const leftBands=[[[315,335],[398,357]],[[278,427],[377,466]],[[230,528],[367,568]],[[182,630],[345,671]],[[136,732],[323,777]],[[85,823],[188,868]]];
for(let i=0;i<5;i++){poly("LA"+(i+1),"leftArm",[leftBands[i][0],leftBands[i][1],leftBands[i+1][1],leftBands[i+1][0]])}
for(let i=0;i<5;i++){const p=cells.find(c=>c.id==="LA"+(i+1)).points.map(([x,y])=>[1024-x,y]).reverse();poly("RA"+(i+1),"rightArm",p)}
const allIds=new Set(cells.map(c=>c.id));
let state=null,mode="bot",role="immune",botDifficulty="medium",roomCode="",playerId="",poller=null,lastVersion=-1,botBusy=false,peer=null,peerConn=null,isOnlineHost=false,takeoverSelectMode=false,guidedTutorial=false,guidedStage="intro";
const newState=()=>({turn:"virus",infections:[],defended:[],takeoverHits:{},scannedCells:{},takeoverUsedRound:0,immuneTurns:0,revealCell:null,maxDetects:3,detectsLeft:3,gameOver:false,winner:null,round:1,log:[]});
function setupGame(){ $("setup").classList.add("hidden");$("game").classList.remove("hidden");render()}
function showSetup(msg=""){stopPolling();closePeer();$("game").classList.add("hidden");$("setup").classList.remove("hidden");$("setupMessage").textContent=msg;$("connection").textContent="LOCAL GAME"}
function svgIcon(tag,attrs={}){
 const el=document.createElementNS("http://www.w3.org/2000/svg",tag);
 Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,String(v)));
 return el;
}
function cellCenter(points){
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 return {x:(Math.min(...xs)+Math.max(...xs))/2,y:(Math.min(...ys)+Math.max(...ys))/2,
  w:Math.max(...xs)-Math.min(...xs),h:Math.max(...ys)-Math.min(...ys)};
}
function addCellStatusIcon(board,c,type){
 const {x,y,w,h}=cellCenter(c.points),size=Math.max(27,Math.min(48,w*.42,h*.42));
 const g=svgIcon("g",{class:"cell-status-icon "+type,transform:"translate("+x+" "+y+") scale("+size/40+")","aria-hidden":"true","pointer-events":"none"});
 if(type==="virus-symbol"){
  for(let i=0;i<8;i++){const a=i*Math.PI/4,px=Math.cos(a)*15,py=Math.sin(a)*15;
   g.appendChild(svgIcon("line",{x1:px,y1:py,x2:Math.cos(a)*22,y2:Math.sin(a)*22,stroke:"currentColor","stroke-width":3.5,"stroke-linecap":"round"}));
   g.appendChild(svgIcon("circle",{cx:Math.cos(a)*23,cy:Math.sin(a)*23,r:2.5,fill:"currentColor"}));
  }
  g.appendChild(svgIcon("circle",{cx:0,cy:0,r:15,fill:"currentColor",stroke:"#f1d5ff","stroke-width":1.8}));
  [[-5,-4],[5,-6],[2,5],[-7,6]].forEach(([cx,cy])=>g.appendChild(svgIcon("circle",{cx,cy,r:2.2,fill:"#31105c"})));
 }else if(type==="shield-symbol"){
  g.appendChild(svgIcon("path",{d:"M0 -21 L18 -14 L16 3 Q12 15 0 22 Q-12 15 -16 3 L-18 -14 Z",fill:"currentColor",stroke:"#d9fff0","stroke-width":2.4,"stroke-linejoin":"round"}));
  g.appendChild(svgIcon("path",{d:"M-8 0 L-2 7 L10 -7",fill:"none",stroke:"#073c35","stroke-width":4,"stroke-linecap":"round","stroke-linejoin":"round"}));
 }else if(type==="scan-symbol"){
  g.appendChild(svgIcon("circle",{cx:-4,cy:-5,r:12,fill:"none",stroke:"currentColor","stroke-width":5}));
  g.appendChild(svgIcon("line",{x1:5,y1:4,x2:17,y2:16,stroke:"currentColor","stroke-width":5,"stroke-linecap":"round"}));
  g.appendChild(svgIcon("circle",{cx:-4,cy:-5,r:4,fill:"#dff6ff","fill-opacity":.75}));
 }
 board.appendChild(g);
}
function render(){
 if(!state)return;const infections=state.infections||[];const board=$("board");board.innerHTML="";
 cells.forEach(c=>{
  const p=document.createElementNS("http://www.w3.org/2000/svg","polygon");
  p.setAttribute("points",c.points.map(a=>a.join(",")).join(" "));p.setAttribute("class","cell");p.dataset.id=c.id;
  p.setAttribute("tabindex","0");p.setAttribute("role","button");p.setAttribute("aria-label",c.id+" "+c.region);
  const visibleInfection=role==="virus"&&infections.includes(c.id);
  const isRevealed=role==="immune"&&state.turn==="immune"&&state.revealCell===c.id;
  const isScanned=role==="immune"&&state.turn==="immune"&&!!(state.scannedCells||{})[c.id]&&!state.defended.includes(c.id);
  if(state.defended.includes(c.id))p.classList.add("defended");
  else if(visibleInfection)p.classList.add("infected");
  if(isRevealed)p.classList.add("revealed");
  if((state.takeoverHits||{})[c.id]===1)p.classList.add("weakened");
  p.addEventListener("click",()=>selectCell(c.id));
  p.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectCell(c.id)}});
  board.appendChild(p);
  if(state.defended.includes(c.id))addCellStatusIcon(board,c,"shield-symbol");
  else if(visibleInfection)addCellStatusIcon(board,c,"virus-symbol");
  if(isRevealed||isScanned)addCellStatusIcon(board,c,"scan-symbol");
 });
 $("infectedCount").textContent=state.infectedCount??infections.length;$("detectsLeft").textContent=state.detectsLeft;
 const myTurn=(role===state.turn);
 $("turnPill").textContent=state.gameOver?(state.winner==="draw"?"DRAW":state.winner.toUpperCase()+" WINS"):(myTurn?"YOUR TURN":"OPPONENT");
 $("phaseTitle").textContent=state.gameOver?(state.winner==="virus"?"Virus wins":state.winner==="draw"?"Draw":"Immune System wins"):(state.turn==="virus"?"Virus infects":"Immune System detects");
 $("phaseText").textContent=state.gameOver?"The match is complete.":state.turn==="virus"?"Choose one available cell to infect.":"Choose a cell to scan. You have "+state.detectsLeft+" detection(s) left.";
 const takeoverReady=state.turn==="virus"&&state.round%3===0&&state.takeoverUsedRound!==state.round&&state.defended.length>0;const takeoverBtn=$("takeoverBtn");if(takeoverBtn){takeoverBtn.classList.toggle("hidden",!takeoverReady);takeoverBtn.classList.toggle("active",takeoverSelectMode);takeoverBtn.textContent=takeoverSelectMode?"Select a protected cell…":"Take Over Protected Cell";} $("actionHint").textContent=state.gameOver?"Start a new game to play again.":state.turn==="virus"?(takeoverReady?"Infect a new cell, or activate takeover to choose one protected cell.":"Click an unprotected cell to infect it."):"Click a cell to detect whether it contains a virus.";if(state.turn==="immune"&&state.revealCell)say("Virus reveal: "+state.revealCell+" is infected!");
 updateCoach();
 if(guidedTutorial){
  $("coachText").textContent=guidedStage==="virus"?"GUIDED 1/2 — You are the Virus. Pick a cell outside the head region to spread infection into a new body part.":"GUIDED 2/2 — You are the Immune System. The blue H1 cell is a guaranteed virus reveal. Click H1 to scan and clear it.";
  $("actionHint").textContent=guidedStage==="virus"?"Your task: infect one cell in a different body part.":"Your task: scan the blue H1 cell. It is already revealed for you.";
  $("phaseText").textContent=guidedStage==="virus"?"Choose a cell outside the head region to spread the infection.":"The blue cell H1 contains the virus. Scan the blue cell to protect it.";
 }
 $("partsList").innerHTML=regions.map(([label,key])=>{const covered=state.infectionCoverage?!!state.infectionCoverage[key]:cells.some(c=>c.region===key&&infections.includes(c.id));return '<div class="part '+(covered?'complete':'')+'"><span>'+label+'</span><b>'+(covered?'INFECTED':'CLEAR')+'</b></div>'}).join("");
}
function say(t){$("gameMessage").textContent=t}
function resolveNoLegalInfections(){const takeoverPossible=state.round%3===0&&state.takeoverUsedRound!==state.round&&state.defended.length>0;const hasLegal=takeoverPossible||cells.some(c=>!state.defended.includes(c.id)&&!state.infections.includes(c.id));if(hasLegal)return false;const protectedCount=state.defended.length,infectedCount=state.infections.length;endGame(protectedCount>infectedCount?"immune":infectedCount>protectedCount?"virus":"draw");return true}
function localMove(id){
 if(state.gameOver||!allIds.has(id))return;
 if(state.turn==="virus"){
  const takeoverReady=state.round%3===0&&state.takeoverUsedRound!==state.round;
  const isTakeover=state.defended.includes(id)&&takeoverReady;
  if(state.defended.includes(id)&&!isTakeover){say("That cell is protected. Your takeover ability is available every 3 rounds.");return}
  if(state.infections.includes(id)){say("That cell is already infected. Choose another.");return}
  if(isTakeover){playSound("takeover");takeoverSelectMode=false;state.defended=state.defended.filter(x=>x!==id);state.takeoverHits=state.takeoverHits||{};state.takeoverHits[id]=0;state.takeoverUsedRound=state.round;state.log.push("Virus took over protected cell "+id);say("Takeover! "+id+" is infected. The Immune System needs 2 hits to protect it again.")}else{playSound("infect");state.log.push("Virus infected "+id);}
  state.infections.push(id);
  if(regions.every(([,key])=>cells.some(c=>c.region===key&&state.infections.includes(c.id)))){endGame("virus");return}
  if(resolveNoLegalInfections())return;
  state.turn="immune";state.scannedCells={};state.detectsLeft=state.maxDetects||({easy:4,medium:3,hard:2}[botDifficulty]);state.revealCell=null;if(state.round%4===0&&state.infections.length){state.revealCell=state.infections[Math.floor(Math.random()*state.infections.length)];playSound("reveal");}say(state.revealCell?"Special reveal! The virus is at "+state.revealCell+".":"Infection placed. Immune System: scan up to "+state.detectsLeft+" cells.");
 }else{
  playSound("scan");state.scannedCells=state.scannedCells||{};const isTakeoverCell=state.infections.includes(id)&&Object.prototype.hasOwnProperty.call(state.takeoverHits||{},id);const scansOnCell=state.scannedCells[id]||0;if(scansOnCell>=(isTakeoverCell?2:1)){say("You already checked that cell, it has no virus right now");return}state.scannedCells[id]=scansOnCell+1;
  if(state.infections.includes(id)){playSound(Object.prototype.hasOwnProperty.call(state.takeoverHits||{},id)&&state.takeoverHits[id]<1?"weak":"hit");state.takeoverHits=state.takeoverHits||{};if(Object.prototype.hasOwnProperty.call(state.takeoverHits,id)&&state.takeoverHits[id]<1){state.takeoverHits[id]++;state.log.push("Immune hit taken-over cell "+id+" once");say("Hit 1/2! "+id+" is still infected. Scan it again to restore protection.")}else{state.infections=state.infections.filter(x=>x!==id);delete state.takeoverHits[id];state.defended.push(id);if(state.revealCell===id)state.revealCell=null;state.log.push("Immune detected "+id);say("Hit! "+id+" is now protected.");if(state.infections.length===0){endGame("immune");return}}}
  else{playSound("miss");state.log.push("Immune scan missed "+id);say("No virus found at "+id+".")}
  state.detectsLeft--;
  if(state.detectsLeft<=0){state.immuneTurns=(state.immuneTurns||0)+1;state.turn="virus";state.scannedCells={};state.revealCell=null;state.round++;state.detectsLeft=state.maxDetects||3;if(resolveNoLegalInfections())return;say(state.infections.length?"Virus remains active. Virus may infect another cell.":"No active infections remain.");}
 }
 render();if(mode==="bot")scheduleBot();
}
function endGame(w){playSound(w==="virus"&&role==="virus"||w==="immune"&&role==="immune"?"win":w==="draw"?"weak":"lose");state.gameOver=true;state.winner=w;render();say(w==="virus"?"The Virus wins by cell majority.":w==="immune"?"The Immune System wins by cell majority or by eliminating all infections.":"The game is a draw: protected and infected cell counts are equal.")}
function selectCell(id){if(!state||state.gameOver)return;if(mode==="bot"&&state.turn!==(role==="virus"?"virus":"immune"))return;if(mode==="lan"){sendLanAction(id);return}if(mode==="online"){if(state.turn!==role){say("Wait for your turn.");return}if(isOnlineHost){localMove(id);broadcastState()}else if(peerConn&&peerConn.open){peerConn.send({type:"move",id})}else say("Connection lost. Reconnect to the room.");return}
 if(guidedTutorial&&guidedStage==="virus"&&cells.find(c=>c.id===id)?.region==="head"){say("Choose a cell in a different body part to spread the infection.");return}
 if(guidedTutorial&&guidedStage==="immune"&&id!=="H1"){say("Follow the blue reveal: scan cell H1.");return}
 const isGuidedMove=guidedTutorial&&(guidedStage==="virus"||guidedStage==="immune")&&state.turn===role;
 localMove(id);
 if(isGuidedMove)setTimeout(()=>{if(!guidedTutorial)return;if(guidedStage==="virus")beginGuidedStage("immune");else if(guidedStage==="immune")finishGuidedTutorial()},guidedStage==="virus"?950:150);
}
function startBot(){playSound("click");guidedTutorial=false;mode="bot";role=$("botRole").value;botDifficulty=$("difficulty").value;state=newState();const detectSettings=role==="virus"?{easy:2,medium:3,hard:4}:{easy:4,medium:3,hard:2};state.maxDetects=detectSettings[botDifficulty];state.detectsLeft=state.maxDetects;$("gameTitle").textContent="Virus X · vs Bot";$("connection").textContent="VS BOT";setupGame();say(role==="virus"?"You are the Virus. Infect cells while the bot scans.":"You are the Immune System. Find every hidden infection.");if(role==="virus")state.turn="virus";else{state.turn="virus";scheduleBot()}}
function scheduleBot(){if(mode!=="bot"||state.gameOver||botBusy)return;const botTurn=role==="virus"?"immune":"virus";if(state.turn!==botTurn)return;botBusy=true;setTimeout(()=>{if(mode!=="bot"||state.gameOver){botBusy=false;return}if(botTurn==="virus"){const activeRegions=new Set(state.infections.map(id=>cells.find(c=>c.id===id)?.region));const takeoverReady=state.round%3===0&&state.takeoverUsedRound!==state.round;let options=takeoverReady&&state.defended.length?state.defended.map(id=>cells.find(c=>c.id===id)).filter(Boolean):cells.filter(c=>!state.defended.includes(c.id)&&!state.infections.includes(c.id));let preferred=options.filter(c=>!activeRegions.has(c.region));if(preferred.length&&botDifficulty!=="easy")options=preferred;const pick=options[Math.floor(Math.random()*options.length)];if(pick)localMove(pick.id)}else{let scans=0;const scannedThisTurn=new Set();while(state.turn==="immune"&&!state.gameOver&&state.detectsLeft>0){const coveredRegions=new Set(regions.filter(([,key])=>state.infections.some(id=>cells.some(c=>c.id===id&&c.region===key))).map(([,key])=>key));let choices=cells.filter(c=>coveredRegions.has(c.region)&&!state.defended.includes(c.id)&&!scannedThisTurn.has(c.id));if(!choices.length)choices=cells.filter(c=>!state.defended.includes(c.id)&&!scannedThisTurn.has(c.id));let pick=choices[Math.floor(Math.random()*choices.length)];if(!pick)break;scannedThisTurn.add(pick.id);localMove(pick.id);scans++;if(state.turn!=="immune")break}}botBusy=false;render()},650)}

function makeRoomCode(){return Math.random().toString(36).slice(2,8).toUpperCase()}
function normalizeRoomCode(value){return String(value||"").trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6)}
function closePeer(){try{if(peerConn){peerConn.close();peerConn=null}if(peer){peer.destroy();peer=null}}catch(e){}}
function broadcastState(){if(isOnlineHost&&peerConn&&peerConn.open)peerConn.send({type:"state",state})}
function beginOnlineGame(host){
 mode="online";isOnlineHost=host;botDifficulty="medium";
 $("gameTitle").textContent="Virus X · Room "+roomCode;
 $("connection").textContent="ONLINE · "+(host?"HOST":"GUEST");
 setupGame();
}
function hostOnlineRoom(){
 playSound("click");if(typeof Peer==="undefined"){$("setupMessage").textContent="Online connection library failed to load. Refresh and try again.";return}
 closePeer();roomCode=makeRoomCode();role=$("hostRole").value;isOnlineHost=true;
 $("setupMessage").textContent="Creating room…";
 peer=new Peer("virusx-"+roomCode.toLowerCase());
 peer.on("open",()=>{state=newState();state.maxDetects=Number($("hostDetects").value)||3;state.detectsLeft=state.maxDetects;state.hostRole=role;beginOnlineGame(true);say("Room "+roomCode+" is ready. Share this code with your opponent.");});
 peer.on("connection",conn=>{
  if(peerConn){conn.close();return}
  peerConn=conn;
  conn.on("open",()=>{conn.send({type:"state",state});say("Opponent connected. You are "+(role==="virus"?"the Virus":"the Immune System")+".");});
  conn.on("data",msg=>{if(msg&&msg.type==="move"&&typeof msg.id==="string"&&state&&!state.gameOver&&state.turn!==role&&allIds.has(msg.id)){localMove(msg.id);broadcastState()}});
  conn.on("close",()=>{peerConn=null;if(mode==="online")say("Opponent disconnected.");});
 });
 peer.on("error",e=>{$("setupMessage").textContent=e.type==="unavailable-id"?"That room code is already in use. Create another room.":("Could not create room: "+e.type);closePeer()});
}
function joinOnlineRoom(){
 playSound("click");if(typeof Peer==="undefined"){$("setupMessage").textContent="Online connection library failed to load. Refresh and try again.";return}
 const code=normalizeRoomCode($("roomCode").value);
 if(!/^[A-Z0-9]{6}$/.test(code)){$("setupMessage").textContent="Enter the 6-character room code.";return}
 closePeer();roomCode=code;isOnlineHost=false;
 $("setupMessage").textContent="Connecting to room "+code+"…";
 peer=new Peer();
 peer.on("open",()=>{peerConn=peer.connect("virusx-"+code.toLowerCase(),{reliable:true});peerConn.on("open",()=>say("Connected. Syncing match…"));peerConn.on("data",msg=>{if(msg&&msg.type==="state"&&msg.state){const previousState=state;state=msg.state;if(previousState)playStateUpdateSound(previousState,state);role=state.hostRole==="virus"?"immune":"virus";beginOnlineGame(false);render();if(state.gameOver)say("Match finished.");else say("Connected to room "+roomCode+". You are "+(role==="virus"?"the Virus":"the Immune System")+".")}});peerConn.on("close",()=>say("Host disconnected."));peerConn.on("error",()=>{$("setupMessage").textContent="Could not connect. Check the code and try again."})});
 peer.on("error",e=>{$("setupMessage").textContent=e.type==="peer-unavailable"?"Room not found. Check the code and try again.":"Connection error: "+e.type;closePeer()});
}
function resetOnlineGame(){if(!isOnlineHost){say("Only the host can start a new match.");return}const maxDetects=state.maxDetects||3;state=newState();state.maxDetects=maxDetects;state.detectsLeft=maxDetects;state.hostRole=role;render();broadcastState();say("New match started.")}

async function api(path,body){const r=await fetch(path,{method:body?"POST":"GET",headers:{"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});const j=await r.json();if(!r.ok)throw new Error(j.error||"Network error");return j}
async function createRoom(){playSound("click");try{const r=await api("/api/rooms",{hostRole:$("hostRole").value,maxDetects:Number($("hostDetects").value)||3});roomCode=r.code;playerId=r.playerId;mode="lan";role=r.state.role;state=r.state;$("gameTitle").textContent="Virus X · Room "+roomCode;$("connection").textContent="LAN · HOST";setupGame();say("Room created. Share your LAN address and code "+roomCode+" with your opponent.");startPolling()}catch(e){$("setupMessage").textContent=e.message}}
async function joinRoom(){playSound("click");try{const code=$("roomCode").value.trim().toUpperCase();const r=await api("/api/rooms/"+encodeURIComponent(code)+"/join",{});roomCode=code;playerId=r.playerId;mode="lan";role=r.state.role;state=r.state;$("gameTitle").textContent="Virus X · Room "+roomCode;$("connection").textContent="LAN · GUEST";setupGame();say("Joined room. You are the Immune System.");startPolling()}catch(e){$("setupMessage").textContent=e.message}}
async function sendLanAction(id){try{const r=await api("/api/rooms/"+roomCode+"/action",{playerId,cellId:id});const previousState=state;state=r.state;playStateUpdateSound(previousState,state);lastVersion=state.version;render();say(r.message||"Move sent.");}catch(e){say(e.message)}}
function startPolling(){stopPolling();poller=setInterval(async()=>{try{const r=await api("/api/rooms/"+roomCode+"/state?playerId="+encodeURIComponent(playerId));if(r.state.version!==lastVersion){const previousState=state;state=r.state;lastVersion=state.version;playStateUpdateSound(previousState,state);render();if(state.gameOver)say(state.winner==="virus"?"Virus wins!":state.winner==="draw"?"Draw!":"Immune System wins!")}}catch(e){say(e.message)}},800)}
function stopPolling(){if(poller){clearInterval(poller);poller=null}}
async function newLanGame(){if(mode==="online"){resetOnlineGame();return}if(mode==="lan"){try{const r=await api("/api/rooms/"+roomCode+"/reset",{playerId});state=r.state;render();say("New round started.")}catch(e){say(e.message)}}else startBot()}
$("soundToggle")?.addEventListener("click",()=>{soundEnabled=!soundEnabled;try{localStorage.setItem("virusX_sound_enabled",String(soundEnabled))}catch(e){}updateSoundButton();if(soundEnabled)playSound("click")});
$("languageSelect")?.addEventListener("change",updateSoundButton);updateSoundButton();
$("takeoverBtn")?.addEventListener("click",()=>{if(!state||state.gameOver||state.turn!=="virus"||state.round%3!==0||state.takeoverUsedRound===state.round||!state.defended.length)return;takeoverSelectMode=!takeoverSelectMode;render();say(takeoverSelectMode?"Takeover activated. Choose one protected cell on the board.":"Takeover selection cancelled.");});
$("startBot").addEventListener("click",startBot);$("startStory")?.addEventListener("click",()=>{if(typeof window.startVirusXStory==="function")window.startVirusXStory();else $("setupMessage").textContent="Story Mode is still loading. Please refresh and try again.";});$("createRoom")?.addEventListener("click",hostOnlineRoom);$("joinRoom")?.addEventListener("click",joinOnlineRoom);$("leaveGame").addEventListener("click",()=>{guidedTutorial=false;showSetup()});$("newGame").addEventListener("click",newLanGame);$("rulesBtn").addEventListener("click",()=>$("rulesDialog").showModal());$("closeRules").addEventListener("click",()=>$("rulesDialog").close());$("roomCode")?.addEventListener("input",e=>e.target.value=normalizeRoomCode(e.target.value));

// Guided, playable first-time tutorial
function renderTutorial(){
 const title=$("tutorialTitle"),body=$("tutorialBody"),next=$("tutorialNext"),back=$("tutorialBack");
 $("tutorialProgressBar").style.width=(guidedStage==="intro"?"0%":guidedStage==="virus"?"33%":guidedStage==="immune"?"66%":"100%");
 $("tutorialStep").textContent=guidedStage==="intro"?"Ready":guidedStage==="virus"?"Practice 1 / 2":guidedStage==="immune"?"Practice 2 / 2":"Finished";
 back.classList.add("hidden");
 if(guidedStage==="intro"){title.textContent="Learn by playing";body.innerHTML="<p>No long reading. You will play two short guided turns on the real board.</p><p>First, play as the <b>Virus</b> and spread into another body part. Then play as the <b>Immune System</b> and find a revealed infection. After that, you can start a normal full match.</p>";next.textContent="Start guided practice →";}
 else if(guidedStage==="finish"){title.textContent="You learned the basics!";body.innerHTML="<p>You have tried both sides:</p><p><b>Virus:</b> spread infection into another body region.</p><p><b>Immune System:</b> scan the blue revealed cell to clear an infection.</p><p>Now start a normal match. You can choose which side to play in the setup screen.</p>";next.textContent="Start a full match →";}
 $("tutorialNext").disabled=false;
}
function openTutorial(){guidedStage="intro";renderTutorial();if(!$("tutorialDialog").open)$("tutorialDialog").showModal()}
function closeTutorial(){ $("tutorialDialog").close();try{localStorage.setItem("virusX_tutorial_seen","1")}catch(e){} }
function beginGuidedStage(stage){
 guidedTutorial=true;guidedStage=stage;mode="bot";botDifficulty="easy";takeoverSelectMode=false;state=newState();state.maxDetects=3;state.detectsLeft=3;
 if(stage==="virus"){
  role="virus";state.turn="virus";state.infections=["H1"];
  $("gameTitle").textContent="Virus X · Guided Virus practice";$("connection").textContent="GUIDED PRACTICE";
  setupGame();say("Your turn as the Virus: choose a cell in a different body part to spread the infection.");
 }else{
  role="immune";state.turn="immune";state.infections=["H1"];state.revealCell="H1";
  $("gameTitle").textContent="Virus X · Guided Immune practice";$("connection").textContent="GUIDED PRACTICE";
  setupGame();say("Your turn as the Immune System: the blue cell H1 contains the revealed virus. Scan it.");
 }
 render();
}
function finishGuidedTutorial(){guidedStage="finish";renderTutorial();if(!$("tutorialDialog").open)$("tutorialDialog").showModal()}
function finishGuidedAndPlay(){guidedTutorial=false;guidedStage="intro";closeTutorial();startBot()}
$("tutorialBtn").addEventListener("click",openTutorial);$("tutorialClose").addEventListener("click",closeTutorial);
$("tutorialBack").addEventListener("click",()=>{});
$("tutorialNext").addEventListener("click",()=>{
 if(guidedStage==="intro"){closeTutorial();beginGuidedStage("virus")}
 else if(guidedStage==="finish")finishGuidedAndPlay();
});
try{if(!localStorage.getItem("virusX_tutorial_seen"))openTutorial()}catch(e){openTutorial()}

// Context-aware Coach Bot

function updateCoach(){
 const el=$("coachText");if(!el||!state)return;
 let message="";
 if(state.gameOver){
  message=state.winner==="draw"?"The match is a draw. Both sides finished with the same number of cells. Review the coverage panel to see how the outbreak developed.":state.winner===role?"You won! Review the final board and think about which decisions helped you reach your win condition.":"The match is over. Look at the final board to see where the winning side gained its advantage.";
 }else if(state.turn!==role){
  message="Your opponent is taking their turn. Watch the board and infection-coverage panel. When your turn begins, I’ll explain your next objective.";
 }else if(role==="virus"){
  const active=new Set((state.infections||[]).map(id=>cells.find(c=>c.id===id)?.region).filter(Boolean));
  const missing=regions.filter(([,key])=>!active.has(key)).map(([label])=>label);
  const takeoverReady=state.round%3===0&&state.takeoverUsedRound!==state.round&&state.defended.length>0;
  if(takeoverReady)message="Your takeover ability is ready this round. You may infect a protected square instead of a normal empty square. The Immune System will need two hits to restore it.";
  else if(missing.length)message="Your goal: spread into every body region. "+(missing.length===1?"Only "+missing[0]+" still needs an infection.":"Regions still without infection: "+missing.join(", ")+". Try to expand into a region that is not covered yet.");
  else message="Every body region is infected! You have met the Virus coverage condition. Keep track of the game result and protect your advantage.";
 }else{
  if(state.revealCell)message="A virus cell has been revealed in blue: "+state.revealCell+". Scan that exact square now to remove the infection. If it is a takeover cell, it takes two hits.";
  else if(state.detectsLeft===1)message="This is your last detection attempt. Choose carefully. Prioritise a revealed or weakened square if one is available.";
  else if(state.round%4===0)message="A reveal happens every fourth round. Check the board for a gold-highlighted infection and scan it before spending attempts elsewhere.";
  else message="Your goal: find and clear every hidden infection. Each scan costs one attempt, even on a miss. Watch for gold highlights, and remember that a taken-over square needs two hits.";
 }
 el.textContent=message;
}
function explainCoachGoal(){
 if(!state)return;
 if(state.gameOver){say("Coach: The match is finished. Start a new game to practise again.");return}
 if(state.turn!==role){say("Coach: Wait for your opponent to finish. Your objective will update when it is your turn.");return}
 if(role==="virus"){
  const active=new Set((state.infections||[]).map(id=>cells.find(c=>c.id===id)?.region).filter(Boolean));
  const missing=regions.filter(([,key])=>!active.has(key)).map(([label])=>label);
  say("Coach: "+(missing.length?"Focus on "+missing.join(", ")+". Your win condition requires an infection in all six regions.":"All six regions are covered. Maintain your advantage."));
 }else if(state.revealCell)say("Coach: Scan the gold-highlighted cell "+state.revealCell+" first. A normal infection takes one hit; a takeover infection takes two.");
 else say("Coach: Scan cells to find infections. Misses still use attempts, so use the coverage information and special reveals to guide your choices.");
}

function updateBotDifficultyLabels(){
 const roleSelect=$("botRole"),difficultySelect=$("difficulty");
 if(!roleSelect||!difficultySelect)return;
 const counts=roleSelect.value==="virus"?{easy:2,medium:3,hard:4}:{easy:4,medium:3,hard:2};
 for(const option of difficultySelect.options){
  if(counts[option.value]!==undefined){
   const level=option.value[0].toUpperCase()+option.value.slice(1);
   option.textContent=level+" · "+counts[option.value]+" detects";
  }
 }
}
$("botRole").addEventListener("change",updateBotDifficultyLabels);
updateBotDifficultyLabels();
$("coachExplain").addEventListener("click",explainCoachGoal);
