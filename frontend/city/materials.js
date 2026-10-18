import * as T from 'three';
export function seeded(seed=13){return ()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
export function canvasTexture(width,height,draw){const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;draw(canvas.getContext('2d'),width,height);const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;}
function surface(kind){return canvasTexture(512,512,(c,w,h)=>{
  const r=seeded(kind.length*179);const colors={concrete:'#667171',metal:'#46545b',road:'#33393c',floor:'#333633',plaster:'#8a8275'};
  c.fillStyle=colors[kind]||colors.metal;c.fillRect(0,0,w,h);
  for(let i=0;i<19000;i++){const v=r()>.5?255:0;c.fillStyle=`rgba(${v},${v},${v},${r()*.13})`;const x=r()*w,y=r()*h;c.fillRect(x,y,r()*3+.5,r()*2+.5);}
  c.lineWidth=2;c.strokeStyle='#080e1088';
  if(kind==='floor')for(let x=0;x<512;x+=42){c.beginPath();c.moveTo(x,0);c.lineTo(x,512);c.stroke();for(let y=0;y<512;y+=128)c.strokeRect(x,y+(x%84),42,128);}
  else if(kind!=='road'){for(let y=0;y<512;y+=128){c.strokeRect(0,y,512,128);for(let x=12;x<512;x+=122){c.fillStyle='#121c23';c.beginPath();c.arc(x,y+10,2,0,7);c.fill();}}}
  for(let i=0;i<30;i++){c.strokeStyle='#080c1022';c.beginPath();const x=r()*w,y=r()*h;c.moveTo(x,y);c.lineTo(x+r()*50,y+r()*100);c.stroke();}
});}
function facade(tint){return canvasTexture(256,512,(c,w,h)=>{
  const r=seeded(tint);c.fillStyle='#202c36';c.fillRect(0,0,w,h);
  for(let y=8;y<h;y+=32)for(let x=8;x<w;x+=32){c.fillStyle='#0d141a';c.fillRect(x-2,y-2,22,23);const lit=r();c.fillStyle=lit>.73?'#bdcfc8':lit>.55?'#719a9e':lit>.42?'#cba47b':'#25333c';c.fillRect(x,y,18,18);c.fillStyle='#18252d88';c.fillRect(x+8,y,1,18);c.fillRect(x,y+8,18,1);}
  for(let y=0;y<h;y+=128){c.fillStyle='#080f16';c.fillRect(0,y,w,5);}
});}
export function makeMaterials(){
  const maps={};for(const kind of ['concrete','metal','road','floor','plaster'])maps[kind]=surface(kind);
  for(const [kind,map] of Object.entries(maps)){map.wrapS=map.wrapT=T.RepeatWrapping;const repeat={road:70,floor:5,concrete:4,metal:2,plaster:3}[kind];map.repeat.set(repeat,repeat);}
  const p=(color,map,metalness=.15,roughness=.7)=>new T.MeshStandardMaterial({color,map,metalness,roughness});
  const m={concrete:p('#8a9693',maps.concrete),tan:p('#baad94',maps.plaster),red:p('#874e49',maps.plaster),steel:p('#52626a',maps.metal,.8,.35),dark:p('#172126',maps.metal,.65,.43),road:p('#969fa6',maps.road,.25,.3),floor:p('#a5a19b',maps.floor,.4,.34),sidewalk:p('#8e9291',maps.concrete,.05,.9),brass:p('#b78a48',maps.metal,.8,.3),black:p('#080e13',null,.5,.4),rubber:p('#171a1d',null,0,.92),skin:p('#b1836e',null,.02,.62),jacket:p('#334857',null,.02,.85),pants:p('#19252d',null,.05,.8),chrome:p('#8c9c9d',maps.metal,.87,.25)};
  m.ceramic=p('#bdcec8',null,.24,.4);m.pinkPaint=p('#e99ec1',null,.18,.5);m.facadeShell=p('#526578',null,.12,.82);m.wood=p('#765a49',null,.05,.8);
  m.glass=new T.MeshPhysicalMaterial({color:'#3d8285',metalness:.8,roughness:.18,transparent:false,opacity:1,depthWrite:true});
  m.steel.color.set('#b0c1c6');m.dark.color.set('#596b75');m.jacket.color.set('#486073');m.chrome.color.set('#c6d5d2');m.concrete.color.set('#c0cbc5');
  for(let i=0;i<3;i++){const map=facade(41+i*72);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(1.5,3);m['facade'+i]=new T.MeshStandardMaterial({map,emissiveMap:map,emissive:'#aec5c6',emissiveIntensity:.42,roughness:.7,metalness:.4});}
  const light=(color,intensity=2)=>new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:intensity,toneMapped:false});
  m.cyan=light('#5adeeb');m.amber=light('#ffc77d');m.white=light('#c7e5df',2.5);m.pink=light('#f252aa');m.blue=light('#538fff');m.dimcyan=light('#508787',.3);m.redLight=light('#ff5144');
  m.hazard=new T.MeshStandardMaterial({map:canvasTexture(256,64,c=>{c.fillStyle='#d3a94c';c.fillRect(0,0,256,64);c.fillStyle='#202a29';for(let x=-64;x<300;x+=64){c.beginPath();c.moveTo(x,0);c.lineTo(x+30,0);c.lineTo(x+94,64);c.lineTo(x+64,64);c.fill();}}),roughness:.7});
  return m;
}
export function signTexture(text,{subtitle='',color='#ace9e5',background='#111c25',size=1024}={}){
  return canvasTexture(size,size/4,(c,w,h)=>{
    c.fillStyle=background;c.fillRect(0,0,w,h);c.strokeStyle=color+'88';c.lineWidth=3;c.strokeRect(12,12,w-24,h-24);
    c.fillStyle=color;c.textAlign='center';c.font=`600 ${Math.min(110,1400/Math.max(1,text.length))}px Arial`;c.fillText(text,w/2,subtitle?h*.5:h*.65);
    if(subtitle){c.font='22px monospace';c.fillText(subtitle,w/2,h*.78);}
    c.fillStyle='#00000018';for(let y=0;y<h;y+=4)c.fillRect(0,y,w,1);
  });
}
export function adTexture(seed=1){return canvasTexture(512,1024,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#173f58');g.addColorStop(.5,'#392d5c');g.addColorStop(1,'#bc4b69');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.strokeStyle='#aaf8ff44';for(let i=0;i<18;i++){c.beginPath();c.moveTo(i*42,0);c.lineTo(i*42-330,h);c.stroke();}
  c.fillStyle='#d2b5a4';c.beginPath();c.ellipse(278,265,78,105,-.15,0,7);c.fill();
  c.fillStyle='#151e32';c.beginPath();c.moveTo(193,280);c.bezierCurveTo(180,100,362,96,369,256);c.lineTo(335,306);c.lineTo(310,184);c.lineTo(225,195);c.fill();
  const body=c.createLinearGradient(120,380,410,730);body.addColorStop(0,'#ae75ce');body.addColorStop(.5,'#3f4169');body.addColorStop(1,'#ed884b');c.fillStyle=body;c.beginPath();c.moveTo(235,353);c.lineTo(307,351);c.lineTo(388,460);c.lineTo(416,780);c.lineTo(125,780);c.lineTo(170,455);c.fill();
  c.strokeStyle='#e2bfb2';c.lineWidth=31;c.beginPath();c.moveTo(181,447);c.lineTo(124,655);c.lineTo(253,581);c.stroke();c.strokeStyle='#57d7da';c.lineWidth=6;c.strokeRect(225,527,108,82);
  c.fillStyle='#d7feff';c.font='bold 61px Arial';c.fillText(seed%2?'AFTER':'NEURAL',35,90);c.fillText(seed%2?'HOURS':'FORM',35,151);c.font='18px monospace';c.fillText('THE FUTURE FITS YOU.',35,870);c.font='bold 52px Arial';c.fillText('N / 2089',35,946);c.fillStyle='#e8b585';c.fillRect(35,978,430,6);
});}
