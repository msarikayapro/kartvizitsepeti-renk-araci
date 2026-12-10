/*! Kartvizit Sepeti Renk Aracı v1.0.1 · MIT Lisansı · kartvizitsepeti.com.tr */
(function(){
var A=window.KSR_AYAR||{},K='ksr-v1',WA=A.whatsapp||'905510208951',MAX=A.enFazla||15,FIRMA=A.firma||'Kartvizit Sepeti',ALT=A.altBilgi||'kartvizitsepeti.com.tr · WhatsApp 0 551 020 89 51';
function ready(f){document.readyState!='loading'?f():document.addEventListener('DOMContentLoaded',f)}
function rgb(h){var n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]}
function cmyk(h){var c=rgb(h).map(function(x){return x/255}),k=1-Math.max.apply(0,c);if(k>=1)return'0/0/0/100';return c.map(function(x){return Math.round((1-x-k)/(1-k)*100)}).concat(Math.round(k*100)).join('/')}
function koyu(h){var c=rgb(h);return c[0]*.299+c[1]*.587+c[2]*.114<150}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function hx(v){v=String(v||'').trim().replace('#','');if(/^[0-9a-f]{3}$/i.test(v))v=v.replace(/(.)/g,'$1$1');return/^[0-9a-f]{6}$/i.test(v)?v.toUpperCase():''}
ready(function(){
var yer=document.querySelector(A.secici||'.stil-ks-renk-yer,[data-renk-araci]'),D=window.KSR_D;if(!yer||!D)return;
var R=document.createElement('div');R.className='ksr';yer.parentNode.replaceChild(R,yer);
var S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}S=S||{i:[],ad:'',not:''};
function kaydet(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
var C=[];D.c.forEach(function(f){f[1].split(';').forEach(function(x){x=x.split(':');C.push({f:f[0],ad:x[0],h:x[1]})})});
var P=D.p.map(function(x){x=x.split('|');return{ad:x[0],ip:x[1],h:x[2].split(',')}});
R.innerHTML='<div class="ksr-sek"><button data-s="r" class="on">Renkler</button><button data-s="p">Hazır paletler</button><button data-s="k">Kendi rengim / logom</button></div>'+
'<div class="ksr-ana"><div class="ksr-sol">'+
'<div class="ksr-pan" data-p="r"><input class="ksr-ara" type="search" placeholder="Renk ara: lacivert, bordo, #1F2A44…"><div class="ksr-chip"></div><div class="ksr-grid"></div></div>'+
'<div class="ksr-pan" data-p="p" hidden><div class="ksr-pgrid"></div></div>'+
'<div class="ksr-pan" data-p="k" hidden><div class="ksr-kendi"><label>Renk<input type="color" class="ksr-col" value="#F28F1D"></label><label>HEX kodu<input class="ksr-hex" value="#F28F1D" maxlength="7"></label><label>Renge bir ad verin<input class="ksr-kad" placeholder="ör. Logo turuncusu"></label><button class="ksr-ekle">Seçimlerime ekle</button></div>'+
'<div class="ksr-logo"><label class="ksr-yukle">Logonuzdan renk alın<input type="file" accept="image/*" hidden></label><p>Logonuzu ya da bir görseli seçin, sonra rengini almak istediğiniz noktaya dokunun.</p><canvas hidden></canvas></div></div>'+
'</div><aside class="ksr-sag"><h3>Seçimlerim <span class="ksr-say"></span></h3><div class="ksr-liste"></div>'+
'<input class="ksr-ad" placeholder="Adınız / firma adınız"><textarea class="ksr-gnot" rows="2" placeholder="Genel not (ör. kabartmalı kartvizit için, logo yeniden çizilecek)"></textarea>'+
'<div class="ksr-btns"><button class="ksr-wa">WhatsApp\'tan gönder</button><button class="ksr-pdf">PDF olarak kaydet</button><button class="ksr-kop">Metni kopyala</button><button class="ksr-sil">Temizle</button></div>'+
'<p class="ksr-uyari">Ekrandaki renkler baskıda birebir aynı görünmeyebilir. CMYK değerleri yaklaşıktır; baskı öncesi kontrol ederiz.</p></aside></div>'+
'<p class="ksr-lis">Kartvizit Sepeti Renk Aracı · <a href="https://github.com/msarikayapro/kartvizitsepeti-renk-araci" target="_blank" rel="noopener">açık kaynak (MIT)</a> · seçimleriniz yalnızca bu cihazda saklanır</p><button class="ksr-git">Seçimlerim (<b>0</b>)</button>';
function $(s){return R.querySelector(s)}
var fam='Tümü',ara='';
$('.ksr-chip').innerHTML=['Tümü'].concat(D.c.map(function(f){return f[0]})).map(function(f){return'<button class="'+(f==fam?'on':'')+'">'+f+'</button>'}).join('');
function var1(h){for(var i=0;i<S.i.length;i++)if(S.i[i].h.length==1&&S.i[i].h[0]==h)return i;return-1}
function varP(ad){for(var i=0;i<S.i.length;i++)if(S.i[i].p&&S.i[i].ad==ad)return i;return-1}
function ekle(o){if(S.i.length>=MAX){alert('En fazla '+MAX+' seçim ekleyebilirsiniz.');return}S.i.push(o)}
function grid(){var q=ara.toLowerCase().replace('#','');$('.ksr-grid').innerHTML=C.filter(function(c){return(fam=='Tümü'||c.f==fam)&&(!q||c.ad.toLowerCase().indexOf(q)>-1||c.h.toLowerCase().indexOf(q)==0)}).map(function(c){return'<button class="ksr-sw'+(var1(c.h)>-1?' on':'')+(koyu(c.h)?' k':'')+'" data-h="'+c.h+'" data-a="'+esc(c.ad)+'" style="background:#'+c.h+'"><b>'+esc(c.ad)+'</b><i>#'+c.h+'</i></button>'}).join('')||'<p class="ksr-bos">Bu aramaya uygun renk bulunamadı. "Kendi rengim" sekmesinden HEX kodu ile ekleyebilirsiniz.</p>'}
function pgrid(){$('.ksr-pgrid').innerHTML=P.map(function(p,i){return'<button class="ksr-pal'+(varP(p.ad)>-1?' on':'')+'" data-i="'+i+'"><span>'+p.h.map(function(h){return'<i style="background:#'+h+'"></i>'}).join('')+'</span><b>'+esc(p.ad)+'</b><small>'+esc(p.ip)+'</small></button>'}).join('')}
function liste(){var L=$('.ksr-liste');$('.ksr-say').textContent=S.i.length?'('+S.i.length+')':'';$('.ksr-git b').textContent=S.i.length;
L.innerHTML=S.i.length?S.i.map(function(o,i){var tek=o.h.length==1;return'<div class="ksr-it"><div class="ksr-its">'+o.h.map(function(h){return'<i style="background:#'+h+'" title="#'+h+'"></i>'}).join('')+'</div><div class="ksr-itb"><b>'+(o.p?'Palet: ':'')+esc(o.ad)+'</b><small>'+(tek?'#'+o.h[0]+' · RGB '+rgb(o.h[0]).join(', ')+' · CMYK '+cmyk(o.h[0]):o.h.map(function(h){return'#'+h}).join(' '))+'</small><textarea data-i="'+i+'" rows="2" placeholder="Not: bu rengi nerede kullanalım? (logo, zemin, yazı…)">'+esc(o.not)+'</textarea></div><button class="ksr-x" data-i="'+i+'" aria-label="Kaldır">×</button></div>'}).join(''):'<p class="ksr-bos">Henüz seçim yok. Renklere ya da paletlere dokunarak ekleyin.</p>'}
function hepsi(){grid();pgrid();liste();kaydet()}
R.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!R.contains(b))return;var i;
if(b.parentNode.classList.contains('ksr-sek')){R.querySelectorAll('.ksr-sek button').forEach(function(x){x.classList.toggle('on',x==b)});R.querySelectorAll('.ksr-pan').forEach(function(p){p.hidden=p.getAttribute('data-p')!=b.getAttribute('data-s')})}
else if(b.parentNode.classList.contains('ksr-chip')){fam=b.textContent;R.querySelectorAll('.ksr-chip button').forEach(function(x){x.classList.toggle('on',x==b)});grid()}
else if(b.classList.contains('ksr-sw')){i=var1(b.getAttribute('data-h'));i>-1?S.i.splice(i,1):ekle({ad:b.getAttribute('data-a'),h:[b.getAttribute('data-h')],not:''});hepsi()}
else if(b.classList.contains('ksr-pal')){var p=P[b.getAttribute('data-i')];i=varP(p.ad);i>-1?S.i.splice(i,1):ekle({ad:p.ad,p:1,h:p.h.slice(),not:''});hepsi()}
else if(b.classList.contains('ksr-x')){S.i.splice(+b.getAttribute('data-i'),1);hepsi()}
else if(b.classList.contains('ksr-ekle')){var h=hx($('.ksr-hex').value);if(!h){alert('Geçerli bir HEX kodu girin (ör. #1F2A44).');return}if(var1(h)<0)ekle({ad:$('.ksr-kad').value.trim()||'Özel renk',h:[h],not:''});$('.ksr-kad').value='';hepsi()}
else if(b.classList.contains('ksr-sil')){if(S.i.length&&confirm('Tüm seçimler silinsin mi?')){S.i=[];hepsi()}}
else if(b.classList.contains('ksr-git')){$('.ksr-sag').scrollIntoView({behavior:'smooth'})}
else if(b.classList.contains('ksr-wa')||b.classList.contains('ksr-kop')||b.classList.contains('ksr-pdf')){if(!S.i.length){alert('Önce en az bir renk ya da palet seçin.');return}
if(b.classList.contains('ksr-wa'))window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(metin()),'_blank');else if(b.classList.contains('ksr-kop'))kopya(b);else pdf()}});
R.addEventListener('input',function(e){var t=e.target;if(t.matches('.ksr-liste textarea')){S.i[+t.getAttribute('data-i')].not=t.value;kaydet()}else if(t.matches('.ksr-ad')){S.ad=t.value;kaydet()}else if(t.matches('.ksr-gnot')){S.not=t.value;kaydet()}else if(t.matches('.ksr-ara')){ara=t.value.trim();grid()}else if(t.matches('.ksr-col')){$('.ksr-hex').value=t.value.toUpperCase()}else if(t.matches('.ksr-hex')){var h=hx(t.value);if(h)$('.ksr-col').value='#'+h}});
$('.ksr-ad').value=S.ad;$('.ksr-gnot').value=S.not;
var cv=$('.ksr-logo canvas'),cx=cv.getContext('2d');
$('.ksr-logo input').addEventListener('change',function(){var f=this.files[0];if(!f)return;var img=new Image();img.onload=function(){var w=Math.min(img.width,560),s=w/img.width;cv.width=w;cv.height=Math.round(img.height*s);cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(img,0,0,cv.width,cv.height);cv.hidden=false;URL.revokeObjectURL(img.src)};img.src=URL.createObjectURL(f)});
cv.addEventListener('click',function(e){var r=cv.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)*cv.width/r.width),y=Math.floor((e.clientY-r.top)*cv.height/r.height),d=cx.getImageData(x,y,1,1).data,h=[d[0],d[1],d[2]].map(function(v){return('0'+v.toString(16)).slice(-2)}).join('').toUpperCase();$('.ksr-hex').value='#'+h;$('.ksr-col').value='#'+h;$('.ksr-kad').value=$('.ksr-kad').value||'Logodan alınan renk';$('.ksr-kendi').scrollIntoView({behavior:'smooth',block:'center'})});
function metin(){var t=['Merhabalar, '+FIRMA+' renk aracından seçtiğim renkler:',''];S.i.forEach(function(o,i){t.push((i+1)+') '+(o.p?'Palet: ':'')+o.ad+' — '+(o.h.length==1?'#'+o.h[0]+' (CMYK '+cmyk(o.h[0])+')':o.h.map(function(h){return'#'+h}).join(', ')));if(o.not)t.push('   Not: '+o.not)});if(S.not)t.push('','Genel not: '+S.not);if(S.ad)t.push('','İsim / firma: '+S.ad);return t.join('\n')}
function kopya(b){var t=metin(),ok=function(){b.textContent='Kopyalandı ✓';setTimeout(function(){b.textContent='Metni kopyala'},1800)};if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,function(){eski(t);ok()});else{eski(t);ok()}}
function eski(t){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()}
function pdf(){var tr=new Date().toLocaleDateString('tr-TR'),h='<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Renk seçimlerim - '+esc(FIRMA)+'</title><style>*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{font-family:Arial,sans-serif;color:#222;margin:28px}h1{font-size:22px;margin:0 0 4px}.m{color:#666;font-size:13px;margin:0 0 18px}.i{display:flex;gap:14px;border:1px solid #ddd;border-radius:8px;padding:12px;margin-bottom:10px;page-break-inside:avoid}.s{display:flex;flex-shrink:0}.s div{width:56px;height:56px;border:1px solid #ccc}.s div+div{margin-left:-1px}b{display:block;font-size:15px}small{color:#555;font-size:12px;display:block;margin-top:3px}p.n{margin:6px 0 0;font-size:13px;background:#fff6ec;padding:6px 8px;border-radius:5px}.f{margin-top:20px;font-size:12px;color:#666;border-top:1px solid #ddd;padding-top:10px}.ipucu{background:#e8f5e9;padding:10px;border-radius:6px;font-size:13px;margin-bottom:14px}@media print{.ipucu{display:none}}</style></head><body><p class="ipucu">Açılan yazdırma penceresinde hedef olarak <b>“PDF olarak kaydet”</b> seçin, kaydettiğiniz dosyayı WhatsApp\'tan bize gönderin.</p><h1>Renk seçimlerim</h1><p class="m">'+tr+(S.ad?' · '+esc(S.ad):'')+'</p>'+
S.i.map(function(o,i){return'<div class="i"><div class="s">'+o.h.map(function(x){return'<div style="background:#'+x+'"></div>'}).join('')+'</div><div><b>'+(i+1)+'. '+(o.p?'Palet: ':'')+esc(o.ad)+'</b><small>'+o.h.map(function(x){return'#'+x+(o.h.length==1?' · RGB '+rgb(x).join(', ')+' · CMYK '+cmyk(x):'')}).join(' &nbsp; ')+'</small>'+(o.not?'<p class="n">'+esc(o.not)+'</p>':'')+'</div></div>'}).join('')+
(S.not?'<p class="n"><b>Genel not</b>'+esc(S.not)+'</p>':'')+'<p class="f">'+esc(FIRMA)+' · '+esc(ALT)+'<br>Ekrandaki renkler baskıda birebir aynı görünmeyebilir; CMYK değerleri yaklaşıktır.</p></body></html>';
var w=window.open('','_blank');if(!w){alert('Açılır pencere engellendi. Lütfen bu site için açılır pencerelere izin verin.');return}w.document.open();w.document.write(h);w.document.close();setTimeout(function(){w.focus();w.print()},400)}
hepsi()})})();
