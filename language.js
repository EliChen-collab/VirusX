(() => {
  const translations = [
    ["HUMAN BODY STRATEGY GAME","人体策略游戏"],["CONTAIN THE OUTBREAK","遏制病毒爆发"],["One body.","一个身体。"],["Two sides.","两大阵营。"],
    ["Infect the body part by part, or find every hidden infection before the outbreak spreads.","逐步感染身体各部位，或在疫情扩散前找出所有隐藏感染。"],
    ["Play vs Bot","人机对战"],["Practice alone against the computer.","独自与电脑练习。"],["Choose your side","选择你的阵营"],["Immune System","免疫系统"],["Virus","病毒"],
    ["Immune detection difficulty","免疫检测难度"],["Easy · 4 detects","简单 · 4 次检测"],["Medium · 3 detects","中等 · 3 次检测"],["Hard · 2 detects","困难 · 2 次检测"],["Easy · 2 detects","简单 · 2 次检测"],["Hard · 4 detects","困难 · 4 次检测"],["Start game","开始游戏"],
    ["Online Multiplayer","在线多人游戏"],["Play Virus X with another person over the internet. No downloads or server setup required.","通过互联网与其他玩家进行 Virus X 对战，无需下载或搭建服务器。"],
    ["Host a match · choose your side","创建对局 · 选择你的阵营"],["Immune detection attempts per turn","免疫系统每回合检测次数"],["detections","次检测"],["detection","次检测"],["Create online room","创建在线房间"],
    ["Join a match · enter room code","加入对局 · 输入房间代码"],["Join","加入"],["ROOM CODE","房间代码"],["Share your room code with your opponent. Both players need an internet connection.","将房间代码分享给对手。双方都需要连接互联网。"],
    ["Tutorial","教程"],["Rules","规则"],["LIVE MATCH","正在对局"],["Exit","退出"],["BODY MAP","人体地图"],["YOUR TURN","你的回合"],["OPPONENT","对手回合"],
    ["Infection","感染"],["Defended","已防护"],["Selected / detected","已选择 / 已检测"],["Revealed / weakened","已揭示 / 已削弱"],["CURRENT PHASE","当前阶段"],
    ["Your turn","你的回合"],["Choose a cell on the body map.","在人体地图上选择一个格子。"],["DETECTS LEFT","剩余检测次数"],["INFECTED","感染格数"],
    ["Infection coverage","感染覆盖情况"],["Virus needs one active infection in every body part.","病毒必须在身体每个部位至少保留一处有效感染。"],
    ["Select a square to take your turn.","选择一个方格来执行回合。"],["Take Over Protected Cell","占领已防护格"],["Coach Bot","教练机器人"],["LIVE GAME ADVICE","实时游戏建议"],
    ["I will explain your turn and suggest what to consider.","我会解释当前回合，并给出行动建议。"],["Explain my current goal","解释当前目标"],["New game","新游戏"],
    ["FIRST-TIME GUIDE","新手指南"],["Welcome to Virus X","欢迎来到 Virus X"],["How to play","游戏规则"],["Back","上一步"],["Next","下一步"],["Start playing","开始游戏"],["Learn by playing","通过实际游玩来学习"],["No long reading. You will play two short guided turns on the real board.","不用读一大堆说明。你将在真实棋盘上完成两个简短的引导回合。"],["First, play as the","首先，你将扮演"],[" and spread into another body part. Then play as the ","，把感染扩散到另一个身体部位。然后扮演"],[" and find a revealed infection. After that, you can start a normal full match.","，找出已揭示的感染。完成后，你就可以开始一场完整的正式对局。"],["Start guided practice →","开始引导练习 →"],["You learned the basics!","你已经掌握基础玩法！"],["You have tried both sides:","你已经体验了两个阵营："],["Now start a normal match. You can choose which side to play in the setup screen.","现在开始正式对局。你可以在开始界面选择要扮演的阵营。"],["Start a full match →","开始正式对局 →"],["Ready","准备好了"],["Practice 1 / 2","练习 1 / 2"],["Practice 2 / 2","练习 2 / 2"],["Finished","已完成"],["Your turn as the Virus: choose a cell in a different body part to spread the infection.","现在轮到你扮演病毒：选择另一个身体部位的格子来扩散感染。"],["Your turn as the Immune System: the blue cell H1 contains the revealed virus. Scan it.","现在轮到你扮演免疫系统：蓝色的 H1 格子已揭示病毒位置，请检测它。"],["Choose a cell in a different body part to spread the infection.","选择另一个身体部位的格子来扩散感染。"],["Follow the blue reveal: scan cell H1.","跟随蓝色揭示提示：检测 H1 格子。"],["GUIDED 1/2 — You are the Virus. Pick a cell outside the head region to spread infection into a new body part.","引导 1/2——你是病毒。选择头部以外的格子，将感染扩散到新的身体部位。"],["GUIDED 2/2 — You are the Immune System. The blue H1 cell is a guaranteed virus reveal. Click H1 to scan and clear it.","引导 2/2——你是免疫系统。蓝色 H1 格子已确定存在病毒。点击 H1 进行检测并清除感染。"],["Your task: infect one cell in a different body part.","你的任务：感染另一个身体部位的一个格子。"],["Your task: scan the blue H1 cell. It is already revealed for you.","你的任务：检测蓝色 H1 格子。病毒位置已为你揭示。"],["Choose a cell outside the head region to spread the infection.","选择头部以外的格子来扩散感染。"],["The blue cell H1 contains the virus. Scan it to protect the cell.","蓝色 H1 格子中存在病毒。检测它即可保护该格子。"],
    ["Virus wins","病毒获胜"],["Immune System wins","免疫系统获胜"],["Draw","平局"],["The match is complete.","对局已结束。"],
    ["Virus infects","病毒进行感染"],["Immune System detects","免疫系统进行检测"],["Choose one available cell to infect.","选择一个未被占用的格子进行感染。"],
    ["Choose a cell to scan. You have ","选择一个格子进行检测。剩余检测次数："],[" detection(s) left."," 次。"],["Start a new game to play again.","开始新游戏即可再次游玩。"],
    ["Click an unprotected cell to infect it.","点击一个未受保护的格子进行感染。"],["Click a cell to detect whether it contains a virus.","点击格子，检测其中是否存在病毒。"],
    ["Infect one available cell each turn.","每回合感染一个可用格子。"],["Every 3 rounds, the Virus can take over one protected cell.","每 3 回合，病毒可以占领一个已防护格子。"],
    ["The taken-over cell becomes infected, and the Immune System must hit it twice to protect it again.","被占领的格子会变为感染状态，免疫系统必须成功检测两次才能重新防护。"],
    ["Win by maintaining at least one active infection in all six body parts.","在身体全部六个部位都保持至少一处有效感染即可获胜。"],
    ["You get 3 detection attempts per turn","每回合有 3 次检测机会"],["Select cells to scan.","选择格子进行扫描。"],["A normal hit removes the infection and protects that cell.","普通命中会清除感染并保护该格子。"],
    ["A taken-over cell needs 2 hits to restore protection.","被占领的格子需要命中 2 次才能恢复防护。"],["Every 4 rounds, one random infected cell is revealed to the Immune System.","每 4 回合，系统会向免疫系统揭示一个随机感染格子。"],
    ["Misses use an attempt.","未命中也会消耗一次检测机会。"],["If all active infections are cleared, the Immune System wins.","清除所有有效感染后，免疫系统获胜。"],
    ["Body parts","身体部位"],["Head","头部"],["Left arm","左臂"],["Right arm","右臂"],["Body","躯干"],["Left leg","左腿"],["Right leg","右腿"],
    ["No virus found at","此处未发现病毒："],["Hit!","命中！"],["is now protected.","现已受到保护。"],["Hit 1/2!","命中 1/2！"],["is still infected. Scan it again to restore protection.","仍处于感染状态。再次检测即可恢复防护。"],
    ["You already checked that cell, it has no virus right now","你已经检查过这个格子，目前这里没有病毒"],["That cell is already infected. Choose another.","该格子已经被感染，请选择其他格子。"],
    ["That cell is protected. Your takeover ability is available every 3 rounds.","该格子已受到保护。病毒每 3 回合可以使用一次占领能力。"],
    ["Takeover activated. Choose one protected cell on the board.","占领能力已启动。请在棋盘上选择一个已防护格子。"],["Takeover selection cancelled.","已取消占领选择。"],
    ["Infection placed.","已放置感染。"],["Special reveal! The virus is at","特殊揭示！病毒位于"],["Virus reveal:","病毒揭示："],["is infected!","已被感染！"],
    ["Virus remains active. Virus may infect another cell.","病毒仍然存在。病毒可以感染另一个格子。"],["The Virus wins by cell majority.","病毒因感染格子数量较多而获胜。"],
    ["The Immune System wins by cell majority or by eliminating all infections.","免疫系统因防护格子数量较多或清除所有感染而获胜。"],
    ["The game is a draw: protected and infected cell counts are equal.","游戏平局：已防护格子与感染格子数量相同。"],
    ["Your opponent is taking their turn.","对手正在行动。"],["Wait for your turn.","请等待你的回合。"],["Connection lost. Reconnect to the room.","连接已断开，请重新加入房间。"],
    ["No virus found","未发现病毒"],["Coach:","教练："],["Your goal:","你的目标："],["spread into every body region.","感染身体的每一个部位。"],["Regions still without infection:","尚未出现感染的部位："],
    ["A virus cell has been revealed in blue:","蓝色格子已揭示病毒位置："],["Scan that exact square now to remove the infection.","现在请检测该格子以清除感染。"],["If it is a takeover cell, it takes two hits.","如果这是被占领的格子，则需要命中两次。"],
    ["This is your last detection attempt.","这是你最后一次检测机会。"],["Choose carefully.","请谨慎选择。"],["A reveal happens every fourth round.","每 4 回合会揭示一个感染格子。"],
    ["Each scan costs one attempt, even on a miss.","每次扫描都会消耗一次机会，即使未命中也是如此。"],["Watch for gold highlights","留意金色高亮格子"],["gold-highlighted","金色高亮的"],
    ["The board has six regions:","棋盘分为六个部位："],["Each outlined square is a cell you can select.","每个方框都是一个可选择的格子。"],["Orange","橙色"],["green","绿色"],["blue","蓝色"],["marks the special every-4-round revealed virus cell","表示每 4 回合揭示的病毒格子"],["gold marks a weakened takeover cell.","金色表示被占领后受到削弱的格子。"],
    ["The Virus turn","病毒回合"],["The Immune System turn","免疫系统回合"],["Rounds and winning","回合与胜利条件"],["Click one available square to infect it.","点击一个可用格子进行感染。"],["You cannot normally infect a protected square.","通常不能感染已受到保护的格子。"],
    ["A round has a Virus turn followed by the Immune System's detection turn.","每回合先由病毒行动，然后由免疫系统检测。"],
    ["If the Virus has no legal cell left to infect or take over, the game compares protected and infected cell counts: the larger count wins; equal counts mean a draw.","如果病毒没有可感染或占领的格子，游戏将比较已防护格子与感染格子的数量：数量较多的一方获胜，数量相同则为平局。"],
    ["Focus on","重点关注"],["All six regions are covered.","六个部位都已出现感染。"],["Maintain your advantage.","保持优势。"],["The match is finished.","对局已经结束。"],
    ["Your opponent is taking their turn. Watch the board and infection-coverage panel.","对手正在行动。请留意棋盘和感染覆盖情况。"],["Wait for your opponent to finish.","请等待对手完成回合。"],
    ["No active infections remain.","已无有效感染。"],["Room not found. Check the code and try again.","找不到房间，请检查代码后重试。"],["Enter the 6-character room code.","请输入 6 位房间代码。"],
    ["Creating room…","正在创建房间…"],["Connecting to room","正在连接房间"],["Connected. Syncing match…","已连接，正在同步对局…"],["Host disconnected.","房主已断开连接。"],
    ["Room created. Share your LAN address and code","房间已创建。请分享你的局域网地址和房间代码"],["Joined room. You are the Immune System.","已加入房间。你是免疫系统。"],
    ["A normal infection takes one hit; a takeover infection takes two.","普通感染需要命中一次；被占领的感染需要命中两次。"]
  ];
  translations.push(
    ["STRATEGY · SURVIVAL · SCIENCE","策略 · 生存 · 科学"],
    ["THE BODY IS","人体就是"],
    ["THE BATTLEFIELD.","战场。"],
    ["One body. Two sides. Spread the outbreak as the Virus, or defend every region as the Immune System.","一个身体，两大阵营。扮演病毒扩散感染，或扮演免疫系统守护身体的每个部位。"],
    ["✚ 6 BODY REGIONS","✚ 六大身体区域"],
    ["◈ TURN-BASED STRATEGY","◈ 回合制策略"],
    ["⌁ PLAY YOUR WAY","⌁ 选择你的玩法"],
    ["OUTBREAK","疫情爆发"],
    ["PROTOCOL","行动协议"],
    ["VIRUS DETECTED","检测到病毒"],
    ["SYSTEM ACTIVE","系统运行中"],
    ["CHOOSE YOUR EXPERIENCE","选择游戏模式"],
    ["Enter the arena","进入战场"],
    ["MODE 01","模式 01"],
    ["MODE 02","模式 02"],
    ["Train your strategy against the computer. Choose your side and set the challenge.","与电脑对战，磨练策略。选择阵营并设置难度。"],
    ["Challenge another player online. Create a room or join with a room code.","在线挑战其他玩家。创建房间或使用房间代码加入。"],
    ["CHOOSE YOUR SIDE","选择你的阵营"],
    ["BOT DIFFICULTY","电脑难度"],
    ["Start solo match","开始单人对战"],
    ["HOST SIDE","房主阵营"],
    ["IMMUNE DETECTIONS / TURN","免疫系统每回合检测次数"],
    ["Create online room","创建在线房间"],
    ["OR JOIN AN EXISTING ROOM","或加入已有房间"],
    ["ENTER ROOM CODE","输入房间代码"],
    ["Both players need an internet connection. Share your 6-character room code.","双方都需要互联网连接。请分享你的 6 位房间代码。"],
    ["GAME SYSTEM READY","游戏系统已就绪"],
    ["CONTAIN THE OUTBREAK","遏制病毒爆发"],
    ["SELECT A MODE TO BEGIN","选择模式以开始"],
    ["You get 3 detection attempts per turn (Easy bot: 4, Medium: 3, Hard: 2).","每回合有 3 次检测机会（简单难度电脑：4 次，中等难度：3 次，困难难度：2 次）。"],
    ["Head (including neck), left arm, right arm, body (including the middle waist cell), left leg and right leg (including the two outer waist cells).","头部（包括颈部）、左臂、右臂、躯干（包括腰部中间的格子）、左腿和右腿（包括腰部两侧最外侧的两个格子）。"],
    ["This first playable version translates the written rules into a turn-based loop. If you intended a different meaning for “detecting all virus”, we can adjust the win condition.","这是首个可玩的版本，将书面规则转化为回合制游戏。如果你对“检测所有病毒”的含义有不同理解，我们可以相应调整胜利条件。"],
    ["detecting all virus","检测所有病毒"],
    ["including neck","包括颈部"],
    ["including the middle waist cell","包括腰部中间的格子"],
    ["including the two outer waist cells","包括腰部两侧最外侧的两个格子"],
    ["left arm","左臂"],
    ["right arm","右臂"],
    ["left leg","左腿"],
    ["right leg","右腿"]
  );

  const french = [
    ["HUMAN BODY STRATEGY GAME","JEU DE STRATÉGIE DU CORPS HUMAIN"],
    ["CONTAIN THE OUTBREAK","CONTENEZ L’ÉPIDÉMIE"],
    ["STRATEGY · SURVIVAL · SCIENCE","STRATÉGIE · SURVIE · SCIENCE"],
    ["THE BODY IS","LE CORPS EST"],
    ["THE BATTLEFIELD.","LE CHAMP DE BATAILLE."],
    ["One body. Two sides. Spread the outbreak as the Virus, or defend every region as the Immune System.","Un corps. Deux camps. Propagez l’infection en incarnant le Virus ou protégez chaque région avec le Système immunitaire."],
    ["✚ 6 BODY REGIONS","✚ 6 RÉGIONS DU CORPS"],
    ["◈ TURN-BASED STRATEGY","◈ STRATÉGIE AU TOUR PAR TOUR"],
    ["⌁ PLAY YOUR WAY","⌁ À VOUS DE JOUER"],
    ["OUTBREAK","ÉPIDÉMIE"],
    ["PROTOCOL","PROTOCOLE"],
    ["VIRUS DETECTED","VIRUS DÉTECTÉ"],
    ["SYSTEM ACTIVE","SYSTÈME ACTIF"],
    ["CHOOSE YOUR EXPERIENCE","CHOISISSEZ VOTRE MODE DE JEU"],
    ["Enter the arena","Entrez dans l’arène"],
    ["MODE 01","MODE 01"],
    ["MODE 02","MODE 02"],
    ["Play vs Bot","Jouer contre l’ordinateur"],
    ["Train your strategy against the computer. Choose your side and set the challenge.","Entraînez votre stratégie contre l’ordinateur. Choisissez votre camp et le niveau de difficulté."],
    ["CHOOSE YOUR SIDE","CHOISISSEZ VOTRE CAMP"],
    ["BOT DIFFICULTY","DIFFICULTÉ DE L’ORDINATEUR"],
    ["Immune System","Système immunitaire"],
    ["Virus","Virus"],
    ["Easy · 4 detects","Facile · 4 détections"],
    ["Medium · 3 detects","Moyen · 3 détections"],
    ["Hard · 2 detects","Difficile · 2 détections"],
    ["Easy · 2 detects","Facile · 2 détections"],
    ["Hard · 4 detects","Difficile · 4 détections"],
    ["Start solo match","Lancer une partie solo"],
    ["Online Multiplayer","Multijoueur en ligne"],
    ["Challenge another player online. Create a room or join with a room code.","Affrontez un autre joueur en ligne. Créez une salle ou rejoignez-en une avec un code."],
    ["HOST SIDE","CAMP DE L’HÔTE"],
    ["IMMUNE DETECTIONS / TURN","DÉTECTIONS DU SYSTÈME IMMUNITAIRE / TOUR"],
    ["Create online room","Créer une salle en ligne"],
    ["OR JOIN AN EXISTING ROOM","OU REJOINDRE UNE SALLE"],
    ["ENTER ROOM CODE","SAISISSEZ LE CODE DE LA SALLE"],
    ["Join","Rejoindre"],
    ["Both players need an internet connection. Share your 6-character room code.","Les deux joueurs doivent être connectés à Internet. Partagez le code de salle à 6 caractères."],
    ["GAME SYSTEM READY","SYSTÈME DE JEU PRÊT"],
    ["SELECT A MODE TO BEGIN","CHOISISSEZ UN MODE POUR COMMENCER"],
    ["Tutorial","Tutoriel"],
    ["Rules","Règles"],
    ["LIVE MATCH","PARTIE EN COURS"],
    ["Exit","Quitter"],
    ["BODY MAP","CARTE DU CORPS"],
    ["YOUR TURN","À VOUS DE JOUER"],
    ["OPPONENT","ADVERSAIRE"],
    ["Infection","Infection"],
    ["Defended","Protégé"],
    ["Selected / detected","Sélectionné / détecté"],
    ["Revealed / weakened","Révélé / affaibli"],
    ["CURRENT PHASE","PHASE ACTUELLE"],
    ["Your turn","À votre tour"],
    ["Choose a cell on the body map.","Choisissez une case sur la carte du corps."],
    ["DETECTS LEFT","DÉTECTIONS RESTANTES"],
    ["INFECTED","INFECTÉES"],
    ["Infection coverage","Couverture de l’infection"],
    ["Virus needs one active infection in every body part.","Le Virus doit maintenir au moins une infection active dans chaque partie du corps."],
    ["Select a square to take your turn.","Sélectionnez une case pour jouer votre tour."],
    ["Take Over Protected Cell","Prendre le contrôle d’une case protégée"],
    ["Coach Bot","Coach virtuel"],
    ["LIVE GAME ADVICE","CONSEILS EN DIRECT"],
    ["I will explain your turn and suggest what to consider.","Je vous expliquerai votre tour et vous proposerai des pistes de réflexion."],
    ["Explain my current goal","Expliquer mon objectif actuel"],
    ["New game","Nouvelle partie"],
    ["FIRST-TIME GUIDE","GUIDE POUR DÉBUTER"],
    ["Welcome to Virus X","Bienvenue dans Virus X"],
    ["How to play","Comment jouer"],
    ["Back","Retour"],
    ["Next","Suivant"],
    ["Start playing","Commencer à jouer"],
    ["Learn by playing","Apprenez en jouant"],
    ["No long reading. You will play two short guided turns on the real board.","Pas de longues explications : vous allez jouer deux courts tours guidés sur le vrai plateau."],
    ["First, play as the","Vous jouerez d’abord le rôle du"],
    [" and spread into another body part. Then play as the "," et propagerez l’infection dans une autre partie du corps. Ensuite, vous jouerez le rôle du "],
    [" and find a revealed infection. After that, you can start a normal full match."," et repérerez une infection révélée. Vous pourrez ensuite commencer une vraie partie."],
    ["Start guided practice →","Commencer l’entraînement guidé →"],
    ["You learned the basics!","Vous connaissez maintenant les bases !"],
    ["You have tried both sides:","Vous avez essayé les deux camps :"],
    ["Now start a normal match. You can choose which side to play in the setup screen.","Commencez maintenant une partie normale. Vous pourrez choisir votre camp sur l’écran de configuration."],
    ["Start a full match →","Commencer une partie complète →"],
    ["Ready","Prêt"],
    ["Practice 1 / 2","Entraînement 1 / 2"],
    ["Practice 2 / 2","Entraînement 2 / 2"],
    ["Finished","Terminé"],
    ["Virus wins","Le Virus gagne"],
    ["Immune System wins","Le Système immunitaire gagne"],
    ["Draw","Match nul"],
    ["The match is complete.","La partie est terminée."],
    ["Virus infects","Le Virus infecte"],
    ["Immune System detects","Le Système immunitaire détecte"],
    ["Choose one available cell to infect.","Choisissez une case disponible à infecter."],
    ["Choose a cell to scan. You have ","Choisissez une case à analyser. Il vous reste "],
    [" detection(s) left."," détection(s)."],
    ["Start a new game to play again.","Lancez une nouvelle partie pour rejouer."],
    ["Click an unprotected cell to infect it.","Cliquez sur une case non protégée pour l’infecter."],
    ["Click a cell to detect whether it contains a virus.","Cliquez sur une case pour vérifier si elle contient un virus."],
    ["Infect one available cell each turn.","Infectez une case disponible à chaque tour."],
    ["Every 3 rounds, the Virus can take over one protected cell.","Tous les 3 tours, le Virus peut prendre le contrôle d’une case protégée."],
    ["The taken-over cell becomes infected, and the Immune System must hit it twice to protect it again.","La case prise devient infectée. Le Système immunitaire doit la toucher deux fois pour la protéger à nouveau."],
    ["Win by maintaining at least one active infection in all six body parts.","Gagnez en maintenant au moins une infection active dans chacune des six parties du corps."],
    ["You get 3 detection attempts per turn","Vous disposez de 3 tentatives de détection par tour"],
    ["Select cells to scan.","Sélectionnez des cases à analyser."],
    ["A normal hit removes the infection and protects that cell.","Une détection réussie normale élimine l’infection et protège la case."],
    ["A taken-over cell needs 2 hits to restore protection.","Une case prise nécessite 2 détections réussies pour être de nouveau protégée."],
    ["Every 4 rounds, one random infected cell is revealed to the Immune System.","Tous les 4 tours, une case infectée aléatoire est révélée au Système immunitaire."],
    ["Misses use an attempt.","Une détection manquée consomme tout de même une tentative."],
    ["If all active infections are cleared, the Immune System wins.","Si toutes les infections actives sont éliminées, le Système immunitaire gagne."],
    ["Body parts","Parties du corps"],
    ["Head","Tête"],
    ["Left arm","Bras gauche"],
    ["Right arm","Bras droit"],
    ["Body","Torse"],
    ["Left leg","Jambe gauche"],
    ["Right leg","Jambe droite"],
    ["No virus found at","Aucun virus détecté à"],
    ["Hit!","Touché !"],
    ["is now protected.","est maintenant protégée."],
    ["Hit 1/2!","Touché 1/2 !"],
    ["is still infected. Scan it again to restore protection.","est toujours infectée. Analysez-la à nouveau pour rétablir la protection."],
    ["You already checked that cell, it has no virus right now","Vous avez déjà vérifié cette case : elle ne contient pas de virus pour le moment."],
    ["That cell is already infected. Choose another.","Cette case est déjà infectée. Choisissez-en une autre."],
    ["That cell is protected. Your takeover ability is available every 3 rounds.","Cette case est protégée. Votre capacité de prise de contrôle est disponible tous les 3 tours."],
    ["Takeover activated. Choose one protected cell on the board.","Prise de contrôle activée. Choisissez une case protégée sur le plateau."],
    ["Takeover selection cancelled.","Sélection de prise de contrôle annulée."],
    ["Infection placed.","Infection placée."],
    ["Special reveal! The virus is at","Révélation spéciale ! Le virus se trouve en"],
    ["Virus reveal:","Révélation du virus :"],
    ["is infected!","est infectée !"],
    ["Virus remains active. Virus may infect another cell.","Le Virus est toujours actif et peut infecter une autre case."],
    ["The Virus wins by cell majority.","Le Virus gagne grâce à la majorité de cases."],
    ["The Immune System wins by cell majority or by eliminating all infections.","Le Système immunitaire gagne grâce à la majorité de cases ou en éliminant toutes les infections."],
    ["The game is a draw: protected and infected cell counts are equal.","Match nul : le nombre de cases protégées est égal au nombre de cases infectées."],
    ["Your opponent is taking their turn.","Votre adversaire joue son tour."],
    ["Wait for your turn.","Attendez votre tour."],
    ["Connection lost. Reconnect to the room.","Connexion perdue. Reconnectez-vous à la salle."],
    ["No virus found","Aucun virus détecté"],
    ["Coach:","Coach :"],
    ["Your goal:","Votre objectif :"],
    ["spread into every body region.","propager l’infection dans toutes les régions du corps."],
    ["Regions still without infection:","Régions qui ne sont pas encore infectées :"],
    ["Scan that exact square now to remove the infection.","Analysez cette case précise pour éliminer l’infection."],
    ["If it is a takeover cell, it takes two hits.","S’il s’agit d’une case prise, deux détections réussies sont nécessaires."],
    ["This is your last detection attempt.","C’est votre dernière tentative de détection."],
    ["Choose carefully.","Choisissez avec soin."],
    ["A reveal happens every fourth round.","Une révélation a lieu tous les quatre tours."],
    ["Each scan costs one attempt, even on a miss.","Chaque analyse coûte une tentative, même si elle échoue."],
    ["Watch for gold highlights","Surveillez les cases en surbrillance dorée"],
    ["gold-highlighted","en surbrillance dorée"],
    ["The board has six regions:","Le plateau comporte six régions :"],
    ["Each outlined square is a cell you can select.","Chaque carré délimité est une case sélectionnable."],
    ["Orange","Orange"],
    ["green","vert"],
    ["blue","bleu"],
    ["The Virus turn","Tour du Virus"],
    ["The Immune System turn","Tour du Système immunitaire"],
    ["Rounds and winning","Tours et victoire"],
    ["Click one available square to infect it.","Cliquez sur une case disponible pour l’infecter."],
    ["You cannot normally infect a protected square.","En temps normal, vous ne pouvez pas infecter une case protégée."],
    ["A round has a Virus turn followed by the Immune System's detection turn.","Chaque tour comprend une action du Virus, suivie d’une phase de détection du Système immunitaire."],
    ["Focus on","Concentrez-vous sur"],
    ["All six regions are covered.","Les six régions sont couvertes."],
    ["Maintain your advantage.","Conservez votre avantage."],
    ["The match is finished.","La partie est terminée."],
    ["Wait for your opponent to finish.","Attendez que votre adversaire termine."],
    ["No active infections remain.","Il ne reste aucune infection active."],
    ["Room not found. Check the code and try again.","Salle introuvable. Vérifiez le code et réessayez."],
    ["Enter the 6-character room code.","Saisissez le code de salle à 6 caractères."],
    ["Creating room…","Création de la salle…"],
    ["Connecting to room","Connexion à la salle"],
    ["Connected. Syncing match…","Connecté. Synchronisation de la partie…"],
    ["Host disconnected.","L’hôte s’est déconnecté."],
    ["Room created. Share your LAN address and code","Salle créée. Partagez votre adresse réseau local et le code"],
    ["Joined room. You are the Immune System.","Vous avez rejoint la salle. Vous êtes le Système immunitaire."],
    ["A normal infection takes one hit; a takeover infection takes two.","Une infection normale nécessite une détection réussie ; une infection prise nécessite deux détections réussies."]
  ];

  french.push(
["Virus X — Human Body Strategy Game","Virus X — Jeu de stratégie du corps humain"],
    ["LANGUAGE","LANGUE"],
    ["LOCAL GAME","PARTIE LOCALE"],
    ["← Exit","← Quitter"],
    ["● LIVE","● EN DIRECT"],
    ["Next →","Suivant →"],
    ["1 detection","1 détection"],
    ["2 detections","2 détections"],
    ["3 detections","3 détections"],
    ["4 detections","4 détections"],
    ["5 detections","5 détections"],
    ["6 detections","6 détections"],
    ["7 detections","7 détections"],
    ["8 detections","8 détections"],
    ["9 detections","9 détections"],
    ["10 detections","10 détections"],
    ["Infect one available cell each turn. Every 3 rounds, the Virus can take over one protected cell. The taken-over cell becomes infected, and the Immune System must hit it twice to protect it again. Win by maintaining at least one active infection in all six body parts.","Infectez une case disponible à chaque tour. Tous les 3 tours, le Virus peut prendre le contrôle d’une case protégée. La case ainsi prise devient infectée ; le Système immunitaire doit la toucher deux fois pour la protéger à nouveau. Gagnez en maintenant au moins une infection active dans chacune des six parties du corps."],
    ["You get 3 detection attempts per turn (Easy bot: 4, Medium: 3, Hard: 2). Select cells to scan. A normal hit removes the infection and protects that cell. A taken-over cell needs 2 hits to restore protection. Every 4 rounds, one random infected cell is revealed to the Immune System. Misses use an attempt. If all active infections are cleared, the Immune System wins.","Vous disposez de 3 tentatives de détection par tour (ordinateur facile : 4, moyen : 3, difficile : 2). Sélectionnez des cases à analyser. Une détection réussie élimine l’infection et protège la case. Une case prise nécessite 2 détections réussies pour rétablir sa protection. Tous les 4 tours, une case infectée aléatoire est révélée au Système immunitaire. Une tentative est consommée même en cas d’échec. Si toutes les infections actives sont éliminées, le Système immunitaire gagne."],
    ["Head (including neck), left arm, right arm, body (including the middle waist cell), left leg and right leg (including the two outer waist cells).","Tête (cou compris), bras gauche, bras droit, torse (y compris la case centrale de la taille), jambe gauche et jambe droite (y compris les deux cases extérieures de la taille)."],
    ["This first playable version translates the written rules into a turn-based loop. If you intended a different meaning for “detecting all virus”, we can adjust the win condition.","Cette première version jouable adapte les règles écrites à un système au tour par tour. Si vous donnez un autre sens à « détecter tous les virus », nous pourrons ajuster la condition de victoire."]
  );
  translations.push(["Protected","已防护"],["Detected","已检测"]);
  french.push(["Protected","Protégée"],["Detected","Détectée"]);
  const originals = new WeakMap();
  const replacements = translations.slice().sort((a,b)=>b[0].length-a[0].length);
  let language = "en";
  function translate(value) {
    if (!value || language === "en") return value;
    let result = value;
    const dictionary = language === "fr" ? french : translations;
    const pairs = dictionary.slice().sort((a,b)=>b[0].length-a[0].length);
    for (const [source,target] of pairs) result = result.split(source).join(target);
    return result;
  }
  function translateNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.parentElement && node.parentElement.tagName === "OPTION") return;
      if (!originals.has(node)) originals.set(node,node.nodeValue);
      const next=translate(originals.get(node));
      if(node.nodeValue!==next)node.nodeValue=next;
    } else if(node.nodeType===Node.ELEMENT_NODE) {
      for(const attr of ["placeholder","aria-label","title"]) {
        if(node.hasAttribute(attr)) {
          let saved=originals.get(node);
          if(!saved){saved={};originals.set(node,saved);}
          const key="attr:"+attr;
          if(!(key in saved))saved[key]=node.getAttribute(attr);
          const next=translate(saved[key]);
          if(node.getAttribute(attr)!==next)node.setAttribute(attr,next);
        }
      }
      for(const child of node.childNodes)translateNode(child);
    }
  }
  function applyLanguage(next) {
    language=next==="zh-CN"?"zh-CN":next==="fr"?"fr":"en";
    document.documentElement.lang=language;
    translateNode(document.body);
    try{localStorage.setItem("virusX_language",language)}catch(e){}
    refreshSelectOptions();
  }
  const selector=document.getElementById("languageSelect");
  let initial="en";
  try{initial=localStorage.getItem("virusX_language")||"en"}catch(e){}
  if(selector){selector.value=initial;selector.addEventListener("change",()=>applyLanguage(selector.value));}
  function refreshSelectOptions(){
    const role=document.getElementById("botRole");
    const difficulty=document.getElementById("difficulty");
    const hostDetects=document.getElementById("hostDetects");
    if(role&&difficulty){
      const counts=role.value==="virus"?{easy:2,medium:3,hard:4}:{easy:4,medium:3,hard:2};
      for(const option of difficulty.options){
        const n=counts[option.value];
        if(n===undefined)continue;
        const level=option.value[0].toUpperCase()+option.value.slice(1);
        const zh=({Easy:"简单",Medium:"中等",Hard:"困难"}[level]);
        const fr=({Easy:"Facile",Medium:"Moyen",Hard:"Difficile"}[level]);
        option.textContent=language==="zh-CN"?zh+" · "+n+" 次检测":language==="fr"?fr+" · "+n+" détections":level+" · "+n+" "+(n===1?"detect":"detects");
      }
    }
    if(hostDetects){
      for(const option of hostDetects.options){
        const n=Number(option.value);
        if(!Number.isFinite(n)||n<1)continue;
        option.textContent=language==="zh-CN"?n+" 次检测":language==="fr"?n+" "+(n===1?"détection":"détections"):n+" "+(n===1?"detection":"detections");
      }
    }
  }
  const roleSelector=document.getElementById("botRole");
  if(roleSelector)roleSelector.addEventListener("change",refreshSelectOptions);
  applyLanguage(initial);
  refreshSelectOptions();
  const observer=new MutationObserver(records=>{
    for(const record of records){
      if(record.type==="characterData")translateNode(record.target);
      else for(const node of record.addedNodes)translateNode(node);
    }
  });
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  applyLanguage(initial);
})();