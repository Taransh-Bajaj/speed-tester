let hits = 0; let timeLeft = 5; let running = false; let timer;
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        if (!running && timeLeft === 5) {
            running = true;
            timer = setInterval(() => {
                timeLeft--; document.getElementById("timer").textContent = timeLeft;
                if (timeLeft <= 0) { clearInterval(timer); end(); }
            }, 1000);
        }
        if (running) {
            hits++; document.getElementById("score").textContent = hits;
            document.getElementById("clickArea").style.background = "rgba(255,255,255,0.1)";
            setTimeout(() => document.getElementById("clickArea").style.background = "transparent", 50);
        }
    }
});
function end() {
    running = false;
    document.getElementById("finalRes").textContent = (hits/5).toFixed(2) + " HPS";
    document.getElementById("popup").style.display = "grid";
    confetti();

}