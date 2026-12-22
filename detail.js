// Mesin halaman detail. Isi mobil ada di data.js.
{
const M=MOBIL.find(m=>m.u==document.body.dataset.u),kata=M.n.split(' '),akhir=kata.pop(),awal=kata.length?kata.join(' ')+' ':'';
const TIPE=M.tipe.map(([n,k,p,s])=>({n,k,p,s})),WARNA=M.warna,FOTO=[...(M.foto||[]).map(([im,a])=>({im,a})),{im:M.img,a:'Toyota '+M.n+' dilihat dari depan',c:1}];
const IKON={
"petir": "<path d=\"M13 3L5 13.500h6L10 21l8-10.500h-6z\"/>",
"baterai": "<rect x=\"3\" y=\"7\" width=\"15\" height=\"10\" rx=\"2.500\"/><path d=\"M21 10.500v3M7 10.500v3M10.500 10.500v3\"/>",
"orang": "<circle cx=\"9\" cy=\"8\" r=\"3.500\"/><path d=\"M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500\"/>",
"aman": "<path d=\"M12 3l7.500 3v5.500c0 4.700-3.200 8-7.500 9.500-4.300-1.500-7.500-4.800-7.500-9.500V6z\"/><path d=\"M8.800 12l2.300 2.300 4.300-4.500\"/>",
"mesin": "<path d=\"M7 9h7l2.500 2.500H19V18h-3l-2 2H8l-2-2V9zM10.500 9V5.500M8 5.500h5M3 11v5M3 13.500h3M21.500 12.500V17\"/>",
"setir": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"2.300\"/><path d=\"M3.300 10.500l6.500 1M20.700 10.500l-6.500 1M12 14.300V21\"/>",
"dompet": "<path d=\"M4 7.500V18a2 2 0 0 0 2 2h14V8H6a2 2 0 0 1 0-4h11.500v4\"/><path d=\"M16 14h.01\"/>",
"ukuran": "<path d=\"M3 8.500h18v7H3zM7 8.500v3M11 8.500v4M15 8.500v3M19 8.500v0\"/>",
"jalan": "<path d=\"M8 4L4 20M16 4l4 16M12 5v2.500M12 11v2.500M12 17v2.500\"/>",
"pintu": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2.500\"/><path d=\"M12 4v16M15 12h2.500M9 12H6.500\"/>",
"bintang": "<path d=\"M12 3.500l2.600 5.400 5.900.800-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900-4.300-4.100 5.900-.800z\"/>"
};
document.getElementById('atas').innerHTML=`<div class="w jejak"><a href="index.html">Beranda</a> / <a href="index.html#mobil">Mobil</a> / ${M.n}</div>
<section class="du"><div class="w">
<div class="ki"><div class="foto"><img id="besar" alt=""></div><div class="mini" id="mini" role="group" aria-label="Pilih foto"></div><ul class="cepat" id="cp"></ul></div>
<div class="beli"><span class="tag">${M.t}</span><h1>Toyota ${awal}<em>${akhir}</em></h1><p class="soft">${M.k}</p>
<fieldset><legend>Tipe</legend><div class="tp" id="tp"></div></fieldset>
<fieldset><legend>Warna: <span id="wn"></span></legend><div class="wr" id="wr"></div></fieldset>
<p class="hr" style="margin-top:20px"><small>Harga contoh, OTR Jakarta</small><span id="hr" aria-live="polite"></span></p><p class="soft" id="ci"></p>
<div class="bt"><button class="btn" id="minta">Minta penawaran</button><button class="btn o" data-w="test">Jadwalkan test drive</button></div><p class="note">Foto dapat berbeda dari tipe dan warna yang dipilih. Warna tertentu bisa menambah harga. Stok dan harga akhir dikonfirmasi lewat chat.</p></div></div></section>
<section class="prod"><div class="w"><div class="mid"><h2>Kenapa memilih <em>${M.n}</em></h2></div><div class="ung">${M.unggul.map(u=>`<article><svg viewBox="0 0 24 24" aria-hidden="true">${IKON[u[0]]}</svg><h3>${u[1]}</h3><p>${u[2]}</p></article>`).join("")}</div></section>
<section id="spek"><div class="w"><div class="mid">${M.tipe.length>1?`<h2>Spesifikasi dan <em>beda tipe</em></h2><p class="soft">Kolom merah adalah tipe yang sedang Anda pilih.</p>`:`<h2>Spesifikasi <em>${M.n}</em></h2>`}</div><div class="tb" tabindex="0" role="region" aria-label="Tabel spesifikasi"><table id="tabel"></table></div><p class="note" style="margin-top:14px">Data contoh untuk preview. Cocokkan dengan brosur resmi Toyota sebelum dipakai.</p></div></section>
<section class="sim" id="kredit"><div class="w"><div class="l"><h2>Simulasi kredit <em>${M.n}</em></h2>
<div class="f"><label for="sm">Tipe</label><select id="sm"></select></div>
<div class="f"><div><label for="dp">Uang muka</label><span id="dpv"></span></div><input type="range" id="dp" min="10" max="70" step="5" value="25"></div>
<div class="f"><span id="tl">Tenor (tahun)</span><div class="ten" id="ten" role="group" aria-labelledby="tl"></div></div>
<div class="f"><div><label for="bg">Bunga flat per tahun</label><span id="bgv"></span></div><input type="range" id="bg" min="0" max="10" step="0.5" value="5"></div></div>
<div class="out">Perkiraan cicilan per bulan<div class="big" id="cic" aria-live="polite"></div><dl><div><dt>Harga mobil</dt><dd id="o1"></dd></div><div><dt>Uang muka</dt><dd id="o2"></dd></div><div><dt>Pokok pinjaman</dt><dd id="o3"></dd></div><div><dt>Total bunga</dt><dd id="o4"></dd></div></dl><button class="btn" id="kirim">Kirim simulasi ke sales</button><p class="note">Bunga hanya asumsi. Belum termasuk asuransi, provisi, dan biaya admin.</p></div></div></section>
<section><div class="w"><div class="mid"><h2>Bandingkan dengan <em>mobil lain</em></h2></div><div id="lain"></div></div></section>`;
const $=i=>document.getElementById(i),rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
let t=M.awal||0,w=0,tenor=5;
const nama=()=>`Toyota ${M.n} tipe ${TIPE[t].n}`;
const show=m=>{$('dt').textContent='Pesan WhatsApp siap dikirim';$('msg').textContent=m;$('msg').className='wa';$('dlg').showModal()};
const wa=m=>WA?window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank','noopener'):show(m);
$('cp').innerHTML=M.ringkas.map(r=>`<li><b>${r[0]}</b>${r[1]}</li>`).join('');
$('mini').innerHTML=FOTO.map((f,i)=>`<button data-f="${i}" aria-label="Foto ${i+1}: ${f.a}"><img src="${f.im}" alt=""></button>`).join('');
$('tp').innerHTML=TIPE.map((x,i)=>`<button type="button" data-t="${i}">${x.n}<small>${x.k}</small></button>`).join('');
$('wr').innerHTML=WARNA.map((x,i)=>`<button type="button" data-c="${i}" aria-label="${x[0]}" title="${x[0]}" style="background-color:${x[1]}"></button>`).join('');
$('sm').innerHTML=TIPE.map((x,i)=>`<option value="${i}">${x.n}, ${rp(x.p)}</option>`).join('');
const LAIN=MOBIL.filter(m=>m!=M).sort((a,b)=>(b.t==M.t)-(a.t==M.t)||Math.abs(a.p-M.p)-Math.abs(b.p-M.p)).slice(0,4);
$('lain').innerHTML=LAIN.map(c=>`<article class="car"><b>${c.t}</b><div class="st"><img class="unit" src="${c.img}" alt="Toyota ${c.n}" width="312" height="180" loading="lazy"></div><div class="in"><h3>${c.n}</h3><p class="hg" style="margin:8px 0 12px"><small>Harga mulai</small>${rp(c.p)}</p><a class="btn o" href="${c.u}">Lihat detail</a></div></article>`).join('');
const tekan=(id,k)=>[...$(id).children].forEach((b,i)=>b.setAttribute('aria-pressed',i==k));
const foto=i=>{const f=FOTO[i],b=$('besar');b.src=f.im;b.alt=f.a;b.className=f.c?'kecil':'';tekan('mini',i)};
const calc=()=>{const p=TIPE[t].p,b=$('bg').value/100,dp=p*$('dp').value/100,pk=p-dp,bu=pk*b*tenor,x=(pk+bu)/(tenor*12);
$('dpv').textContent=$('dp').value+'%';$('bgv').textContent=(b*100).toLocaleString('id-ID')+'%';$('cic').textContent=rp(x);$('o1').textContent=rp(p);$('o2').textContent=rp(dp);$('o3').textContent=rp(pk);$('o4').textContent=rp(bu);
$('ten').innerHTML=[1,2,3,4,5,6,7,8].map(y=>`<button type="button" data-y="${y}" aria-label="${y} tahun" aria-pressed="${y==tenor}">${y}</button>`).join('');return{dp,x}};
const tipe=i=>{t=+i;const p=TIPE[t].p;tekan('tp',t);$('sm').value=t;$('hr').textContent=$('bt2').textContent=rp(p);$('bt1').textContent=M.n+' '+TIPE[t].n;
$('ci').innerHTML=`Cicilan sekitar <b>Rp${(p*.75*1.25/60/1e6).toLocaleString('id-ID',{maximumFractionDigits:1})} juta</b>/bulan. Uang muka 25%, tenor 5 tahun, bunga flat 5%. <a href="#kredit">Ubah hitungan</a>`;
$('tabel').innerHTML=`<thead><tr><th scope="col">Data</th>${TIPE.map((x,k)=>`<th scope="col"${k==t&&TIPE.length>1?' class="on"':''}>${x.n}</th>`).join('')}</tr></thead><tbody>${[['Harga contoh',...TIPE.map(x=>x.p<1e9?'Rp'+(x.p/1e6).toLocaleString('id-ID')+' juta':rp(x.p))],...M.spek].map(r=>`<tr><th scope="row">${r[0]}</th>${r.length>2?r.slice(1).map((v,k)=>`<td${k==t?' class="on"':''}>${v}</td>`).join(''):`<td colspan="${TIPE.length}">${r[1]}</td>`}</tr>`).join('')}</tbody>`;calc()};
const warna=i=>{w=+i;tekan('wr',w);$('wn').textContent=WARNA[w][0]};
tipe(t);warna(0);foto(0);$('mini').hidden=FOTO.length<2;
$('mini').onclick=e=>{const b=e.target.closest('button');if(b)foto(+b.dataset.f)};
$('tp').onclick=e=>{const b=e.target.closest('button');if(b){tipe(b.dataset.t);foto(TIPE[t].s??0)}};
$('wr').onclick=e=>{const b=e.target.closest('button');if(b)warna(b.dataset.c)};
$('sm').oninput=e=>{tipe(e.target.value);foto(TIPE[t].s??0)};
['dp','bg'].forEach(i=>$(i).oninput=calc);
$('ten').onclick=e=>{const y=e.target.dataset.y;if(y){tenor=+y;calc();document.querySelector(`[data-y="${y}"]`).focus()}};
$('minta').onclick=$('minta2').onclick=()=>wa(`Halo Sales Toyota Jaya, saya tertarik dengan ${nama()}.\nWarna: ${WARNA[w][0]}\nMohon info harga dan stoknya.`);
$('kirim').onclick=()=>{const{dp,x}=calc();wa(`Halo Sales Toyota Jaya, saya ingin kredit ${nama()}.\nUang muka: ${rp(dp)}\nTenor: ${tenor} tahun\nPerkiraan cicilan: ${rp(x)} per bulan\nMohon hitungan resminya.`)};
const PESAN={chat:()=>`Halo Sales Toyota Jaya, saya ingin bertanya tentang ${nama()}.`,test:()=>`Halo Sales Toyota Jaya, saya ingin test drive ${nama()}.\nHari dan jam:`,tukar:()=>`Halo Sales Toyota Jaya, saya ingin tukar tambah ke ${nama()}.\nMobil lama:\nTahun:\nKilometer:`,servis:()=>'Halo Sales Toyota Jaya, saya ingin booking servis.\nMobil dan tahun:\nHari dan jam:',aks:()=>`Halo Sales Toyota Jaya, saya ingin bertanya tentang aksesori Toyota ${M.n}.`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b)wa(PESAN[b.dataset.w]())});
$('tutup').onclick=()=>$('dlg').close();
const men=o=>{$('nav').classList.toggle('open',o);$('menu').setAttribute('aria-expanded',o)};
$('menu').onclick=()=>men(!$('nav').classList.contains('open'));$('nav').onclick=()=>men(false);
}
