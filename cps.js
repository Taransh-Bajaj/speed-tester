let clicks = 0;
let timeLimit = 5;
let timeLeft = 5;
let running = false;
let timer;

const ranks = [
    { name: "SLOTH", min: 0, color: "#4b5563" },
    { name: "TURTLE", min: 2, color: "#10b981" },
    { name: "PANDA", min: 4, color: "#ffffff" },
    { name: "CHEETAH", min: 6, color: "#f59e0b" },
    { name: "CYBORG", min: 8, color: "#8b5cf6" },
    { name: "GOD", min: 10, color: "#00f7ff" }
];

function setTime(t) {
    if (!running) {
        timeLimit = t;
        timeLeft = t;
        document.getElementById("timer").textContent = t;
    }
}

document.getElementById("clickArea").onclick = function(e) {
    if (!running) {
        if (timeLeft <= 0) return;
        startTest();
    }
    clicks++;
    document.getElementById("score").textContent = clicks;
    
    // Ripple FX
    const ripple = document.createElement("span");
    ripple.classList.add("ripple");
    this.appendChild(ripple);
    const rect = this.getBoundingClientRect();
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    setTimeout(() => ripple.remove(), 500);

    // Live CPS Logic
    let elapsed = timeLimit - timeLeft;
    if (elapsed > 0) {
        document.getElementById("cps").textContent = (clicks / elapsed).toFixed(1);
    }
};

function startTest() {
    running = true;
    document.getElementById("startHint").style.display = "none";
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            endGame();
        }
    }, 1000);
}

function endGame() {
    running = false;
    const finalCpsValue = (clicks / timeLimit).toFixed(2);
    const rank = [...ranks].reverse().find(r => finalCpsValue >= r.min);
    
    document.getElementById("finalCps").textContent = `${finalCpsValue} CPS`;
    const badge = document.getElementById("finalRank");
    badge.textContent = rank.name;
    badge.style.background = rank.color;
    badge.style.color = (rank.name === "PANDA") ? "black" : "white";

    document.getElementById("popup").style.display = "grid";
    saveHistory(finalCpsValue);
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
}

function saveHistory(score) {
    let history = JSON.parse(localStorage.getItem('cps_history')) || [];
    history.unshift({ score, date: new Date().toLocaleTimeString() });
    localStorage.setItem('cps_history', JSON.stringify(history.slice(0, 5)));
    loadHistory();
}

function loadHistory() {
    const list = document.getElementById("historyList");
    const history = JSON.parse(localStorage.getItem('cps_history')) || [];
    list.innerHTML = history.map(h => `<li><span>${h.date}</span> <strong>${h.score} CPS</strong></li>`).join('');
}

window.onload = loadHistory;