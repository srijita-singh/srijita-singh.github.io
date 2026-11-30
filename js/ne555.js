'use strict';
(() => {
  const byId = id => document.getElementById(id);
  const graph = byId('graph'), ctx = graph.getContext('2d');
  const res = byId('res'), tol = byId('tol'), bench = byId('bench');
  let capacitance = 10, pulseTimer, frame, start, duration;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function model() {
    const nominal = 1.1 * Number(res.value) * capacitance;
    const tolerance = Number(tol.value) / 100;
    return {nominal, low:nominal*.95*(1-tolerance), high:nominal*1.05*(1+tolerance)};
  }
  const fmt = n => Number(n.toFixed(2)).toString();
  function reading() {
    return bench.validity.valid && Number.isFinite(bench.valueAsNumber) ? bench.valueAsNumber : null;
  }
  function draw(elapsed) {
    if (!ctx) return;
    const width = graph.clientWidth, height = graph.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio || 1, 3);
    if (graph.width !== Math.round(width*ratio) || graph.height !== Math.round(height*ratio)) {
      graph.width = Math.round(width*ratio); graph.height = Math.round(height*ratio);
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,width,height);
    const style = getComputedStyle(graph), color = token => style.getPropertyValue(token).trim();
    const {nominal,low,high} = model(), measured = reading();
    const end = Math.max(high*1.20, measured || 0);
    const x = ms => 14 + (ms/end)*(width-34);
    const y = v => height-38-v*(height-66);
    function line(points,ink,dash=[]) {
      ctx.strokeStyle=color(ink);ctx.lineWidth=2;ctx.setLineDash(dash);ctx.beginPath();
      points.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.stroke();ctx.setLineDash([]);
    }
    ctx.fillStyle=color('--shade');ctx.fillRect(x(low),y(1),x(high)-x(low),y(0)-y(1));
    line([[x(0),y(0)],[x(end),y(0)]],'--line');
    line([[x(0),y(2/3)],[x(end),y(2/3)]],'--sub',[5,5]);
    line([[x(0),y(0)],[x(0),y(1)],[x(nominal),y(1)],[x(nominal),y(0)],[x(end),y(0)]],'--ink');
    const curve = Array.from({length:101},(_,i)=>[x(nominal*i/100),y(1-Math.exp(-1.1*i/100))]);
    curve.push([x(nominal),y(0)]);line(curve,'--accent');
    ctx.font='12px monospace';ctx.fillStyle=color('--sub');ctx.fillText('⅔ Vcc',x(0)+4,y(2/3)-6);
    ctx.fillText('0',x(0),height-12);ctx.textAlign='right';ctx.fillText(fmt(end)+' ms',width-6,height-12);ctx.textAlign='left';
    if(measured!==null) line([[x(measured),y(0)],[x(measured),y(1)]],'--accent',[2,3]);
    if(Number.isFinite(elapsed)) line([[x(elapsed),y(0)],[x(elapsed),y(1)]],'--ink',[3,3]);
  }
  function stop() {
    clearTimeout(pulseTimer); cancelAnimationFrame(frame);
    byId('lamp').textContent='LED off';byId('lamp').classList.remove('on');draw();
  }
  function update() {
    stop();
    const {nominal,low,high}=model(), measured=reading();
    byId('r').value=res.value+' kΩ';byId('delay').value=fmt(nominal);
    byId('rangeText').textContent='Model prediction '+fmt(nominal)+' ms. Tolerance range '+fmt(low)+'–'+fmt(high)+' ms (resistor ±5%).';
    byId('comparison').textContent=measured===null ? (bench.value || bench.validity.badInput ? 'Enter a non-negative delay in milliseconds.' : '') : 'Your reading of '+fmt(measured)+' ms falls '+(measured>=low-1e-9&&measured<=high+1e-9?'inside':'outside')+' the predicted band.';
  }
  for (const value of [1,4.7,10,22,47]) {
    const button=document.createElement('button');button.textContent=value;button.setAttribute('aria-pressed',String(value===10));
    button.addEventListener('click',()=>{capacitance=value;for(const b of byId('caps').children)b.setAttribute('aria-pressed',String(b===button));update();});
    byId('caps').append(button);
  }
  byId('trigger').addEventListener('click',()=>{
    stop();start=performance.now(); const {nominal}=model();duration=nominal*(byId('slow').checked?4:1);
    byId('lamp').textContent='LED on';byId('lamp').classList.add('on');
    function advance(now){draw(Math.min(1,(now-start)/duration)*nominal);if(now-start<duration)frame=requestAnimationFrame(advance);}
    if(!motion.matches)frame=requestAnimationFrame(advance);
    pulseTimer=setTimeout(stop,duration);
  });
  res.addEventListener('input',update);bench.addEventListener('input',update);tol.addEventListener('change',update);
  motion.addEventListener('change',stop);document.addEventListener('palettechange',()=>draw());
  document.querySelectorAll('.controls').forEach(el=>el.hidden=false);graph.hidden=false;
  new ResizeObserver(()=>draw()).observe(graph);update();
})();
