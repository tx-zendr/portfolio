// Sample rings perpendicular to the tangent of a trefoil curve.
const canvas = document.querySelector('#knot');
const display = canvas.getContext('2d');
const buffer = document.createElement('canvas');
const ctx = buffer.getContext('2d');
const motion = document.querySelector('#motion');
const {cos, sin, PI, hypot} = Math;
const points = [];
for (let i=0; i<400; i++) {
  const t = i*PI/200;
  const x = sin(t)+2*sin(2*t), y = cos(t)-2*cos(2*t), z = -sin(3*t);
  const dx = cos(t)+4*cos(2*t), dy = -sin(t)+4*sin(2*t), dz = -3*cos(3*t);
  const d = hypot(dx,dy), len = hypot(d,dz);
  for (let j=0; j<76; j++) {
    const a = j*PI/38, c = cos(a), s = sin(a);
    const nx = -dy/d*c - dx/d*dz/len*s;
    const ny = dx/d*c - dy/d*dz/len*s;
    const nz = d/len*s;
    points.push([x+.785*nx,y+.785*ny,z+.785*nz,nx,ny,nz]);
  }
}
let yaw = -.25, tilt = .23, roll = -.33;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let visible = true, drag, last = 0;
const shades = Array.from({length:40},(_,i)=>'rgb('+Math.round(9+i*1.5)+','+Math.round(33+2.1*i)+','+Math.min(255,156+4*i)+')');
// Reuse the projection between drags, rotating a cached bitmap at idle.
function paint(){
  display.clearRect(0,0,canvas.width,canvas.height);
  display.save();
  display.translate(canvas.width*.5,canvas.height*.52);
  display.rotate(roll);
  display.drawImage(buffer,-buffer.width/2,-buffer.height/2);
  display.restore();
}
function draw() {
  const w = buffer.width, h = buffer.height;
  ctx.clearRect(0,0,w,h);
  const scale = Math.min(canvas.width/7.9,canvas.height/7.95);
  const u = cos(yaw), v = sin(yaw), a = cos(tilt), b = sin(tilt);
  const buckets = Array.from({length:64},()=>[]);
  for (const p of points) {
    const x = p[0]*u+p[2]*v, z0 = p[2]*u-p[0]*v;
    const y = p[1]*a-z0*b, z = p[1]*b+z0*a;
    const normal = p[4]*b+(p[5]*u-p[3]*v)*a;
    if(normal < -.15) continue;
    const screenX = w/2+x*scale;
    const screenY = h/2+y*scale;
    const level = Math.max(0,Math.min(39,Math.round(18+z*5+normal*10-p[4]*6)));
    const radius = scale*(.018+.009*(1-normal)+.002*z);
    buckets[Math.floor(32+z*8)].push(screenX,screenY,radius,level);
  }
  for (const layer of buckets) {
    for(let k=0;k<layer.length;k+=4){
      ctx.fillStyle = shades[layer[k+3]];
      ctx.fillRect(layer[k],layer[k+1],layer[k+2]*1.8,layer[k+2]*1.8);
    }
  }
  paint();
}
new ResizeObserver(()=>{
  const dpr = Math.min(devicePixelRatio,2);
  canvas.width = canvas.clientWidth*dpr;
  canvas.height = canvas.clientHeight*dpr;
  buffer.width = buffer.height = Math.min(canvas.width,canvas.height);
  draw();
}).observe(canvas);
function frame(now){
  if(!playing || !visible) return;
  if(!drag && now-last>40){
    roll += Math.min(now-last,70)*.000095;
    last = now;
    paint();
  }
  requestAnimationFrame(frame);
}
new IntersectionObserver(([e])=>{
  if(e.isIntersecting && !visible && playing) requestAnimationFrame(frame);
  visible = e.isIntersecting;
}).observe(canvas);
function updateButton(){
  motion.setAttribute('aria-label',playing?'Pause rotation':'Start rotation');
  motion.innerHTML = playing ? '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>' : '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 4l13 8-13 8Z"/></svg>';
}
motion.onclick=()=>{
  playing=!playing;
  updateButton();
  if(playing) requestAnimationFrame(frame);
};
canvas.onpointerdown = e=>{
  canvas.setPointerCapture(e.pointerId);
  drag = [e.clientX,e.clientY];
};
canvas.onlostpointercapture = ()=>drag=null;
canvas.onpointermove = e=>{
  if(!drag) return;
  yaw += (e.clientX-drag[0])*.009;
  tilt -= (e.clientY-drag[1])*.009;
  drag = [e.clientX,e.clientY];
  draw();
};
canvas.onkeydown = e=>{
  if(!e.key.startsWith('Arrow')) return;
  e.preventDefault();
  yaw += e.key==='ArrowLeft'?-.15:e.key==='ArrowRight'?.15:0;
  tilt += e.key==='ArrowUp'?.15:e.key==='ArrowDown'?-.15:0;
  draw();
};
updateButton();
requestAnimationFrame(frame);
