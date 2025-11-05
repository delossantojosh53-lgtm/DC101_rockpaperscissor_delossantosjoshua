const startBtn = document.getElementById('start-btn');
const pickScreen = document.getElementById('pick-screen');
const versusScreen = document.getElementById('versus-screen');
const startScreen = document.getElementById('start-screen');
const choices = document.querySelectorAll('.choice');
const playerEmoji = document.getElementById('player-emoji');
const computerEmoji = document.getElementById('computer-emoji');
const winnerDisplay = document.getElementById('winner');
const nextRoundBtn = document.getElementById('next-round');
const scoreboardText = document.getElementById('scoreboard-text');

const emojiMap = { rock:'✊🏻', paper:'🖐🏻', scissors:'✌🏻' };
let playerScore = 0;
let computerScore = 0;
let roundsPlayed = 0;
const maxRounds = 10;

// Start game
startBtn.addEventListener('click', () => {
  startScreen.classList.add('hidden');
  pickScreen.classList.remove('hidden');
});

// Player picks
choices.forEach(choice => {
  choice.addEventListener('click', () => {
    const playerPick = choice.dataset.choice;
    pickScreen.classList.add('hidden');
    versusScreen.classList.remove('hidden');

    // Initial sway closed fists
    playerEmoji.textContent="✊🏻";
    computerEmoji.textContent="✊🏻";
    winnerDisplay.textContent="VS";
    playerEmoji.style.setProperty('--base-rotate','-25deg');
    computerEmoji.style.setProperty('--base-rotate','25deg');
    playerEmoji.className="emoji player-emoji sway";
    computerEmoji.className="emoji computer-emoji sway";

    setTimeout(()=>{
      // Reveal picks
      const computerPick = ['rock','paper','scissors'][Math.floor(Math.random()*3)];
      playerEmoji.textContent = emojiMap[playerPick];
      computerEmoji.textContent = emojiMap[computerPick];

      let winner="Tie";
      if((playerPick==='rock'&&computerPick==='scissors')||(playerPick==='paper'&&computerPick==='rock')||(playerPick==='scissors'&&computerPick==='paper')){
        winner="You"; playerScore++;
      } else if(playerPick!==computerPick){
        winner="Computer"; computerScore++;
      }

      // Emoji effects
      if(winner==="You") playerEmoji.classList.add('pop');
      else if(winner==="Computer") computerEmoji.classList.add('sad');

      // Update scoreboard
      scoreboardText.textContent = `${computerScore} - ${playerScore}`;
      roundsPlayed++;

      // Round result
      if(roundsPlayed>=maxRounds){
        if(playerScore>computerScore){
          winnerDisplay.textContent="Congratulations! You Win!";
          triggerConfetti();
        } else if(playerScore<computerScore){
          winnerDisplay.textContent="You Lose!";
        } else {
          winnerDisplay.textContent="Tie!";
        }
        nextRoundBtn.textContent="Play Again";
      } else {
        winnerDisplay.textContent=(winner==="Tie")?"Tie!":(winner==="You")?"You Win!":"Computer Wins!";
        nextRoundBtn.textContent="Next Round";
      }
    },800);
  });
});

// Next Round / Play Again
nextRoundBtn.addEventListener('click', ()=>{
  if(roundsPlayed>=maxRounds){
    playerScore=0; computerScore=0; roundsPlayed=0;
    scoreboardText.textContent=`${computerScore} - ${playerScore}`;
    winnerDisplay.textContent="VS";
    nextRoundBtn.textContent="Next Round";
  }
  versusScreen.classList.add('hidden');
  pickScreen.classList.remove('hidden');
  playerEmoji.className="emoji player-emoji";
  computerEmoji.className="emoji computer-emoji";
});

// Confetti (win)
const canvas=document.getElementById('confetti'); 
const ctx=canvas.getContext('2d'); 
canvas.width=window.innerWidth; canvas.height=window.innerHeight;
let confettiParticles=[];
function createConfetti(){
  confettiParticles=[];
  for(let i=0;i<150;i++){
    confettiParticles.push({
      x:Math.random()*canvas.width,
      y:Math.random()*canvas.height-100,
      r:Math.random()*6+4,
      d:Math.random()*20+10,
      color:`hsl(${Math.random()*360},100%,50%)`,
      tilt:Math.random()*10-10
    });
  }
}
function drawConfetti(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  confettiParticles.forEach(p=>{
    ctx.beginPath();
    ctx.moveTo(p.x+p.tilt+p.r/2,p.y);
    ctx.lineTo(p.x+p.tilt,p.y+p.r);
    ctx.lineTo(p.x+p.tilt-p.r/2,p.y);
    ctx.fillStyle=p.color; ctx.fill();
  });
  updateConfetti();
}
function updateConfetti(){
  confettiParticles.forEach(p=>{
    p.y+=Math.cos(p.d)+1+p.r/2;
    p.x+=Math.sin(p.d);
    p.tilt+=0.1;
    if(p.y>canvas.height){p.y=-10; p.x=Math.random()*canvas.width;}
  });
  requestAnimationFrame(drawConfetti);
}
function triggerConfetti(){ createConfetti(); drawConfetti(); setTimeout(()=>{confettiParticles=[];ctx.clearRect(0,0,canvas.width,canvas.height);},5000); }
