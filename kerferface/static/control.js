// ===== Connection state =====

let ws = null;
let reconnectDelay = 500;
const statusEl = document.getElementById("status");
const logEl = document.getElementById("log");

function setStatus(connected) {
  statusEl.textContent = connected ? "connected" : "disconnected";
  statusEl.className = connected ? "connected" : "disconnected";
}

function logLine(text, kind = "info") {
  const line = document.createElement("div");
  line.textContent = text;
  line.className = kind;
  logEl.appendChild(line);
  logEl.scrollTop = logEl.scrollHeight;
  
  // Cap log length so it doesn't grow forever
  while (logEl.children.length > 200) {
    logEl.removeChild(logEl.firstChild);
  }
}

function wsConnect() {
  const proto = location.protocol === "https:" ? "wss" : "ws";
  const url = `${proto}://${location.host}/ws`;
  ws = new WebSocket(url);
  
  ws.addEventListener("open", () => {
    setStatus(true);
    reconnectDelay = 500;
    logLine("connected to hub", "info");
  });
  
  ws.addEventListener("message", (event) => {
    logLine(`<- ${event.data}`, "in");
  });
  
  ws.addEventListener("close", () => {
    setStatus(false);
    logLine(`disconnected, retrying in ${reconnectDelay}ms`, "err");
    setTimeout(wsConnect, reconnectDelay);
    reconnectDelay = Math.min(reconnectDelay * 1.5, 5000);
  });
}

function send(cmd) {
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    logLine("cannot send: not connected", "err");
    return;
  }
  const text = JSON.stringify(cmd);
  ws.send(text);
  logLine(`-> ${text}`, "out");
}

// ===== Expression buttons =====

const expressionButtons = document.querySelectorAll("#expressions button");

function setExpression(name) {
  send({ type: "setExpression", name });
  
  // Visual feedback: highlight which button was last pressed
  expressionButtons.forEach(b => b.classList.remove("active"));
  const btn = document.querySelector(`#expressions button[data-expr="${name}"]`);
  if (btn) btn.classList.add("active");
}

expressionButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    setExpression(btn.dataset.expr);
  });
});

// ===== Gaze state and arrow key control =====

let gazeX = 0;
let gazeY = 0;
const gazeXDisplay = document.getElementById("gaze-x");
const gazeYDisplay = document.getElementById("gaze-y");

function updateGazeDisplay() {
  gazeXDisplay.textContent = gazeX.toFixed(2);
  gazeYDisplay.textContent = gazeY.toFixed(2);
}

function sendGaze() {
  send({ type: "lookAt", x: gazeX, y: gazeY });
  updateGazeDisplay();
}

function adjustGaze(dx, dy) {
  gazeX = Math.max(-1, Math.min(1, gazeX + dx));
  gazeY = Math.max(-1, Math.min(1, gazeY + dy));
  sendGaze();
}

function centerGaze() {
  gazeX = 0;
  gazeY = 0;
  sendGaze();
}

// ===== Keyboard bindings =====

document.addEventListener("keydown", (event) => {
  // Don't capture if user is typing in an input field (defensive)
  if (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA") return;
  
  const bigStep = event.shiftKey;
  const step = bigStep ? 0.2 : 0.05;
  
  let handled = true;
  
  switch (event.key) {
    case "ArrowLeft":  adjustGaze(-step, 0); break;
    case "ArrowRight": adjustGaze(step, 0); break;
    case "ArrowUp":    adjustGaze(0, -step); break;
    case "ArrowDown":  adjustGaze(0, step); break;
    case " ":          centerGaze(); break;  // space
    
    case "1": setExpression("neutral"); break;
    case "2": setExpression("smug"); break;
    case "3": setExpression("sultry"); break;
    case "4": setExpression("ahegao"); break;
    case "5": setExpression("angry"); break;
    case "6": setExpression("sleepy"); break;
    case "7": setExpression("happy"); break;
    case "8": setExpression("error"); break;
    case "9": setExpression("spare"); break;
    default: handled = false;
  }
  
  if (handled) event.preventDefault();
});

// ===== Boot =====

updateGazeDisplay();
wsConnect();