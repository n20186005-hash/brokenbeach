const paths = [
  [[260,90],[445,72],[622,152]],
  [[568,238],[720,355],[734,294]],
  [[228,343],[92,266],[135,212]],
  [[104,82],[155,128],[93,172]],
  [[450,300],[446,370],[390,436]]
]
const colors = ['#803560','#176237','#9c3d14','#174f96','#674498']
const guides = [
  ['from-sampalan','from-sanur'], ['two-day-west-east','cliff-weather-safety'],
  ['kelingking-beach','angels-billabong','walking-viewpoints','west-half-day','west-full-day','coastal-photography'],
  ['from-toyapakeh','crystal-bay','with-children','accessibility-guide'],
  ['road-conditions','car-vs-scooter','rainy-day-alternatives']
]
const sources = [
 ['Kecamatan Nusa Penida','https://nusapenida.klungkungkab.go.id/sekilas-tentang-nusa-penida/'],
 ['Dinas Pariwisata Klungkung','https://dispar.klungkungkab.go.id/dinas-pariwisata-lakukan-pengecekan-aset-papan-peringatan-dan-pagar-pembatas-di-sejumlah-odtw/'],
 ['Pura Goa Giri Putri','https://sisparnas.kemenpar.go.id/p/61580'],
 ['Tenun Cepuk','https://ceraken.baliprov.go.id/detail/tenun-cepuk-nusa-penida-1677634878'],
 ['Bukit Teletubbies','https://dpmptsp.klungkungkab.go.id/bukit-teletubbies-desa-tanglad-sekartaji-nusa-penida/'],
 ['BMKG','https://www.bmkg.go.id/cuaca/prakiraan-cuaca/51.05.01'],
 ['BMKG Maritim','https://maritim.bmkg.go.id/'],
 ['Polri 110','https://tribratanews.bali.polri.go.id/layanan/call-center-110/']
]
export function itinerary(lang,d,guide,esc) {
 const t=(en,id)=>lang==='id'?id:en
 const each=fn=>d.routes.map((r,j)=>fn(r,j,'ABCDE'[j])).join('')
 const key=each((r,j,k)=>`<a href="#${k}" class="route-key"><b class="ink${j}">${k}</b> ${r.name} · ${r.hours} ${t('h','jam')}</a>`)
 const lines=each((r,j)=>`<polyline points="${paths[j].join(' ')}" stroke="${colors[j]}" fill="none" stroke-width="4" stroke-dasharray="7 5"/>`)
 const pins=each((r,j,k)=>r.stops.map(([name],n)=>{
   const code=k+(n+1)
   return `<a class="pin pos${code} ink${j}" href="#${code}">${code} · ${name}</a>`
 }).join(''))
 const routes=each((r,j,k)=>`<section id="${k}" tabindex="-1">
 <h2><span class="ink${j}">${k}</span> ${r.name} · ${r.hours} ${t('hours','jam')}</h2>
 <p>${esc(r.lead)}</p>
 ${r.stops.map(([name,time,copy],n)=>`<div id="${k}${n+1}" tabindex="-1"><h3>${k}${n+1} · ${name}</h3><p><strong>${time} ${t('min here','menit di sini')}</strong> · ${esc(copy)}</p></div>`).join('')}
 <nav>${guides[j].map(guide).join(' ')} <a href="#atlas">↑ ${t('Map','Peta')}</a></nav></section>`)
 return `<main class="atlas" id="main"><a href="${t('/','/id/')}">← ${t('Home','Beranda')}</a>
 <h1>${d.h1}</h1><p>${d.intro}</p>
 <nav id="atlas" tabindex="-1">${key}</nav>
 <p id="map-note">${t('North is up. Scroll sideways for the east. Lines show visit order only. Use local directions for navigation.','Utara di atas. Geser ke samping untuk melihat sisi timur. Garis hanya menunjukkan urutan kunjungan. Ikuti petunjuk setempat untuk navigasi.')}</p>
 <div class="pan" role="region" tabindex="0" aria-labelledby="map-note"><div class="isle">
 <svg width="860" height="490" viewBox="0 0 860 490" aria-hidden="true"><path fill="#fff9e8" stroke="#799b87" stroke-width="2" d="M67 89Q165 38 375 42T618 108L748 220 798 340 674 388 504 466 335 453 185 375 53 278 81 206Z"/>${lines}<text x="790" y="55" font-size="19">↑ ${t('N','U')}</text></svg>
 ${pins}</div></div>
 <aside>${t('Use only open, public, railed viewpoints at cliffs. Stay behind barriers. Skip the stop if protection is missing or access is uncertain. No descents, swimming or tide-pool entry at any tide.','Di tebing gunakan hanya area pandang umum berpagar yang dibuka. Tetap di belakang pagar. Lewati tempat tanpa pengaman atau bila izin masuk tidak jelas. Jangan turun, berenang atau masuk kolam alami meski air surut.')}</aside>
 <p>${d.tips[0]}</p><nav>${guide('entry-fees-parking')} ${guide('swimming-sea-safety')}</nav>
 ${routes}
 <section><h2>${t('Before you leave','Sebelum berangkat')}</h2>${d.tips.slice(1).map(s=>`<p>${s}</p>`).join('')}
 <nav>${sources.map(([name,url])=>`<a rel="noreferrer" href="${url}">${name}</a>`).join(' ')}</nav></section>
 <section><h2>${t('Route questions','Pertanyaan tentang rute')}</h2>${d.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section></main>`
}
export const mapCSS=`.atlas{max-width:936px;margin:auto;padding:32px min(5%,38px);font-size:17px;line-height:1.65;color:#133534;overflow-wrap:anywhere}
.atlas h1{font-size:clamp(30px,5vw,52px);line-height:1.12;margin:22px 0}
.atlas h2{font-size:clamp(24px,4vw,33px);line-height:1.25}
.atlas h3{font-size:21px;margin:26px 0 4px}
.atlas section{border-top:1px solid #a2bbb6;margin-top:32px;padding-top:25px}
.atlas p{margin:10px 0 18px}.atlas a{color:#095956;text-decoration:underline;text-underline-offset:3px}
.atlas nav{display:flex;gap:6px 18px;flex-wrap:wrap;margin:14px 0}.atlas nav a,.atlas summary{padding:9px 0;cursor:pointer;font-size:16px}
.atlas aside{padding:18px;background:#f9eedc;border-left:4px solid #9c3d14;margin-top:20px}
.atlas :focus-visible,body .site-header a:focus-visible{outline:3px solid #ad4109;outline-offset:3px}
.atlas [id]{scroll-margin-top:110px}.atlas :target{background-color:#f6f4e8}
.pan{overflow-x:auto;border-radius:15px;background:#dcefee}.isle{position:relative;width:860px;height:490px}.isle svg{display:block}
.atlas .pin,.atlas h2 span,.atlas nav b{display:inline-block;padding:4px 9px;color:white;border-radius:9px}
.atlas .pin{position:absolute;transform:translate(-50%,-50%);font:bold 15px/1.4 system-ui;white-space:nowrap;text-decoration:none;padding:8px 10px}
.atlas .pin:hover{text-decoration:underline}
${colors.map((c,j)=>'.atlas .ink'+j+'{background:'+c+'}').join('')}
${paths.map((line,j)=>line.map(([x,y],n)=>'.pos'+'ABCDE'[j]+(n+1)+'{left:'+x+'px;top:'+y+'px}').join('')).join('')}`
