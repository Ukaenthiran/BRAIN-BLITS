/* =========================================================
   BrainBlitz — Application logic (Full Version)
   With 90 Unique Questions (30 per Round)
   ========================================================= */

/* -------------------------
   Small helper utilities
   ------------------------- */
function $(id) { return document.getElementById(id); }
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

/* -------------------------
   App state
   ------------------------- */
const state = {
  lobbyCode: '',
  hostName: '',
  hostPwd: '',
  players: [],
  participantName: '',
  isHost: false,
  rounds: 3,
  timePerQuestion: 10,
  currentRound: 1,
  quizProgress: { round:1, index:0, score:0 },
  quizSets: [],
  totalCorrect: 0
};

/* =========================================================
   MASTER QUESTION POOL — 90 QUESTIONS
   • 30 Computer Basics
   • 30 Programming Basics
   • 30 Computer Science Theory
   ========================================================= */
const masterPool = [

/* =========================================================
   ROUND 1 — 30 QUESTIONS (COMPUTER BASICS)
   ========================================================= */
{q:"What does CPU stand for?", opts:["Central Processing Unit","Computer Power Unit","Control Program Utility","Central Program Unit"], ans:0},
{q:"Which device is used to point and click?", opts:["Keyboard","Mouse","Monitor","Scanner"], ans:1},
{q:"Which is an output device?", opts:["Printer","Keyboard","Mouse","Scanner"], ans:0},
{q:"What is the brain of the computer?", opts:["RAM","CPU","Monitor","SSD"], ans:1},
{q:"Which device stores data permanently?", opts:["RAM","ROM","Hard Disk","Cache"], ans:2},
{q:"Which key is used to delete characters?", opts:["Spacebar","Enter","Delete","Shift"], ans:2},
{q:"Which one is a storage device?", opts:["CPU","Keyboard","Pendrive","Mouse"], ans:2},
{q:"What does RAM stand for?", opts:["Random Access Memory","Read Only Memory","Remote Access Mode","Rate Access Memory"], ans:0},
{q:"Which part displays output?", opts:["Monitor","CPU","Keyboard","Mouse"], ans:0},
{q:"Which device is used for printing?", opts:["Mouse","Scanner","CPU","Printer"], ans:3},
{q:"Which unit holds data temporarily?", opts:["CPU","RAM","ROM","Hard Disk"], ans:1},
{q:"Which is an input device?", opts:["Printer","Monitor","Keyboard","Speaker"], ans:2},
{q:"Which is used to scan documents?", opts:["CPU","Scanner","Keyboard","Mouse"], ans:1},
{q:"Which computer part stores BIOS?", opts:["RAM","ROM","CPU","GPU"], ans:1},
{q:"What is the full form of USB?", opts:["Universal Serial Bus","United Serial Bus","Universal System Boot","Unified Standard Bus"], ans:0},
{q:"Which is NOT an operating system?", opts:["Windows","Linux","Android","Chrome"], ans:3},
{q:"Which device helps connect to internet?", opts:["Router","Mouse","Printer","Monitor"], ans:0},
{q:"Which number system uses 0 and 1?", opts:["Decimal","Binary","Octal","Hexadecimal"], ans:1},
{q:"Which device shows visual output?", opts:["Keyboard","Speaker","Monitor","Mouse"], ans:2},
{q:"Which port is used for display?", opts:["USB","VGA","Ethernet","Audio"], ans:1},
{q:"LAN stands for?", opts:["Local Area Network","Large Area Network","Low Area Network","Linked Access Network"], ans:0},
{q:"Which file extension is for images?", opts:[".txt",".jpg",".exe",".docx"], ans:1},
{q:"Which device plays sound?", opts:["Monitor","Speaker","Keyboard","Mouse"], ans:1},
{q:"What does GUI stand for?", opts:["General User Input","Graphical User Interface","General Utility Interface","Graphical Unit Idea"], ans:1},
{q:"The main circuit board is?", opts:["Motherboard","RAM","CPU","SSD"], ans:0},
{q:"What is the full form of HDD?", opts:["Hard Disk Drive","High Data Device","Head Disk Driver","Hard Data Drive"], ans:0},
{q:"Which memory is volatile?", opts:["ROM","HDD","RAM","SSD"], ans:2},
{q:"Which is a web browser?", opts:["Google","Chrome","Windows","Linux"], ans:1},
{q:"Which is a mobile OS?", opts:["Android","Intel","Dell","HP"], ans:0},
{q:"IP address identifies a?", opts:["File","Folder","Network Device","Memory"], ans:2},

/* =========================================================
   ROUND 2 — 30 QUESTIONS (PROGRAMMING BASICS)
   ========================================================= */
{q:"Which language is used for web styling?", opts:["HTML","CSS","Java","Python"], ans:1},
{q:"Which symbol ends statements in C?", opts:[".",":",";",""], ans:2},
{q:"HTML stands for?", opts:["Hyperlink Text Markup Language","Hyper Text Markup Language","High Text Machine Language","Home Tool Markup Language"], ans:1},
{q:"Which is NOT a programming language?", opts:["Python","Java","C++","Google"], ans:3},
{q:"Python is a ___ language.", opts:["Compiled","Interpreted","Assembly","Machine"], ans:1},
{q:"Which operator is assignment?", opts:["=","==","!=","+="], ans:0},
{q:"Which symbol starts a comment in Python?", opts:["//","<!--","#","%"], ans:2},
{q:"Which loop repeats a fixed number of times?", opts:["while","for","if","switch"], ans:1},
{q:"Which data type stores text?", opts:["int","float","string","bool"], ans:2},
{q:"Which keyword defines a function in Python?", opts:["function","fun","def","method"], ans:2},
{q:"Which is logical AND in C?", opts:["&&","||","&","AND"], ans:0},
{q:"Which language is used for Android apps?", opts:["Kotlin","Ruby","PHP","Swift"], ans:0},
{q:"Which language is used for iOS apps?", opts:["Swift","C","Java","Kotlin"], ans:0},
{q:"JavaScript runs on ___", opts:["Browser","Compiler","No Machine","Robot"], ans:0},
{q:"Which stores true/false?", opts:["int","float","boolean","string"], ans:2},
{q:"What is the index of first element in arrays?", opts:["0","1","2","-1"], ans:0},
{q:"Which is concatenation operator in JS?", opts:["&","+","*","%"], ans:1},
{q:"Which collects key-value pairs?", opts:["Array","String","Object","Integer"], ans:2},
{q:"SQL is used for?", opts:["Styling","Databases","Web Hosting","Graphics"], ans:1},
{q:"Which SQL command inserts data?", opts:["ADD","INSERT","PUT","APPEND"], ans:1},
{q:"Which loop checks condition first?", opts:["do-while","for","while","repeat"], ans:2},
{q:"Which is NOT an IDE?", opts:["VS Code","PyCharm","Eclipse","Google"], ans:3},
{q:"Which operator compares equality?", opts:["=","==","===","!="], ans:2},
{q:"Java is ___ typed.", opts:["Loosely","Weakly","Strongly","Not"], ans:2},
{q:"Which keyword stops loop?", opts:["quit","stop","break","end"], ans:2},
{q:"What does API stand for?", opts:["Application Program Interface","Application Programming Interface","Applied Process Input","Advanced Program Interaction"], ans:1},
{q:"Git is used for?", opts:["Version Control","Design","Testing","Hosting"], ans:0},
{q:"Which keyword defines class in Java?", opts:["class","define","obj","declare"], ans:0},
{q:"Which is scripting language?", opts:["C","C++","Python","Assembly"], ans:2},
{q:"HTML is a ___ language.", opts:["Programming","Markup","Machine","Script"], ans:1},

/* =========================================================
   ROUND 3 — 30 QUESTIONS (COMPUTER SCIENCE THEORY)
   ========================================================= */
{q:"Which data structure uses FIFO?", opts:["Stack","Queue","Tree","Graph"], ans:1},
{q:"Which is NOT an OS?", opts:["Linux","Windows","MacOS","Oracle"], ans:3},
{q:"Algorithm is a?", opts:["Program","Step-by-step process","Code","Chart"], ans:1},
{q:"Binary search works on?", opts:["Unsorted list","Sorted list","Strings only","Random"], ans:1},
{q:"Which is a non-linear structure?", opts:["Array","List","Tree","Queue"], ans:2},
{q:"Which protocol transfers web pages?", opts:["FTP","HTTP","SMTP","IMAP"], ans:1},
{q:"Firewall is used for?", opts:["Speed","Security","Storage","Power"], ans:1},
{q:"Which layer routes data?", opts:["Network","Physical","Transport","Presentation"], ans:0},
{q:"AI stands for?", opts:["Auto Intelligence","Artificial Intelligence","Advanced Interface","Applied Internet"], ans:1},
{q:"Which sort is fastest on average?", opts:["Bubble","Merge","Selection","Insertion"], ans:1},
{q:"Which is NOT a database model?", opts:["Relational","Hierarchical","Network","Digital"], ans:3},
{q:"Which scheduling is used in OS?", opts:["FIFO","LIFO","Random","None"], ans:0},
{q:"Which is a hashing collision?", opts:["Same key","Same index","Equal values","Unique key"], ans:1},
{q:"Compiler converts ___", opts:["High-level to machine","Machine to high-level","Java to RAM","Binary to Text"], ans:0},
{q:"DNS translates ___", opts:["MAC","IP to domain","Domain to IP","DNS to HTTP"], ans:2},
{q:"Which is NOT cybersecurity threat?", opts:["Virus","Worm","Firewall","Malware"], ans:2},
{q:"Big-O measures ___", opts:["Memory","Time complexity","Storage","Power"], ans:1},
{q:"Cloud computing provides ___", opts:["Hardware only","On-demand resources","OS only","Cables"], ans:1},
{q:"Which is NOT a network topology?", opts:["Star","Ring","Tree","Cloud"], ans:3},
{q:"Compiler error means?", opts:["Logic wrong","Syntax wrong","Design wrong","Network wrong"], ans:1},
{q:"Which is lossless compression?", opts:["JPEG","PNG","MP3","MPEG"], ans:1},
{q:"SQL stands for?", opts:["Structured Query Language","System Query Logic","Standard Queue Language","Server Query Link"], ans:0},
{q:"Which structure uses LIFO?", opts:["Queue","Array","Stack","Tree"], ans:2},
{q:"IPv4 address length?", opts:["16-bit","32-bit","64-bit","128-bit"], ans:1},
{q:"Which is NOT a protocol?", opts:["TCP","UDP","FTP","HTTP2","Dell"], ans:4},
{q:"Floating point represents?", opts:["Whole numbers","Decimals","Characters","Boolean"], ans:1},
{q:"Compiler runs ___", opts:["Line-by-line","Whole program","No code","Half code"], ans:1},
{q:"Operating system is ___", opts:["Hardware","Software","Network","Cable"], ans:1},
{q:"What is cache?", opts:["Slow memory","Fast memory","Disk","Permanent"], ans:1},
{q:"Which layer encrypts data?", opts:["Transport","Session","Presentation","Network"], ans:2},

];

/* =========================================================
   BUILD 3 ROUNDS → 10 RANDOM QUESTIONS EACH
   ========================================================= */
function buildQuizSets() {
  const pool1 = masterPool.slice(0, 30);
  const pool2 = masterPool.slice(30, 60);
  const pool3 = masterPool.slice(60, 90);

  const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);

  state.quizSets = [
    shuffle(pool1).slice(0, 10),
    shuffle(pool2).slice(0, 10),
    shuffle(pool3).slice(0, 10)
  ];
}

/* =========================================================
   Create / Join Lobby
   ========================================================= */
function generateLobbyCode() {
  const a = Math.random().toString(36).substring(2,6).toUpperCase();
  const b = Math.random().toString(36).substring(2,6).toUpperCase();
  return a + '-' + b;
}

function regenerateCode() {
  const c = generateLobbyCode();
  $('lobbyCode').value = c;
  state.lobbyCode = c;
}

function togglePassword(id) {
  const el = $(id);
  el.type = el.type === 'password' ? 'text' : 'password';
}

function createLobby() {
  const host = $('hostName').value.trim();
  if (!host) return showConfirm("Enter host name");

  state.hostName = host;
  state.hostPwd = $('hostPwd').value;
  state.lobbyCode = $('lobbyCode').value;

  $('viewLobbyCode').innerText = state.lobbyCode;
  $('viewHostName').innerText = state.hostName;

  state.players = [{ id:1, name: state.hostName, points:0 }];
  state.isHost = true;

  renderPlayerList();
  showPage('hostLobby');
}

function joinLobby() {
  const name = $('joinName').value.trim();
  const code = $('joinCode').value.trim();

  if (!name || !code) return showConfirm("Enter name and lobby code");

  state.participantName = name;
  state.lobbyCode = code;

  state.players.push({ id: Date.now(), name, points:0 });

  $('viewLobbyCodeP').innerText = code;

  renderParticipantList();
  showPage('lobby');
}

/* =========================================================
   Render UI Lists
   ========================================================= */
function renderPlayerList(){
  $('playerList').innerHTML =
    state.players.map((p,i)=>`
      <div class="player-item">
        <div class="avatar">${i+1}</div>
        <div><b>${p.name}</b></div>
      </div>`).join('');
}

function renderParticipantList(){
  $('participantList').innerHTML =
    state.players.map((p,i)=>`
      <div class="player-item">
        <div class="avatar">${i+1}</div>
        <div><b>${p.name}</b></div>
      </div>`).join('');
}

/* =========================================================
   Countdown → Round → Quiz
   ========================================================= */
function startCountdown() {
  showPage('countdown');
  let n = 3;
  $('bigNumber').innerText = n;

  const t = setInterval(()=>{
    n--;
    if (n<=0) { clearInterval(t); showPage('arcade'); }
    else $('bigNumber').innerText = n;
  },800);
}

function prepareRound(r) {
  state.currentRound = r;
  buildQuizSets();

  let n = 3;
  showPage('countdown');
  $('countdownText').innerText = `Round ${r}`;
  $('bigNumber').innerText = n;

  const t = setInterval(()=>{
    n--;
    if (n<=0){
      clearInterval(t);
      state.quizProgress = { round:r, index:0, score:0 };
      loadQuestion();
      showPage('quiz');
    } else $('bigNumber').innerText = n;
  },700);
}

/* =========================================================
   Quiz Engine
   ========================================================= */
let quizTimer = null;
let quizTimeLeft = 15;

function loadQuestion() {
  const r = state.quizProgress.round;
  const i = state.quizProgress.index;
  const set = state.quizSets[r-1];

  if (i >= set.length) return finishRound();

  const Q = set[i];

  $('qIndex').innerText = `${i+1}/${set.length}`;
  $('questionBox').innerText = Q.q;
  $('opt1').innerText = Q.opts[0];
  $('opt2').innerText = Q.opts[1];
  $('opt3').innerText = Q.opts[2];
  $('opt4').innerText = Q.opts[3];

  document.querySelectorAll('.option').forEach(o=>{
    o.disabled = false;
    o.classList.remove('correct','wrong');
  });

  quizTimeLeft = state.timePerQuestion;
  updateTimerVisual();

  clearInterval(quizTimer);
  quizTimer = setInterval(()=>{
    quizTimeLeft--;
    updateTimerVisual();
    if (quizTimeLeft <= 0){
      clearInterval(quizTimer);
      lockOptions();
      setTimeout(nextQuestion, 800);
    }
  },1000);
}

function updateTimerVisual() {
  $('time').innerText = quizTimeLeft;
  $('progress').style.strokeDashoffset =
    289 * (1 - quizTimeLeft / state.timePerQuestion);
}

function selectAnswer(i) {
  clearInterval(quizTimer);

  const r = state.quizProgress.round;
  const idx = state.quizProgress.index;
  const Q = state.quizSets[r-1][idx];

  document.querySelectorAll('.option').forEach((b,ii)=>{
    b.disabled = true;
    if(ii===Q.ans) b.classList.add('correct');
    if(ii===i && i!==Q.ans) b.classList.add('wrong');
  });

if (i === Q.ans) {
    state.quizProgress.score++;
    state.totalCorrect++;     
}

  setTimeout(nextQuestion, 900);
}

function lockOptions(){
  document.querySelectorAll('.option').forEach(b=> b.disabled=true);
}

function nextQuestion(){
  state.quizProgress.index++;
  loadQuestion();
}

function finishRound(){
  if (state.currentRound >= state.rounds) showResult();
  else {
    state.currentRound++;
    showPage('arcade');
  }
}

/* =========================================================
   Custom Finish Early
   ========================================================= */
function finishEarly(){
  showConfirm("Finish the quiz early?", yes=>{
    if (yes) {
      clearInterval(quizTimer);
      showResult();
    }
  });
}

/* =========================================================
   Results & Leaderboard
   ========================================================= */
function showResult(){
  const total = state.totalCorrect;   
  const coins = total * 100;

  $('statCoins').innerText = coins;
  $('statXP').innerText = total * 10;
  $('statCorrect').innerText = total;

  addToLeaderboards({
    name: state.participantName || state.hostName || "Player",
    points: coins
  });

  showPage('result');
}

function addToLeaderboards(player){
  const list = JSON.parse(localStorage.getItem('bb_leader') || '[]');
  list.push(player);
  list.sort((a,b)=> b.points - a.points);
  localStorage.setItem('bb_leader', JSON.stringify(list.slice(0,50)));
  renderFinalLeaderboard();
}

function renderFinalLeaderboard(){
  const list = JSON.parse(localStorage.getItem('bb_leader') || '[]');
  $('finalLeaderboard').innerHTML = list.map((p,i)=>`
    <div class="leaderline">
      <b>${i<3?(i==0?'🥇':i==1?'🥈':'🥉'):('#'+(i+1))}</b>
      <div style="flex:1;margin-left:10px">${p.name}</div>
      <div style="font-weight:800">${p.points}</div>
    </div>
  `).join('');
}

function retry(){
  state.players = [state.players[0]];
  state.quizProgress = { round:1, index:0, score:0 };
  state.totalCorrect = 0;    
  showPage('start');
}

/* =========================================================
   Custom Confirm Popup
   ========================================================= */
let confirmCallback = null;

function showConfirm(message, callback) {
  $('confirmMessage').innerText = message;
  $('confirmBox').style.display = "flex";
  confirmCallback = callback;
}

function confirmYes(){
  $('confirmBox').style.display = "none";
  if(confirmCallback) confirmCallback(true);
}

function confirmNo(){
  $('confirmBox').style.display = "none";
  if(confirmCallback) confirmCallback(false);
}

/* =========================================================
   On Load
   ========================================================= */
window.addEventListener('load', ()=>{
  const c = generateLobbyCode();
  $('lobbyCode').value = c;
  state.lobbyCode = c;
  $('viewLobbyCode').innerText = c;
  renderFinalLeaderboard();
  $('roundsSelect').value = state.rounds;
  $('timePerQ').value = state.timePerQuestion;
});

function renderTopScores() {
  const list = JSON.parse(localStorage.getItem('bb_leader') || '[]');

  $('topScoresList').innerHTML = list.map((p,i)=>`
    <div class="leaderline">
      <b>${i < 3 ? (i==0?'🥇':i==1?'🥈':'🥉') : '#' + (i+1)}</b>
      <div style="flex:1;margin-left:10px">${p.name}</div>
      <span>${p.points}</span>
    </div>
  `).join('');
}
dbSet(dbRef(db, "scores/" + username), {
  score: userScore,
  time: Date.now()
});
dbGet(dbChild(dbRef(db), "scores/" + username))
  .then((snapshot) => {
    if (snapshot.exists()) {
      console.log(snapshot.val());
    } else {
      console.log("No data found");
    }
  });
function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}
