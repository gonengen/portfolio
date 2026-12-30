export const capabilityTiming = { enter: 650, exit: 520, hold: 1000, rest: 2000 };

// Path geometry and choreography from the approved capability morph prototype.
export const clamp = t=>Math.max(0,Math.min(1,t));
export const mix = (a,b,t)=>a+(b-a)*t;
export const ease = t=>{t=clamp(t);return t*t*(3-2*t)};
export const stage = (t,a,b)=>ease((t-a)/(b-a));
const point=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
const poly=pts=>pts.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' ');
const morph=(a,b,t)=>poly(a.map((v,i)=>point(v,b[i],t)));
const line=(a,b)=>poly([a,b]);
const cubicMorph=(a,b,t)=>{
  const points=a.map((v,i)=>point(v,b[i],t));
  let path=`M${points[0]}`;
  for(let i=1;i<points.length;i+=3) path+=` C${points[i]} ${points[i+1]} ${points[i+2]}`;
  return path;
};
const lineControls=(a,b,segments)=>Array.from({length:segments*3+1},(_,i)=>point(a,b,i/(segments*3)));
const quadraticControls=(start,segments)=>{
  const points=[start];
  for(const [control,end] of segments){
    points.push(point(start,control,2/3),point(end,control,2/3),end);
    start=end;
  }
  return points;
};
const integrationSparkle=quadraticControls([32,14],[
  [[36,28],[50,32]],[[36,36],[32,50]],[[28,36],[14,32]],[[28,28],[32,14]]
]);
const smallSparkle=quadraticControls([52,4],[
  [[50,10],[44,12]],[[50,14],[52,20]],[[54,14],[60,12]],[[54,10],[52,4]]
]);
const integrationLine=lineControls([12,32],[44,32],4);
const codeSlash=lineControls([37,5],[27,59],4);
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
    const b=[[56.25,18],[44.125,11],[32,4],[19.875,11],[7.75,18],[7.75,32],[7.75,46],[19.875,53],[32,60],[44.125,53],[56.25,46],[56.25,32],[32,32]];
    return [[morph(a,b,t),1]];
  }},
  {
    id: 'integration',
    name: 'AI Integration',
    adaptiveSpacing: true,
    draw: (t) => [
      [morph([[5,12],[13,12],[21,12]],[[4,32],[4,4],[32,4]],t),1],
      [morph([[29,12],[43,12],[57,12]],[[32,4],[60,4],[60,32]],t),1],
      [cubicMorph(integrationLine,integrationSparkle,t),1],
      [morph([[5,52],[19,52],[33,52]],[[4,32],[4,60],[32,60]],t),1],
      [morph([[41,52],[49,52],[57,52]],[[32,60],[60,60],[60,32]],t),1],
    ],
  },
  {id:'motion',name:'Motion Design',draw:t=>{
    const a=[[32,4],[41.33,13.33],[50.66,22.66],[60,32],[50.66,41.33],[41.33,50.66],[32,60],[22.66,50.66],[13.33,41.33],[4,32],[13.33,22.66],[22.66,13.33],[32,4]];
    const b=[[4,52],[14,52],[21,51],[27,40],[34,27],[36,12],[49,12],[53,12],[57,12],[60,12],[60,12],[60,12],[60,12]];
    const q=a.map((v,i)=>point(v,b[i],t));
    return [[`M${q[0]} C${q[1]} ${q[2]} ${q[3]} C${q[4]} ${q[5]} ${q[6]} C${q[7]} ${q[8]} ${q[9]} C${q[10]} ${q[11]} ${q[12]}`,1]];
  }},
  {id:'code',name:'Design Engineering',draw:t=>{
    const a1=[[21,14],[15.33,20],[9.66,26],[4,32],[9.66,38],[15.33,44],[21,50]];
    const b1=[[27,13],[24,27],[18,33],[4,36],[18,39],[24,45],[27,59]];
    const a2=[[43,14],[48.66,20],[54.33,26],[60,32],[54.33,38],[48.66,44],[43,50]];
    const b2=[[27,13],[30,27],[36,33],[50,36],[36,39],[30,45],[27,59]];
    return [[cubicMorph(a1,b1,t),1],[cubicMorph(a2,b2,t),1],[cubicMorph(codeSlash,smallSparkle,t),1]];
  }},
  {id:'system',name:'Design Systems',exitDuration:680,draw:t=>{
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
