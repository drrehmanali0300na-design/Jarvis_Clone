
function log(msg){
  const logBox = document.getElementById('log');
  logBox.innerHTML += "> " + msg + "<br>";
  logBox.scrollTop = logBox.scrollHeight;
}

function start(){
  document.getElementById('status').innerText = "ONLINE";
  document.getElementById('text').innerText = "SUIT LINK ACTIVE";
  log("Arc reactor online");
  log("Neural link established");
  log("All systems green");
}

function runCmd(){
  let cmd = document.getElementById('cmd').value;
  if(!cmd) return;

  log("COMMAND: " + cmd);

  if(cmd.includes("time")){
    log("SYSTEM TIME: " + new Date().toLocaleTimeString());
  } else if(cmd.includes("status")){
    log("ALL SYSTEMS OPERATIONAL");
  } else {
    log("PROCESSING REQUEST...");
  }

  document.getElementById('cmd').value = "";
}

// particles
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
for(let i=0;i<120;i++){
  particles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*2});
}

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="#ff2a2a";

  particles.forEach(p=>{
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();
    p.y -= 0.5;
    if(p.y<0) p.y=canvas.height;
  });

  requestAnimationFrame(draw);
}
draw();

