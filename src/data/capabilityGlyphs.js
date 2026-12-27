// Path geometry and choreography from the approved capability morph prototype.
export const clamp = t=>Math.max(0,Math.min(1,t));
export const mix = (a,b,t)=>a+(b-a)*t;
export const ease = t=>{t=clamp(t);return t*t*(3-2*t)};
export const stage = (t,a,b)=>ease((t-a)/(b-a));
const point=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
const poly=pts=>pts.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' ');
const morph=(a,b,t)=>poly(a.map((v,i)=>point(v,b[i],t)));
const line=(a,b)=>poly([a,b]);
const bez=q=>`M${q[0]} C${q[1]} ${q[2]} ${q[3]} C${q[4]} ${q[5]} ${q[6]}`;
const arc=(x,y,r)=>`M${x} ${y-r} A${r} ${r} 0 1 1 ${x} ${y+r} A${r} ${r} 0 1 1 ${x} ${y-r}`;
export const capabilityGlyphs = [
  {id:'product',name:'Product Design',draw:t=>{
    // Outer layer turns into the interface; the divider only emerges after the shell reads as a UI.
    const vertical=stage(t,.57,.98);
    return [
      [morph([[4,19],[32,5],[60,19],[32,33],[4,19]],[[5,5],[59,5],[59,59],[5,59],[5,5]],t),1],
      [morph([[4,37],[32,23],[60,37],[32,51],[4,37]],[[5,21],[32,21],[59,21],[32,21],[5,21]],t),1-stage(t,.60,.94)],
      [line([5,21],[59,21]),stage(t,.55,.91)],
      [line([24,21],[24,mix(21,59,vertical)]),vertical]
    ];
  }},
  {id:'brand',name:'Brand Identity',draw:t=>{
    const a=[[32,4],[32,32],[56.25,18],[32,32],[56.25,46],[32,32],[32,60],[32,32],[7.75,46],[32,32],[7.75,18],[32,32],[32,4]];
    const b=[[32,4],[36,18],[40,24],[60,32],[40,40],[36,46],[32,60],[28,46],[24,40],[4,32],[24,24],[28,18],[32,4]];
    return [[morph(a,b,t),1]];
  }},
  {
    id: 'integration',
    name: 'AI Integration',
    draw: (t) => {
      const hub = [32, 34]
      const nodes = [
        point([32, 13], [32, 10], t),
        point([14, 46], [11, 49], t),
        point([50, 46], [53, 49], t),
      ]
      const connection = stage(t, .15, .85)
      const hubVisibility = stage(t, .48, .95)
      return [
        ...nodes.map(([x, y]) => [arc(x, y, 7), 1]),
        ...nodes.map((node) => {
          const length = Math.hypot(hub[0] - node[0], hub[1] - node[1])
          const start = point(node, hub, 7 / length)
          const end = point(node, hub, 1 - 7 / length)
          return [line(start, point(start, end, connection)), connection]
        }),
        [poly([[32, 27], [39, 34], [32, 41], [25, 34], [32, 27]]), hubVisibility],
      ]
    },
  },
  {id:'motion',name:'Motion Design',draw:t=>{
    const a=[[32,4],[41.33,13.33],[50.66,22.66],[60,32],[50.66,41.33],[41.33,50.66],[32,60],[22.66,50.66],[13.33,41.33],[4,32],[13.33,22.66],[22.66,13.33],[32,4]];
    const b=[[4,52],[14,52],[21,51],[27,40],[34,27],[36,12],[49,12],[53,12],[57,12],[60,12],[60,12],[60,12],[60,12]];
    const q=a.map((v,i)=>point(v,b[i],t));
    return [[`M${q[0]} C${q[1]} ${q[2]} ${q[3]} C${q[4]} ${q[5]} ${q[6]} C${q[7]} ${q[8]} ${q[9]} C${q[10]} ${q[11]} ${q[12]}`,1]];
  }},
  {id:'code',name:'Design Engineering',draw:t=>{
    const a1=[[21,14],[15.33,20],[9.66,26],[4,32],[9.66,38],[15.33,44],[21,50]];
    const b1=[[32,4],[29,20],[20,29],[4,32],[20,35],[29,44],[32,60]];
    const a2=[[43,14],[48.66,20],[54.33,26],[60,32],[54.33,38],[48.66,44],[43,50]];
    const b2=[[32,4],[35,20],[44,29],[60,32],[44,35],[35,44],[32,60]];
    return [[bez(a1.map((v,i)=>point(v,b1[i],t))),1],[bez(a2.map((v,i)=>point(v,b2[i],t))),1],
      [line(point([37,5],[32,32],t),point([27,59],[32,32],t)),1-stage(t,.85,1)]];
  }},
  {id:'system',name:'Design Systems',draw:t=>{
    // Approved Direction A: square's bottom becomes A's crossbar.
    const m=stage(t,.08,1);
    return [
      [arc(32,32,28),1-stage(t,0,.55)],
      [line([15,15],[49,15]),1-stage(t,0,.42)],
      [line(point([15,49],[7,59],m),point([15,15],[32,5],m)),1],
      [line(point([49,15],[32,5],m),point([49,49],[57,59],m)),1],
      [line(point([15,49],[19.5,32],m),point([49,49],[44.5,32],m)),1]
    ];
  }}
];
