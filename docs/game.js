const $=id=>document.getElementById(id);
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
let state=null,mode="bot",role="immune",botDifficulty="medium",roomCode="",playerId="",poller=null,lastVersion=-1,botBusy=false;
const newState=()=>({turn:"virus",infections:[],defended:[],detectsLeft:3,gameOver:false,winner:null,round:1,log:[]});
function setupGame(){ $("setup").classList.add("hidden");$("game").classList.remove("hidden");render()}
function showSetup(msg=""){stopPolling();$("game").classList.add("hidden");$("setup").classList.remove("hidden");$("setupMessage").textContent=msg;$("connection").textContent="LOCAL GAME"}
function render(){
 if(!state)return;const infections=state.infections||[];const board=$("board");board.innerHTML="";
 cells.forEach(c=>{const p=document.createElementNS("http://www.w3.org/2000/svg","polygon");p.setAttribute("points",c.points.map(a=>a.join(",")).join(" "));p.setAttribute("class","cell");p.dataset.id=c.id;p.setAttribute("tabindex","0");p.setAttribute("role","button");p.setAttribute("aria-label",c.id+" "+c.region);const visibleInfection=role==="virus"&&infections.includes(c.id);if(state.defended.includes(c.id))p.classList.add("defended");else if(visibleInfection)p.classList.add("infected");p.addEventListener("click",()=>selectCell(c.id));p.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectCell(c.id)}});board.appendChild(p)});
 $("infectedCount").textContent=state.infectedCount??infections.length;$("detectsLeft").textContent=state.detectsLeft;
 const myTurn=(role===state.turn);
 $("turnPill").textContent=state.gameOver?(state.winner==="draw"?"DRAW":state.winner.toUpperCase()+" WINS"):(myTurn?"YOUR TURN":"OPPONENT");
 $("phaseTitle").textContent=state.gameOver?(state.winner==="virus"?"Virus wins":state.winner==="draw"?"Draw":"Immune System wins"):(state.turn==="virus"?"Virus infects":"Immune System detects");
 $("phaseText").textContent=state.gameOver?"The match is complete.":state.turn==="virus"?"Choose one available cell to infect.":"Choose a cell to scan. You have "+state.detectsLeft+" detection(s) left.";
 $("actionHint").textContent=state.gameOver?"Start a new game to play again.":state.turn==="virus"?"Click an unprotected cell to infect it.":"Click a cell to detect whether it contains a virus.";
 $("partsList").innerHTML=regions.map(([label,key])=>{const covered=state.infectionCoverage?!!state.infectionCoverage[key]:cells.some(c=>c.region===key&&infections.includes(c.id));return '<div class="part '+(covered?'complete':'')+'"><span>'+label+'</span><b>'+(covered?'INFECTED':'CLEAR')+'</b></div>'}).join("");
}
function say(t){$("gameMessage").textContent=t}
function resolveNoLegalInfections(){const hasLegal=cells.some(c=>!state.defended.includes(c.id)&&!state.infections.includes(c.id));if(hasLegal)return false;const protectedCount=state.defended.length,infectedCount=state.infections.length;endGame(protectedCount>infectedCount?"immune":infectedCount>protectedCount?"virus":"draw");return true}
function localMove(id){
 if(state.gameOver||!allIds.has(id)||state.defended.includes(id))return;
 if(state.turn==="virus"){
  if(state.infections.includes(id)){say("That cell is already infected. Choose another.");return}
  state.infections.push(id);state.log.push("Virus infected "+id);
  if(regions.every(([,key])=>cells.some(c=>c.region===key&&state.infections.includes(c.id)))){endGame("virus");return}
  if(resolveNoLegalInfections())return;
  state.turn="immune";state.detectsLeft=({easy:4,medium:3,hard:2}[botDifficulty]);say("Infection placed. Immune System: scan up to "+state.detectsLeft+" cells.");
 }else{
  if(state.infections.includes(id)){state.infections=state.infections.filter(x=>x!==id);state.defended.push(id);state.log.push("Immune detected "+id);say("Hit! "+id+" is now defended.");if(state.infections.length===0){endGame("immune");return}}
  else{state.log.push("Immune scan missed "+id);say("No virus found at "+id+".")}
  state.detectsLeft--;
  if(state.detectsLeft<=0){state.turn="virus";state.round++;state.detectsLeft=3;if(resolveNoLegalInfections())return;say(state.infections.length?"Virus remains active. Virus may infect another cell.":"No active infections remain.");}
 }
 render();if(mode==="bot")scheduleBot();
}
function endGame(w){state.gameOver=true;state.winner=w;render();say(w==="virus"?"The Virus wins by cell majority.":w==="immune"?"The Immune System wins by cell majority or by eliminating all infections.":"The game is a draw: protected and infected cell counts are equal.")}
function selectCell(id){if(!state||state.gameOver)return;if(mode==="bot"&&state.turn!==(role==="virus"?"virus":"immune"))return;if(mode==="lan"){sendLanAction(id);return}localMove(id)}
function startBot(){mode="bot";role=$("botRole").value;botDifficulty=$("difficulty").value;state=newState();state.detectsLeft=({easy:4,medium:3,hard:2}[botDifficulty]);$("gameTitle").textContent="Virus X · vs Bot";$("connection").textContent="VS BOT";setupGame();say(role==="virus"?"You are the Virus. Infect cells while the bot scans.":"You are the Immune System. Find every hidden infection.");if(role==="virus")state.turn="virus";else{state.turn="virus";scheduleBot()}}
function scheduleBot(){if(mode!=="bot"||state.gameOver||botBusy)return;const botTurn=role==="virus"?"immune":"virus";if(state.turn!==botTurn)return;botBusy=true;setTimeout(()=>{if(mode!=="bot"||state.gameOver){botBusy=false;return}if(botTurn==="virus"){const activeRegions=new Set(state.infections.map(id=>cells.find(c=>c.id===id)?.region));let options=cells.filter(c=>!state.defended.includes(c.id)&&!state.infections.includes(c.id));let preferred=options.filter(c=>!activeRegions.has(c.region));if(preferred.length&&botDifficulty!=="easy")options=preferred;const pick=options[Math.floor(Math.random()*options.length)];if(pick)localMove(pick.id)}else{let scans=0;const scannedThisTurn=new Set();while(state.turn==="immune"&&!state.gameOver&&state.detectsLeft>0&&scans<4){const coveredRegions=new Set(regions.filter(([,key])=>state.infections.some(id=>cells.some(c=>c.id===id&&c.region===key))).map(([,key])=>key));let choices=cells.filter(c=>coveredRegions.has(c.region)&&!state.defended.includes(c.id)&&!scannedThisTurn.has(c.id));if(!choices.length)choices=cells.filter(c=>!state.defended.includes(c.id)&&!scannedThisTurn.has(c.id));let pick=choices[Math.floor(Math.random()*choices.length)];if(!pick)break;scannedThisTurn.add(pick.id);localMove(pick.id);scans++;if(state.turn!=="immune")break}}botBusy=false;render()},650)}
async function api(path,body){const r=await fetch(path,{method:body?"POST":"GET",headers:{"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});const j=await r.json();if(!r.ok)throw new Error(j.error||"Network error");return j}
async function createRoom(){try{const r=await api("/api/rooms",{hostRole:$("hostRole").value});roomCode=r.code;playerId=r.playerId;mode="lan";role=r.state.role;state=r.state;$("gameTitle").textContent="Virus X · Room "+roomCode;$("connection").textContent="LAN · HOST";setupGame();say("Room created. Share your LAN address and code "+roomCode+" with your opponent.");startPolling()}catch(e){$("setupMessage").textContent=e.message}}
async function joinRoom(){try{const code=$("roomCode").value.trim().toUpperCase();const r=await api("/api/rooms/"+encodeURIComponent(code)+"/join",{});roomCode=code;playerId=r.playerId;mode="lan";role=r.state.role;state=r.state;$("gameTitle").textContent="Virus X · Room "+roomCode;$("connection").textContent="LAN · GUEST";setupGame();say("Joined room. You are the Immune System.");startPolling()}catch(e){$("setupMessage").textContent=e.message}}
async function sendLanAction(id){try{const r=await api("/api/rooms/"+roomCode+"/action",{playerId,cellId:id});state=r.state;render();say(r.message||"Move sent.");}catch(e){say(e.message)}}
function startPolling(){stopPolling();poller=setInterval(async()=>{try{const r=await api("/api/rooms/"+roomCode+"/state?playerId="+encodeURIComponent(playerId));if(r.state.version!==lastVersion){state=r.state;lastVersion=state.version;render();if(state.gameOver)say(state.winner==="virus"?"Virus wins!":state.winner==="draw"?"Draw!":"Immune System wins!")}}catch(e){say(e.message)}},800)}
function stopPolling(){if(poller){clearInterval(poller);poller=null}}
async function newLanGame(){if(mode==="lan"){try{const r=await api("/api/rooms/"+roomCode+"/reset",{playerId});state=r.state;render();say("New round started.")}catch(e){say(e.message)}}else startBot()}
$("startBot").addEventListener("click",startBot);$("createRoom")?.addEventListener("click",createRoom);$("joinRoom")?.addEventListener("click",joinRoom);$("leaveGame").addEventListener("click",()=>showSetup());$("newGame").addEventListener("click",newLanGame);$("rulesBtn").addEventListener("click",()=>$("rulesDialog").showModal());$("closeRules").addEventListener("click",()=>$("rulesDialog").close());$("roomCode")?.addEventListener("input",e=>e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5));