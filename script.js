'use strict';
const DIAM=12742.0176, MI=0.621371, $=id=>document.getElementById(id);
const CITIES=[["London","United Kingdom",51.5074,-0.1278],["New York","United States",40.7128,-74.006],["Luxembourg","Luxembourg",49.6116,6.1319],["Sydney","Australia",-33.8688,151.2093],["Tokyo","Japan",35.6762,139.6503],["Paris","France",48.8566,2.3522],["Madrid","Spain",40.4168,-3.7038],["Wellington","New Zealand",-41.2866,174.7756],["Auckland","New Zealand",-36.8485,174.7633],["Beijing","China",39.9042,116.4074],["Cape Town","South Africa",-33.9249,18.4241],["Buenos Aires","Argentina",-34.6037,-58.3816],["Los Angeles","United States",34.0522,-118.2437],["Santiago","Chile",-33.4489,-70.6693],["Perth","Australia",-31.9505,115.8605],["Honolulu","United States",21.3069,-157.8583],["Singapore","Singapore",1.3521,103.8198],["Mumbai","India",19.076,72.8777],["Cairo","Egypt",30.0444,31.2357],["Lima","Peru",-12.0464,-77.0428],["Mexico City","Mexico",19.4326,-99.1332],["Nairobi","Kenya",-1.2921,36.8219],["Moscow","Russia",55.7558,37.6173],["Rio de Janeiro","Brazil",-22.9068,-43.1729]];
// Simplified continents [lon,lat]
const ANT=[[-180,-78],[-170,-78],[-160,-78.5],[-155,-77],[-145,-76],[-135,-74.5],[-120,-74],[-105,-73.5],[-100,-72],[-90,-72.5],[-80,-73],[-75,-72],[-72,-70],[-68,-67],[-65,-65],[-62,-63.5],[-57,-63.2],[-58,-64.5],[-61,-66],[-62,-68],[-60,-70],[-62,-72],[-60,-74],[-62,-76],[-58,-78],[-50,-78.5],[-42,-78],[-36,-77],[-30,-76],[-25,-74],[-15,-72],[-8,-71],[0,-70],[10,-70],[20,-70],[30,-69.5],[40,-68],[50,-66.5],[60,-67],[68,-68],[72,-69.5],[78,-68.5],[88,-66.5],[100,-66],[112,-66.5],[124,-66.5],[135,-66],[145,-67.5],[152,-69.5],[160,-70.5],[165,-72],[166,-75.5],[168,-77.5],[172,-78],[180,-78],[180,-90],[-180,-90]];
const LAND=[
[[-168,66],[-156,71],[-125,70],[-95,72],[-82,69],[-80,63],[-94,59],[-78,52],[-79,57],[-65,60],[-60,55],[-56,52],[-66,45],[-70,42],[-75,38],[-76,35],[-81,31],[-80,25],[-83,29],[-90,30],[-97,27],[-97,22],[-92,18],[-87,21],[-88,16],[-83,10],[-77,8],[-80,7],[-86,12],[-92,14],[-105,20],[-110,24],[-112,31],[-115,30],[-118,34],[-124,40],[-124,48],[-135,58],[-150,60],[-165,60],[-162,64]],
[[-73,78],[-60,82],[-30,83],[-20,75],[-22,70],[-42,60],[-52,65],[-58,75]],
[[-77,8],[-72,12],[-62,10],[-52,5],[-50,0],[-35,-5],[-39,-15],[-41,-22],[-48,-26],[-58,-35],[-65,-41],[-68,-52],[-72,-52],[-74,-45],[-71,-30],[-70,-18],[-76,-14],[-81,-5],[-80,0],[-77,4]],
[[-17,21],[-10,30],[-6,36],[10,37],[20,32],[32,31],[35,28],[43,12],[51,12],[41,-2],[40,-15],[35,-24],[32,-29],[20,-35],[17,-30],[12,-17],[13,-6],[9,4],[-8,4],[-15,10],[-17,15]],
[[-9,43],[-9,37],[-5,36],[3,43],[9,44],[16,38],[18,40],[13,45],[20,40],[26,40],[30,36],[36,36],[35,30],[43,13],[52,16],[58,22],[56,26],[50,30],[57,26],[67,25],[73,20],[77,8],[80,15],[88,22],[92,20],[98,16],[100,8],[104,1],[108,11],[106,20],[122,30],[120,38],[127,38],[129,35],[135,43],[141,52],[160,60],[180,65],[180,69],[140,72],[110,77],[80,73],[60,69],[40,67],[30,70],[20,70],[5,62],[8,58],[12,56],[22,60],[28,60],[24,55],[14,54],[8,54],[2,51],[-4,48],[-2,44]],
[[-5,50],[1,51],[2,53],[-2,57],[-5,58],[-6,55],[-3,54],[-5,52]],
[[114,-22],[122,-18],[130,-12],[137,-12],[142,-11],[146,-19],[153,-26],[150,-37],[141,-38],[135,-35],[130,-32],[115,-34]],
[[130,31],[135,34],[140,36],[142,40],[141,45],[140,41],[132,35]],
[[172,-34],[178,-38],[174,-42],[172,-41]],[[167,-46],[174,-41],[170,-46]],ANT];

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(n,d=4)=>n.toFixed(d);
const dms=(lat,lon)=>`${fmt(Math.abs(lat))}° ${lat<0?'S':'N'}, ${fmt(Math.abs(lon))}° ${lon<0?'W':'E'}`;
function antipode(lat,lon){let l=lon+180;if(l>180)l-=360;if(l<-180)l+=360;return{lat:-lat,lon:l}}
function hav(a,b,c,d){const r=Math.PI/180,x=(c-a)*r,y=(d-b)*r,h=Math.sin(x/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin(y/2)**2;return 2*6371.0088*Math.asin(Math.sqrt(h))}
function inPoly(lat,lon,p){let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[xi,yi]=p[i],[xj,yj]=p[j];if((yi>lat)!==(yj>lat)&&lon<(xj-xi)*(lat-yi)/(yj-yi)+xi)s=!s}return s}
function ocean(lat,lon){if(lat<-60)return'Southern Ocean';if(lat>66)return'Arctic Ocean';if(lon>=-70&&lon<20)return'Atlantic Ocean';if(lon>=20&&lon<120&&lat<30)return'Indian Ocean';return'Pacific Ocean'}
function nearestCity(lat,lon){let b=null;for(const c of CITIES){const d=hav(lat,lon,c[2],c[3]);if(!b||d<b.d)b={name:c[0],country:c[1],d}}return b}

const NOM='https://nominatim.openstreetmap.org/';
async function geocode(q){
  try{
    const r=await fetch(NOM+'search?format=jsonv2&limit=1&accept-language=en&q='+encodeURIComponent(q));
    if(!r.ok)return{status:'error'};
    const j=await r.json();
    return j.length?{status:'ok',lat:+j[0].lat,lon:+j[0].lon,name:j[0].display_name}:{status:'none'};
  }catch(e){
    const t=q.toLowerCase().split(',')[0].trim();
    const c=t&&CITIES.find(c=>c[0].toLowerCase()===t||c[0].toLowerCase().startsWith(t));
    return c?{status:'offline',lat:c[2],lon:c[3],name:c[0]+', '+c[1]}:{status:'offline-none'};
  }
}
function offlineDescribe(lat,lon){
  const land=LAND.some(p=>inPoly(lat,lon,p)),n=nearestCity(lat,lon);
  return{mode:'offline',land,ocean:land?null:ocean(lat,lon),city:n};
}
async function describe(lat,lon,offline){
  if(offline)return offlineDescribe(lat,lon);
  try{
    const r=await fetch(NOM+`reverse?format=jsonv2&zoom=10&accept-language=en&lat=${lat}&lon=${lon}`);
    if(!r.ok)return{mode:'unknown'};
    const j=await r.json();
    if(j.error||!j.address||!j.address.country)return{mode:'online',land:false,ocean:ocean(lat,lon),city:nearestCity(lat,lon)};
    const a=j.address,place=a.city||a.town||a.village||a.municipality||a.county||a.state||j.name;
    return{mode:'online',land:true,country:a.country,place,placeDist:hav(lat,lon,+j.lat,+j.lon)};
  }catch(e){return offlineDescribe(lat,lon)}
}

/* ---------- results ---------- */
function card(h,body,cls=''){return`<div class="card ${cls}"><h3>${h}</h3>${body}</div>`}
function render(g,a,info){
  const dk=Math.round(DIAM).toLocaleString('en-GB'),dm=Math.round(DIAM*MI).toLocaleString('en-GB');
  let h=card('📍 Your location',`<p class="big">${esc(g.name)}</p><p class="coord">${dms(g.lat,g.lon)}</p>`);
  h+=card('🎯 Exact opposite point',`<p class="big coord">${dms(a.lat,a.lon)}</p><p class="coord">lat ${fmt(a.lat)}, lon ${fmt(a.lon)}</p>`+
    (info.mode==='unknown'?'<p>Land or water could not be checked right now.</p>':`<span class="badge ${info.land?'land':'water'}">${info.land?'🟢 On land':'🔵 In the water'}</span>`)+
    (info.mode==='offline'?'<p>Approximate (preview mode, built-in rough map).</p>':''));
  let n='';
  if(info.land)n=`<p class="big">${esc(info.place)}, ${esc(info.country)}</p><p>Nearest named place from OpenStreetMap, about ${Math.round(info.placeDist).toLocaleString('en-GB')} km from the exact point. The exact point is the coordinate above, not this place.</p>`;
  else if(info.mode==='unknown')n='<p>Not available right now.</p>';
  else n=`<p class="big">🌊 ${info.ocean}${info.mode==='offline'?' (approx.)':''}</p><p>Open water: no named town at the exact point. Nearest major city from a short built-in list: ${esc(info.city.name)}, ${esc(info.city.country)}, about ${Math.round(info.city.d).toLocaleString('en-GB')} km away.</p>`;
  h+=card(info.land?'🏙️ Nearest named place':'🌊 What is there',n,'wide');
  h+=card('🕳️ Distance through Earth',`<p class="big">${dk} km · ${dm} miles</p><p>Any straight tunnel through the centre is one Earth diameter long. Idealised fall time: about 42 minutes.</p>`,'dist wide');
  $('results').innerHTML=h;
}

/* ---------- globe ---------- */
const cv=$('globe'),ctx=cv.getContext('2d');
const view={lat:20,lon:0,zoom:1};let pts=null,fly=null,drag=null,showB=false,W=0,H=0;
function resize(){const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
function P(lat,lon,R){const r=Math.PI/180,p=lat*r,p0=view.lat*r,dl=(lon-view.lon)*r;
  const x=Math.cos(p)*Math.sin(dl),y=Math.cos(p0)*Math.sin(p)-Math.sin(p0)*Math.cos(p)*Math.cos(dl),z=Math.sin(p0)*Math.sin(p)+Math.cos(p0)*Math.cos(p)*Math.cos(dl);
  return[W/2+R*x,H/2-R*y,z,x,y]}
function runs(arr,R){ctx.beginPath();let pen=false;for(const[la,lo]of arr){const q=P(la,lo,R);if(q[2]>=0){pen?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);pen=true}else pen=false}ctx.stroke()}

/* land/ice map drawn once as a flat picture, then wrapped onto the sphere per pixel */
const TW=720,TH=360,TEX=new Uint8Array(TW*TH);
(function(){const c=document.createElement('canvas');c.width=TW;c.height=TH;const x=c.getContext('2d');
 const fill=(p,col)=>{x.beginPath();p.forEach(([lo,la],i)=>{const X=(lo+180)/360*TW,Y=(90-la)/180*TH;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.closePath();x.fillStyle=col;x.fill()};
 LAND.forEach(p=>fill(p,'#3f9b62'));
 fill(LAND[1],'#fff');fill(ANT,'#fff');fill([[-180,78],[180,78],[180,90],[-180,90]],'#fff');
 const d=x.getImageData(0,0,TW,TH).data;for(let i=0;i<TW*TH;i++)if(d[i*4+3]>127)TEX[i]=d[i*4]>200?2:1})();
const bc=document.createElement('canvas'),bx=bc.getContext('2d');let bkey='';
function base(R){
  const k=Math.min(1,380/Math.max(W,H)),bw=Math.max(1,Math.round(W*k)),bh=Math.max(1,Math.round(H*k)),key=[view.lat,view.lon,view.zoom,bw,bh].join();
  if(key!==bkey){bkey=key;bc.width=bw;bc.height=bh;
    const im=bx.createImageData(bw,bh),d=im.data,Rb=R*k,r=Math.PI/180,p0=view.lat*r,s0=Math.sin(p0),c0=Math.cos(p0),cx=bw/2,cy=bh/2;
    for(let j=0;j<bh;j++)for(let i=0;i<bw;i++){
      const nx=(i+.5-cx)/Rb,ny=(cy-j-.5)/Rb,q=nx*nx+ny*ny;if(q>1)continue;const z=Math.sqrt(1-q);
      const la=Math.asin(Math.max(-1,Math.min(1,ny*c0+z*s0))),lo=view.lon+Math.atan2(nx,z*c0-ny*s0)/r;
      const u=Math.floor((((lo+180)/360)%1+1)%1*TW),v=Math.min(TH-1,Math.max(0,Math.floor((90-la/r)/180*TH)));
      const t=TEX[v*TW+u],L=.5+.6*Math.max(0,-.4*nx+.4*ny+.82*z),o=(j*bw+i)*4;let cr,cg,cb;
      if(t===2){cr=238;cg=246;cb=255}else if(t===1){cr=63;cg=155;cb=98}else{cr=14+30*z;cg=80+50*z;cb=170+50*z}
      d[o]=cr*L;d[o+1]=cg*L;d[o+2]=cb*L;d[o+3]=255}
    bx.putImageData(im,0,0)}
  ctx.imageSmoothingEnabled=true;ctx.drawImage(bc,0,0,W,H)}
function draw(t){
  ctx.clearRect(0,0,W,H);const R=Math.min(W,H)/2*.88*view.zoom,cx=W/2,cy=H/2;
  const g0=ctx.createRadialGradient(cx,cy,R*.95,cx,cy,R*1.25);g0.addColorStop(0,'rgba(74,163,255,.45)');g0.addColorStop(1,'rgba(74,163,255,0)');
  ctx.fillStyle=g0;ctx.beginPath();ctx.arc(cx,cy,R*1.25,0,7);ctx.fill();
  base(R);
  ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=.6;
  for(let la=-60;la<=60;la+=30){const a=[];for(let lo=-180;lo<=180;lo+=5)a.push([la,lo]);runs(a,R)}
  for(let lo=-180;lo<180;lo+=30){const a=[];for(let la=-90;la<=90;la+=5)a.push([la,lo]);runs(a,R)}
  ctx.strokeStyle='rgba(140,200,255,.6)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();
  if(pts){const a=P(pts.a.lat,pts.a.lon,R),b=P(pts.b.lat,pts.b.lon,R);
    ctx.setLineDash([8,6]);ctx.lineDashOffset=-t/40;ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();ctx.setLineDash([]);
    [[a,'#6ee7ff'],[b,'#ffa94d']].forEach(([q,c])=>{const vis=q[2]>=0,pulse=(t/900)%1;
      ctx.globalAlpha=vis?1:.45;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(q[0],q[1],7+pulse*16,0,7);ctx.globalAlpha*=1-pulse;ctx.stroke();
      ctx.globalAlpha=vis?1:.55;ctx.fillStyle=c;ctx.strokeStyle='#fff';ctx.beginPath();ctx.arc(q[0],q[1],7,0,7);ctx.fill();ctx.stroke();ctx.globalAlpha=1})}
}
function frame(t){
  if(fly){const k=Math.min(1,(t-fly.t0)/fly.dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;view.lat=fly.la0+(fly.la1-fly.la0)*e;view.lon=fly.lo0+fly.dl*e;if(k>=1)fly=null}
  else if(!drag&&!pts)view.lon+=.12;
  if(view.lon>180)view.lon-=360;if(view.lon<-180)view.lon+=360;
  draw(t);requestAnimationFrame(frame)}
function flyTo(lat,lon){let dl=lon-view.lon;while(dl>180)dl-=360;while(dl<-180)dl+=360;fly={t0:performance.now(),dur:1400,la0:view.lat,la1:Math.max(-80,Math.min(80,lat)),lo0:view.lon,dl}}
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};fly=null;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!drag)return;view.lon-=(e.clientX-drag.x)*.35/view.zoom;view.lat=Math.max(-90,Math.min(90,view.lat+(e.clientY-drag.y)*.35/view.zoom));drag={x:e.clientX,y:e.clientY}});
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>drag=null));
const zoom=f=>view.zoom=Math.max(.6,Math.min(3,view.zoom*f));
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?1.1:.9)},{passive:false});
$('zin').onclick=()=>zoom(1.25);$('zout').onclick=()=>zoom(.8);
$('flip').onclick=()=>{if(!pts)return;showB=!showB;const p=showB?pts.b:pts.a;flyTo(p.lat,p.lon);$('flip').textContent=showB?'Back to my location':'Flip to other side'};
window.addEventListener('resize',resize);

/* ---------- search ---------- */
function say(m,err){const s=$('status');s.textContent=m;s.className=err?'err':''}
async function go(q){
  q=q.trim();if(!q){say('Please type a place first.',true);return}
  $('go').disabled=true;say('Searching…');
  const g=await geocode(q);
  if(g.status==='none'){say('Sorry, I could not find that place. Try adding a country, e.g. “Paris, France”.',true)}
  else if(g.status==='error'){say('The location service did not answer. Please wait a moment and try again.',true)}
  else if(g.status==='offline-none'){say('Live search is not available in this preview. Try: '+['London','New York','Luxembourg','Sydney','Tokyo'].join(', ')+'.',true)}
  else{
    const a=antipode(g.lat,g.lon),info=await describe(a.lat,a.lon,g.status==='offline');
    render(g,a,info);pts={a:{lat:g.lat,lon:g.lon},b:a};showB=false;$('flip').disabled=false;$('flip').textContent='Flip to other side';
    flyTo((g.lat+a.lat)/2===0?g.lat:g.lat,g.lon);
    say(g.status==='offline'?'Preview mode: live search is unavailable here, so a small built-in city list was used. On your published site, live search works for any place.':'Done! Drag the globe to explore.');
  }
  $('go').disabled=false;
}
$('form').addEventListener('submit',e=>{e.preventDefault();go($('q').value)});
document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{$('q').value=b.textContent;go(b.textContent);$('globe').scrollIntoView({block:'nearest'})});
resize();requestAnimationFrame(frame);
