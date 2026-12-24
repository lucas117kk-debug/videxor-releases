const c=document.querySelector('canvas'),g=c.getContext('2d')
function draw(){
const w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio,2),m=w<=850
c.width=w*d;c.height=h*d;g.scale(d,d)
let grad=g.createLinearGradient(0,0,w,0)
grad.addColorStop(0,m?'#007da8':'#007da800');grad.addColorStop(.35,m?'#21fbea':'#007da800');grad.addColorStop(.56,'#1afae8');grad.addColorStop(.81,'#1686ed');grad.addColorStop(1,'#37fdeb')
g.strokeStyle=grad;g.lineWidth=.85
for(let j=0;j<98;j++){
let f=j/98;g.globalAlpha=.12+.34*Math.pow(Math.cos(f*7),4);g.beginPath()
for(let x=0;x<=w+3;x+=3){
let t=x/w,y=m?.81+.05*Math.sin(t*7+f*2)+.06*(f-.5):.52+.26*Math.sin(t*9.3-3+f*1.55)+.21*(f-.5)+.06*Math.cos(t*17-f*3)
g.lineTo(x,h*y)
}g.stroke()}
let seed=90;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
for(let k=0;k<390;k++){let x=rand(),y=rand();if(m?y<.6:x<.42)continue;g.fillStyle='#78fefa';g.globalAlpha=rand()*.68;let size=rand()*2;g.fillRect(w*x,h*y,size,size)}
}
draw();window.addEventListener('resize',draw)
const tabs=document.querySelectorAll('button[data-img]')
tabs.forEach(b=>b.onclick=()=>{document.querySelector('#shot').src=b.dataset.img+'.png';tabs.forEach(a=>a.setAttribute('aria-pressed',String(a===b)))})
