const topo=require('topojson-client'),d3=require('d3-geo'),fs=require('fs');
const w=require('./node_modules/world-atlas/land-110m.json');const land=topo.feature(w,w.objects.land);
const R=290,N=50,grat=d3.geoGraticule10();
const C=[[-74,40.7],[-118,34],[-99,19.4],[-46.6,-23.5],[-79.4,43.7],[-0.1,51.5],[2.35,48.85],[13.4,52.5],[-3.7,40.4],[37.6,55.7],[31.2,30],[3.4,6.5],[55.3,25.2],[72.8,19],[139.7,35.7],[127,37.5],[151.2,-33.8],[106.8,-6.2],[28,-26.2],[-58.4,-34.6],[12.5,41.9],[18,59.3],[-123,49.3],[116.4,39.9],[77.2,28.6],[46.7,24.7]];
const out={land:[],grat:[],pins:[]};
for(let i=0;i<N;i++){const lon=-60+130*i/(N-1);const p=d3.geoOrthographic().scale(R).translate([0,0]).rotate([-lon,-18]).clipAngle(90).precision(0.5);
 const path=d3.geoPath(p);const r=s=>s.replace(/(\d+)\.\d+/g,'$1');
 out.land.push(r(path(land)||''));out.grat.push(r(path(grat)||''));
 out.pins.push(C.map(([a,b])=>{const c=d3.geoDistance([a,b],[lon,18])<Math.PI/2-0.08;const q=p([a,b]);return [Math.round(q[0]),Math.round(q[1]),c?1:0]}))}
fs.writeFileSync('../1912e/geo.js','const GEO='+JSON.stringify(out)+';');
console.log(fs.statSync('../1912e/geo.js').size)
