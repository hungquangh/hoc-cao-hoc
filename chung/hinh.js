/* dùng chung cho trang chọn môn và các môn: hình đầu trang, thị sai, nút đổi nền */
/* ---------- hình đầu trang: electron đội mũ cử nhân bay sang phải, sóng nén phía trước (xanh), giãn phía sau (đỏ) ---------- */
window.hinh=vui=>`<svg class="hinh" viewBox="0 0 640 460" aria-hidden="true"><defs><linearGradient id="mau-song" gradientUnits="userSpaceOnUse" x1="20" x2="600" y1="0" y2="0"><stop offset="0" stop-color="#ff3b1f"/><stop offset=".45" stop-color="#ff7a1a"/><stop offset=".72" stop-color="#6a4dff"/><stop offset="1" stop-color="#1b34d6"/></linearGradient><radialGradient id="mau-cau" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#6f8bff"/><stop offset=".55" stop-color="#1b34d6"/><stop offset="1" stop-color="#101f8f"/></radialGradient></defs>
  ${[210,165,120].map((R,i)=>`<g data-z="${(3-i)*5}"><circle cx="${440-(R-66)*.62}" cy="240" r="${R}" fill="none" stroke="url(#mau-song)" stroke-width="${20-i*2}"/></g>`).join('')}
  <g data-z="-8"><circle cx="440" cy="240" r="72" fill="url(#mau-cau)"/><circle cx="446" cy="232" r="13" fill="#fff"/><circle cx="484" cy="232" r="12" fill="#fff"/><circle cx="450" cy="233" r="6.5" fill="#14163a"/><circle cx="488" cy="233" r="6" fill="#14163a"/>
  <path d="${vui?'M446 262q20 20 40 0':'M450 268q17 -8 32 0'}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  <path d="M382 178v-26h100v26q-50 22-100 0Z" style="fill:var(--mu1)"/><path d="M432 104l92 34-92 34-92-34Z" style="fill:var(--mu2)"/><path d="M432 138l-78 10v48" fill="none" stroke="#ff3b1f" stroke-width="5" stroke-linejoin="round"/><circle cx="354" cy="202" r="10" fill="#ff3b1f"/></g></svg>`;
/* thị sai: các vòng sóng lệch nhau theo con trỏ và theo cuộn trang */
{const hero=document.querySelector('#hero');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
  let mx=0,my=0,cho=false;const lech=()=>{cho=false;if(hero.hidden)return;const y=Math.min(scrollY,500);hero.querySelectorAll('.hinh g').forEach(g=>{const z=+g.dataset.z;g.style.transform=`translate(${mx*z}px,${my*z+y*z*.012}px)`})},goi=()=>{if(!cho){cho=true;requestAnimationFrame(lech)}};
  hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/innerWidth*2-1;my=e.clientY/500-.5;goi()});addEventListener('scroll',goi,{passive:true});
}}
/* đầu trang của mọi trang; nút Học cao học luôn dẫn về trang chọn môn */
document.querySelector('header').innerHTML=`<div class="in"><a class="nha" href="${window.MON?'../':'./'}" title="Về trang chọn môn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6 1.8 11.4l1.5 1.7L5 11.7V21h5.4v-6h3.2v6H19v-9.3l1.7 1.4 1.5-1.7z"/></svg><span>Học cao học</span></a>${window.MON?`<a class="ten" href="#lo-trinh">${MON.ten}</a><nav id="nav" aria-label="Các phần"></nav>`:''}<span id="con"></span><button id="tk" hidden></button><button id="nen" aria-label="Đổi nền sáng, tối" title="Đổi nền sáng, tối"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2.4v15.2a7.6 7.6 0 0 1 0-15.2Z"/></svg></button></div>`;
document.querySelector('#nen').onclick=()=>{const r=document.documentElement,t=r.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');r.dataset.theme=t==='dark'?'light':'dark';try{localStorage.setItem('hch-nen',r.dataset.theme)}catch{}};
/* tên tác giả ở cuối mọi trang */
{let f=document.querySelector('footer');if(!f){f=document.createElement('footer');f.className='in';document.querySelector('main').after(f)}f.insertAdjacentHTML('beforeend','<p class="tac-gia">Tác giả: Phạm Hùng</p>')}
