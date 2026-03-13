const box = document.getElementById("reactionBox");
const statusText = document.getElementById("statusText");
let state = "IDLE"; 
let startTime, timeout, allTimes = [];

box.onclick = () => {
    if (state === "IDLE") {
        state = "WAITING";
        box.style.background = "rgba(255, 50, 50, 0.1)";
        box.style.borderColor = "var(--accent)";
        statusText.textContent = "WAIT FOR GREEN...";
        
        timeout = setTimeout(() => {
            state = "READY";
            startTime = Date.now();
            box.style.background = "#00ff88";
            box.style.borderColor = "#00ff88";
            statusText.textContent = "CLICK!";
            statusText.style.color = "black";
        }, Math.random() * 3000 + 1500);

    } else if (state === "WAITING") {
        clearTimeout(timeout);
        state = "IDLE";
        box.style.background = "transparent";
        box.style.borderColor = "var(--glass-border)";
        statusText.textContent = "TOO EARLY! CLICK TO RETRY";
    } else if (state === "READY") {
        const ms = Date.now() - startTime;
        state = "IDLE";
        allTimes.push(ms);
        
        // Update Stats
        document.getElementById("last").textContent = ms;
        document.getElementById("best").textContent = Math.min(...allTimes);
        document.getElementById("average").textContent = Math.round(allTimes.reduce((a,b)=>a+b)/allTimes.length);
        
        // Reset UI
        box.style.background = "transparent";
        box.style.borderColor = "var(--glass-border)";
        statusText.textContent = `${ms}ms! CLICK TO RESTART`;
        statusText.style.color = "white";
        
        updateHistory(ms);
    }
};

function updateHistory(ms) {
    const list = document.getElementById("historyList");
    const li = document.createElement("li");
    li.innerHTML = `<span>Attempt ${allTimes.length}</span> <strong>${ms}ms</strong>`;
    list.prepend(li);
    if(list.children.length > 5) list.lastChild.remove();
}