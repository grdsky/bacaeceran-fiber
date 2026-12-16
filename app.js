const $=id=>document.getElementById(id);
let lang='id';
const articles=[
 {id:'a1',title:'Cara warung kopi untung tanpa aplikasi mahal',price:0.50,creator:'@kopi.lokal',
  body:'Tiga kebiasaan kecil: catat stok harian, pisahkan kas, dan jual menu paket jam sepi. Artikel lengkap ini terbuka setelah pembayaran Fiber 0,50 CKB — tanpa langganan bulanan.'},
 {id:'a2',title:'Panduan 10 menit: dompet CKB untuk pemula',price:0.25,creator:'@ckb.id',
  body:'CKB adalah aset asli Nervos. Fiber adalah lapisan pembayaran off-chain di atasnya: buka channel sekali, lalu bayar receh berkali-kali dengan cepat dan murah.'},
 {id:'a3',title:'Why micropayments beat subscriptions for indie writers',price:1.00,creator:'@indie.pen',
  body:'Most readers will not subscribe to ten newsletters. Paying a few cents per article matches how people actually read: one good piece at a time.'}];
const unlocked=new Set();
function render(){
 const s=FiberAdapter.state();
 $('bal').textContent=s.balance.toFixed(2)+' CKB';
 $('earn').textContent=s.earnings.toFixed(2)+' CKB'; $('sales').textContent=s.sales;
 $('list').innerHTML=articles.map(a=>`<div class="article"><div><b>${a.title}</b><br><small>${a.creator}</small></div>
  <div><span class="price">${a.price.toFixed(2)} CKB</span>
  <button data-id="${a.id}">${unlocked.has(a.id)?(lang==='id'?'Baca':'Read'):(lang==='id'?'Bayar & baca':'Pay & read')}</button></div></div>`).join('');
 document.querySelectorAll('#list button').forEach(b=>b.onclick=()=>open(b.dataset.id));
}
async function open(id){
 const a=articles.find(x=>x.id===id);
 if(!unlocked.has(id)){
   const r=await FiberAdapter.pay({articleId:id,priceCKB:a.price,creator:a.creator});
   unlocked.add(id);
   $('r-receipt').textContent=`Receipt (${r.mode}): ${a.price.toFixed(2)} CKB → ${a.creator} · preimage ${r.preimage.slice(0,16)}… · ${r.settledAt}`;
 } else $('r-receipt').textContent='';
 $('reader').hidden=false; $('r-title').textContent=a.title; $('r-body').textContent=a.body;
 render();
}
$('publish').onsubmit=e=>{e.preventDefault();
 articles.unshift({id:'a'+Date.now(),title:$('p-title').value,price:+$('p-price').value,
  creator:'@you',body:$('p-body').value}); e.target.reset(); $('p-price').value='0.50'; render();};
$('lang').onclick=()=>{lang=lang==='id'?'en':'id';$('lang').textContent=lang==='id'?'EN':'ID';render();};
render();
