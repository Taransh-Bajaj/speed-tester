// REACTION TEST

let reactionStartTime;
let waiting = false;

const startBtn = document.getElementById("reactionStart");
const reactionText = document.getElementById("reactionText");
const reactionResult = document.getElementById("reactionResult");

startBtn.onclick = () => {

reactionText.textContent = "Wait for GREEN...";
reactionResult.textContent = "";

let delay = Math.random()*3000 + 2000;

setTimeout(() => {

document.body.style.background = "green";
reactionText.textContent = "CLICK!";
reactionStartTime = Date.now();
waiting = true;

}, delay);

};

document.body.onclick = () => {

if(waiting){

let time = Date.now() - reactionStartTime;

reactionResult.textContent = "Reaction Time: " + time + " ms";

document.body.style.background = "#0f0f0f";
reactionText.textContent = "Click Start";

waiting = false;

}

};



// CPS TEST

let clicks = 0;
let running = false;

const cpsBtn = document.getElementById("cpsBtn");
const clickCount = document.getElementById("clickCount");
const cpsResult = document.getElementById("cpsResult");

cpsBtn.onclick = () => {

if(!running){

running = true;
clicks = 0;

clickCount.textContent = "Clicks: 0";
cpsResult.textContent = "Timer: 5s";

let timeLeft = 5;

let timer = setInterval(()=>{

timeLeft--;
cpsResult.textContent = "Timer: " + timeLeft + "s";

if(timeLeft === 0){

clearInterval(timer);
running = false;

let cps = clicks / 5;

cpsResult.textContent = "Your CPS: " + cps.toFixed(2);

}

},1000);

}

if(running){

clicks++;
clickCount.textContent = "Clicks: " + clicks;

}

};