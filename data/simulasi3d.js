// Simulasi 3D tata bangunan (layer Peraturan Zonasi). Memerlukan data/three.min.js.
// akar: elemen tempat gambar dan pengatur; INT dan SIM: tabel WebGIS; saat(zona, luas): dipanggil tiap ada perubahan
(()=>{const ISI=`<div class="t3" data-i="tempat"><div class="view" data-i="view"><p class="muat" data-i="muat">Menyiapkan pemandangan 3D…</p><div class="tan" data-i="tt" hidden></div><div class="tan" data-i="tb" hidden></div><div class="tan kl" data-i="tl" hidden></div>
<div class="kam" data-i="kam"><button data-k="udara" aria-pressed="true">Dari udara</button><button data-k="mata" aria-pressed="false">Dari jalan</button><button data-k="atas" aria-pressed="false">Tampak atas</button><button data-i="mr" aria-pressed="false">Penggaris</button></div><div class="kam ps" data-i="ps" hidden><button data-t="sungai" aria-pressed="true">Tepi sungai</button><button data-t="pantai" aria-pressed="false">Tepi pantai</button></div><button class="bsr" data-i="bsr">Perbesar</button></div></div>
<div class="atur" data-i="atur"><label for="s3luas"><span data-i="ll">Luas lahan</span><output data-i="oL"></output></label><input type="range" id="s3luas" data-i="luas"><label for="s3kdb">KDB rencana<output data-i="oB"></output></label><input type="range" id="s3kdb" data-i="kdb"><label for="s3lantai">Jumlah lantai<output data-i="oN"></output></label><input type="range" id="s3lantai" data-i="lantai" min="1" max="8" step="1">
<div class="cek"><input type="checkbox" id="s3t4" data-i="t4"><label for="s3t4">Kode T4: KDB dikurangi, KDH ditambah</label></div><div class="cek" data-i="bnb"><input type="checkbox" id="s3bn" data-i="bn"><label for="s3bn">Bonus zoning K-1: tambah 1 lantai</label></div></div>
<label for="s3jam">Jam (arah bayangan)<output data-i="oJ"></output></label><input type="range" id="s3jam" data-i="jam" min="6.5" max="17.5" step="0.25" value="9">
<div class="putus" data-i="putus" aria-live="polite"></div><div class="mrk" data-i="mrk" hidden><div class="putus" data-i="mrh" aria-live="polite"></div><table><thead><tr><th>Jarak ke batas lahan</th><th>Terukur</th></tr></thead><tbody data-i="mrt"></tbody></table><p class="m" data-i="mrr"></p></div>
<div data-i="bagi"><div class="btg" data-i="btg"></div><div class="ktb" data-i="ktb"></div></div>
<table data-i="tab"><thead><tr><th>Aturan</th><th>Batas</th><th>Rencana</th></tr></thead><tbody data-i="isi"></tbody></table><table data-i="jt" hidden><thead><tr><th data-i="jk"></th><th>Ukuran</th></tr></thead><tbody data-i="ji"></tbody></table><p class="m" data-i="jn" style="margin:0;font-size:12px" hidden>Lebar minimum menurut PP 34/2006. Kelas jalan di gambar adalah contoh untuk zona ini, lebar di lapangan bisa berbeda.</p><button class="b2" data-i="maks">Kembalikan ke batas maksimum</button>`,GAYA=`.sim3{display:flex;flex-direction:column;gap:5px;font-size:13px}.sim3 [hidden]{display:none!important}.sim3>label,.sim3 .atur>label{display:flex;justify-content:space-between;gap:8px;font-weight:700}.sim3 output{color:var(--teal);font-variant-numeric:tabular-nums}
.sim3 input[type=range]{width:100%;height:24px;margin:0;accent-color:var(--teal);display:block}.sim3 .cek{display:flex;gap:8px;align-items:center;min-height:28px}
.t3{height:270px}.view{position:relative;width:100%;height:100%;background:#A9C9DE;overflow:hidden;border-radius:8px;font-size:13px}.view canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab}.view canvas:active{cursor:grabbing}.view [hidden]{display:none!important}
.view .muat{position:absolute;inset:0;display:grid;place-items:center;padding:16px;text-align:center;font-weight:700}.view .kam{position:absolute;left:6px;bottom:6px;display:flex;gap:4px;flex-wrap:wrap}.view .kam button,.view .bsr{min-height:32px;padding:0 9px;border:0;border-radius:7px;background:#FFFFFFEB;color:var(--ink);font-weight:700;font-size:12px}.view .kam button[aria-pressed=true]{background:var(--ink);color:#fff}.view .bsr{position:absolute;right:6px;top:6px;background:var(--teal);color:#fff}
.view .tan{position:absolute;left:0;top:0;padding:2px 7px;border-radius:5px;background:#10263BE0;color:#fff;font-size:12px;font-weight:700;white-space:nowrap;pointer-events:none}.view .kam.ps{bottom:auto;top:6px}#layar3 .kam.ps{top:10px;left:10px}.view .cat{background:#FFFFFFF0;color:#10263B;box-shadow:0 1px 3px #0005;transform-origin:0 0}.view .tan.kl{background:#FFC21A;color:#10263B}.view .tan.m{background:#C22A22}
.t3.kosong{height:auto;padding:10px;border:1px dashed #7F98A5;border-radius:8px;text-align:center;color:var(--mut)}.t3.kosong::before{content:"Gambar 3D sedang tampil besar di area peta."}
#layar3{position:absolute;inset:0;z-index:1100}#layar3 .view{border-radius:0;font-size:14px}#layar3 .kam button,#layar3 .bsr{min-height:40px;padding:0 14px;font-size:13px}
@media(max-width:640px){#layar3{position:fixed;z-index:1900}}
.sim3 .putus{padding:8px 11px;border-radius:8px;background:#E2F2E6;color:#1F6B3A;line-height:1.35}.sim3 .putus b{display:block;font-size:15px}.sim3 .putus.x{background:#FCE6E4;color:#A51D1D}
.sim3 .mrk{border:1px solid var(--line);border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;gap:5px}.sim3 .mrk label{display:flex;justify-content:space-between;font-weight:700}.sim3 .mrk p{margin:0;font-size:12px}.view .tan.pg{background:#fff;color:#10263B;border:2px solid #10263B;font-variant-numeric:tabular-nums}.view .tan.jb{background:#fff;color:#10263B}.view .tan.jr{background:#FF9A3C;color:#10263B}.view .tan.jw{background:#7A2FB0}.view .tan.ja{background:#10263BE0}.view .tan.gs{background:#0B5C8A}.view .tan.gs.m{background:#C22A22}
.sim3 .btg{display:flex;height:14px;border-radius:4px;overflow:hidden}.sim3 .ktb{display:flex;flex-wrap:wrap;gap:1px 12px;font-size:12px;margin-top:3px}.sim3 .ktb span::before{content:"";display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px;background:var(--c)}
.sim3 table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.sim3 th{font-weight:500;color:var(--mut);text-align:right;padding:3px 0}.sim3 th:first-child,.sim3 td:first-child{text-align:left}.sim3 td{text-align:right;padding:3px 0;border-top:1px solid var(--line)}.sim3 td:first-child{font-weight:700}.sim3 td small{display:block;font-weight:400;font-size:12px;color:var(--mut)}.sim3 td.x{color:#A51D1D;font-weight:800}`;
window.buatSim3D=(akar,INT,SIM,saat)=>{
if(!document.getElementById('gaya3d'))document.head.append(Object.assign(document.createElement('style'),{id:'gaya3d',textContent:GAYA}));akar.classList.add('sim3');akar.innerHTML=ISI;
// kode, nama, [KDB %, KLB, KDH %, tinggi m] (null: tidak diatur), pemandangan, gaya bangunan, [luas min, maks, awal]
const Z=[
['BA','Badan Air',null,'air'],
['LG','Lindung Gambut',[5,.05,90,6],'hutan','pondok',[1000,50000,20000]],
['PS','Perlindungan Setempat',[3,.03,95,5],'sungai','pondok',[500,20000,5000]],
['RTH-3','Taman Kecamatan',[10,.1,80,8],'taman','pendopo',[1000,30000,10000]],
['RTH-4','Taman Kelurahan',[10,.1,70,8],'taman','pendopo',[500,15000,5000]],
['RTH-7','Pemakaman',[5,.05,70,6],'makam','pondok',[1000,30000,10000]],
['RTH-8','Jalur Hijau',[5,.05,70,6],'taman','pondok',[500,15000,3000]],
['TP','Taman Pesisir',[5,.05,90,6],'pantai','pondok',[1000,50000,10000]],
['EM','Ekosistem Mangrove',[5,.05,90,6],'bakau','pondok',[1000,50000,20000]],
['BJ','Badan Jalan',null,'jalan'],
['KR','Perkebunan Rakyat',[20,.2,70,8],'sawit','rumah',[1000,50000,10000]],
['P-1','Tanaman Pangan',[10,.1,85,5],'sawah','gudang',[500,30000,5000]],
['P-2','Hortikultura',[20,.2,70,8],'sayur','rumah',[500,30000,5000]],
['P-3','Perkebunan',[20,.2,70,8],'sawit','gudang',[1000,50000,20000]],
['IK-2','Perikanan Budi Daya',[10,.2,80,8],'kolam','rumah',[500,30000,10000]],
['W','Pariwisata',[30,.6,50,8],'pantai','rumah',[200,20000,5000]],
['R-2','Perumahan Kepadatan Tinggi',[75,2.25,15,12],'deret','rumah',[60,1000,100]],
['R-3','Perumahan Kepadatan Sedang',[70,2.1,20,12],'deret','rumah',[60,1000,200]],
['R-4','Perumahan Kepadatan Rendah',[60,1.2,30,8],'deret','rumah',[60,2000,400]],
['SPU-2','SPU Skala Kecamatan',[60,1.8,20,12],'tapak','kantor',[200,10000,3000]],
['SPU-3','SPU Skala Kelurahan',[60,1.8,20,12],'tapak','kantor',[100,5000,1500]],
['K-1','Perdagangan dan Jasa Skala Kota',[80,3.2,10,16],'deret','toko',[60,5000,600]],
['K-2','Perdagangan dan Jasa Skala WP',[70,2.8,15,16],'deret','toko',[60,3000,400]],
['K-3','Perdagangan dan Jasa Skala SWP',[60,1.8,20,12],'deret','toko',[60,2000,200]],
['KT','Perkantoran',[60,1.8,20,12],'tapak','kantor',[200,10000,2000]],
['TR','Transportasi',[40,1.2,20,12],'tapak','terminal',[500,30000,10000]],
['HK','Pertahanan dan Keamanan',[40,1.2,30,12],'tapak','umum',[500,30000,10000]]];
Z.forEach(v=>{v[2]=INT[v[0]]||null;if(v[2])v[5]=SIM[v[0]].slice(2)}); // angka selalu dari tabel INT WebGIS
// Usulan GSB depan (m) dari batas lahan sisi jalan. Angka mengikuti kelas jalan pada Perda Kab. Bengkayang 10/2010 Pasal 5 dan 6/2012 Pasal 26 (keduanya dicabut Perda 5/2022, yang menyerahkan GSB kepada RDTR), lalu dicocokkan dengan massa bangunan simulasi
const GL={2.5:'jalan sempit di bawah 5 m',4:'jalan lokal sekunder',8:'jalan kolektor sekunder',10:'jalan lokal primer'},GSB={'R-2':2.5,'SPU-2':8,'SPU-3':8,KT:8,TR:10,HK:10},gsb=z=>GSB[z]||4;
// Ukuran jalan minimum PP 34/2006: [kelas, badan jalan, rumija (Pasal 40), ruwasja dari tepi badan jalan (Pasal 44)]
const JLN={2.5:['Lingkungan sekunder',6.5,11,2],4:['Lokal sekunder',7.5,11,3],8:['Kolektor sekunder',9,15,5],10:['Lokal primer',7.5,11,7]},jln=z=>z==='BJ'?['Arteri primer',11,15,15]:z==='BA'||z==='LG'?null:JLN[gsb(z)];
const SATU={'RTH-3':[2,1,'Pendopo taman'],'RTH-4':[2.5,1,'Pendopo taman'],KR:[1.5,1,'Rumah kebun'],'P-1':[3,1,'Gudang tani'],'P-2':[2.5,1,'Bangunan tani'],'P-3':[1.5,1,'Gudang kebun'],'IK-2':[2,1,'Bangunan operasional'],'SPU-2':[15,2,'Gedung SPU kecamatan'],'SPU-3':[18,2,'Gedung SPU kelurahan'],KT:[18,2,'Gedung kantor'],TR:[15,2,'Gedung terminal']};
const EL={};akar.querySelectorAll('[data-i]').forEach(e=>{EL[e.dataset.i]=e});const $=i=>EL[i],f=(n,d=0)=>n.toLocaleString('id-ID',{maximumFractionDigits:d});
const S={z:17,A:0,B:0,n:1,jam:9,t4:false,bn:false,ps:'sungai',mr:false};
// Aturan sama dengan WebGIS: kode T4 mengurangi KDB dan menambah KDH; bonus K-1 menambah KLB 25% dan 1 lantai (4 m)
const LT=4,lim=()=>{const q=Z[S.z][2];if(!q)return null;let[B,L,G,T]=q;if(S.t4){const k=B>=30?B-20:B/2;G+=B-k;B=k}if(S.bn&&Z[S.z][0]==='K-1'){L*=1.25;T+=LT}return[B,L,G,T]};
const rmh=g=>g==='rumah'||g==='pondok'||g==='gudang',atap=(g,n)=>g==='pendopo'?n>1?2.4:1.5:g==='lokal'||g==='kantor'?n>1?Math.min(3,.6+n):1.1:g==='terminal'?Math.min(3.4,1+n):rmh(g)?Math.min(2.2,.4+.8*n):1,tinggi=(g,n)=>n*LT,fh=(g,n)=>(n*LT-atap(g,n))/n;
const awal=()=>{const v=Z[S.z],q=v[2];S.t4=S.bn=false;if(!q)return;S.A=v[5][2];batas();const s=SATU[v[0]];if(s){S.B=Math.min(S.B,s[0]);S.n=s[1];while(S.n>1&&(tinggi(v[4],S.n)>q[3]+.01||S.n*S.B/100>q[1]+1e-6))S.n--}};
const batas=()=>{const v=Z[S.z],q=lim();if(!q)return;S.B=q[0];S.n=1;while(S.n<8&&tinggi(v[4],S.n+1,q[3])<=q[3]+.01&&(S.n+1)*q[0]/100<=q[1]+1e-6)S.n++};


// ===== PANEL =====
const panel=()=>{const v=Z[S.z],q=lim();tulisJalan();$('oJ').textContent=String(Math.floor(S.jam)).padStart(2,'0')+'.'+String(Math.round(S.jam%1*60)).padStart(2,'0');$('jam').value=S.jam;
 for(const i of['atur','tab','maks','bagi'])$(i).hidden=!q;$('bnb').hidden=v[0]!=='K-1';$('t4').checked=S.t4;$('bn').checked=S.bn;$('ps').hidden=v[0]!=='PS';$('ps').querySelectorAll('button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.t===S.ps));const p=$('putus');
 if(!q){p.className='putus';p.innerHTML='<b>Tanpa bangunan</b>Intensitas bangunan tidak diatur untuk zona ini.';return}
 const[B,L,G,T]=q,H=tinggi(v[4],S.n,T),klb=S.B*S.n/100,hj=Math.min(100-S.B,100);
 const g=$('luas');g.min=v[5][0];g.max=v[5][1];g.step=v[5][1]<=2000?5:50;g.value=S.A;const k=$('kdb');k.min=B<30?1:5;k.max=B<30?40:100;k.step=B<30?.5:1;k.value=S.B;$('lantai').value=S.n;
 $('ll').textContent=v[3]==='deret'?'Luas kavling':'Luas lahan';$('oL').textContent=f(S.A)+' m²';$('oB').textContent=f(S.B,1)+'%';$('oN').textContent=S.n;
 {const h=Math.min(G,hj),b=[['Bangunan',S.B,'#D0623A'],['Hijau',h,'#5E9440'],['Halaman',Math.max(0,100-S.B-h),'#A7A49C']];$('btg').innerHTML=b.map(z=>`<i style="width:${z[1]}%;background:${z[2]}"></i>`).join('');$('ktb').innerHTML=b.map(z=>`<span style="--c:${z[2]}">${z[0]} ${f(z[1],1)}%</span>`).join('')}
 const x=[S.B>B+1e-6,klb>L+1e-6,hj<G-1e-6,H>T+.01],s=[];
 $('isi').innerHTML=[['KDB','Lantai dasar',f(B,1)+'%',f(S.B,1)+'%',f(S.A*S.B/100)+' m²'],['KLB','Total lantai',f(L,3),f(klb,3),f(S.A*klb)+' m²'],['KDH','Ruang hijau','min '+f(G,1)+'%',x[2]?'sisa '+f(hj,1)+'%':f(G,1)+'%',f(S.A*Math.min(G,hj)/100)+' m²'],['Tinggi','4 m per lantai',f(T)+' m',f(H,1)+' m','']].map((r,i)=>`<tr><td>${r[0]}<small>${r[1]}</small></td><td>${r[2]}</td><td class="${x[i]?'x':''}">${r[3]}<small>${r[4]}</small></td></tr>`).join('');barisG();
 if(x[0])s.push(`kurangi KDB menjadi ${f(B,1)}%`);if(x[3])s.push(`turunkan tinggi ${f(H-T,1)} m`);if(x[1]&&!x[3]&&!x[0])s.push('kurangi jumlah lantai');if(x[2]&&!x[0])s.push('tambah ruang hijau');if(x[1]&&!s.length)s.push('kurangi total lantai');
 p.className='putus'+(x.some(Boolean)?' x':'');p.innerHTML=s.length?`<b>Melebihi batas</b>Perbaikan: ${s.join(', ')}.`:`<b>Memenuhi batas</b>Rencana ini sesuai intensitas zona ${v[0]}${S.t4?' dengan kode T4':''}${S.bn?' dengan bonus, asalkan imbalannya disediakan':''}.`};

const tulisJalan=()=>{const z=Z[S.z][0],j=jln(z);$('jt').hidden=$('jn').hidden=!j;if(!j)return;const[k,b,m,w]=j,h=[['Badan jalan','jalur lalu lintas dan bahu',b],['Rumija','ruang milik jalan, dari batas lahan ke batas lahan',m],['Ambang tiap sisi','trotoar, saluran, dan ruang pengaman',(m-b)/2],['Ruwasja','ruang pengawasan, dari tepi badan jalan',w],['As jalan ke batas lahan','setengah rumija',m/2]];if(z!=='BJ')h.push(['As jalan ke GSB',`setengah rumija + GSB ${f(gsb(z),1)} m`,m/2+gsb(z)]);
 $('jk').textContent='Jalan '+k.toLowerCase();$('ji').innerHTML=h.map(q=>`<tr><td>${q[0]}<small>${q[1]}</small></td><td>${f(q[2],2)} m</td></tr>`).join('')};
let JU=null;const barisG=()=>{if(!JU)return;const g=gsb(Z[S.z][0]),d=JU[0][1],x=d<g-.005;$('isi').insertAdjacentHTML('beforeend',`<tr data-gsb><td>GSB<small>Garis putus-putus</small></td><td>min ${f(g,1)} m</td><td class="${x?'x':''}">${f(d,2)} m<small>${x?'kurang '+f(g-d,2)+' m':'sisi depan'}</small></td></tr>`)};
const tulisUkur=J=>{JU=J;const ada=!!J;$('isi').querySelector('[data-gsb]')?.remove();barisG();$('mr').setAttribute('aria-pressed',S.mr);$('mrk').hidden=!(ada&&S.mr);if(!ada||!S.mr)return;const g=gsb(Z[S.z][0]),d=J[0][1],ok=d>=g-.005,p=$('mrh');
 $('mrt').innerHTML=J.map(j=>`<tr><td>${j[0]}${j[0]==='Depan'?' (sisi jalan)':''}</td><td class="${j[0]==='Depan'&&!ok?'x':''}">${f(j[1],2)} m</td></tr>`).join('');p.className='putus'+(ok?'':' x');p.innerHTML=ok?`<b>Memenuhi GSB ${f(g,1)} m</b>Jarak bangunan ke batas lahan depan ${f(d,2)} m.`:`<b>Melanggar GSB ${f(g,1)} m</b>Jarak depan ${f(d,2)} m, kurang ${f(g-d,2)} m. Kurangi KDB atau perbesar lahan.`;
 $('mrr').textContent=`GSB ${f(g,1)} m adalah usulan, dari angka ${GL[g]} pada Perda Bengkayang 10/2010 dan 6/2012 (sudah dicabut; Perda 5/2022 menyerahkan GSB kepada RDTR). Diukur dari garis kuning ke sisi terluar bangunan, kanopi tidak dihitung. Di tepi jalan utama Perda itu meminta angka lebih besar: arteri primer 20 m, kolektor primer 15 m, lokal primer 10 m.`};

// ===== 3D =====
let gl=null;try{gl=siap3D()}catch(e){console.error(e);$('muat').textContent='Gambar 3D tidak dapat dibuka di perangkat ini. Hitungannya tetap bisa dipakai.';$('kam').hidden=true}
function siap3D(){
const R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'}),V=$('view');R.setPixelRatio(Math.min(devicePixelRatio||1,2));
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.92;
R.domElement.setAttribute('role','img');V.prepend(R.domElement);$('muat').hidden=true;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,1,.5,6000),O=new THREE.Object3D();
sc.fog=new THREE.Fog(0xC9DCE6,90,900);
let sd=1;const rnd=()=>{sd=(sd*16807)%2147483647;return(sd-1)/2147483646};
const NOISE=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
`;
// Langit: gradasi, awan, dan matahari
const LU={sun:{value:new THREE.Vector3(0,1,0)},hr:{value:0}};
const langit=new THREE.Mesh(new THREE.SphereGeometry(1500,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:LU,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:NOISE+`varying vec3 d;uniform vec3 sun;uniform float hr;void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(mix(vec3(.62,.76,.86),vec3(.95,.62,.36),hr),mix(vec3(.10,.28,.62),vec3(.16,.25,.48),hr),pow(y,.55));
float s=max(dot(v,sun),0.);c+=vec3(1.,.82,.55)*(pow(s,8.)*.12+pow(s,400.)*3.);vec2 q=v.xz/(y+.12)*1.5;float k=fb(q+3.);float a=smoothstep(.50,.78,k)*smoothstep(.02,.22,v.y);vec3 w=mix(vec3(1.05),vec3(.62,.68,.75),smoothstep(.6,.95,fb(q+vec2(.25))));w=mix(w,w*vec3(1.,.76,.6),hr);c=mix(c,w,a*.88);if(v.y<0.)c=mix(c,mix(vec3(.60,.72,.80),vec3(.80,.58,.45),hr),smoothstep(.0,-.02,v.y));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));sc.add(langit);
const sun=new THREE.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.06;sc.add(sun,sun.target);
const hemi=new THREE.HemisphereLight(0xCFE4F5,0x6B7350,.55);sc.add(hemi);
const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene();let env=null;
// Material dengan corak prosedural di koordinat dunia, jadi tidak ada tekstur berulang
const mat=(c,corak='',o={})=>{const m=new THREE.MeshStandardMaterial({color:c,roughness:.9,...o});if(corak){m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
vec4 pw=vec4(transformed,1.);
#ifdef USE_INSTANCING
pw=instanceMatrix*pw;
#endif
vW=(modelMatrix*pw).xyz;`);s.fragmentShader='varying vec3 vW;\n'+NOISE+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{vec3 g=vec3(1.);'+corak+'diffuseColor.rgb*=g;}')};m.customProgramCacheKey=()=>corak}return m};
const cRumput='float a=fb(vW.xz*.09),b=ns(vW.xz*2.3),c=ns(vW.xz*11.);g=mix(vec3(.72,.82,.55),vec3(1.2,1.12,.95),a)*(.78+.22*b+.22*c);';
const cUbin='vec2 q=vW.xz/.8,w=fwidth(q),e=abs(fract(q)-.5);float l=max(smoothstep(.47-w.x,.49,e.x),smoothstep(.47-w.y,.49,e.y))*clamp(1.-max(w.x,w.y)*2.,0.,1.);g=vec3((.88+.14*h2(floor(q))+.1*(fb(vW.xz*.5)-.5))*(1.-.4*l));';
const cAspal='g=vec3(.8+.25*ns(vW.xz*9.)*ns(vW.xz*23.)+.35*fb(vW.xz*vec2(.12,.9)));';
const cDinding='float a=fb(vec2(vW.x+vW.z,vW.y)*1.3);g=vec3(.9+.16*a)*mix(.8,1.,smoothstep(0.,.9,vW.y+a*.5));';
const cGenteng='float w=fwidth(vW.y*5.5),r=fract(vW.y*5.5),k=clamp(1.-w*1.5,0.,1.);g=vec3(1.-.3*k*smoothstep(.72,1.,r))*(.82+.36*h2(floor(vec2(vW.x+vW.z,vW.y*5.5)*vec2(3.4,1.))))*(.85+.3*fb(vW.xz*.7));';
const cPapan='float k=fract((vW.x+vW.z)*3.2);g=vec3(1.-.28*smoothstep(.9,1.,k)*clamp(1.-fwidth(vW.x+vW.z)*4.,0.,1.))*(.84+.3*h2(floor(vec2((vW.x+vW.z)*3.2,1.))))*(.9+.2*fb(vW.xz*2.));';
const cTanah='g=vec3(.75+.5*fb(vW.xz*.6)+.12*ns(vW.xz*7.));';
const MT={rumput:mat(0x6B7A45,cRumput),taman:mat(0x5F7D3C,cRumput),hutan:mat(0x59602F,cRumput),ubin:mat(0xB9B2A6,cUbin),trotoar:mat(0xA9A59C,cUbin),aspal:mat(0x4A4C4E,cAspal),garis:mat(0xE8E6DC,'',{roughness:.7}),beton:mat(0xBDB9B0,cTanah),tanah:mat(0x8A6A48,cTanah),pasir:mat(0xDCC9A0,cTanah),lumpur:mat(0x5B4B36,cTanah),
 kaca:new THREE.MeshStandardMaterial({color:0x59666B,roughness:.05,metalness:.8,envMapIntensity:.9}),kusen:mat(0xF1EFEA,'',{roughness:.5}),gelap:mat(0x35383B,'',{roughness:.6}),kayu:mat(0x7A4A28,cTanah,{roughness:.7}),putih:mat(0xF2EFE8,cDinding),krem:mat(0xE9DCC3,cDinding),abu:mat(0xC8CCCB,cDinding),bata:mat(0xB9785A,cDinding),biru:mat(0xBFD0D6,cDinding),
 papan1:mat(0xB3372B),papan2:mat(0x1F5F86),papan3:mat(0xD79A24),genteng1:mat(0x8F5038,cGenteng,{roughness:.8}),genteng2:mat(0x6A4A3C,cGenteng,{roughness:.8}),genteng3:mat(0x5F5F5D,cGenteng,{roughness:.8}),nisan:mat(0xDAD8D0,cTanah),
 papanK:mat(0x9A6A40,cPapan,{roughness:.75}),papanT:mat(0x6E4526,cPapan,{roughness:.75}),seng:mat(0x8D959A,cPapan,{roughness:.5,metalness:.25}),sirap:mat(0x5B4334,cGenteng,{roughness:.85}),batu:mat(0x7F7B73,cTanah),gambut:mat(0x4A2E1C,cTanah),mineral:mat(0xB08D62,cTanah),alas:mat(0xDCE3E0),busp:mat(0x2B5FA8,'',{roughness:.35}),karung:mat(0xE4D3A4),kuning:mat(0xE8B21E),merahD:mat(0xA8281E),hitam:mat(0x1E1B19),hijauP:mat(0x1E6B45),busa:mat(0xF4FAFB,'',{roughness:.6}),
 batasH:new THREE.MeshBasicMaterial({color:0x7BE06A}),
 batas:new THREE.MeshBasicMaterial({color:0xFFC21A}),
 merah:new THREE.MeshBasicMaterial({color:0xE0281E,transparent:true,opacity:.32,depthWrite:false}),
 mistar:new THREE.MeshBasicMaterial({color:0xFFE27A,depthTest:false,depthWrite:false,transparent:true,toneMapped:false,fog:false}),ukB:new THREE.MeshBasicMaterial({color:0xffffff,depthTest:false,depthWrite:false,transparent:true,toneMapped:false,fog:false}),ukR:new THREE.MeshBasicMaterial({color:0xFF9A3C,depthTest:false,depthWrite:false,transparent:true,toneMapped:false,fog:false}),ukW:new THREE.MeshBasicMaterial({color:0xB45CFF,depthTest:false,depthWrite:false,transparent:true,toneMapped:false,fog:false}),mistarB:new THREE.MeshBasicMaterial({color:0x10263B,depthTest:false,depthWrite:false,transparent:true,toneMapped:false,fog:false}),mistarT:new THREE.MeshBasicMaterial({color:0x10263B,depthTest:false,depthWrite:false,transparent:true,toneMapped:false,fog:false}),gsbT:new THREE.MeshBasicMaterial({color:0x19C3FF,toneMapped:false,fog:false}),gsbOk:new THREE.MeshBasicMaterial({color:0x19C3FF,depthTest:false,depthWrite:false,transparent:true,toneMapped:false,fog:false}),gsbX:new THREE.MeshBasicMaterial({color:0xE0281E,depthTest:false,depthWrite:false,transparent:true,toneMapped:false,fog:false}),
 air:new THREE.MeshStandardMaterial({color:0x2B5A62,roughness:.08,metalness:.25,envMapIntensity:1.3})};
// Riak air
{const n=128,h=new Float32Array(n*n);for(let k=0;k<26;k++){const a=Math.floor(rnd()*13)-6,b=Math.floor(rnd()*13)-6,p=rnd()*6.3,w=1/(1+Math.hypot(a,b));for(let y=0;y<n;y++)for(let x=0;x<n;x++)h[y*n+x]+=w*Math.sin((a*x+b*y)/n*6.2832+p)}
 const d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,dx=h[y*n+(x+1)%n]-h[i],dy=h[(y+1)%n*n+x]-h[i],l=1/Math.hypot(dx,dy,1);d.set([127+127*-dx*l,127+127*-dy*l,127+127*l,255],i*4)}
 const t=new THREE.DataTexture(d,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;MT.air.normalMap=t;MT.air.normalScale.set(.35,.35)}
// ----- tumbuhan -----
const kanvas=(w,h,g)=>{const c=document.createElement('canvas');c.width=w;c.height=h;g(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t};
const daunT=kanvas(256,256,c=>{for(let i=0;i<190;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*108,l=13+rnd()*11;c.save();c.translate(128+Math.cos(a)*r,128+Math.sin(a)*r);c.rotate(rnd()*6.28);c.fillStyle=`hsl(${74+rnd()*28},${28+rnd()*16}%,${20+rnd()*20}%)`;c.beginPath();c.ellipse(0,0,l,l*.42,0,0,7);c.fill();c.restore()}});
const pelepahT=kanvas(256,64,c=>{c.fillStyle='#7C8B3A';c.fillRect(0,30,256,4);for(let x=6;x<250;x+=5){const l=30*Math.sin(Math.min(1,(x+20)/110)*1.57)*(1-Math.max(0,x-170)/110);for(const s of[-1,1]){c.strokeStyle=`hsl(${78+rnd()*18},45%,${24+rnd()*18}%)`;c.lineWidth=3.4;c.beginPath();c.moveTo(x,32);c.lineTo(x+13,32+s*l);c.stroke()}}});
const daunM=t=>{const m=new THREE.MeshStandardMaterial({map:t,alphaTest:.35,side:THREE.DoubleSide,roughness:.85,envMapIntensity:.6});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);')};return m};
const mDaun=daunM(daunT),mPelepah=daunM(pelepahT),mBatang=mat(0x6B5138,cTanah),mBatangP=mat(0x85755F,cTanah);
const geo=(p,n,u)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));return g};
const tajuk=(jml,gumpal,uk,py=3.6)=>{const p=[],n=[],u=[],a=new THREE.Vector3,b=new THREE.Vector3,c=new THREE.Vector3;for(let i=0;i<jml;i++){const G=gumpal[i%gumpal.length];c.set(rnd()-.5,rnd()*.95-.4,rnd()-.5).normalize().multiplyScalar(G[3]*(.6+.4*rnd()));const pc=[G[0]+c.x,G[1]+c.y*.8,G[2]+c.z];a.set(rnd()-.5,rnd()-.5,rnd()-.5).normalize();b.copy(c).normalize().lerp(new THREE.Vector3(rnd()-.5,rnd()-.5,rnd()-.5),.5).cross(a).normalize();a.crossVectors(b,c.clone().normalize()).normalize();const s=uk*(.75+.5*rnd());
  const q=(x,y)=>[pc[0]+(a.x*x+b.x*y)*s,pc[1]+(a.y*x+b.y*y)*s,pc[2]+(a.z*x+b.z*y)*s];const P=[q(-1,-1),q(1,-1),q(1,1),q(-1,1)],U=[[0,0],[1,0],[1,1],[0,1]];for(const j of[0,1,2,0,2,3]){p.push(...P[j]);u.push(...U[j]);const N=new THREE.Vector3(P[j][0]-G[0]*.5,(P[j][1]-py)*1.1+.6,P[j][2]-G[2]*.5).normalize();n.push(N.x,N.y,N.z)}}return geo(p,n,u)};
const gPohon=tajuk(150,[[0,5,0,2],[1.2,4.4,.5,1.5],[-1.1,4.5,.7,1.5],[.1,4.2,-1.3,1.5],[-.3,6,-.1,1.4]],.72),gBatang=new THREE.CylinderGeometry(.11,.2,4.4,7).translate(0,2.2,0),gSemak=tajuk(34,[[0,.45,0,.5]],.3,.1);
const palem=(tb,pj,jml)=>{const p=[],n=[],u=[];for(let i=0;i<jml;i++){const a=i/jml*6.283*2.4+rnd()*.3,e=.95-1.15*i/jml,l=pj*(.85+.25*rnd());let x=0,y=tb,sp=e;const K=6,pt=[[0,tb]];for(let k=0;k<K;k++){x+=Math.cos(sp)*l/K;y+=Math.sin(sp)*l/K;sp-=.27;pt.push([x,y])}
  const w=pj*.17,ca=Math.cos(a),sa=Math.sin(a),v=(k,s)=>[pt[k][0]*ca-s*w*sa,pt[k][1]-Math.abs(s)*w*.35,pt[k][0]*sa+s*w*ca];for(let k=0;k<K;k++)for(const s of[-1,1]){const Q=[[k,0],[k+1,0],[k+1,s],[k,0],[k+1,s],[k,s]];for(const[j,t]of Q){p.push(...v(j,t));n.push(ca*.35,.9,sa*.35);u.push(j/K,.5+t*.5)}}}return geo(p,n,u)};
const gKelapa=palem(8,3.6,17),gBK=new THREE.CylinderGeometry(.13,.22,8.1,7).translate(0,4,0),gSawit=palem(3,3.9,24),gBS=new THREE.CylinderGeometry(.32,.38,3.1,8).translate(0,1.5,0),gPadi=(()=>{const p=[],n=[],u=[];for(let i=0;i<16;i++){const a=rnd()*6.28,r=rnd()*.42,x=Math.cos(a)*r,z=Math.sin(a)*r,h=.55+rnd()*.35,b=rnd()*6.28,dx=Math.cos(b),dz=Math.sin(b);p.push(x-dz*.035,0,z+dx*.035,x+dz*.035,0,z-dx*.035,x+dx*.2,h,z+dz*.2);for(let k=0;k<3;k++){n.push(dx*.2,.95,dz*.2);u.push(0,0)}}return geo(p,n,u)})(),mPadi=new THREE.MeshStandardMaterial({color:0x8DAF3A,side:THREE.DoubleSide,roughness:.9});
const gAkar=(()=>{const p=[],n=[],u=[];for(let i=0;i<9;i++){const a=i*.7,c=Math.cos(a),s=Math.sin(a),r=1.1;p.push(c*.05,1.5,s*.05,c*r-s*.06,-.6,s*r+c*.06,c*r+s*.06,-.6,s*r-c*.06);for(let k=0;k<3;k++){n.push(c,.3,s);u.push(0,0)}}return geo(p,n,u)})(),mAkar=new THREE.MeshStandardMaterial({color:0x5A4633,side:THREE.DoubleSide});
const JENIS={pohon:[[gPohon,mDaun],[gBatang,mBatang]],semak:[[gSemak,mDaun]],kelapa:[[gKelapa,mPelepah],[gBK,mBatangP]],sawit:[[gSawit,mPelepah],[gBS,mBatang]],padi:[[gPadi,mPadi]],bakau:[[gPohon,mDaun],[gBatang,mBatang],[gAkar,mAkar]]};
// ----- kumpulan benda -----
let G=null,KT={},TB={};const kubus=new THREE.BoxGeometry(1,1,1);
const K=(m,x,y,z,a,b,c,ry=0)=>{if(a<=0||b<=0||c<=0)return;(KT[m]??=[]).push([x,y,z,a,b,c,ry])};
const T=(j,x,z,s=1,y=0)=>(TB[j]??=[]).push([x,y,z,s*(.82+rnd()*.36),rnd()*6.28,rnd()]);
const datar=(m,x0,z0,x1,z1,y)=>K(m,(x0+x1)/2,y-.05,(z0+z1)/2,x1-x0,.1,z1-z0);
const selesai=()=>{for(const m in KT){const a=KT[m],I=new THREE.InstancedMesh(kubus,MT[m],a.length);a.forEach((q,i)=>{O.position.set(q[0],q[1],q[2]);O.scale.set(q[3],q[4],q[5]);O.rotation.set(0,q[6],0);O.updateMatrix();I.setMatrixAt(i,O.matrix)});I.castShadow=!/rumput|air|merah$|garis|aspal|batas|alas|mistar|gsb|^uk/.test(m);I.renderOrder={ukB:4,ukR:4,ukW:4,gsbOk:4,gsbX:4,mistarB:5,mistar:6,mistarT:7}[m]||0;I.receiveShadow=m!=='merah';I.frustumCulled=false;G.add(I)}
 const c=new THREE.Color;for(const j in TB)JENIS[j].forEach(([g,m],b)=>{const a=TB[j],I=new THREE.InstancedMesh(g,m,a.length);a.forEach((q,i)=>{O.position.set(q[0],q[1],q[2]);O.scale.setScalar(q[3]);O.rotation.set(0,q[4],0);O.updateMatrix();I.setMatrixAt(i,O.matrix);if(!b){c.setHSL(.16+q[5]*.12,.3,.66+(q[5]*7%1)*.3);I.setColorAt(i,c)}});I.castShadow=true;I.receiveShadow=true;I.frustumCulled=false;G.add(I)});KT={};TB={}};
const limas=(cx,cz,w,d,y,h,m)=>{const a=w/2,b=d/2,lx=w>=d,r=Math.abs(a-b),A=[-a,0,b],B=[a,0,b],C=[a,0,-b],D=[-a,0,-b],P=lx?[-r,h,0]:[0,h,r],Q=lx?[r,h,0]:[0,h,-r],F=lx?[[A,B,Q],[A,Q,P],[B,C,Q],[C,D,P],[C,P,Q],[D,A,P]]:[[A,B,P],[B,C,Q],[B,Q,P],[C,D,Q],[D,A,P],[D,P,Q]];
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(F.flat(2),3));g.computeVertexNormals();const M=new THREE.Mesh(g,MT[m]);M.position.set(cx,y,cz);M.castShadow=M.receiveShadow=true;G.add(M);K('kusen',cx,y-.09,cz,w-.06,.18,d-.06)};
// ----- bangunan, muka menghadap +z -----
const DD=['putih','krem','abu','bata','biru'],GT=['genteng1','genteng2','genteng3'];
const bangun=(gy,cx,cz,w,d,n,Tm,v,i=0)=>{if(gy==='lokal')return lokal(cx,cz,w,d,n,v);if(gy==='pendopo')return pendopo(cx,cz,w,d,n);if(gy==='kantor')return kantor(cx,cz,w,d,n,S.z);if(gy==='gudang')return gudang(cx,cz,w,d,n);if(gy==='terminal')return terminal(cx,cz,w,d,n,i);const w0=w,d0=d;if(rmh(gy)){w-=.8;d-=.8}const h=fh(gy,n),H=n*h,zf=cz+d/2,xs=[-1,1],din=DD[v%5];
 K(din,cx,H/2,cz,w,H,d);K('beton',cx,.14,cz,w+.24,.28,d+.24);
 const jdl=(x,y,a,b,sisi,dir)=>{ // jendela: kusen, kaca, ambang
  if(sisi){const X=cx+dir*w/2;K('kusen',X,y,x,.12,b+.16,a+.16);K('kaca',X+dir*.03,y,x,.12,b,a);K('kusen',X+dir*.03,y,x,.15,b,.06);K('beton',X+dir*.08,y-b/2-.1,x,.3,.08,a+.3)}
  else{const Zz=cz+dir*d/2;K('kusen',x,y,Zz,a+.16,b+.16,.12);K('kaca',x,y,Zz+dir*.03,a,b,.12);K('kusen',x,y,Zz+dir*.03,.06,b,.15);K('beton',x,y-b/2-.1,Zz+dir*.08,a+.3,.08,.3)}};
 const lb=gy==='umum'?2.1:1.3,jr=gy==='umum'?3.4:Math.max(2.4,Math.min(3.6,w/2)),nx=Math.max(1,Math.floor(w/jr)),nz=Math.max(1,Math.floor(d/3.8)),jw=Math.min(lb,w/nx*.62);
 for(let i=0;i<n;i++){const y=i*h+h*.56,b=i===0&&gy==='toko'?0:1.45;
  for(let k=0;k<nx;k++){const x=cx-w/2+w*(k+.5)/nx;if(b&&!(i===0&&k===Math.floor(nx/2)&&gy!=='toko'))jdl(x,y,jw,b,0,1);jdl(x,y,jw*.8,1.2,0,-1)}
  for(let k=0;k<nz;k++)for(const s of xs)jdl(cz-d/2+d*(k+.5)/nz,y,Math.min(1.3,d/nz*.6),1.3,1,s);
  if(i)K('kusen',cx,i*h,cz,w+.16,.16,d+.16);
  if(i&&gy==='rumah'&&w>4){const bw=Math.min(w*.5,3.6);K('beton',cx-w/4,i*h+.02,zf+.6,bw,.16,1.2);K('gelap',cx-w/4,i*h+1.02,zf+1.16,bw,.06,.06);for(let p=0;p<=10;p++)K('gelap',cx-w/4-bw/2+bw*p/10,i*h+.55,zf+1.16,.035,.95,.035)}}
 if(gy==='toko'){const jt=Math.max(1,Math.round(w/4.5)),tw=w/jt;for(let k=0;k<jt;k++){const x=cx-w/2+tw*(k+.5);K('gelap',x,1.35,zf,tw*.9,2.6,.14);K('kaca',x,1.32,zf+.04,tw*.84,2.45,.14);K('kusen',x,1.32,zf+.07,.07,2.45,.14);K(['papan1','papan2','papan3'][(k+v)%3],x,3.1,zf+.16,tw*.92,.7,.24);K('kusen',x,3.1,zf+.3,tw*.45,.2,.03)}K('beton',cx,2.7,zf+.4,w,.12,.8)}
 else{const x=cx-w/2+w*(Math.floor(nx/2)+.5)/nx,dl=gy==='umum'?2.4:1.05;K('kusen',x,1.2,zf,dl+.2,2.4,.14);K(gy==='umum'?'kaca':'kayu',x,1.15,zf+.04,dl,2.25,.14);const kw=gy==='umum'?Math.min(7,w*.4):Math.min(3.2,w*.55),kd=gy==='umum'?1.6:1;K('beton',x,2.8,zf+kd/2,kw,.18,kd);for(const s of xs)K('kusen',x+s*(kw/2-.15),1.36,zf+kd-.15,.2,2.72,.2);K('beton',x,.1,zf+kd/2,kw,.2,kd)}
 const r=atap(gy,n,Tm);if(gy==='rumah'||gy==='pondok')limas(cx,cz,w0,d0,H+.1,r-.1,GT[v%3]);
 else{for(const s of xs){K(din,cx,H+r/2,cz+s*(d/2-.1),w,r,.2);K(din,cx+s*(w/2-.1),H+r/2,cz,.2,r,d-.4)}K('kusen',cx,H+r-.04,zf,w+.14,.1,.32);K('beton',cx,H+.12,cz,w-.4,.24,d-.4);for(let i=0;i<Math.min(6,1+w*d/160);i++)K('abu',cx+(rnd()-.5)*w*.6,H+.42,cz+(rnd()-.5)*d*.6,1.1,.75,.8)}
 return H+r};
// ----- pita sepanjang sungai, atap pelana, bangunan lokal, terminal -----
const pita=(m,xs,z0,z1,y0,y1)=>{const p=[],u=[];for(let i=0;i<xs.length-1;i++){const a=xs[i],b=xs[i+1],A=[a,y0(a),z0(a)],B=[b,y0(b),z0(b)],C=[b,y1(b),z1(b)],D=[a,y1(a),z1(a)];for(const q of[A,C,D,A,B,C]){p.push(...q);u.push(q[0]/2800,q[2]/1440)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.computeVertexNormals();const M=new THREE.Mesh(g,MT[m]);M.receiveShadow=true;M.frustumCulled=false;G.add(M);return M};
const kisar=(a,b,s)=>{const o=[];for(let x=a;x<b;x+=s)o.push(x);o.push(b);return o};
const pelana=(cx,cz,w,d,y,h,m,sx,dd)=>{const a=w/2,b=d/2,e=[];const P=sx?[[-a,0,b],[a,0,b],[a,h,0],[-a,h,0],[a,0,-b],[-a,0,-b]]:[[a,0,b],[a,0,-b],[0,h,-b],[0,h,b],[-a,0,-b],[-a,0,b]];
 const F=[[0,1,2],[0,2,3],[4,5,3],[4,3,2]].map(f=>f.map(i=>P[i])).flat(2),U=sx?[[P[0],P[3],P[5]],[P[1],P[4],P[2]]]:[[P[5],P[0],P[3]],[P[1],P[4],P[2]]];
 const bk=(q,mt)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(q,3));g.computeVertexNormals();const M=new THREE.Mesh(g,mt);M.position.set(cx,y,cz);M.castShadow=M.receiveShadow=true;G.add(M)};
 const dua=k=>MT2[k]??=(()=>{const c=MT[k].clone();c.onBeforeCompile=MT[k].onBeforeCompile;c.customProgramCacheKey=MT[k].customProgramCacheKey;c.side=THREE.DoubleSide;return c})();bk(F,dua(m));bk(U.flat(2),dua(dd))},MT2={};
const miring=(m,x,y,z,a,b,c,rz,rx=0)=>{const M=new THREE.Mesh(kubus,MT[m]);M.position.set(x,y,z);M.scale.set(a,b,c);M.rotation.set(rx,0,rz);M.castShadow=true;G.add(M)};
// Bangunan bercorak lokal: panggung rendah, dinding papan, atap pelana curam dengan silang di bubungan, serambi, dan lis kuning, merah, hitam
const lokal=(cx,cz,w0,d0,n,v)=>{const r=atap('lokal',n),H=n*LT-r-.1,w=w0-1.4,d=d0-1.6,sx=w0>=d0,kk=n>1?.5:.25,h=(H-kk)/n,zf=cz+d/2,ds=['papanK','krem','papanT'][v%3];
 for(let x=cx-w/2+.2;x<=cx+w/2;x+=Math.max(1.6,(w-.4)/4))for(let z=cz-d/2+.2;z<=cz+d/2;z+=Math.max(1.6,(d-.4)/3))K('beton',x,kk/2,z,.3,kk,.3);K('papanT',cx,kk+.02,cz+.5,w+.5,.16,d+1.3);
 for(let i=0;i<n;i++){const y=kk+i*h;K(i%2?'krem':ds,cx,y+h/2,cz,w,h,d);for(const s of[-1,1])for(const q of[-1,1])K('papanT',cx+s*w/2,y+h/2,cz+q*d/2,.22,h,.22);const nx=Math.max(2,Math.round(w/2.8)),nz=Math.max(1,Math.round(d/3.2));
  for(let k=0;k<nx;k++){const x=cx-w/2+w*(k+.5)/nx;if(!(i===0&&k===Math.floor(nx/2))){K('papanT',x,y+h*.55,zf,1.25,1.5,.12);K('kaca',x,y+h*.55,zf+.04,1,1.25,.12);K('papanT',x,y+h*.55,zf+.07,.06,1.25,.12)}K('papanT',x,y+h*.55,cz-d/2,1.15,1.4,.12);K('kaca',x,y+h*.55,cz-d/2-.04,.9,1.15,.12)}
  for(let k=0;k<nz;k++)for(const s of[-1,1]){const z=cz-d/2+d*(k+.5)/nz;K('papanT',cx+s*w/2,y+h*.55,z,.12,1.5,1.2);K('kaca',cx+s*(w/2+.04),y+h*.55,z,.12,1.25,.95)}
  if(i){K('papanT',cx,y,cz+.45,w+.3,.14,d+1.1);for(let x=cx-w/2;x<=cx+w/2+.01;x+=w/Math.ceil(w/.5))K('papanT',x,y+.5,zf+.95,.05,.9,.05);K('papanT',cx,y+.98,zf+.95,w+.1,.08,.1)}}
 for(let q=0;q<4;q++)K('papanT',cx-w/2+w*q/3,(H+kk)/2,zf+.95,.2,H-kk,.2);
 [['kuning',.0],['merahD',.13],['hitam',.26]].forEach(([m,o])=>K(m,cx,H-.08-o,cz,w+.1,.13,d+.1));
 {const x=cx-w/2+w*(Math.floor(Math.max(2,Math.round(w/2.8))/2)+.5)/Math.max(2,Math.round(w/2.8));K('papanT',x,kk+1.1,zf+.03,1.5,2.2,.12);K('kuning',x,kk+2.28,zf+.06,1.7,.12,.12);for(let q=0;q<3;q++)K('beton',x,.08+q*.15,zf+1.95-q*.28,2.2,.16,.3)}
 pelana(cx,cz+.25,w0,d0+.2,H,r-.25,'sirap',sx,'krem');
 for(const s of[-1,1])for(const q of[-1,1])if(sx)miring('papanT',cx+s*(w0/2-.05),H+r-.12,cz+.25+q*.16,.12,.95,.12,0,q*.62);else miring('papanT',cx+q*.16,H+r-.12,cz+.25+s*(d0/2+.05),.12,.95,.12,-q*.62)};
// Kantor: satu bangunan bermassa majemuk, yaitu badan utama, serambi depan beratap pelana melintang, dan sayap belakang
const kantor=(cx,cz,w,d,n,v)=>{const dm=d*.56,df=d*.2,db=d-dm-df,zb=cz-d/2+db,m=v%2?-1:1,wf=Math.max(5,w*.3);lokal(cx-m*w*.2,zb-db/2+.9,w*.52,db+1.8,Math.max(1,n-1),v+1);lokal(cx,zb+dm/2,w,dm,n,v);
 const zf=cz+d/2,H=n*LT,r=atap('lokal',n),E=H-r-.1,fx=cx+m*w*.12,y1=n>1?E-.05:E;K('papanT',fx,.18,zf-df/2,wf,.36,df+.4);for(const s of[-1,1])for(const u of[0,1]){K('beton',fx+s*(wf/2-.5),.5,zf-.5-u*(df-.8),.75,1,.75);K('papanT',fx+s*(wf/2-.5),y1/2+.3,zf-.5-u*(df-.8),.36,y1-.5,.36)}
 K('papanK',fx,E-.25,zf-.4,wf,.5,.2);[['kuning',0],['merahD',.13],['hitam',.26]].forEach(([k,o])=>K(k,fx,E-.02-o,zf-.28,wf+.1,.13,.1));pelana(fx,zf-df/2-dm*.25,wf+1.4,df+dm*.5+.8,E,r-.05,'sirap',false,'krem');for(const q of[-1,1])miring('papanT',fx+q*.18,H-.05,zf+.05,.14,1.15,.14,-q*.62);
 for(let q=0;q<3;q++)K('beton',fx,.06+q*.1,zf+.9-q*.28,wf*.6,.12,.3)};
// Pendopo taman: bangunan terbuka tanpa dinding, tiang kayu, pagar rendah, dan atap limas
const pendopo=(cx,cz,w0,d0,n)=>{const r=atap('pendopo',n),E=n*LT-r,w=w0-1.6,d=d0-1.6,lt=(E-.3)/n,a=Math.max(2,Math.round(w/4)),b=Math.max(2,Math.round(d/4));K('beton',cx,.15,cz,w+1,.3,d+1);K('ubin',cx,.32,cz,w+.7,.05,d+.7);
 for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)if(i===0||j===0||i===a||j===b){const x=cx-w/2+w*i/a,z=cz-d/2+d*j/b;K('papanT',x,E/2,z,.26,E,.26);K('beton',x,.45,z,.46,.34,.46)}
 for(let k=0;k<n;k++){const y=.3+k*lt;if(k)K('papanT',cx,y,cz,w+.3,.18,d+.3);const ct=Math.floor(a/2),l=w/a;for(const h of[.45,.85]){for(const s of[-1,1])K('papanK',cx+s*w/2,y+h,cz,.08,.08,d);K('papanK',cx,y+h,cz-d/2,w,.08,.08);for(let i=0;i<a;i++)if(k||i!==ct)K('papanK',cx-w/2+l*(i+.5),y+h,cz+d/2,l,.08,.08)}
  if(!k){const x=cx-w/2+l*(ct+.5);for(let q=0;q<2;q++)K('beton',x,.05+q*.1,cz+d/2+1.05-q*.3,l*.8,.1+q*.1,.35);for(const s of[-1,1])for(let z=cz-d/2+1.6;z<cz+d/2-1;z+=2.6)K('kayu',cx+s*(w/2-.7),.78,z,.5,.08,1.8)}}
 [['kuning',0],['merahD',.13],['hitam',.26]].forEach(([m,o])=>{for(const s of[-1,1]){K(m,cx,E-.08-o,cz+s*d/2,w+.3,.13,.3);K(m,cx+s*w/2,E-.08-o,cz,.3,.13,d+.3)}});
 limas(cx,cz,w0,d0,E,r-.15,'sirap')};
const gudang=(cx,cz,w0,d0,n)=>{const r=atap('gudang',n),H=n*LT-r,w=w0-.8,d=d0-.8,zf=cz+d/2;K('krem',cx,H/2,cz,w,H,d);K('beton',cx,.2,cz,w+.3,.4,d+.3);K('gelap',cx,1.25,zf,Math.min(3.6,w*.5),2.2,.12);for(let y=.4;y<2.3;y+=.22)K('seng',cx,y,zf+.05,Math.min(3.5,w*.48),.05,.1);for(const s of[-1,1])if(w>6)K('kaca',cx+s*w*.36,1.6,zf+.02,1,.8,.12);pelana(cx,cz,w0+.2,d0+.4,H,r,'seng',true,'krem');
 for(let i=0;i<7;i++)K('karung',cx-w/2+.9+(i%4)*.75-(i>3?-.35:0),.38+(i>3?.38:0),zf+.75,.7,.36,.5,rnd()*.15)};
const papanN=(s,w,h,bg,fg)=>{const T=kanvas(512,Math.round(512*h/w),c=>{const H=c.canvas.height;if(bg){c.fillStyle=bg;c.fillRect(0,0,512,H)}c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';const b=s.split('|');let u=H/b.length*.74;for(const q of b){c.font=`800 ${u}px sans-serif`;u=Math.min(u,u*480/c.measureText(q).width)}c.font=`800 ${u}px sans-serif`;b.forEach((q,i)=>c.fillText(q,256,H*(i+.5)/b.length))});return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:T,transparent:!bg,side:THREE.DoubleSide}))};
const bus=(x,z,ry=0)=>{const c=Math.cos(ry),s=Math.sin(ry),k=(m,a,y,b,p,q,l)=>K(m,x+a*c+b*s,y,z-a*s+b*c,p,q,l,ry);k('busp',0,1.35,0,10.5,1.5,2.5);k('kusen',0,3.05,0,10.4,.25,2.45);k('kaca',0,2.45,0,10.52,1,2.52);k('papan3',0,1.15,0,10.54,.18,2.54);for(const a of[-3.3,3.4])for(const b of[-1.15,1.15])k('hitam',a,.5,b,1,.95,.35)};
const terminal=(cx,cz,w,d,n,i)=>{const H=n*LT;if(i){const y=Math.min(4.4,H-.6);K('seng',cx,y+.12,cz,w,.24,d);K('kusen',cx,y-.05,cz,w+.1,.16,d+.1);for(let x=cx-w/2+2;x<cx+w/2;x+=7)K('kusen',x,y/2,cz,.28,y,.28);K('ubin',cx,.22,cz,w-.6,.2,Math.max(1.2,d-1.6));for(let x=cx-w/2+5;x<cx+w/2-3;x+=9)K('kayu',x,.62,cz,2.4,.1,.5);return}
 const r=atap('terminal',n),E=H-r,zf=cz+d/2-1.2,wi=w-2.4,di=d-2.4;K('putih',cx,E/2,cz-.3,wi,E,di-.6);K('beton',cx,.12,cz,w,.24,d);K('kaca',cx,E*.42,zf-.55,wi-1,E*.7,.2);const m=Math.round(wi/5);for(let k=0;k<=m;k++)K('kusen',cx-wi/2+wi*k/m,E/2,zf+.3,.36,E,.36);K('papanK',cx,E*.88,zf-.4,wi,E*.24,.3);for(const s of[-1,1])for(let z=cz-di/2+3;z<cz+di/2-1;z+=5)K('kaca',cx+s*wi/2,E*.45,z,.14,E*.55,3);
 pelana(cx,cz,w,d,E,r-.05,'seng',false,'papanK');const s=papanN('TERMINAL TIPE C|SUNGAI RAYA',Math.min(15,w*.3),Math.min(15,w*.3)*.27,'','#ffffff');s.position.set(cx,E+r*.33,cz+d/2+.06);G.add(s)};
// ----- mobil dan orang -----
const mobil=c=>{const g=new THREE.Group,s=new THREE.Shape;[[-2.1,.35],[-2.1,.85],[-1.95,.98],[-1.45,1.02],[-.95,1.5],[.65,1.52],[1.25,1.02],[1.95,.88],[2.12,.7],[2.1,.35]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));
 const bd=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:1.5,bevelEnabled:true,bevelSize:.08,bevelThickness:.1,bevelSegments:2}).translate(0,0,-.75),new THREE.MeshStandardMaterial({color:c,roughness:.25,metalness:.45}));const k=new THREE.Shape;[[-1.2,1.02],[-.86,1.42],[.58,1.44],[1.02,1.02]].forEach((p,i)=>i?k.lineTo(...p):k.moveTo(...p));const ka=new THREE.Mesh(new THREE.ExtrudeGeometry(k,{depth:1.76,bevelEnabled:false}).translate(0,0,-.88),MT.kaca);g.add(bd,ka);
 const rg=new THREE.CylinderGeometry(.34,.34,.22,16).rotateX(Math.PI/2);for(const x of[-1.35,1.3])for(const z of[-.8,.8]){const w=new THREE.Mesh(rg,MT.gelap);w.position.set(x,.34,z);g.add(w)}
 const by=new THREE.Mesh(new THREE.PlaneGeometry(4.8,2.5).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.32,depthWrite:false}));by.position.y=.02;g.add(by);g.traverse(o=>{if(o.isMesh&&o!==by)o.castShadow=true});return g};
const orang=(x,z,c,s=1)=>{const g=new THREE.Group,m=mat(c),k=mat(0x9A6B4B);const b=new THREE.Mesh(new THREE.CapsuleGeometry(.2,.42,4,10),m);b.position.y=1.12;b.scale.z=.65;const h=new THREE.Mesh(new THREE.SphereGeometry(.12,12,10),k);h.position.y=1.6;g.add(b,h);for(const q of[-.09,.09]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.075,.06,.85,8),MT.gelap);l.position.set(q,.43,q);g.add(l)}g.position.set(x,.1,z);g.scale.setScalar(s);g.rotation.y=rnd()*6;g.traverse(o=>{if(o.isMesh)o.castShadow=true});G.add(g)};
let jalanZ=0,uk={W:20,D:20,H:8},tanda=null,bergerak=[];
const M=[mobil(0xB9BEC2),mobil(0x8E2A25),mobil(0x23415E)];M.forEach(m=>sc.add(m));
const parkir=(x,z,ry,i)=>{const m=mobil([0xE9E9E6,0x44484C,0x6E1F1C,0x2C5470][i%4]);m.position.set(x,.1,z);m.rotation.y=ry;G.add(m)};
// ----- susun pemandangan -----
const letak=(B,Gh,W,D)=>{const A=W*D,a=B*A;let w=Math.min(.96,Math.sqrt(B)*1.08)*W,d=a/w,g=Math.min(Gh,1-B)*A/(W-jalur(W));if(d+g>.985*D){w=.96*W;d=a/w}if(B>.95){d=D;w=a/D}g=Math.max(0,Math.min(g,D*.995-d));return{w,d,g,z:-D/2+d/2+Math.max(0,(D-d-g)*.35)}};
const MAKS={pondok:120,gudang:160,rumah:160,lokal:150,kantor:1e9,pendopo:1e9,umum:700,toko:1e9,terminal:1e9};
const CT=[];const cat=(x,y,z,s)=>CT.push([new THREE.Vector3(x,y,z),s]);
const massa=(b,bm,gy,K0,X)=>{ // b: luas dasar rencana, bm: luas dasar maksimum, K0: daerah terbangun [x0,z0,x1,z1], X: seluruh lahan
 let[x0,z0,x1,z1]=K0;const N=Math.min(40,Math.max(1,Math.round(bm/MAKS[gy]))),rw=x1-x0,rd=z1-z0,k=Math.max(1,Math.min(N,Math.round(Math.sqrt(N*rw/rd/1.25)))),br=Math.max(1,Math.round(N/k)),L=.95;let lebar=false;
 if(b>rw*rd*L){lebar=true;const s=Math.sqrt(b/(rw*rd*L));x0=Math.max(X[0],x1-rw*s);z0=z1-b/((x1-x0)*L);if(z0<X[1]){z0=X[1];x0=Math.max(X[0],x1-b/((z1-z0)*L))}}
 const cw=(x1-x0)/k,cd=(z1-z0)/br,q=Math.min(1,Math.sqrt(b/((x1-x0)*(z1-z0)))),U=[];for(let j=0;j<br;j++)for(let i=0;i<k;i++)U.push({cx:x0+cw*(i+.5),z:z0+cd*(j+.5),w:cw*q,d:cd*q});U.k=k;U.lebar=lebar;return U};
const jalur=W=>Math.min(3.6,W*.25);
// ----- penggaris sempadan: jarak dari batas lahan ke sisi terluar bangunan -----
let ukr=null;const jarak=(U,W,D)=>{const c=(k)=>U.reduce((a,u)=>k(u)<k(a)?u:a),dp=c(u=>-(u.z+u.d/2)),bl=c(u=>u.z-u.d/2),ki=c(u=>u.cx-u.w/2),ka=c(u=>-(u.cx+u.w/2)),n=x=>Math.max(0,Math.round(x*100)/100);
 return[['Depan',n(D/2-dp.z-dp.d/2),dp.cx,D/2,0,-1],['Belakang',n(bl.z-bl.d/2+D/2),bl.cx,-D/2,0,1],['Kiri',n(ki.cx-ki.w/2+W/2),-W/2,ki.z,1,0],['Kanan',n(W/2-ka.cx-ka.w/2),W/2,ka.z,-1,0]]};
const mistar=([,p,x,z,dx,dz],b)=>{if(p<.3)return;const y=.32,Kk=(m,s,q,a,l)=>K(m,x+dx*s+(dx?0:q),y,z+dz*s+(dx?q:0),dx?a:l,.02,dx?l:a);Kk('mistarB',p/2,0,p,b*1.16);Kk('mistar',p/2,0,p,b);
 const st=p<=12?.5:p<=60?1:5,t=Math.min(b*.09,st*.22);for(let i=0;i*st<=p+1e-6;i++){const m=i*st,utuh=st===.5?i%2===0:i%5===0,besar=st===.5?i%10===0:i%10===0,l=b*(besar?.95:utuh?.6:.32);Kk('mistarT',Math.min(p-t/2,Math.max(t/2,m)),(l-b)/2,t,l)}};
const garisUkur=(U,W,D)=>{const J=jarak(U,W,D);ukr={J,titik:[]};const b=Math.max(.6,Math.min(W,D)*.045),gs=gsb(Z[S.z][0]);if(S.mr)J.forEach(j=>{mistar(j,b);if(j[1]>=.3)ukr.titik.push([new THREE.Vector3(j[2]+j[4]*j[1]/2,.35,j[3]+j[5]*j[1]/2),j[0]+' '+f(j[1],1)+' m'])});
 const ok=J[0][1]>=gs-.005,z=D/2-gs,e=Math.max(.9,W/22),g=Math.max(.16,b*.24);for(let x=-W/2;x<W/2-.05;x+=e*1.6){const l=Math.min(e,W/2-x);K(!ok?'gsbX':S.mr?'gsbOk':'gsbT',x+l/2,.21,z,l,.02,g)}ukr.gs=[new THREE.Vector3(W/2,.35,z),'GSB '+f(gs,1)+' m',!ok]};
// ukuran jalan: garis ukur melintang untuk badan jalan, rumija, ruwasja, dan as ke GSB
const ukurJalan=(W,D,j,gs)=>{const[k,b,m,w]=j,z0=D/2,zb=z0+(m-b)/2,za=z0+m/2;ukr??={J:null,titik:[]};ukr.jl=[];if(!S.mr){cat(-W*.12,.2,za,`Jalan ${k.toLowerCase()}: badan ${f(b,1)} m, rumija ${f(m,1)} m`);return}
 const l=Math.min(Math.max(W,(D+m)*.55),m*3.4),t=Math.max(.14,(D+m)*.006),G1=(mt,x,a,c,u,s,kl)=>{const p=Math.abs(c-a),q=(a+c)/2;K(mt,x,.33,q,t,.02,p);for(const e of[a,c])K(mt,x,.33,e,t*7,.02,t);ukr.jl.push([new THREE.Vector3(x,.35,a+(c-a)*u),s,'tan '+kl])};
 for(const z of[z0,z0+m])for(let x=-l*.9;x<l*.9;x+=t*14)K('ukR',x+t*4,.32,z,t*8,.02,t);for(let x=-l*.9;x<l*.9;x+=t*14)K('ukB',x+t*4,.32,za,t*8,.02,t*.7);
 G1('ukR',-l*.5,z0,z0+m,.84,'Rumija '+f(m,1)+' m','jr');G1('ukB',-l*.2,zb,zb+b,.68,'Badan jalan '+f(b,1)+' m','jb');G1('ukW',l*.16,zb,zb-w,-.3,'Ruwasja '+f(w,1)+' m','jw');
 if(gs)G1('gsbOk',Math.min(l*.5,W/2-t*4),za,z0-gs,.0,'As ke GSB '+f(m/2+gs,1)+' m','gs');else ukr.jl.push([new THREE.Vector3(l*.4,.35,za),'As jalan','tan ja'])};
const susun=()=>{sd=4242+S.z*97;if(G){G.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.isMesh&&o.geometry!==kubus)o.geometry.dispose()});sc.remove(G)}G=new THREE.Group;sc.add(G);CT.length=0;
 const v=Z[S.z],st1=SATU[v[0]],q=lim(),t=v[3],A=q?S.A:3000,Tm=q?q[3]:6,gy=v[4];let W,D;if(t==='deret'){W=Math.sqrt(A/1.5);D=W*1.5}else if(t==='tapak'){W=Math.sqrt(A/.7);D=W*.7}else W=D=Math.sqrt(A);
 const X=1400,jr=jln(v[0]),L=jr?jr[1]:7,zj=D/2+(jr?(jr[2]-jr[1])/2-.25:2.2);tanda=null;let puncak=q?Tm:6;const pantaiPS=t==='sungai'&&S.ps==='pantai',kali=t==='air'||t==='sungai'&&!pantaiPS,gb0=t==='hutan';M.forEach(m=>m.visible=!gb0);
 // tanah luas, dengan laut atau sungai di belakang bila zonanya pesisir
 const laut=t==='pantai'||t==='bakau'||pantaiPS,tepi=t==='bakau'?D/2-D*.12:pantaiPS?-D/2:-D/2-Math.min(12,D*.15);
 // sungai berkelok sejajar jalan: N tepi dekat, F tepi jauh
 const lk=t==='air'?17:12,zs=x=>(t==='air'?-10:-D/2-lk-1)+(t==='air'?9:Math.min(6,D*.05))*Math.sin(x/34+.6)+3*Math.sin(x/13),N=x=>zs(x)+lk+1.6*Math.sin(x/19),F=x=>zs(x)-lk-1.6*Math.sin(x/23+1),xs=[-X,-700,-400,...kisar(-260,260,3),400,700,X];
 // kubah gambut: tinggi permukaan tanah dan lebar balok potongan
 const bw=W*.68,kub=x=>{const c=-W*.12,l=W*.42,a=(x-c)/l;return Math.abs(a)<1?Math.max(.6,W*.055)*(.5+.5*Math.cos(Math.PI*a)):0};
 if(gb0){const y0=-W*.075,y1=y0-W*.05,zb=-D*.62,zf=D/2,x1=W*.56,l1=W*.035;const X2=kisar(-bw,bw,bw/60);datar('alas',-X,-X,X,X,y1-.05);
  const px=X2.filter(x=>Math.abs(x)<=x1-l1).concat([]),kiri=[-bw,-x1-l1],kanan=[x1+l1,bw];px.unshift(-x1+l1);px.push(x1-l1);px.sort((a,b)=>a-b);
  pita('hutan',px,()=>zf,()=>zb,kub,kub).castShadow=true;for(const a of[kiri,kanan])pita('hutan',a,()=>zf,()=>zb,()=>0,()=>0);
  const muka=(m,X3,a,b,z)=>{const p=[];for(let i=0;i<X3.length-1;i++){const u=X3[i],v=X3[i+1];for(const q of[[u,a(u)],[u,b(u)],[v,b(v)],[u,a(u)],[v,b(v)],[v,a(v)]])p.push(q[0],q[1],z)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();const Q=new THREE.Mesh(g,MT2[m]??=(()=>{const c=MT[m].clone();c.onBeforeCompile=MT[m].onBeforeCompile;c.customProgramCacheKey=MT[m].customProgramCacheKey;c.side=THREE.DoubleSide;return c})());Q.receiveShadow=true;G.add(Q)};
  muka('gambut',px,kub,()=>y0,zf);muka('mineral',[-bw,bw],()=>y0,()=>y1,zf);for(const a of[kiri,kanan])muka('gambut',a,()=>0,()=>y0,zf);
  for(const s of[-1,1]){K('air',s*x1,-W*.012,(zf+zb)/2,l1*2,W*.02,zf-zb);muka('gambut',[s*x1-l1,s*x1+l1],()=>-W*.022,()=>y0,zf);K('gambut',s*(bw-.05),y0/2,(zf+zb)/2,.1,-y0,zf-zb);K('mineral',s*(bw-.05),(y0+y1)/2,(zf+zb)/2,.1,y0-y1,zf-zb)}
  for(let x=-x1+l1+2;x<x1-l1-1;x+=W*.03)K('batasH',x,kub(x)-W*.012,zf+.06,W*.018,W*.003,.05);
  cat(-W*.12,kub(-W*.12)+W*.12,D*.1,'Kubah gambut, zona inti');cat(-x1*.93,W*.05,D*.3,'Penyangga');cat(x1*.98,W*.055,D*.1,'Penyangga');cat(-W*.12,-W*.03,zf,'Lapisan gambut');cat(W*.27,-W*.012+kub(W*.27),zf,'Muka air tanah tinggi');cat(-W*.12,(y0+y1)/2,zf,'Tanah mineral')}
 else if(kali){pita('rumput',xs,()=>X,x=>N(x)+3,()=>-.02,()=>-.02);pita('rumput',xs,x=>F(x)-3,()=>-X,()=>-.02,()=>-.02);pita('lumpur',xs,x=>N(x)+3,x=>N(x)-1,()=>-.02,()=>-1.5);pita('lumpur',xs,x=>F(x)+1,x=>F(x)-3,()=>-1.5,()=>-.02);pita('air',xs,x=>N(x)+2,x=>F(x)-2,()=>-1,()=>-1)}
 else datar('rumput',-X,laut?tepi:-X,X,X,-.02);
 if(laut){K('air',0,-1.05,tepi-X/2+20,X*2,.1,X+40);if(t==='pantai')for(let i=0;i<9;i++)datar('pasir',-X,tepi-i*1.6-1.6,X,tepi-i*1.6+(i?0:9),i?-.02-i*.13:.0);else if(!pantaiPS)for(let i=0;i<5;i++)datar('lumpur',-X,tepi-i-1,X,tepi-i,-.05-i*.24)}
 // jalan
 if(!gb0){datar('trotoar',-X,Math.max(D/2,zj-2.75),X,zj,.12);datar('beton',-X,zj,X,zj+.25,.14);datar('aspal',-X,zj+.25,X,zj+L+.25,.03);datar('beton',-X,zj+L+.25,X,zj+L+.5,.14);for(let x=-90;x<90;x+=6)K('garis',x,.035,zj+.25+L/2,3,.02,.13);if(t==='jalan')for(const s of[.6,L-.1])K('garis',0,.035,zj+s,X*2,.02,.12);}jalanZ=zj+.25;uk={W,D,H:puncak,L,R:jr?jr[2]:0};
 if(!gb0)for(let x=-150;x<=150;x+=13+rnd()*5)if(Math.abs(x)>W*.5+14)T('pohon',x,zj+L+4+rnd()*3,.95);for(let i=0;i<(gb0?0:130);i++){const x=(rnd()-.5)*420,z=zj+L+14+rnd()*110;if(Math.abs(x)>W*.5+20)T('pohon',x,z,1.1)}
 if(!laut&&!gb0)for(let i=0;i<340;i++){const a=(rnd()-.5)*620,z=(kali?F(a)-(t==='sungai'?44:30):-D/2-9)-Math.pow(rnd(),.7)*230;T(rnd()<.2?'kelapa':'pohon',a,z,1.15)}
 const rumahTg=(x0,ww,i,dd=D)=>{const m=letak((q?q[0]:50)/100,(q?q[2]:30)/100,ww,dd),z0=D/2-dd,c=z0+dd/2+m.z;datar('ubin',x0-ww/2,z0,x0+ww/2,D/2,.1);datar('taman',x0-ww/2,D/2-m.g,x0+ww/2-jalur(ww),D/2,.14);const n=Math.max(1,(i*7+S.z)%Math.max(1,S.nM||2)+ (i%2));bangun(gy,x0,c,m.w,m.d,Math.min(n,S.nM||2),Tm,i+S.z);T('semak',x0-ww*.3,D/2-m.g*.5,1.1,.12);if(m.g>1.6)T('pohon',x0-ww*.1,D/2-m.g*.5,Math.min(.8,m.g*.2+.2))};
 let gb=null,U=null,E=null;const lot=[-W/2,-D/2,W/2,D/2];
 if(t==='deret'||t==='tapak'){const m=letak(S.B/100,q[2]/100,W,D),w0=jalur(W);datar('ubin',-W/2,-D/2,W/2,D/2,.1);if(m.g>.05)datar('taman',-W/2,D/2-m.g,W/2-w0,D/2,.15);datar('beton',W/2-w0,D/2,W/2,zj,.13);
  if(t==='deret'){const e=letak(q[0]/100,q[2]/100,W,D);U=[{...m,cx:0}];E=[{...e,cx:0}]}else{const dr=[-W/2,-D/2,W/2,D/2-m.g];const g0=q[2]/100*A/(W-w0),bl=S.B/100*A,sd2=dr[3]-dr[1];let ok=false;if(gy==='terminal'){ok=true;let hw=Math.sqrt(.6*bl*1.45),cw=Math.sqrt(.4*bl*4.2);const s=Math.min(1,W*.94/(hw+cw));hw*=s;cw*=s;let hd=.6*bl/hw,cd=.4*bl/cw;const zf=dr[3]-Math.min(12,Math.max(0,sd2-hd)*.35),xk=-(hw+cw)/2;U=[{cx:xk+hw/2,z:zf-hd/2,w:hw,d:hd},{cx:xk+hw+cw/2-.8,z:zf-hd*.5,w:cw,d:cd}];
    datar('aspal',xk+hw+1,U[1].z+cd/2+.4,W/2-1,Math.min(dr[3]-1,U[1].z+cd/2+8.5),.14);const bz=U[1].z+cd/2+3;if(bz<dr[3]-2)for(let x=xk+hw+8;x<xk+hw+cw-4;x+=15)bus(x,bz);if(dr[3]-zf>6)for(let x=xk+2;x<xk+hw;x+=5)parkir(x,dr[3]-2.6,Math.PI/2,Math.round(x+40))}
   else if(st1){ok=true;let w=Math.min(W*.86,Math.sqrt(bl*1.75)),d=bl/w;if(d>sd2*.95){d=sd2*.95;w=Math.min(W*.99,bl/d)}const z=dr[3]-Math.min(8,(sd2-d)*.45)-d/2,cx=-Math.min(3,(W-w)/2*.3);U=[{cx,z,w,d}];datar('taman',-W/2,-D/2,W/2-w0,D/2,.12);datar('ubin',Math.max(-W/2,cx-w/2-2.5),Math.max(-D/2,z-d/2-2.5),Math.min(W/2,cx+w/2+2.5),dr[3],.16);datar('ubin',cx+w/2,dr[3]-6,W/2,dr[3],.165);
    const pk=Math.floor((W/2-(cx+w/2)-w0)/3);for(let i=0;i<Math.min(4,pk);i++)parkir(cx+w/2+2.4+i*3,dr[3]-3,Math.PI/2,i);for(let i=0;i<60;i++){const x=-W/2+2+rnd()*(W-4),zz=-D/2+2+rnd()*(sd2-3);if((Math.abs(x-cx)>w/2+4||Math.abs(zz-z)>d/2+4)&&!(x>cx&&zz>dr[3]-9)&&rnd()<.6)T(rnd()<.75?'pohon':'semak',x,zz,.85,.1)}}
   if(!ok){U=massa(bl,q[0]/100*A,gy,dr,lot);E=massa(q[0]/100*A,q[0]/100*A,gy,[-W/2,-D/2,W/2,D/2-g0],lot)}if(st1)E=U;
   if(gy==='kantor'){K('putih',W/2-w0-1.2,3.4,D/2-1.2,.1,6.8,.1);K('merahD',W/2-w0-.3,6.3,D/2-1.2,1.8,.6,.04);K('kusen',W/2-w0-.3,5.7,D/2-1.2,1.8,.6,.04)}}gb={...m,cx:0};const ng=Math.max(1,Math.round((W-w0)/5.5));for(let i=0;i<ng&&m.g>.9;i++)if(!st1||Math.abs(-W/2+(W-w0)*(i+.5)/ng-U[0].cx)>U[0].w*.36)T('pohon',-W/2+(W-w0)*(i+.5)/ng,D/2-m.g*.55,Math.min(1,.28+m.g*.13));for(let x=-W/2+.5;x<W/2-w0-.3&&m.g>.4;x+=1)T('semak',x,D/2-.85,.8,.1);
  if(m.g>13&&!st1)for(let i=0;i<A/250;i++)T('pohon',-W/2+rnd()*(W-w0),D/2-3-rnd()*(m.g-5),.9);
  if(t==='deret'){for(const s of[-1,1])for(const j of[1,2,3])rumahTg(s*(W+.35)*j,W,j*2+(s>0?1:0));for(const s of[-1,1])K('putih',s*(W/2+.12),.75,0,.14,1.5,D-.1);
   for(const j of[-2,-1,0,1,2]){const x=j*(W+.35);if(gy==='rumah'){K('putih',x-w0/2,.55,D/2-.06,W-w0,.9,.12);K('kusen',x-w0/2,1.03,D/2-.06,W-w0+.1,.08,.2)}}if(m.g+m.z<D&&D/2-(m.z+m.d/2)>4.7)parkir(W/2-w0/2,D/2-2.5,Math.PI/2,1)}
  else for(const s of[-1,1]){K('putih',s*W/2,.8,0,.16,1.6,D);for(let i=0;i<5;i++)T('pohon',s*(W/2+7+rnd()*22),(rnd()-.5)*D,1)}}
 else if(q){const s=Math.sqrt(1-q[2]/100),b1=S.B/100*A,rs1=gy==='pendopo'?1.25:1.4,w1=Math.min(W*.92,Math.sqrt(b1*rs1)),d1=b1/w1,jr=Math.max(0,Math.min(t==='taman'?9:5,(D-d1)*.3)),sp=Math.max(0,Math.min(5,(W-w1)*.3)),Lw=st1?Math.min(W,w1+sp*2):W*s,Ld=st1?Math.min(D,d1+jr+3):D*s,x0=W/2-Lw,z0=D/2-Ld,tk=t==='hutan'||t==='bakau'||t==='sungai',b=Math.min(S.B/100*A,W*D*.97);
  if(t!=='bakau'&&t!=='sungai'&&!gb0)datar(t==='pantai'?'pasir':/saw|sayur|kolam/.test(t)?'tanah':'taman',-W/2,-D/2,W/2,D/2,.04);datar('ubin',x0,z0,W/2,D/2,.12);if(!gb0)datar('beton',W/2-Math.min(4,Lw*.4),D/2,W/2,zj,.13);
  if(st1)E=U=[{cx:W/2-sp-w1/2,z:D/2-jr-d1/2,w:w1,d:d1}];else U=massa(b,q[0]/100*A,gy,[x0,z0,W/2,D/2],lot),E=massa(q[0]/100*A,q[0]/100*A,gy,[x0,z0,W/2,D/2],lot);
  if(!gb0)for(const L of[E,U]){const s=Math.min(gsb(v[0])-(D/2-Math.max(...L.map(u=>u.z+u.d/2))),Math.min(...L.map(u=>u.z-u.d/2))+D/2);if(s>0)L.forEach(u=>{u.z-=s})}
  {const a=Math.min(...U.map(u=>u.cx-u.w/2)),c=Math.min(...U.map(u=>u.z-u.d/2));gb={w:W/2-a,d:D/2-c,cx:(W/2+a)/2,z:(D/2+c)/2}}
  const bebas=(x,z,r)=>!((x>x0-r&&z>z0-r)||(x>gb.cx-gb.w/2-r&&z>gb.z-gb.d/2-r&&x<gb.cx+gb.w/2+r&&z<gb.z+gb.d/2+r));
  const kisi=(st,j,s,jt=.3,y=0,mk=900)=>{const e=Math.max(st,Math.sqrt(A/mk));for(let x=-W/2+e/2;x<W/2;x+=e)for(let z=-D/2+e/2;z<D/2;z+=e){const a=x+(rnd()-.5)*e*jt,c=z+(rnd()-.5)*e*jt;if(bebas(a,c,j==='padi'||j==='semak'?.5:1.8))T(j,a,c,s,y)}};
  if(t==='hutan'){const e=Math.max(5,Math.sqrt(A*1.7/900));for(let x=-bw+3;x<bw-2;x+=e)for(let z=-D*.6;z<D/2-2;z+=e){const a=x+(rnd()-.5)*e*.7,c=z+(rnd()-.5)*e*.7;if(Math.abs(Math.abs(a)-W*.56)<W*.045||!bebas(a,c,2))continue;T('pohon',a,c,1.35+kub(a)/W*6,kub(a)-.1);if(rnd()<.6)T('semak',a+2,c+1.5,1.5,kub(a+2)-.05)}}
  if(kali){const jl=z=>-W*.12+W*.16*Math.sin(z/D*5);for(let z=-D/2+1;z<D/2;z+=1.1)K('ubin',jl(z),.06,z,2.2,.12,1.3);const e=Math.max(6,Math.sqrt(A/500));for(let x=-W/2+3;x<W/2;x+=e)for(let z=-D/2+3;z<D/2-1;z+=e){const a=x+(rnd()-.5)*4,c=z+(rnd()-.5)*4;if(bebas(a,c,2)&&Math.abs(a-jl(c))>2.6)T('pohon',a,c,1.1)}
   for(let z=-D/2+6;z<D/2-3;z+=13){K('gelap',jl(z)+1.7,1.6,z,.1,3.2,.1);K('kusen',jl(z)+1.7,3.2,z,.35,.35,.35);K('kayu',jl(z)-1.8,.45,z+4,.5,.08,1.6)}orang(jl(4),4,0xB94A32);orang(jl(-9),-9,0x2F6A8C);orang(jl(-10)+.7,-10,0xD8B04A,.8);
   for(let x=-150;x<150;x+=3.4){K('batas',x,.12,N(x)+13,2,.06,.45);K('batas',x,.12,F(x)-13,2,.06,.45)}
   for(let x=-150;x<150;x+=6+rnd()*3){T('pohon',x,F(x)-5-rnd()*6,1);if(Math.abs(x)>W/2+3)T('pohon',x,N(x)+4+rnd()*7,1)}
   for(const s of[-1,1])for(let i=0;i<4;i++){bangun('rumah',s*(W/2+12+i*15),D/2-9,10,10,1+i%2,8,i)}for(let i=-7;i<8;i++)bangun('rumah',i*17+rnd()*3,F(i*17)-23-rnd()*3,10.5,10,1+(i+8)%2,8,i+9);
   cat(0,0,zs(0),'Sungai');cat(-W*.32,1,N(-W*.32)+7,'Sempadan sungai');cat(W*.2,1,F(W*.2)-7,'Sempadan sungai');cat(-W*.1,7,F(-W*.1)-24,'Zona budi daya')}
  if(pantaiPS){for(let i=0;i<460;i++){const x=(rnd()-.5)*260,d=rnd()*5.5;K('batu',x,-.2-d*.33+rnd()*.3,tepi-.8-d,.9+rnd()*1.1,.8+rnd()*.7,.9+rnd()*.9,rnd()*3)}K('beton',0,.1,tepi+.1,520,1.5,.9);datar('ubin',-260,tepi+.5,260,tepi+5,.14);for(let x=-130;x<130;x+=2.6)K('kusen',x,1.2,tepi+.2,.1,.9,.1);K('kusen',0,1.65,tepi+.2,260,.08,.1);
   const jl=x=>-D*.12+D*.07*Math.sin(x/13);for(let x=-W/2;x<W/2;x+=1.1)if(bebas(x,jl(x),1))K('ubin',x,.08,jl(x),1.3,.12,2);for(let x=-140;x<140;x+=6.5)for(const z of[tepi+7,tepi+13,tepi+21]){const a=x+rnd()*3,c=z+rnd()*3;if(bebas(a,c,2)&&Math.abs(c-jl(a))>2)T(rnd()<.55?'kelapa':'pohon',a,c,1)}kisi(9,'pohon',1,.6);
   for(let x=-150;x<150;x+=3.4)K('batas',x,.14,D/2-.4,2,.06,.45);for(const s of[-1,1])for(let i=0;i<3;i++)bangun('rumah',s*(W/2+16+i*18),zj+L+9,12,10,1,8,i);for(let i=0;i<5;i++)orang(-W*.4+i*W*.2,tepi+2+rnd()*2,[0xB94A32,0x2F6A8C,0xD8B04A,0x5C7A4A,0xE9DCC3][i]);
   cat(-W*.15,0,tepi-30,'Laut');cat(-W*.38,1,tepi-3,'Penahan gelombang');cat(W*.12,1.6,tepi+3,'Jalur publik dan inspeksi');cat(-W*.1,4,D*.12,'Sempadan pantai, vegetasi pelindung');cat(-W*.05,1,D/2,'Batas sempadan, paling sedikit 100 m')}
  if(t==='taman'){kisi(9,'pohon',1.1,.8);datar('ubin',-W/2,D*.1-1,x0,D*.1+1,.1);datar('ubin',-W*.2-1,-D/2,-W*.2+1,D/2,.1);for(let i=0;i<8;i++){const x=-W/2+W*(i+.5)/9;if(bebas(x,D*.1+1.6,1)){K('kayu',x,.48,D*.1+1.6,1.5,.07,.45);K('gelap',x,.25,D*.1+1.6,1.2,.45,.08)}}for(let i=0;i<4;i++)orang(-W*.2+(rnd()-.5)*1.4,(rnd()-.5)*D*.8,[0xB94A32,0x2F6A8C,0xD8B04A,0x5C7A4A][i])}
  if(t==='makam'){for(let x=-W/2+2;x<W/2-1;x+=2.4)for(let z=-D/2+3;z<D/2-2;z+=4)if(bebas(x,z,1.2)&&Math.abs(x+W*.15)>1.6){K('nisan',x,.2,z,.95,.3,2);K('nisan',x,.55,z-.9,.5,.8,.12)}datar('ubin',-W*.15-1,-D/2,-W*.15+1,D/2,.1);kisi(15,'pohon',1.1,.5)}
  if(t==='pantai'){kisi(8,'kelapa',1,.8);kisi(6,'semak',1.2,1);for(let i=0;i<Math.min(6,W/7);i++){const x=-W/2+4+i*6;K('kayu',x,1.1,tepi+3,.06,2.2,.06);const p=new THREE.Mesh(new THREE.ConeGeometry(1.5,.55,10),MT['papan'+(i%3+1)]);p.position.set(x,2.3,tepi+3);p.castShadow=true;G.add(p);orang(x+1,tepi+2,[0xB94A32,0x2F6A8C,0xD8B04A][i%3])}}
  if(t==='bakau'){const e=Math.max(4.2,Math.sqrt(A/700)),b1=-W*.2,b2=W*.12;for(let x=-W/2-40;x<W/2+40;x+=e)for(let z=-D/2;z<D/2-2;z+=e){const a=x+(rnd()-.5)*e*.8,c=z+(rnd()-.5)*e*.8;if(!bebas(a,c,2.5)||Math.abs(a-b1)<1.6||Math.abs(a-b2)<1.6||c<-D/2+Math.sin(a/9)*3+2)continue;if(a<b1){if(rnd()<.75)T('bakau',a,c,.5,-.7)}else if(a<b2)T('bakau',a,c,1.12,-.6);else if(Math.abs(a-W*.24)>3.2&&rnd()<.5)T('bakau',a,c,.9,-.65)}
   for(let z=-D/2-3;z<D/2-6;z+=3.6){K('batasH',b1,-.75,z,.7,.12,2.2);K('batas',b2,-.75,z,.7,.12,2.2)}
   {const mx=W*.24,mz=-D*.22;for(const s of[-1,1])for(const u of[-1,1])K('kayu',mx+7+s*1.6,3.6,mz+u*1.6,.22,9,.22);K('kayu',mx+7,7.6,mz,4,.2,4);for(const s of[-1,1]){K('kayu',mx+7+s*1.9,8.3,mz,.1,1.1,3.9);K('kayu',mx+7,8.3,mz+s*1.9,3.9,1.1,.1)}for(const s of[-1,1])for(const u of[-1,1])K('kayu',mx+7+s*1.7,9,mz+u*1.7,.14,2.8,.14);limas(mx+7,mz,5,5,10.3,1.7,'genteng1');K('kayu',mx+3.6,.35,mz,7,.14,1.6);orang(mx+7,mz,0xD8B04A);
    cat(-W*.36,4,0,'Rehabilitasi');cat(-W*.04,9,0,'Zona inti');cat(mx+7,13,mz,'Pemanfaatan terbatas: menara pandang dan titian');cat(gb.cx,Tm+3,gb.z,'Pusat informasi')}
   for(const[x,z,ry]of[[W*.05,-D/2-14,.3],[-W*.3,-D/2-22,-.5]]){K('papan2',x,-.75,z,6,.7,1.6,ry);K('putih',x,-.1,z,1.8,1,1.2,ry)}K('kayu',W*.24,.35,-D*.06,1.8,.14,D*1.0);for(let z=-D*.55;z<D*.42;z+=3)for(const s of[-1,1])K('kayu',W*.24+s*.85,.3,z,.12,2.2,.12);datar('lumpur',x0-1,z0-1,W/2+1,D/2,.02);orang(W*.24,-D*.2,0xB94A32);orang(W*.24+.5,D*.1,0x2F6A8C)}
  if(t==='sawit')kisi(8,'sawit',1.05,.08);
  if(t==='sawah'){const xi=W/2+3.4;K('beton',xi-1.6,.1,-D*.2,.3,.7,D*1.4);K('beton',xi+1.6,.1,-D*.2,.3,.7,D*1.4);K('air',xi,.12,-D*.2,2.9,.2,D*1.4);for(const s of[-1,1])for(let x=0;x<3;x++)for(let z=0;z<4;z++)K(s<0?'rumput':'taman',s*(W/2+(s>0?16:9)+x*17),.03,D/2-9-z*17,15.8,.06,15.8);
   for(let i=-3;i<4;i++){const x=i*26-6;K('gelap',x,4.2,zj-2.6,.24,8.4,.24);K('gelap',x,7.6,zj-2.6,.14,.14,2)}for(const u of[-.8,.8])K('hitam',-6,7.7,zj-2.6+u,170,.05,.05);
   {const x=-W/2+4;K('kusen',x,1.4,D/2-.8,.12,2.8,.12);const s=papanN('Kawasan|Tanaman Pangan|P-1',3.4,2,'#1E6B45','#ffffff');s.position.set(x,3.1,D/2-.72);G.add(s)}
   cat(-W*.2,1.6,-D*.12,'Lahan tanaman pangan');cat(xi,.6,-D*.3,'Saluran irigasi');const p=Math.max(12,W/6);for(let x=-W/2;x<W/2-1;x+=p)for(let z=-D/2;z<D/2-1;z+=p){const a=Math.min(W/2,x+p)-.35,c=Math.min(D/2,z+p)-.35;if(a>x0&&c>z0){if(x+.35<x0)K('air',(x+.35+x0)/2,.03,(z+.35+c)/2,x0-x-.35,.08,c-z-.35)}else K('air',(x+.35+a)/2,.03,(z+.35+c)/2,a-x-.35,.08,c-z-.35)}
   const e=Math.max(.8,Math.sqrt(A/9000));for(let x=-W/2+.8;x<W/2;x+=e)for(let z=-D/2+.8;z<D/2;z+=e){if(((x+W/2)%p)<.7||((z+D/2)%p)<.7)continue;if(bebas(x,z,.6))T('padi',x,z,Math.max(1,e*1.1),.05)}}
  if(t==='sayur')for(let x=-W/2+1;x<W/2-1;x+=1.7){for(let z=-D/2+1;z<D/2-1;z+=Math.max(.9,A/5000))if(bebas(x,z,.7))T('semak',x,z,.72,.1)}
  if(t==='kolam'){cat(-W*.18,1.5,-D*.18,'Kolam atau tambak budi daya');for(let i=0;i<14;i++){const x=-W/2-4-rnd()*5;T('pohon',x,-D/2+D*i/14,1);T('pohon',W/2+4+rnd()*5,-D/2+D*i/14,1)}const p=Math.max(14,W/3.2);for(let x=-W/2;x<W/2-3;x+=p)for(let z=-D/2;z<D/2-3;z+=p){const a=Math.min(x+p,W/2)-1.3,c=Math.min(z+p,D/2)-1.3;if(a>x0-1&&c>z0-1||a-x<4||c-z<4)continue;K('beton',(x+a)/2+.65,.12,(z+c)/2+.65,a-x+.3,.3,c-z+.3);K('air',(x+a)/2+.65,.24,(z+c)/2+.65,a-x-.3,.1,c-z-.3);for(const u of[.32,.7]){const kx=x+(a-x)*u,kz=z+(c-z)*(u<.5?.35:.66);K('papan2',kx,.42,kz,1.7,.2,.9);for(let i=0;i<13;i++)K('busa',kx+(rnd()-.5)*3.2,.34+rnd()*.5,kz+(rnd()-.5)*2.4,.12+rnd()*.3,.08+rnd()*.35,.12+rnd()*.3,rnd()*3)}}}
  if(!['pantai','bakau','hutan','sungai'].includes(t))for(let x=-W/2;x<W/2-Math.min(4,Lw*.4);x+=2.5)K('kayu',x,.55,D/2,.1,1.1,.1)}
 else if(t==='air'){for(let x=-170;x<170;x+=5+rnd()*4){T(rnd()<.3?'kelapa':'pohon',x,F(x)-6-rnd()*13,1.05);if(Math.abs(x-4)>9)T(rnd()<.25?'kelapa':'pohon',x,N(x)+6+rnd()*8,1);T('semak',x+2,N(x)+4,1.4);T('semak',x-1,F(x)-4,1.4)}
  for(let i=-5;i<6;i++)if(i%4)bangun('rumah',i*21+4,F(i*21+4)-14,9,9,1,8,i+7);const nd=N(4);K('kayu',4,.3,nd-1,2.2,.16,11);for(let z=0;z<11;z+=2.6)for(const s of[-1,1])K('kayu',4+s,-.4,nd+4-z,.16,2.2,.16);K('kayu',4,.3,nd-6.5,9,.16,2.2);for(const s of[-4,-1.5,1.5,4])K('kayu',4+s,-.4,nd-6.6,.16,2.2,.16);orang(4,nd-3,0xB94A32);
  cat(-22,0,zs(-22),'Sungai');cat(-30,2,F(-30)-5,'Vegetasi tepi sungai');cat(4,1.6,nd-6,'Dermaga perahu');
  for(const[x,dz,r]of[[12,-8,.15],[-12,-14,-.4],[33,-19,.35]]){const z=N(x)+dz;const s=new THREE.Shape;s.moveTo(-3.4,0);s.quadraticCurveTo(-2.6,-.75,0,-.8);s.quadraticCurveTo(2.8,-.75,4,.35);s.lineTo(3,.05);s.lineTo(-3.4,.05);const b=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:1.3,bevelEnabled:true,bevelSize:.1,bevelThickness:.25}).translate(0,0,-.65),MT[x>0?'papan2':'papan3']);b.position.set(x,-.45,z);b.rotation.y=r;b.castShadow=true;G.add(b);K('putih',x-1.2*Math.cos(r),.2,z+1.2*Math.sin(r),1.6,1.2,1.1,r)}}
 else for(const s of[-1,1])for(let x=-140;x<140;x+=10)T('pohon',x,s<0?zj-4:zj+L+3,1.05);
 if(q&&!gb0){const g=Math.max(.16,Math.min(.5,W*.008)),y=.2;for(const z of[-D/2,D/2])K('batas',0,y,z,W+g,.05,g);for(const x of[-W/2,W/2])K('batas',x,y,0,g,.05,D)}
 if(gb&&q){const Tp=tinggi(gy,S.n),lg=S.B>q[0]+1e-6||Tp>Tm+.01||S.B*S.n/100>q[1]+1e-6||100-S.B<q[2]-1e-6;
  U.forEach((u,i)=>bangun(gy,u.cx,u.z,u.w,u.d,S.n,Tm,S.z+i,i));
  const lm=new THREE.LineDashedMaterial({color:lg?0xFF4A3D:0xffffff,dashSize:.7,gapSize:.4});
  if(gy==='lokal'&&!lg&&!st1){const a=Math.min(...E.map(e=>e.cx-e.w/2)),b=Math.max(...E.map(e=>e.cx+e.w/2)),c=Math.min(...E.map(e=>e.z-e.d/2)),d=Math.max(...E.map(e=>e.z+e.d/2)),l=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(b-a,Tm,d-c)),lm);l.computeLineDistances();l.position.set((a+b)/2,Tm/2+.12,(c+d)/2);G.add(l)}
  else E.forEach((e,i)=>{const l=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(e.w+.1,Tm,e.d+.1)),lm);l.computeLineDistances();l.position.set(e.cx,Tm/2+.12,e.z);G.add(l);const u=U[i];if(!u)return;
   if(Tp>Tm+.01)K('merah',u.cx,(Tp+Tm)/2+.1,u.z,u.w+.3,Tp-Tm+.1,u.d+.3);
   if(u.w*u.d>e.w*e.d*1.001){const y=Math.min(Tp,Tm),H=y/2+.1;if(U.lebar||Math.abs(u.cx-e.cx)>.05&&E.length>1){K('merah',u.cx,H,u.z,u.w+.3,y,u.d+.3);return}
    const z1=u.z+u.d/2,z2=e.z+e.d/2,z3=u.z-u.d/2,z4=e.z-e.d/2,x1=u.cx+u.w/2,x2=e.cx+e.w/2,x3=u.cx-u.w/2,x4=e.cx-e.w/2;if(z1-z2>.05)K('merah',u.cx,H,(z1+z2)/2+.1,u.w+.3,y,z1-z2+.2);if(z4-z3>.05)K('merah',u.cx,H,(z3+z4)/2-.1,u.w+.3,y,z4-z3+.2);if(x1-x2>.05)K('merah',(x1+x2)/2+.1,H,u.z,x1-x2+.2,y,u.d);if(x4-x3>.05)K('merah',(x3+x4)/2-.1,H,u.z,x4-x3+.2,y,u.d)}});
  const e=E[E.length-1],u=U[U.length-(U.k||1)],c=U[U.length-1-Math.floor(((U.k||1)-1)/2)];
  tanda={a:new THREE.Vector3(e.cx+e.w/2,Tm+.1,e.z+e.d/2),b:new THREE.Vector3(u.cx-u.w/2,Math.min(Tp,Tm)*.55,u.z+u.d/2),l:new THREE.Vector3(-W/2,.2,D/2),W,D,T:Tm,H:Tp,x:lg,U};uk.H=Math.max(Tp,Tm);uk.cx=c.cx;uk.cz=c.z;uk.gw=Math.min(c.w*1.4,40);uk.gd=c.d;orang(c.cx+c.w*.2,Math.min(D/2+1,c.z+c.d/2+1.6),0x2F6A8C);orang(c.cx+c.w*.2+.7,Math.min(D/2+1,c.z+c.d/2+1.8),0xC98B3B,.95)}
 ukr=null;if(U&&q&&!gb0)garisUkur(U,W,D);if(jr)ukurJalan(W,D,jr,q&&U?gsb(v[0]):0);tulisUkur(ukr&&ukr.J);$('mr').hidden=!jr;
 if(!gb0){orang(-W*.25,zj-1,0xB94A32);orang(W*.35+4,zj-1.2,0x5C7A4A)}
 selesai();R.domElement.setAttribute('aria-label',`Pemandangan 3D zona ${v[0]} ${v[1]}`+(q?`, bangunan ${S.n} lantai dengan KDB ${S.B}%`:''));cahaya();gerak(performance.now()/1000);perlu=true};
const cahaya=()=>{const a=(S.jam-6)/12*Math.PI,el=Math.max(.1,Math.sin(a)),r=Math.max(uk.W*(Z[S.z][3]==='deret'?3:1),uk.D)*.75+26,d=new THREE.Vector3(Math.cos(a),el*1.05,.48).normalize(),h=Math.pow(1-Math.min(1,el*1.25),1.6);
 sun.position.copy(d).multiplyScalar(r*2.2);sun.color.setRGB(1,.95-.32*h,.86-.52*h);sun.intensity=3.5-1.2*h;hemi.intensity=.6-.2*h;const s=sun.shadow.camera;s.left=s.bottom=-r;s.right=s.top=r;s.near=1;s.far=r*5;s.updateProjectionMatrix();R.shadowMap.needsUpdate=true;LU.sun.value.copy(d);LU.hr.value=h;sc.fog.color.setRGB(.60+.2*h,.72-.14*h,.80-.35*h);
 langit.visible=true;es.add(langit);const e=pm.fromScene(es,0,.1,2000);sc.add(langit);if(env)env.dispose();env=e;sc.environment=e.texture;perlu=true};
// ----- kamera -----
const C={t:new THREE.Vector3,r:40,a:.6,e:.45,k:1},C2={t:new THREE.Vector3,r:40,a:.6,e:.45,k:1};let perlu=true,mode='udara';
const t3=()=>Z[S.z][3];
const kamera=(m,langsung)=>{mode=m;C2.k=m==='atas'?4.4:1;const v=Z[S.z],d=v[3]==='deret',q=v[2],sp=cam.aspect<1?1.35:1,b=q?Math.max(uk.D*(d?1:.9),(d?1.35:1)*uk.W*.95,uk.H*1.5):45;
 if(m==='udara'){C2.t.set(0,q?uk.H*.3:0,uk.D*.03+(q?0:t3()==='air'?-uk.D*.2:uk.D*.5));C2.r=Math.max(24,b*(d?1.95:1.7))*sp;C2.a=v[0]==='LG'?.22:.5;C2.e=v[0]==='LG'?.34:v[3]==='air'?.52:.66}
 if(m==='atas'){const R=S.mr?uk.R||0:0;C2.t.set(0,0,R/2);C2.r=Math.max(20,Math.max(uk.D+R,uk.W)*1.75)*sp;C2.a=0;C2.e=1.55}
 if(m==='mata'){const w=q?Math.max(uk.gw,uk.H):20;C2.t.set((uk.cx||0)*(q?1:0),q?Math.max(2,uk.H*.42):2,q?uk.cz+uk.gd/2:uk.D/2);C2.a=.5;C2.r=Math.max(uk.D/2+9-(q?uk.cz+uk.gd/2:0),w*1.35)*sp;C2.e=Math.asin(Math.max(-.6,Math.min(.6,(1.75-C2.t.y)/C2.r)))}
 $('kam').querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===m));if(langsung||matchMedia('(prefers-reduced-motion:reduce)').matches){C.t.copy(C2.t);C.r=C2.r;C.a=C2.a;C.e=C2.e;C.k=C2.k}perlu=true};
$('kam').onclick=e=>{const k=e.target.dataset.k;if(k)kamera(k)};
{const P=new Map,el=R.domElement;let jr=0;el.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);try{el.setPointerCapture(e.pointerId)}catch(_){}jr=0});
 el.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;if(P.size===1){C2.a-=(e.clientX-p[0])*.006;C2.e=Math.max(-.02,Math.min(1.55,C2.e+(e.clientY-p[1])*.005));if(1.6-C2.t.y>Math.sin(C2.e)*C2.r)C2.e=Math.asin(Math.max(-1,Math.min(1,(1.6-C2.t.y)/C2.r)))}p[0]=e.clientX;p[1]=e.clientY;if(P.size===2){const[a,b]=[...P.values()],j=Math.hypot(a[0]-b[0],a[1]-b[1]);if(jr)zoom(jr/j);jr=j}perlu=true});
 const up=e=>{P.delete(e.pointerId);jr=0};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);const zoom=k=>{C2.r=Math.max(7,Math.min(480,C2.r*k));perlu=true};el.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.001))},{passive:false})}
const label=(el,p,s,x)=>{const q=p.clone().project(cam),w=V.clientWidth,h=V.clientHeight;el.hidden=q.z>1||Math.abs(q.x)>1||Math.abs(q.y)>1;if(el.hidden)return;el.textContent=s;el.className='tan'+(x?' m':'');const a=Math.max(4,Math.min(w-el.offsetWidth-4,(q.x+1)/2*w+8)),b=Math.max(4,(1-q.y)/2*h-30);el.style.transform=`translate(${a}px,${b}px)`};
const UE=[];const lukisUkur=()=>{const w=V.clientWidth,h=V.clientHeight,kcl=h<340,A=(ukr&&mode!=='mata'?[...ukr.titik.map(t=>[...t,'tan pg']),...(ukr.jl||[]),...(ukr.gs?[[ukr.gs[0],ukr.gs[1],'tan gs'+(ukr.gs[2]?' m':'')]]:[])]:[]).filter(q=>!kcl||/^(Depan|GSB|Badan|Rumija)/.test(q[1])).sort((x,y)=>kcl?/^GSB/.test(y[1])-/^GSB/.test(x[1]):0),kt=[];if(S.mr&&A.length)$('tt').hidden=$('tb').hidden=$('tl').hidden=true;else{const o=V.getBoundingClientRect();['tt','tb','tl'].forEach(i=>{const e=$(i);if(e.hidden)return;const q=e.getBoundingClientRect();kt.push([q.left-o.left,q.top-o.top,q.right-o.left,q.bottom-o.top])})}for(let i=0;i<Math.max(A.length,UE.length);i++){const e=UE[i]??=V.appendChild(document.createElement('div')),c=A[i];if(!c){e.hidden=true;continue}const q=c[0].clone().project(cam);if(q.z>1||Math.abs(q.x)>1.05||Math.abs(q.y)>1.05){e.hidden=true;continue}e.hidden=false;e.className=c[2];if(e.textContent!==c[1])e.textContent=c[1];const bw=e.offsetWidth,bh=e.offsetHeight,a=Math.max(4,Math.min(w-bw-4,(q.x+1)/2*w+(/^GSB/.test(c[1])?4:kcl&&/^Rumija/.test(c[1])?-bw-8:10)));let b=Math.max(4,Math.min(h-bh-4,(1-q.y)/2*h-bh/2));
 for(let n=0;n<6;n++){const t=kt.find(u=>a<u[2]+2&&u[0]<a+bw+2&&b<u[3]+2&&u[1]<b+bh+2);if(!t)break;b=t[3]+3}if(kcl&&b+bh>h-40){e.hidden=true;continue}kt.push([a,b,a+bw,b+bh]);e.style.transform=`translate(${a}px,${b}px)`}};
const CE=[];const lukisCat=()=>{const w=V.clientWidth,h=V.clientHeight,kecil=w<430,pk=[];['tt','tb','tl'].forEach(i=>{const e=$(i);if(!e.hidden)pk.push(e)});UE.forEach(e=>{if(!e.hidden)pk.push(e)});const R0=V.getBoundingClientRect(),kt=pk.map(e=>{const q=e.getBoundingClientRect();return[q.left-R0.left,q.top-R0.top,q.right-R0.left,q.bottom-R0.top]});for(let i=0;i<Math.max(CT.length,CE.length);i++){let e=CE[i];if(!e){e=CE[i]=document.createElement('div');e.className='tan cat';V.append(e)}const c=CT[i];if(!c||mode==='mata'){e.hidden=true;continue}const q=c[0].clone().project(cam),x=(q.x+1)/2*w,y=(1-q.y)/2*h;if(q.z>1||x<0||x>w||y<0||y>h){e.hidden=true;continue}e.hidden=false;if(e.textContent!==c[1])e.textContent=c[1];e.style.fontSize=kecil?'10.5px':'';const bw=e.offsetWidth,bh=e.offsetHeight,a=Math.max(4,Math.min(w-bw-4,x-bw/2)),b=Math.max(4,Math.min(h-bh-4,y-bh/2)),k=[a,b,a+bw,b+bh];if(kt.some(u=>k[0]<u[2]+2&&u[0]<k[2]+2&&k[1]<u[3]+2&&u[1]<k[3]+2)){e.hidden=true;continue}kt.push(k);e.style.transform=`translate(${a}px,${b}px)`}};
const lukis=()=>{const R0=C.r;cam.fov=2*Math.atan(Math.tan(.3665)/C.k)*57.2958;cam.near=C.k>2?C.r*C.k*.5:.5;cam.updateProjectionMatrix();sc.fog.near=90*C.k;sc.fog.far=900*C.k;langit.visible=C.k<2;C.r*=C.k;cam.position.set(C.t.x+Math.sin(C.a)*Math.cos(C.e)*C.r,C.t.y+Math.sin(C.e)*C.r,C.t.z+Math.cos(C.a)*Math.cos(C.e)*C.r);C.r=R0;cam.lookAt(C.t);cam.updateMatrixWorld();langit.position.copy(cam.position);R.render(sc,cam);if(tanda){label($('tt'),tanda.a,`Batas tinggi ${f(tanda.T)} m`,false);label($('tb'),tanda.b,`${SATU[Z[S.z][0]]?.[2]||"Bangunan"} ${f(tanda.H,1)} m, ${S.n} lantai`,tanda.x);label($('tl'),tanda.l,`Lahan ${f(tanda.W,1)} × ${f(tanda.D,1)} m`,false);$('tl').className='tan kl';$('tl').style.transform+=' translateY(34px)';const u=$('tt').getBoundingClientRect(),w=$('tb').getBoundingClientRect();if(!$('tt').hidden&&!$('tb').hidden&&u.left<w.right+4&&w.left<u.right+4&&u.top<w.bottom+4&&w.top<u.bottom+4)$('tt').style.transform+=` translateY(${w.top-u.top-u.height-5}px)`}else $('tt').hidden=$('tb').hidden=$('tl').hidden=true;lukisUkur();lukisCat()};
const diam=matchMedia('(prefers-reduced-motion:reduce)').matches;let t0=0;
const gerak=s=>{M.forEach((m,i)=>{const kn=i===1,L=uk.L||7,x=((s*(7+i)+i*70)%240)-120;m.position.set(kn?-x:x,.03,jalanZ+L*(kn?.27:.75));m.rotation.y=kn?Math.PI:0});MT.air.normalMap.offset.set(s*.006,s*.004)};MT.air.normalMap.repeat.set(170,110);
const putar=ms=>{requestAnimationFrame(putar);if(window.__uji||document.hidden||!V.isConnected||!V.clientWidth)return;const dt=Math.min(.1,(ms-t0)/1000);t0=ms;const k=1-Math.exp(-dt*7),d=Math.abs(C2.r-C.r)/C.r+Math.abs(C2.a-C.a)+Math.abs(C2.e-C.e)+C2.t.distanceTo(C.t)/C.r;C.r+=(C2.r-C.r)*k;C.a+=(C2.a-C.a)*k;C.k+=(C2.k-C.k)*k;C.e+=(C2.e-C.e)*k;C.t.lerp(C2.t,k);if(!diam)gerak(ms/1000);if(!diam||perlu||d>.0005){perlu=false;lukis()}};
new ResizeObserver(()=>{const w=V.clientWidth,h=V.clientHeight;if(!w||!h)return;const a=cam.aspect;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if((a<1)!==(cam.aspect<1))kamera(mode,true);perlu=true}).observe(V);
gerak(9);requestAnimationFrame(putar);
return{susun,cahaya,luas:()=>tanda&&[tanda.U.reduce((a,u)=>a+u.w*u.d,0)/S.A*100,tanda.U.length,tanda.U.every(u=>u.cx-u.w/2>=-tanda.W/2-.01&&u.cx+u.w/2<=tanda.W/2+.01&&u.z-u.d/2>=-tanda.D/2-.01&&u.z+u.d/2<=tanda.D/2+.01)],kamera,get mode(){return mode},uji:()=>{C.t.copy(C2.t);C.r=C2.r;C.a=C2.a;C.e=C2.e;C.k=C2.k;lukis();return R.info.render}}}

// ===== KENDALI =====
let antre=0;const ubah=(kam)=>{panel();const q=lim();if(q){const b=S.B,n=S.n;batas();S.nM=S.n;S.B=b;S.n=n}cancelAnimationFrame(antre);antre=requestAnimationFrame(()=>{if(gl){gl.susun();if(kam)gl.kamera(gl.mode,kam===2)}});saat(Z[S.z][0],S.A)};
$('luas').oninput=e=>{S.A=+e.target.value;ubah(1)};$('kdb').oninput=e=>{S.B=+e.target.value;ubah()};$('lantai').oninput=e=>{S.n=+e.target.value;ubah()};
for(const i of['t4','bn'])$(i).onchange=e=>{S[i]=e.target.checked;batas();ubah()};
$('mr').onclick=()=>{S.mr=!S.mr;if(S.mr&&!akar.querySelector('.t3.kosong'))$('bsr').click();ubah();gl?.kamera(S.mr?'atas':'udara')};
$('ps').onclick=e=>{const k=e.target.dataset.t;if(k&&k!==S.ps){S.ps=k;ubah(2)}};
$('jam').oninput=e=>{S.jam=+e.target.value;panel();gl?.cahaya()};$('maks').onclick=()=>{batas();ubah()};
const pilih=(z,A)=>{const i=Z.findIndex(v=>v[0]===z);if(i<0)return;const baru=i!==S.z||!S.siap;if(baru){S.z=i;S.siap=true;awal()}if(A&&Z[i][2]&&A!==S.A)S.A=A;else if(!baru)return;ubah(baru?2:1)};
return{pilih,S,gl,layar:$('view'),ada:!!gl};
};
})();
