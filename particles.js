document.addEventListener("click",(e)=>{

for(let i=0;i<8;i++){

let p=document.createElement("div")

p.className="particle"

p.style.left=e.clientX+"px"
p.style.top=e.clientY+"px"

document.body.appendChild(p)

let angle=Math.random()*360
let distance=Math.random()*40+20

let x=Math.cos(angle)*distance
let y=Math.sin(angle)*distance

p.animate([
{transform:"translate(0,0)",opacity:1},
{transform:`translate(${x}px,${y}px)`,opacity:0}
],{
duration:600,
easing:"ease-out"
})

setTimeout(()=>p.remove(),600)

}

})