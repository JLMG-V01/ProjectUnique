{
const D=window.WALLET,M=D.meta,$=i=>document.getElementById(i),Q=(s,r=document)=>[...r.querySelectorAll(s)];
const PN=D.patterns.length;
const X={en:{tab1:'Preview',tab2:'Parts and dimensions',tab3:'Order sheet',version:'Version',view:'View',show:'Show',front:'Front (clip)',back:'Back (initials)',side:'Side',onclip:'Pattern on clip',ti:'Titanium',cards:'Cards',band:'Band',explode:'Pull apart',push:'Push out the rear card',pattern:'Engraving pattern',play:'Play all',stop:'Stop',logo:'Logo in the clip',sizes:'Overall measurements',part:'Part',dims:'Labels',dimsz:'Dimensions',nums:'Numbered notes',eng:'Engraving',flip:'Turn over',drawing:'Drawing',drawhint:'Swipe sideways on a phone. All positions count from the plate centre.',
A:'Strap + slot',B:'Slot only',C:'Strap only',none:'No pattern',gn:'New',gd:'DNA',gb:'Molecules and benzene',gg:'Geometric',
k1:'Outer size',k2:'Thickness with 7 cards, band and clip',k3:'of that without clip and band',k4:'metal parts in aluminium',k5:'metal parts in titanium',
path:(b,f,c)=>`Groove 0.4 mm wide, 0.25 mm deep (0.15 mm on the clip). Cutter path about ${b} m on the back, ${f} m on the front${c?`, ${c} m on the clip`:''}.`,
rueck:'Back plate',rahmen:'Frame',vorder:'Front plate',spange:'Clip',stack:'Assembly',
choice:'Current selection',c1:'Version',c2:'Pattern',c3:'Logo',c4:'Pattern on clip',c5:'Material shown',yes:'yes',no:'no',al:'Aluminium',copy:'Copy selection as text',copied:'Copied',nocopy:'Copy failed, please select the table',
fith:'Fit calculator',fitp:'Measure the real spare parts with calipers and enter them here. The table shows what the slots and the frame would need. The 3D model and drawings stay at the assumed values.',f1:'Band thickness',f2:'Band width',f3:'Pin diameter',f4:'Pin length',f5:'Number of cards',
r1:'Frame thickness',r2:'Pin groove width',r3:'Pin groove depth',r4:'Pin groove length',r5:'Band cut-out length',r6:'Total thickness, slot only',r7:'Total thickness, with strap',now:'model',bad:'Please enter values in the allowed range.',
bom:'Parts list',mill:'mill',buy:'buy',open:'Open points before milling',files:'Files',
fl:'<p>Downloads work on the GitHub version of this page and in the unpacked folder.</p><ul><li><a href="files/JG-Wallet-CAD.zip">CAD files, all three versions, without engraving (STEP and STL)</a></li><li><a href="files/JG-Wallet-drawings-EN.pdf">Drawings in English (PDF)</a></li><li><a href="files/JG-Wallet-Zeichnungen-DE.pdf">Drawings in German (PDF)</a></li></ul><p>The engraved CAD files and tool paths follow once one design is chosen.</p>'},
de:{tab1:'Vorschau',tab2:'Teile und Maße',tab3:'Auftragsblatt',version:'Variante',view:'Ansicht',show:'Anzeigen',front:'Vorderseite (Spange)',back:'Rückseite (Initialen)',side:'Seite',onclip:'Muster auf Spange',ti:'Titan',cards:'Karten',band:'Band',explode:'Auseinanderziehen',push:'Hinterste Karte schieben',pattern:'Gravurmuster',play:'Alle abspielen',stop:'Stopp',logo:'Logo in der Spange',sizes:'Gesamtmaße',part:'Teil',dims:'Beschriftung',dimsz:'Maße',nums:'Nummerierte Hinweise',eng:'Gravur',flip:'Umdrehen',drawing:'Zeichnung',drawhint:'Am Handy seitlich wischen. Alle Lagen gelten ab Plattenmitte.',
A:'Lasche + Langloch',B:'Nur Langloch',C:'Nur Lasche',none:'Ohne Muster',gn:'Neu',gd:'DNA',gb:'Moleküle und Benzol',gg:'Geometrisch',
k1:'Außenmaß',k2:'Dicke mit 7 Karten, Band und Spange',k3:'davon ohne Spange und Band',k4:'Metallteile in Alu',k5:'Metallteile in Titan',
path:(b,f,c)=>`Nut 0,4 mm breit, 0,25 mm tief (auf der Spange 0,15 mm). Fräsweg ca. ${b} m auf der Rückseite, ${f} m auf der Vorderseite${c?`, ${c} m auf der Spange`:''}.`,
rueck:'Rückplatte',rahmen:'Rahmen',vorder:'Vorderplatte',spange:'Spange',stack:'Zusammenbau',
choice:'Aktuelle Auswahl',c1:'Variante',c2:'Muster',c3:'Logo',c4:'Muster auf Spange',c5:'Gezeigtes Material',yes:'ja',no:'nein',al:'Aluminium',copy:'Auswahl als Text kopieren',copied:'Kopiert',nocopy:'Kopieren ging nicht, bitte Tabelle markieren',
fith:'Passungsrechner',fitp:'Miss die echten Ersatzteile mit dem Messschieber und trag sie hier ein. Die Tabelle zeigt, was Nuten und Rahmen dann bräuchten. 3D-Modell und Zeichnungen bleiben auf den angenommenen Werten.',f1:'Banddicke',f2:'Bandbreite',f3:'Stiftdurchmesser',f4:'Stiftlänge',f5:'Anzahl Karten',
r1:'Rahmendicke',r2:'Breite der Stiftnut',r3:'Tiefe der Stiftnut',r4:'Länge der Stiftnut',r5:'Länge des Bandausschnitts',r6:'Gesamtdicke, nur Langloch',r7:'Gesamtdicke, mit Lasche',now:'Modell',bad:'Bitte Werte im erlaubten Bereich eingeben.',
bom:'Stückliste',mill:'fräsen',buy:'Kaufteil',open:'Offene Punkte vor dem Fräsen',files:'Dateien',
fl:'<p>Die Downloads funktionieren auf der GitHub-Version dieser Seite und im entpackten Ordner.</p><ul><li><a href="files/JG-Wallet-CAD.zip">CAD-Dateien aller drei Varianten, ohne Gravur (STEP und STL)</a></li><li><a href="files/JG-Wallet-Zeichnungen-DE.pdf">Zeichnungen auf Deutsch (PDF)</a></li><li><a href="files/JG-Wallet-drawings-EN.pdf">Zeichnungen auf Englisch (PDF)</a></li></ul><p>Gravierte CAD-Dateien und Fräsbahnen folgen, sobald ein Design feststeht.</p>'}};
const OPEN={en:['Band, pull strap and pins are assumed: band 29.5 × 0.8, pins Ø 1.2 × 45, strap 19 × 0.5 mm. Measure the real parts first.','Nothing has been built or strength-tested yet. Please check the model before milling.','The clip is only 0.6 mm thick in the middle. Engrave it no deeper than 0.15 mm, or leave it plain.','The thumb has to reach 3.8 mm down to the card. Try a 3D print first.','Aluminium prototype first, titanium grade 5 afterwards.','Titanium: thread milling instead of tapping, plenty of coolant, titanium chips can burn.','Fine patterns leave narrow lands between grooves. The chosen pattern will be cleaned up before tool paths are made.'],
de:['Band, Zuglasche und Stifte sind angenommen: Band 29,5 × 0,8, Stifte Ø 1,2 × 45, Lasche 19 × 0,5 mm. Erst die echten Teile messen.','Noch ist nichts gebaut oder auf Festigkeit geprüft. Bitte das Modell vor dem Fräsen kontrollieren.','Die Spange ist in der Mitte nur 0,6 mm dick. Höchstens 0,15 mm tief gravieren oder glatt lassen.','Der Daumen muss 3,8 mm tief bis zur Karte reichen. Erst als 3D-Druck testen.','Zuerst Alu-Prototyp, danach Titan Grade 5.','Titan: Gewinde fräsen statt bohren, viel Kühlung, Titanspäne können brennen.','Feine Muster lassen schmale Stege zwischen den Nuten. Das gewählte Muster wird vor den Fräsbahnen bereinigt.']};
const BOM=[[1,'rueck','56 × 88 × 1.2','mill'],[1,'rahmen','56 × 88 × 2.6','mill'],[1,'vorder','56 × 88 × 1.0','mill'],[1,'spange','46 × 37 × 1.2','mill'],[8,{en:'Countersunk screw M2 × 3, ISO 14581, head max. Ø 3.8',de:'Senkschraube M2 × 3, ISO 14581, Kopf max. Ø 3,8'},'A2','buy'],[1,{en:'Elastic band with 2 pins',de:'Gummiband mit 2 Stiften'},'29.5 × 0.8 / Ø 1.2 × 45','buy'],[1,{en:'Pull strap with 2 pins',de:'Zuglasche mit 2 Stiften'},'19 × 0.5 / Ø 1.2 × 27.6','buy','strap']];
// ---------- state
const S={tab:'preview',v:'A',p:17,l:2,c:1,ti:0,part:'rueck',lang:(navigator.language||'').startsWith('de')?'de':'en',cards:1,band:1,dim:1,num:1,eng:0};
try{const s=localStorage.jgLang;if(s==='de'||s==='en')S.lang=s}catch(e){}
{const h=location.hash.slice(1).match(/^(preview|parts|order)-([abc])-p(\d+)-l(\d+)-c([01])-m([01])$/);if(h){S.tab=h[1];S.v=h[2].toUpperCase();S.p=Math.min(PN,+h[3]);S.l=Math.min(D.logos.length,Math.max(1,+h[4]));S.c=+h[5];S.ti=+h[6]}else if(/^#(parts|order)$/.test(location.hash))S.tab=location.hash.slice(1)}
const t=k=>X[S.lang][k],num=(n,d)=>{const s=d==null?String(n):n.toFixed(d);return S.lang==='de'?s.replace(/(\d)\.(?=\d)/g,'$1,'):s};
const pname=()=>S.p?D.patterns[S.p-1][S.lang]:t('none');
// ---------- part dimensions: [ax,ay,bx,by,offx,offy,text] in the plate plane, z from T
const ZF={rueck:()=>0,rahmen:()=>1.2,vorder:()=>M[S.v].zK-.2,spange:()=>M[S.v].zK+1.2};
const TH={rueck:()=>[0,1.2],rahmen:()=>[1.2,3.8],vorder:()=>[M[S.v].zK-1.2,M[S.v].zK-.2],spange:()=>[M[S.v].zK,M[S.v].zK+1.2]};
const slot=()=>({A:[-17.5,29],B:[-26,29],C:null})[S.v],strap=()=>S.v!=='B';
const DIM={
rueck:()=>[[-28,-44,28,-44,0,-9,'56'],[28,-44,28,44,14,0,'88'],[-22.5,38.5,22.5,38.5,0,12,'45'],[-22.5,-19.5,-22.5,19.5,-11,0,'39'],[-22.5,-38.5,-22.5,38.5,-18,0,'77'],[-10,38,10,38,0,-3,'20'],[10,38,10,44,3,0,'6'],...(slot()?[[-10,5,10,5,0,0,'20'],[10,slot()[0],10,slot()[1],4,0,String(slot()[1]-slot()[0])]]:[]),[13,-44,13,-37.2,3,0,'6.8']],
rahmen:()=>[[-28,-44,28,-44,0,-9,'56'],[28,-44,28,44,14,0,'88'],[-11,8,11,8,0,0,'22'],[-11,-39.5,-11,31,5,0,'70.5'],[28,-15.5,28,15.5,4,0,'31'],[-15.7,22.75,15.7,22.75,0,2.5,'31.4'],[-18.6,22.75,18.6,22.75,0,27,'37.2'],[-18.6,-22.75,-18.6,22.75,-15,0,'45.5'],[-22.5,38.5,22.5,38.5,0,16,'45'],...(strap()?[[-14,-36.3,14,-36.3,0,-13,'28']]:[])],
vorder:()=>[[-28,-44,28,-44,0,-9,'56'],[28,-44,28,44,14,0,'88'],[-27,0,27,0,0,0,'54'],[27,-15.5,27,15.5,5,0,'31'],[-10,38,10,38,0,-3,'20'],[10,38,10,44,3,0,'6']],
spange:()=>[[-23,-18.5,23,-18.5,0,-9,'46'],[23,-18.5,23,18.5,9,0,'37'],[-16.5,15.5,16.5,15.5,0,7,'33'],[-20,15.5,20,15.5,0,12,'40'],[-23,-15.5,-23,15.5,-5,0,'31'],[16.5,-15.5,20,-15.5,0,-7,'3.5']]};
const F={
rueck:()=>[[22.5,19.5,{en:'8 × Ø 2.2 through, countersink 90° to Ø 4.0 for M2',de:'8 × Ø 2,2 durchgehend, Senkung 90° auf Ø 4,0 für M2'}],[-6,38,{en:'Grip notch 20 × 6, 2 × R 2',de:'Griffmulde 20 × 6, 2 × R 2'}],...(slot()?[[-10,-4,{en:'Thumb slot, ends R 10, outer chamfer 0.8 × 45°, deburr inside',de:'Langloch, Enden R 10, außen Fase 0,8 × 45°, innen entgraten'}]]:[]),[-14.5,-37.2,{en:'Initials Poppins Medium, size 5 (capitals about 3.5 high), 0.25 deep',de:'Initialen Poppins Medium, Größe 5 (Großbuchstaben ca. 3,5 hoch), 0,25 tief'}],[-26.8,-42.8,{en:'Corners 4 × R 4, outer edge chamfer 0.4',de:'Ecken 4 × R 4, Außenkante Fase 0,4'}]],
rahmen:()=>[[22.5,-38.5,{en:'8 × M2 through, tap drill Ø 1.6, same positions as the back plate',de:'8 × M2 durchgehend, Kernloch Ø 1,6, Lage wie Rückplatte'}],[22,30,{en:'4 × pocket 6.8 × 10.5, 1.8 deep, R 1.5, centre x ±22 / y ±29.75',de:'4 × Tasche 6,8 × 10,5, 1,8 tief, R 1,5, Mitte x ±22 / y ±29,75'}],[18.6,-19,{en:'4 × pin groove 45.5 × 1.4, 1.9 deep, ends R 0.7',de:'4 × Stiftnut 45,5 × 1,4, 1,9 tief, Enden R 0,7'}],[-14,-6,{en:'2 × band cut-out 31 long, through, inner corners R 1, rail to window 3 mm',de:'2 × Bandausschnitt 31 lang, durchgehend, Innenecken R 1, Steg zum Fenster 3 mm'}],[-11,24,{en:'Window 22 × 70.5 through, R 2, y −39.5 to 31',de:'Fenster 22 × 70,5 durchgehend, R 2, y −39,5 bis 31'}],...(strap()?[[12.8,-28.1,{en:'7 × notch 28 × 1.4, 1.9 deep, pitch 2.72 from y −36.3',de:'7 × Kerbe 28 × 1,4, 1,9 tief, Teilung 2,72 ab y −36,3'}],[0,-41.7,{en:'Strap channel 20 × 5, 0.7 deep, on the opposite side (card side)',de:'Laschenkanal 20 × 5, 0,7 tief, auf der Gegenseite (Kartenseite)'}]]:[])],
vorder:()=>[[27,9,{en:'2 × band recess 31 long × 1.0 deep',de:'2 × Bandaussparung 31 lang × 1,0 tief'}],[-6,38,{en:'Grip notch 20 × 6, 2 × R 2',de:'Griffmulde 20 × 6, 2 × R 2'}],[-26.8,-42.8,{en:'Corners 4 × R 4, outer edge chamfer 0.3',de:'Ecken 4 × R 4, Außenkante Fase 0,3'}],[14,-28,{en:'Pattern may run under the band and the clip',de:'Muster darf unter Band und Spange durchlaufen'}]],
spange:()=>[[18.2,9,{en:'2 × slot 3.5 × 31 through, R 1',de:'2 × Schlitz 3,5 × 31 durchgehend, R 1'}],[-21.5,-8,{en:'2 × bar 3 wide, lowered by 0.4 (0.8 left) over 31 mm',de:'2 × Steg 3 breit, um 0,4 abgesenkt (Rest 0,8) auf 31 mm'}],[10,-13.5,{en:'Underside relief 40 × 31, 0.6 deep, R 1 (0.6 left)',de:'Relief auf der Unterseite 40 × 31, 0,6 tief, R 1 (Rest 0,6)'}],[-5,0,{en:'Logo cut through, cutter Ø 1.0',de:'Logo durchgefräst, Fräser Ø 1,0'}],[-22,17.5,{en:'Corners 4 × R 3, outer edge chamfer 0.3',de:'Ecken 4 × R 3, Außenkante Fase 0,3'}]]};
// ---------- 3D
const W=$('v'),rn=new THREE.WebGLRenderer({antialias:true,alpha:true});rn.setPixelRatio(Math.min(devicePixelRatio,2));rn.outputEncoding=THREE.sRGBEncoding;rn.toneMapping=THREE.ACESFilmicToneMapping;rn.toneMappingExposure=1.15;W.prepend(rn.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(28,1,1,2000),oc=new THREE.OrbitControls(cam,rn.domElement);oc.enablePan=false;oc.minDistance=50;oc.maxDistance=700;
{const e=new THREE.Scene();e.background=new THREE.Color(0x0b0b0c);const add=(x,y,z,w,h,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c,c,c),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
for(const s of[1,-1]){add(-3*s,8,8*s,9,5,2.6);add(-9*s,0,6*s,3,12,2.2);add(9*s,1,4*s,2.5,12,1.8);add(3*s,-6,9*s,14,6,.55);add(0,1,12*s,26,9,.42)}
sc.environment=new THREE.PMREMGenerator(rn).fromScene(e,.03).texture}
const L1=new THREE.DirectionalLight(0xffffff,1.1);L1.position.set(-60,120,160);sc.add(L1);const L2=L1.clone();L2.position.set(60,120,-160);sc.add(L2);
const C=h=>new THREE.Color(h).convertSRGBToLinear(),std=o=>new THREE.MeshStandardMaterial(o);
const metal=std({color:C(0xd3d6da),metalness:1,roughness:.34}),steel=std({color:C(0xe4e4e4),metalness:1,roughness:.2}),cloth=std({color:C(0x17171a),roughness:.92}),strapM=std({color:C(0x242226),roughness:.8}),dark=std({color:C(0x2a2624),roughness:.8});
const hue=[0x2f4858,0x8f2a20,0xd9b26a,0x3d3b38,0x5b7f77,0xb9b4aa,0x22405e];
// engraving = canvas texture, 22 px per mm, used for colour and relief
const PX=22,tex=()=>{const c=document.createElement('canvas');c.width=56*PX;c.height=88*PX;const x=new THREE.CanvasTexture(c);x.anisotropy=8;x.encoding=THREE.sRGBEncoding;const b=new THREE.CanvasTexture(c);b.anisotropy=4;const m=metal.clone();m.map=x;m.bumpMap=b;m.bumpScale=.35;return{c,x,b,m}};
const TX={rueck:tex(),vorder:tex(),clip:tex()};
const poly=s=>s?s.split(';').map(l=>l.split(' ').map(Number)):[];
function paint(T,str,hull,on){const g=T.c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.fillStyle='#fff';g.fillRect(0,0,T.c.width,T.c.height);if(on&&str){g.setTransform(PX,0,0,-PX,28*PX,44*PX);g.lineCap=g.lineJoin='round';const P=poly(str);for(const[w,c]of[[.52,'#a9a9ab'],[.36,'#4d4d50']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();for(const l of P){g.moveTo(l[0],l[1]);for(let i=2;i<l.length;i+=2)g.lineTo(l[i],l[i+1])}g.stroke()}
if(hull){g.scale(1,-1);g.fillStyle='#fff';g.fill(new Path2D(hull))}}T.x.needsUpdate=T.b.needsUpdate=true}
function engrave(){const p=S.p?D.patterns[S.p-1].L:null,on=!!p&&(S.tab==='preview'||S.eng);paint(TX.rueck,p&&p[S.v],0,on);paint(TX.vorder,p&&p.F,0,on);paint(TX.clip,p&&p.F,D.logos[S.l-1].h,on&&S.c)}
const root=new THREE.Group(),ann=new THREE.Group();sc.add(root,ann);let ready=false,to=null;
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
function geo(r){const q=new Int16Array(b64(r.p)),f=new Float32Array(q.length),n=q.length/3,uv=new Float32Array(n*2);for(let i=0;i<q.length;i++)f[i]=q[i]/500;
const face=r.n==='rueck'?-1:1,pl=r.n==='rueck'||r.n==='vorder'||r.n.startsWith('clip');let zo=face<0?1e9:-1e9;for(let i=2;i<f.length;i+=3)zo=face<0?Math.min(zo,f[i]):Math.max(zo,f[i]);
for(let i=0;i<n;i++){uv[2*i]=(f[3*i]*face+28)/56;uv[2*i+1]=(f[3*i+1]+44)/88}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(f,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));const I=new Uint32Array(b64(r.i));
if(pl){const a=[],b=[];for(let i=0;i<I.length;i+=3){const o=[0,1,2].every(k=>Math.abs(f[3*I[i+k]+2]-zo)<.01);(o?a:b).push(I[i],I[i+1],I[i+2])}g.setIndex(new THREE.BufferAttribute(new Uint32Array(a.concat(b)),1));g.addGroup(0,a.length,0);g.addGroup(a.length,b.length,1)}else g.setIndex(new THREE.BufferAttribute(I,1));
g.computeVertexNormals();return{g,pl}}
const OFF={screws:-34,rueck:-22,ink:-22,rahmen:-8,pins:-8,spins:-8,strap:8,tab:8,cards:8,vorder:24,band:36,clip:48};
function place(){const parts=S.tab==='parts'&&S.part!=='stack',x=parts?0:+$('ex').value/100*(S.tab==='preview'),mm=S.tab==='preview'&&S.v!=='C'?+$('pu').value/100*30:0;
for(const m of root.children){const u=m.userData,k=u.k;let on=u.v===S.v||(k==='clip'&&u.n==='clip'+S.l);if(parts)on=on&&(k===(S.part==='spange'?'clip':S.part)||(k==='ink'&&S.part==='rueck'));else if(S.tab==='preview'){if(k==='cards')on=on&&S.cards;if(k==='band'||k==='strap'||k==='tab')on=on&&S.band}
m.visible=!!on;m.position.z=OFF[k]*x*1.15+(k==='clip'?M[S.v].zK-M.B.zK:0);m.position.y=u.last?mm:0}}
const labs=[];
function annotate(){while(ann.children.length)ann.remove(ann.children[0]).geometry;labs.length=0;$('lab').textContent='';if(S.tab!=='parts'||!ready)return;
const seg=[],lab=(p,s,c)=>{const e=document.createElement('span');e.textContent=s;if(c)e.className=c;$('lab').append(e);labs.push([new THREE.Vector3(...p),e])},line=(a,b)=>seg.push(...a,...b);
if(S.part==='stack'){const z=M[S.v],st=[[0,1.2,'1.2'],[1.2,3.8,'2.6'],[3.8,z.zK-1.2,(z.zK-5).toFixed(2)],[z.zK-1.2,z.zK-.2,'1.0'],[z.zK-.2,z.max,'1.8']];if(S.dim){st.forEach(([a,b,s],i)=>{const y=-49-(i%2)*5,c=(a+b)/2;line([28,-44,a],[28,-47,a]);line([28,-44,b],[28,-47,b]);line([28,-46,a],[28,-46,b]);line([28,-46,c],[28,y+1.4,c]);lab([28,y,c],num(s))});line([28,-44,0],[28,-60,0]);line([28,-47,z.max],[28,-60,z.max]);line([28,-59,0],[28,-59,z.max]);lab([28,-61.5,z.max/2],num(z.max,1))}}
else{const s=S.part==='rueck'||S.part==='rahmen'?-1:1,z=ZF[S.part]()+s*.15;
if(S.dim){for(const[ax,ay,bx,by,ox,oy,tx]of DIM[S.part]()){const A=[s*ax,ay,z],B=[s*bx,by,z],a=[s*(ax+ox),ay+oy,z],b=[s*(bx+ox),by+oy,z];line(a,b);if(ox||oy){line(A,a);line(B,b)}const h=ax===bx,d=.9;for(const q of[a,b])line(h?[q[0]-d,q[1],z]:[q[0],q[1]-d,z],h?[q[0]+d,q[1],z]:[q[0],q[1]+d,z]);lab([(a[0]+b[0])/2,(a[1]+b[1])/2,z],num(tx))}
const[u,v]=TH[S.part](),e=S.part==='spange'?[23,18.5]:[28,44];line([-e[0]*s,e[1]-6,u],[-e[0]*s-7*s,e[1]-6,u]);line([-e[0]*s,e[1]-6,v],[-e[0]*s-7*s,e[1]-6,v]);line([-e[0]*s-6*s,e[1]-6,u],[-e[0]*s-6*s,e[1]-6,v]);lab([-e[0]*s-10*s,e[1]-6,(u+v)/2],'t '+num((v-u).toFixed(1)))}
if(S.num)F[S.part]().forEach(([x,y],i)=>lab([s*x,y,z],String(i+1),'n'))}
if(seg.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(seg,3));const c=new THREE.Color(getComputedStyle($('t-order')).color);ann.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:C(0x8f2a20),toneMapped:false,depthTest:false})))}}
const V3=new THREE.Vector3(),DIR={front:[-55,35,200],back:[55,35,-200],side:[-190,55,85],pf:[0,0,215],pb:[0,0,-215],st:[90,-12,8]};
const sa=new THREE.Spherical(),sb=new THREE.Spherical();function view(k,z=1){oc.target.set(...(k==='st'?[28,-44,6]:[0,2,6]));const r=W.clientWidth/W.clientHeight||1,f=Math.max(1,(S.tab==='parts'?1.02:.8)/r)*1.1*z;to=new THREE.Vector3(...DIR[k]).multiplyScalar(k==='st'?Math.max(1.35,1.2/r):f).add(oc.target);if(!ready||matchMedia('(prefers-reduced-motion:reduce)').matches){cam.position.copy(to);to=null}draw()}
let fr=0;function draw(){if(!fr)fr=requestAnimationFrame(()=>{fr=0;if(S.tab==='order')return;if(to){sa.setFromVector3(cam.position.sub(oc.target));sb.setFromVector3(V3.copy(to).sub(oc.target));let d=sb.theta-sa.theta;d-=Math.PI*2*Math.round(d/(Math.PI*2));const e=.16;sa.theta+=d*e;sa.phi+=(sb.phi-sa.phi)*e;sa.radius+=(sb.radius-sa.radius)*e;if(Math.abs(d)<.004&&Math.abs(sb.phi-sa.phi)<.004&&Math.abs(sb.radius-sa.radius)<.5){sa.copy(sb);to=null}else draw();cam.position.setFromSpherical(sa).add(oc.target)}oc.update();rn.render(sc,cam);
const w=W.clientWidth,h=W.clientHeight;for(const[p,e]of labs){V3.copy(p).project(cam);e.style.transform=`translate(${((V3.x+1)*w/2).toFixed(1)}px,${((1-V3.y)*h/2).toFixed(1)}px) translate(-50%,-50%)`}})}
oc.addEventListener('change',draw);oc.addEventListener('start',()=>to=null);oc.target.set(0,2,6);
const rs=new ResizeObserver(()=>{const w=W.clientWidth,h=W.clientHeight;if(!w||!h)return;rn.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();draw()});rs.observe(W);
const partView=()=>S.part==='stack'?view('st',.8):view(S.part==='rueck'||S.part==='rahmen'?'pb':'pf',S.part==='spange'?.62:1.12);
// ---------- ui
const press=(b,v)=>b.setAttribute('aria-pressed',!!v);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const thumb=p=>`<svg viewBox="-29 -45 58 90" aria-hidden="true"><rect x="-28" y="-44" width="56" height="88" rx="4"/><path transform="scale(1,-1)" d="${poly(p.L.F).map(l=>{let d='M'+l[0]+' '+l[1];for(let i=2;i<l.length;i+=2)d+='L'+l[i]+' '+l[i+1];return d}).join('')}"/></svg>`;
$('pat').innerHTML=['n','d','b','g'].map(g=>`<h3 data-t="g${g}"></h3><div class="gr pa">${D.patterns.map((p,i)=>p.g===g?`<button data-p="${i+1}">${thumb(p)}<span></span></button>`:'').join('')}${g==='g'?'<button data-p="0"><svg viewBox="-29 -45 58 90" aria-hidden="true"><rect x="-28" y="-44" width="56" height="88" rx="4"/></svg><span></span></button>':''}</div>`).join('');
$('logo').innerHTML=D.logos.map((l,i)=>`<button data-l="${i+1}"><svg viewBox="-14 -14 28 28" aria-hidden="true"><path fill-rule="evenodd" d="${l.d}"/></svg><span></span></button>`).join('');
for(const i of['var','var2'])$(i).innerHTML=['A','B','C'].map(v=>`<button data-var="${v}" data-t="${v}"></button>`).join('');
$('part').innerHTML=['rueck','rahmen','vorder','spange','stack'].map(p=>`<button data-part="${p}" data-t="${p}"></button>`).join('');
const DRAW={rueck:()=>({A:2,B:3,C:4})[S.v],rahmen:()=>S.v==='B'?6:5,vorder:()=>7,spange:()=>8,stack:()=>1};
function fit(){const g=i=>parseFloat($(i).value.replace(',','.')),[tb,w,d,l,n]=['f-t','f-w','f-d','f-l','f-n'].map(g),ok=[tb,w,d,l,n].every(v=>v>0)&&tb<=2&&d<=3&&w<=40&&l<=50&&n<=12;
if(!ok){$('fit').innerHTML=`<tr><td>${t('bad')}</td></tr>`;return}
const fr=Math.max(2,d+2*tb-.2),gr=d+.7,tot=1.2+fr+n*.76+1+2*tb+.2,R=[['r1',fr,2.6],['r2',d+.2,1.4],['r3',gr,1.9],['r4',l+.5,45.5],['r5',w+1.5,31],['r6',tot,11.92],['r7',tot+.5,12.42]];
$('fit').innerHTML=R.map(([k,v,m])=>`<tr><td>${t(k)}</td><td>${num(v,k[1]>5?1:2)} mm</td><td style="color:var(--mut)">${t('now')} ${num(m,k[1]>5?1:2)}</td></tr>`).join('')}
const sel=()=>[[t('c1'),`${S.v}: ${t(S.v)}`],[t('c2'),pname()],[t('c3'),D.logos[S.l-1][S.lang]],[t('c4'),S.c&&S.p?t('yes'):t('no')],[t('c5'),S.ti?t('ti'):t('al')]];
function sync(eng=true){document.documentElement.lang=S.lang;for(const e of Q('[data-t]'))e.textContent=t(e.dataset.t);if(tm)$('au').textContent=t('stop');
press($('g-en'),S.lang==='en');press($('g-de'),S.lang==='de');for(const k of['preview','parts','order']){$('t-'+k).setAttribute('aria-selected',S.tab===k);$('s-'+k).hidden=S.tab!==k}W.style.display=S.tab==='order'?'none':'';
for(const b of Q('[data-var]'))press(b,b.dataset.var===S.v);for(const b of Q('[data-part]'))press(b,b.dataset.part===S.part);
for(const b of Q('[data-p]')){const i=+b.dataset.p;press(b,i===S.p);b.lastChild.textContent=i?D.patterns[i-1][S.lang]:t('none')}for(const b of Q('[data-l]')){press(b,+b.dataset.l===S.l);b.lastChild.textContent=D.logos[b.dataset.l-1][S.lang]}
press($('o-clip'),S.c);press($('o-ti'),S.ti);press($('o-cards'),S.cards);press($('o-band'),S.band);press($('o-dim'),S.dim);press($('o-num'),S.num);press($('o-eng'),S.eng);$('pl').style.visibility=S.v==='C'?'hidden':'';
const p=S.p&&D.patterns[S.p-1],m=M[S.v];$('np').textContent=pname();$('pd').textContent=p?p['t'+S.lang]+' '+t('path')(num(p.m[S.v],1),num(p.m.F,1),S.c?num(p.m.K,1):0):'';
$('key').innerHTML=[['56 × 88 mm','k1'],[num(m.max,1)+' mm','k2'],[num(m.zK-.2,1)+' mm','k3'],[m.alu+' g','k4'],[m.ti+' g','k5']].map(([a,k])=>`<div><b>${a}</b>${t(k)}</div>`).join('');
$('feat').innerHTML=S.part==='stack'?'':F[S.part]().map((f,i)=>`<div><dt>${i+1}</dt><dd>${f[2][S.lang]}</dd></div>`).join('');$('ptxt').textContent=S.part==='stack'?(S.lang==='de'?'Schichten von der Rückplatte zur Spange, mit 7 Karten.':'Layers from the back plate to the clip, with 7 cards.'):'';
$('dimg').src=`drawings/${S.lang}-${DRAW[S.part]()}.png`;$('dimg').alt=t('drawing')+': '+t(S.part);
$('pick').innerHTML=sel().map(([a,b])=>`<tr><td>${a}</td><td>${esc(b)}</td></tr>`).join('');
$('bom').innerHTML=BOM.filter(b=>!b[4]||strap()).map(b=>`<tr><td>${b[0]} ×</td><td>${typeof b[1]==='string'?t(b[1]):b[1][S.lang]}</td><td>${num(b[2])}</td><td>${t(b[3])}</td></tr>`).join('');
$('open').innerHTML=OPEN[S.lang].map(x=>`<li>${x}</li>`).join('');$('files').innerHTML=t('fl');fit();
metal.color.copy(C(S.ti?0x9d958c:0xd3d6da));metal.roughness=S.ti?.42:.34;for(const k in TX){TX[k].m.color.copy(metal.color);TX[k].m.roughness=metal.roughness}
if(eng)engrave();place();annotate();draw();try{history.replaceState(null,'','#'+[S.tab,S.v.toLowerCase(),'p'+S.p,'l'+S.l,'c'+S.c,'m'+S.ti].join('-'))}catch(e){}}
let tm=0;const halt=()=>{clearInterval(tm);tm=0;$('au').textContent=t('play')},step=d=>{S.p=(S.p+d+PN+1)%(PN+1);sync()};
$('pp').onclick=()=>{halt();step(-1)};$('pn').onclick=()=>{halt();step(1)};$('au').onclick=()=>{if(tm)return halt();step(1);tm=setInterval(()=>step(1),2400);$('au').textContent=t('stop')};
for(const l of['en','de'])$('g-'+l).onclick=()=>{S.lang=l;try{localStorage.jgLang=l}catch(e){}sync(false)};
for(const k of['preview','parts','order'])$('t-'+k).onclick=()=>{halt();S.tab=k;sync();scrollTo(0,0);if(k==='preview')view('front');if(k==='parts')partView()};
const hs=new ResizeObserver(()=>{Q('.top')[0].style.top=-Q('.in')[0].offsetHeight+'px'});hs.observe(Q('.in')[0]);
for(const b of Q('[data-var]'))b.onclick=()=>{S.v=b.dataset.var;sync()};for(const b of Q('[data-p]'))b.onclick=()=>{halt();S.p=+b.dataset.p;sync()};for(const b of Q('[data-l]'))b.onclick=()=>{S.l=+b.dataset.l;sync()};
for(const b of Q('[data-part]'))b.onclick=()=>{S.part=b.dataset.part;sync(false);partView()};
for(const[i,k]of[['o-clip','c'],['o-ti','ti'],['o-cards','cards'],['o-band','band'],['o-dim','dim'],['o-num','num'],['o-eng','eng']])$(i).onclick=()=>{S[k]=S[k]?0:1;sync()};
for(const b of $('view').children)b.onclick=()=>view(b.dataset.v);
$('flip').onclick=()=>{to=cam.position.clone().sub(oc.target).multiply(new THREE.Vector3(-1,1,-1)).add(oc.target);draw()};
$('ex').oninput=$('pu').oninput=()=>{place();draw()};
{let F0={};try{F0=JSON.parse(localStorage.jgFit||'{}')}catch(e){}for(const i of['f-t','f-w','f-d','f-l','f-n']){if(F0[i])$(i).value=F0[i];$(i).oninput=()=>{F0[i]=$(i).value;try{localStorage.jgFit=JSON.stringify(F0)}catch(e){}fit()}}}
$('copy').onclick=()=>{navigator.clipboard.writeText('JG Wallet\n'+sel().map(x=>x.join(': ')).join('\n')).then(()=>$('copy').textContent=t('copied'),()=>$('copy').textContent=t('nocopy'))};
sync();S.tab==='parts'?partView():view('front');
setTimeout(()=>{for(const r of D.meshes){const{g,pl}=geo(r);
if(r.n==='cards'){const n=g.index.count/7;for(let i=0;i<7;i++){const c=g.clone();c.setDrawRange(i*n,n);const m=new THREE.Mesh(c,std({color:C(hue[i]),roughness:.5}));m.userData={v:r.v,n:'cards',k:'cards',last:i===0};root.add(m)}continue}
const k=r.n.startsWith('clip')?'clip':r.n,m=new THREE.Mesh(g,pl?[TX[k].m,metal]:({band:cloth,strap:strapM,tab:steel,pins:steel,spins:steel,screws:steel,ink:dark}[k]||metal));m.userData={v:r.v,n:r.n,k};root.add(m)}
D.meshes=null;$('msg').remove();ready=true;sync()},30);
}
