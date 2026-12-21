(() => {
  const $ = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = $('earth');
  const ctx = canvas.getContext('2d');
  const cities = [
    ['Europe/London', -0.13, 51.51], ['Asia/Dubai',55.27,25.2],
    ['Asia/Singapore',103.85,1.3], ['America/Toronto',-79.38,43.65]
  ];
  const cityButtons = [...$('cities').children];
  let selected = 0;
  function clock() {
    const date = new Date();
    const format = timeZone => date.toLocaleTimeString('en-GB',{timeZone,hour:'2-digit',minute:'2-digit'});
    $('place').textContent = cityButtons[selected].textContent;
    $('local').textContent = format('Asia/Tehran');
    $('remote').textContent = format(cities[selected][0]);
  }
  clock();
  setInterval(clock,15000);
  $('language-toggle').addEventListener('click',clock);
  function select(group, fn) {
    const items = [...$(group).children];
    items.forEach((item,i) => item.addEventListener('click', () => {
      items.forEach(el => el.setAttribute('aria-pressed',String(item===el)));
      fn(i);
    }));
  }

  const series = [
    [16,22,31,27,18,25,43,47,39,55,49,63,67,84],
    [12,9,13,21,18,22,27,32,28,20,23,31,22,25],
    [47,49,33,28,40,51,36,30,38,59,65,48,54,62]
  ];
  function showHotel(i){
    [...$('decision').children].forEach((el,j) => el.hidden=i!==j);
    const values=series[i];
    const path=values.map((v,j)=>[8+j*36,132-v*1.42].join(',')).join(' ');
    $('plot').innerHTML=`<svg viewBox="0 0 486 145" aria-hidden="true">
    <defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="#ab87ff" stop-opacity=".36"/><stop offset="1" stop-color="#ab87ff" stop-opacity="0"/></linearGradient></defs>
    <path d="M8 20H476M8 57H476M8 94H476M8 131H476" stroke="currentColor" opacity=".12"/>
    <polygon points="8,132 ${path} 476,132" fill="url(#wash)"/>
    <polyline points="${path}" stroke="var(--pop)" stroke-linejoin="round" stroke-width="3" fill="none"/>
    <circle cx="476" cy="${132-values.at(-1)*1.42}" r="6" fill="var(--lime)"/></svg>`;
  }
  select('queue',showHotel);
  showHotel(0);
  const rad = Math.PI/180;
  const point = (lon,lat) => [Math.cos(lat*rad)*Math.sin(lon*rad),Math.sin(lat*rad),Math.cos(lat*rad)*Math.cos(lon*rad)];
  const dots = [];
  for(let i=0;i<landPoints.length;i+=2) dots.push(point(landPoints[i]/100,landPoints[i+1]/100));
  const origin = point(59.6,36.3);
  let angle = 30, target = 30, shift = 0, visible = false, frame = 0;
  function draw() {
    const size = canvas.width, r = size*.415;
    ctx.setTransform(r,0,0,r,size/2,size/2);
    ctx.clearRect(-2,-2,4,4);
    const a=angle*rad, cs=Math.cos(a), sn=Math.sin(a);
    const dark=document.documentElement.classList.contains('dark');
    const ink=dark?'#82fff3':'#00605f';
    const project = ([x,y,z]) => {
      const d = x*sn+z*cs;
      return [x*cs-z*sn,d*.5-y*.866,y*.5+d*.866];
    };
    const gradient = ctx.createRadialGradient(-.2,-.25,0,0,0,1);
    gradient.addColorStop(0,dark?'#12373f':'#e4f6f5');
    gradient.addColorStop(.9,dark?'#09151d':'#d7e9ef');
    gradient.addColorStop(1,dark?'#154052':'#a2cacf');
    ctx.fillStyle=gradient;
    ctx.strokeStyle=ink;
    ctx.lineWidth=.002;
    ctx.beginPath();ctx.arc(0,0,1,0,2*Math.PI);ctx.fill();ctx.stroke();
    ctx.fillStyle=ink;
    for(const p of dots) {
      const [x,y,z]=project(p);
      if(z<=0) continue;
      ctx.globalAlpha=.18+z*.65;
      ctx.fillRect(x,y,.011,.011);
    }
    ctx.globalAlpha=1;
    const dest=point(...cities[selected].slice(1));
    const [x,y]=project(origin), [u,v]=project(dest);
    ctx.lineWidth=.005;
    ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+u)/2,(y+v)/2-.47,u,v);ctx.stroke();
    for(const [px,py] of [[x,y],[u,v]]) {
      ctx.beginPath();ctx.arc(px,py,.024,0,Math.PI*2);ctx.fill();
      ctx.beginPath();ctx.arc(px,py,.049,0,Math.PI*2);ctx.stroke();
    }
  }
  function render() {
    frame=0;
    if(!visible) return;
    const delta=target+shift-angle;
    angle+=reduce.matches?delta:delta*.09;
    draw();
    if(Math.abs(delta)>.08&&!reduce.matches) schedule();
  }
  function schedule(){ if(!frame) frame=requestAnimationFrame(render); }
  select('cities',i=>{
    selected=i;
    target=(59.6+cities[i][1])/2;
    shift=0;
    clock();schedule();
  });
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(canvas);
  new ResizeObserver(()=>{
    canvas.width=canvas.height=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2));
    schedule();
  }).observe(canvas);
  $('theme').addEventListener('click',schedule);
  canvas.addEventListener('pointermove',e=>{
    if(reduce.matches) return;
    shift=(e.offsetX/canvas.clientWidth-.5)*18;
    schedule();
  });
  canvas.addEventListener('pointerleave',()=>{shift=0;schedule()});
  const stage=document.querySelector('.stage');
  stage.addEventListener('pointermove', e=>{
    if(!reduce.matches) stage.style.setProperty('--drift',((e.clientX/innerWidth-.5)*18)+'px');
  });
})();
