// Illustrations use the same mathematical primitives as the interactive diagrams.
function mountain(canvas, rho=.45) {
  const night=document.documentElement.classList.contains('dark')
  const ctx=canvas.getContext('2d'), w=630,h=340
  canvas.width=w*2; canvas.height=h*2
  ctx.scale(2,2)
  const proj=(x,y,z=0)=>[345+x*66+y*39,233+y*14-x*8-z]
  const point=(x,y)=>proj(x,y,183*Math.exp(-.5*(x*x-2*rho*x*y+y*y)/(1-rho*rho)/1.34))
  function line(pts,color,width=1,fill=false,dash=[]){
    ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.stroke()
  }
  function dot([x,y],r,col){
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()
  }
  for(let i=-10;i<=10;i++){
    line([proj(i/2,-5),proj(i/2,5)],'#247e702a',.85)
    line([proj(-5,i/2),proj(5,i/2)],'#247e702a',.85)
  }
  const q='#1e8074a6', a='#f29a56', b=night?'#85d4c8':'#177e72'
  line([proj(-5,0),proj(5,0)],q,1)
  line([proj(0,-5),proj(0,5)],q,1)
  for(let i=-5;i<=5;i++){
    dot(proj(i,0),2,b)
    dot(proj(0,i),2,b)
  }
  const t=ctx.createLinearGradient(0,38,0,288)
  t.addColorStop(0,'#edf9f1'); t.addColorStop(.46,'#b1e2d4');t.addColorStop(.79,'#8ad2c5'); t.addColorStop(1,'#d2eee2')
  // Sweep from the rear edge toward the viewer, hiding the back of the density surface.
  const n=76, row=j=>Array.from({length:n+1},(_,i)=>point(4-8*i/n,-4+8*j/n))
  let prev=row(0)
  for(let j=1;j<=n;j++){
    const curr=row(j), strength=Math.exp(-Math.pow((j-38)/32,2))
    line([...prev,...curr.slice().reverse()], 'transparent',0,t)
    for(let i=1;i<=n;i++){
      const op=(.21+.57*strength)*Math.min(1,(n-i)/13,i/10)
      line([prev[i],curr[i]],'rgba(0,113,101,'+op+')',i%5===0?1.2:.86)
    }
    line(curr,'rgba(7,116,104,'+(.24+.65*strength)+')',j%5===0?1.2:.8)
    prev=curr
  }
  for(const [x,y,z] of [[-2.5,-1,126],[2.4,.9,112],[-1.35,.52,64]]){
    const p=point(x,y),end=[p[0],p[1]-z]
    line([p,end],'#238c77',1,false,[4,4]);dot(end,4,b);dot(p,4,'#fff');dot(p,2.7,b)
  }
  const p=point(0,0)
  line([p,[p[0]+54,p[1]-18],[p[0]+80,p[1]-18]],'#228374b9',1.25)
  dot(p,10,'#fff9');dot(p,6.3,a)
  ctx.fillStyle=night?'#cdf3e5':'#176e62'; ctx.font='italic 18px Georgia';ctx.fillText('f ( x, y )',p[0]+88,p[1]-13)
  ctx.font='italic 16px Georgia';ctx.fillText('x',578,190);ctx.fillText('y',514,307)
  const mask=ctx.createLinearGradient(0,0,630,0)
  mask.addColorStop(0,'transparent');mask.addColorStop(.18,'#0006');mask.addColorStop(.34,'#000');mask.addColorStop(.91,'#000');mask.addColorStop(1,'#0005')
  ctx.globalCompositeOperation='destination-in';ctx.fillStyle=mask;ctx.fillRect(0,0,w,h)
}
const art = (id) => {
 const palettes=[['#147f70','#74c7ab','#e1f3e9'],['#406fac','#8cb8ee','#e6effb'],['#8063b1','#b8a1df','#f1ecfa'],['#b26a39','#e8aa66','#fbefdf'],['#1b8088','#6fbfc5','#e3f3f4']]
 const [ink,tint,bg]=palettes[([0,1,2,3,4,1,0,3,2,4,1,3,0,2,1,4][id-1]??0)]
 const N=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('')
 const line=(x,y,u,v,c=ink,d='',w=1.3)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`
 const dot=(x,y,r=3,c=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const path=(d,c=ink,f='none',w=1.6,dash='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash}"/>`
 const plot=(f,start=53,n=208)=>N(n+1,i=>(i?'L':'M')+(start+i)+' '+f(start+i).toFixed(2))
 const curve=(mu,s,height,y=110)=>plot(x=>y-height*Math.exp(-.5*((x-mu)/s)**2))
 const bars=(vs,start=75,width=15,y=110)=>vs.map((v,i)=>`<rect x="${start+i*width}" y="${y-v}" width="${width-3}" rx="1.6" height="${v}" fill="${tint}" fill-opacity=".62" stroke="${ink}" stroke-width="1"/>`).join('')
 const axes=()=>line(54,110,267,110)+line(70,119,70,28)+path('M66 33l4 -6 4 6 M261 106l6 4-6 4')+N(9,i=>line(90+20*i,110,90+20*i,114))
 const gold='#ed9254',fl='#fffdf9'
 const die=(x,y,a,k,orange=false)=>{
   let stroke=orange?'#b77034':ink, col=orange?'#ffb873':tint
   const face=(n,tr,c,fg)=>`<g transform="${tr}"><rect width="44" height="44" rx="6" fill="${c}" stroke="${stroke}" stroke-width="1.5"/>${[[[22,22]],[[11,11],[33,33]],[[11,11],[22,22],[33,33]],[[11,11],[11,33],[33,11],[33,33]],[[11,11],[11,33],[33,11],[33,33],[22,22]],[[11,10],[11,22],[11,34],[33,10],[33,22],[33,34]]][n-1].map(([u,v])=>dot(u,v,4.1,fg)).join('')}</g>`
   return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${path('M0 0L39 20V64L0 84L-39 64V20Z',stroke,col,1)}${face(orange?2:5,'matrix(.9 .45 -.9 .45 0 0)',fl,stroke)}${face(orange?6:3,'matrix(.9 .45 0 1 -39.6 19.8)',col,stroke)}${face(orange?3:1,'matrix(.9 -.45 0 1 0 39.6)',stroke,fl)}</g>`
 }
 let s=''
 switch(id){
 case 1:
   s=path('M29 87Q42 41 82 53T158 63Q238 3 287 76',ink,'none',1.4,'4 5')+dot(32,80,3.2)+dot(287,76,3)+`<ellipse cx="162" cy="118" rx="83" ry="7" fill="${ink}" opacity=".09"/>`+die(118,21,-12,1.09)+die(211,41,13,.88,true)+path('M209 17v14M202 24h14M73 73v10M68 78h10',ink,'none',1.6)
   break
 case 2:
   s=axes()+bars([5,12,22,44,61,75,72,54,31,17,8,3],83,14)+line(163,22,163,110,ink,'3 4')+path(curve(163,32,81),ink,'none',2.4)+dot(163,29,4,gold)
   break
 case 3:
   for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){
     let x=160+(i-j)*11, y=99+(i+j)*4, z=5+68*Math.exp(-.14*(i*i+j*j-i*j*.68))
     s+=`<g transform="translate(${x} ${y-z})">${path(`M-11 0l11 4v${z}l-11 -4Z`,ink,tint,1)}${path(`M0 4l11 -4v${z}l-11 4Z`,ink,ink,.9)}${path('M-11 0L0 -4 11 0 0 4Z',ink,Math.abs(i)+Math.abs(j)<2?'#ffe0b0':'#f5efff',1)}</g>`
   }
   break
 case 4:
   s=path('M90 48l135 24M162 55v55M140 110h44',ink,'none',3)+dot(162,60,5,gold)
   for(let [x,y] of [[95,48],[222,72]])s+=path(`M${x} ${y}l-32 30h64Z`)+path(`M${x-32} ${y+30}q32 40 64 0Z`,ink,tint)+dot(x,y+19,9,gold)
   break
 case 5:
   s=axes()+N(5,i=>path(curve(166,55-9*i,1570/(55-9*i)),ink+'aa','none',1.5))+line(166,21,166,113,gold,'3 4')
   break
 case 6:
   s=N(43,i=>dot(73+4.2*i,38+14*Math.sin(i*89),3,i%6?ink:gold))+line(65,91,251,91)+path('M69 80v22M249 80v22 M114 74h89v34h-89Z',ink,tint)+line(151,74,151,108,ink,'',3)
   break
 case 7:
   s=line(161,20,161,121,gold,'4 3',2)+N(7,i=>{let x=161+47*Math.sin(2*i),y=28+14*i,c=i===4?gold:ink;return line(x-42,y,x+42,y,c,'',2)+dot(x,y,4,c)+line(x-42,y-4,x-42,y+4,c)+line(x+42,y-4,x+42,y+4,c)})
   break
 case 8:
   s=axes()+path(curve(164,37,80),ink,tint+'66',2)+path('M217 110V81Q232 105 263 108V110Z',gold,gold,1)+line(217,40,217,110,ink,'4 4')+dot(217,81)
   break
 case 9:
   s=axes()+path('M80 80L247 17V46L80 110Z','none',tint+'77')+line(80,95,247,32,ink,'',2.6)+N(16,i=>dot(84+i*10,94-i*3.8+17*Math.sin(8*i),3.4,i%3?ink:gold))
   break
 case 10:
   s=path('M86 83A42 42 0 1 1 153 101l-9 6M158 108l-16 1 4-15',ink,'none',2.3)+N(10,i=>dot(118+23*Math.sin(i*1.7),69+19*Math.cos(i*2.1),6,i%2?ink:gold))+bars([12,29,67,55,32,21,12],176,11)
   break
 case 11:
   s=path('M103 76c-62-60 127-83 121-13-3 37-96 46-113 24C93 65 111 42 152 40c51-2 70 29 34 44',tint,'none',11)+`<text x="141" y="110" font-size="88" font-weight="900" font-family="Georgia" fill="${ink}">R</text>`
   break
 case 12:
   s=axes()+path('M71 110h21V95h45V80h24V65h15V50h53V35h34',ink,'none',2.6)+[92,137,161,176,229].map((x,i)=>dot(x,95-15*i,3.3,gold)).join('')
   break
 case 13:
   s=path('M88 78Q128 10 163 37T238 80Q160 146 88 78M145 28l11 5 -9 5 M218 58l12 4-3-13M184 115l-13 -3 8 -8',ink,'none',2)+[[88,80],[159,32],[232,80]].map(([x,y],i)=>dot(x,y,20,ink)+dot(x,y,18,i===1?'#ffdeb0':bg)+`<text x="${x}" y="${y+6}" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="20" fill="${ink}">${'ABC'[i]}</text>`).join('')
   break
 case 14:s=N(6,i=>path(plot(x=>55+6*i+26*Math.sin(.074*x+i*.4)+8*Math.sin(.17*x+i*.42),40,245),i===3?gold:ink,'none',1.65));break
 case 15:s=axes()+path(plot(x=>88-.21*(x-70)+16*Math.sin(x/6)+9*Math.sin(1.43*x)+6*Math.cos(.77*x),70,195),ink,'none',1.6)+line(70,88,265,47,gold,'6 3',2); break
 default:s=bars([14,27,52,70,83,70,53,41,34,28,17],85,14)+path(curve(157,30,75))
 }
 return `<div class="thumb" style="--thumb:${bg};--ink:${ink}"><svg viewBox="0 0 320 142" aria-hidden="true">${s}</svg></div>`
}
