let unlockedTabs = [];

/* ENTRAR */
function enterSite(){
  document.getElementById('intro').style.display = 'none';
}

/* TROCAR ABA */
function tab(id){
  document.querySelectorAll('section')
    .forEach(s => s.classList.remove('active'));

  document.getElementById(id).classList.add('active');
}

/* CONQUISTAS */
function unlock(name){
  if(!unlockedTabs.includes(name)){
    unlockedTabs.push(name);
    document.getElementById('achList').innerText =
      unlockedTabs.join(' | ');
  }

  if(unlockedTabs.length === 3){
    document.getElementById('secretBtn').style.display = 'block';
  }
}

/* TYPEWRITER */
const text = "bem vindo ao sistema de memórias...";
let i = 0;

function type(){
  if(i < text.length){
    document.getElementById("type").innerHTML += text[i];
    i++;
    setTimeout(type, 60);
  }
}
type();

/* PARTICULAS */
const c = document.getElementById("bg");
const ctx = c.getContext("2d");

c.width = window.innerWidth;
c.height = window.innerHeight;

let particles = [];

for(let i=0;i<60;i++){
  particles.push({
    x: Math.random()*c.width,
    y: Math.random()*c.height,
    r: Math.random()*2
  });
}

function draw(){
  ctx.clearRect(0,0,c.width,c.height);
  ctx.fillStyle = "#b300ff";

  particles.forEach(p=>{
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();

    p.y += 0.3;
    if(p.y > c.height) p.y = 0;
  });

  requestAnimationFrame(draw);
}

draw();