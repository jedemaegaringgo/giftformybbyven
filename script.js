const welcome=document.getElementById("welcome");
const game=document.getElementById("game");
const story=document.getElementById("story");
const startButton=document.getElementById("startButton");
const readButton=document.getElementById("readButton");
const againButton=document.getElementById("againButton");
const playfield=document.getElementById("playfield");
const scoreText=document.getElementById("scoreText");
const progressFill=document.getElementById("progressFill");
const gameStatus=document.getElementById("gameStatus");
const gameHint=document.getElementById("gameHint");
let caught=0, spawnTimer=null, gameActive=false;

startButton.addEventListener("click",()=>{
  welcome.classList.add("hidden");
  game.classList.remove("hidden");
  startGame();
});
function startGame(){
  caught=0;gameActive=true;updateScore();
  readButton.classList.add("hidden");
  gameHint.classList.remove("hidden");
  gameStatus.textContent="Every heart you catch is a little piece of my love.";
  playfield.querySelectorAll(".catch-heart").forEach(h=>h.remove());
  spawnHeart();
  spawnTimer=setInterval(spawnHeart,850);
}
function updateScore(){
  scoreText.textContent=`${caught} / 8`;
  progressFill.style.width=(caught/8*100)+"%";
}
function spawnHeart(){
  if(!gameActive||caught>=8)return;
  const heart=document.createElement("button");
  heart.className="catch-heart";
  heart.type="button";
  heart.setAttribute("aria-label","Catch this heart");
  heart.innerHTML='<span class="heart-shape"></span>';
  const maxX=Math.max(10,playfield.clientWidth-55);
  heart.style.left=(10+Math.random()*(maxX-10))+"px";
  heart.style.top=(48+Math.random()*(playfield.clientHeight-125))+"px";
  heart.style.animationDuration=(3.5+Math.random()*2)+"s";
  heart.addEventListener("click",()=>{
    if(!gameActive||heart.classList.contains("caught"))return;
    heart.classList.add("caught");
    caught++;updateScore();
    gameStatus.textContent=["One heart closer to my surprise…","You're catching all my love!","Aww, look at you go, my love."][caught%3];
    setTimeout(()=>heart.remove(),350);
    if(caught>=8)finishGame();
  });
  playfield.appendChild(heart);
  setTimeout(()=>{if(heart.isConnected&&!heart.classList.contains("caught"))heart.remove()},6500);
}
function finishGame(){
  gameActive=false;clearInterval(spawnTimer);
  gameStatus.textContent="You caught every heart. Now, here's the love I've been saving for you. ♥";
  gameHint.classList.add("hidden");
  readButton.classList.remove("hidden");
  for(let i=0;i<12;i++)setTimeout(makeBurstHeart,i*70);
}
function makeBurstHeart(){
  const h=document.createElement("span");
  h.className="catch-heart caught";
  h.style.left=(Math.random()*(playfield.clientWidth-45))+"px";
  h.style.top=(Math.random()*(playfield.clientHeight-50))+"px";
  h.innerHTML='<span class="heart-shape"></span>';
  playfield.appendChild(h);setTimeout(()=>h.remove(),450);
}
readButton.addEventListener("click",()=>{
  game.classList.add("hidden");story.classList.remove("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
});
againButton.addEventListener("click",()=>{
  story.classList.add("hidden");welcome.classList.remove("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
});
