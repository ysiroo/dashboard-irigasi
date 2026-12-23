
import {useState} from 'react'
const spots=[
{x:50,y:31.5,icon:'💧',title:'Genangan Hulu',desc:'Menampung air & menaikkan muka air'},
{x:50,y:39,icon:'⚙️',title:'Rumah Operasi Pintu',desc:'Kendali pintu air bendung'},
{x:33,y:40.8,icon:'🌉',title:'Jembatan Bendung',desc:'Akses operasi di atas mercu'},
{x:50,y:48,icon:'🚪',title:'Bendung Utama & Pintu Air',desc:'3 pintu pengatur debit aliran'},
{x:24,y:47,icon:'↙️',title:'Pengambilan Kiri',desc:'Ke saluran induk kiri'},
{x:76,y:46,icon:'↘️',title:'Pengambilan Kanan',desc:'Ke saluran induk kanan'},
{x:69.5,y:55.5,icon:'🏠',title:'Rumah Jaga',desc:'Pos petugas operasi'},
{x:50,y:61.5,icon:'🌀',title:'Kolam Olak',desc:'Meredam energi air hilir'},
{x:50,y:77,icon:'🏞️',title:'Sungai Hilir',desc:'Aliran keluar bendung'}]
const DI=[
{nama:'DI Contoh A',luas:'1.240 ha',debit:'1,85 m³/det',kondisi:'Baik',persen:92},
{nama:'DI Contoh B',luas:'860 ha',debit:'1,20 m³/det',kondisi:'Sedang',persen:74},
{nama:'DI Contoh C',luas:'2.105 ha',debit:'2,60 m³/det',kondisi:'Baik',persen:88},
{nama:'DI Contoh D',luas:'640 ha',debit:'0,95 m³/det',kondisi:'Perlu Perbaikan',persen:56}]
export default function App(){
 const [page,setPage]=useState('dash'),[active,setActive]=useState(null),[sel,setSel]=useState(null)
 const openMap=d=>{setSel(d);setPage('map')}
 return <div>
  <header><div className="logo"><div className="mark">🌿</div><div><b>Sistem Informasi Irigasi</b><small>Bendung & Jaringan Irigasi</small></div></div>
  <nav><button className={page==='dash'?'on':''} onClick={()=>setPage('dash')}>Dashboard</button>
  <button className={page==='map'?'on':''} onClick={()=>setPage('map')}>Peta Irigasi per DI</button></nav></header>
  {page==='dash'?<main>
   <div className="herohead"><div><h1>Dashboard <em>Bendung & Irigasi</em></h1><div className="sub">Pantau bendung utama, bangunan pelengkap, dan Daerah Irigasi.</div></div>
   <div className="live"><i/>Status bendung: Normal</div></div>
   <div className="stats">{[['🗺️','Daerah Irigasi','4 DI'],['🌾','Total luas layanan','4.845 ha'],['💧','Debit tersedia','6,60 m³/det'],['✅','Kondisi jaringan','78% baik']].map(([ic,l,v])=>
    <div className="stat" key={l}><div className="ic2">{ic}</div><div><small>{l}</small><b>{v}</b></div></div>)}</div>
   <div className="layout">
    <section className="panel"><h2>Bendung Utama & Bangunan Pelengkap</h2><p className="hint">Dekatkan cursor, klik titik hijau, atau pilih nama bangunan.</p>
     <div className="stage"><img src={`${import.meta.env.BASE_URL}bendung.webp`} alt="Bendung"/>
     {spots.map((s,i)=><button key={s.title} data-side={s.x<50||(s.x===50&&i%2===0)?'left':'right'} className={'spot'+(active===i?' active':'')}
       style={{left:s.x+'%',top:s.y+'%'}} onMouseEnter={()=>setActive(i)} onClick={()=>setActive(i)}>
       <span className="dot"/><span className="line"/><span className="callout"><span className="ic">{s.icon}</span><span><b>{s.title}</b><small>{s.desc}</small></span></span></button>)}
     </div>
     <div className="legend">{spots.map((s,i)=><button key={s.title} className={'leg'+(active===i?' on':'')} onMouseEnter={()=>setActive(i)} onClick={()=>setActive(i)}>{s.icon} {s.title}</button>)}</div>
    </section>
    <aside className="panel"><h2>Ringkasan Operasi</h2><p className="hint">Data contoh.</p>
     {[['Muka air hulu','+112,40 m'],['Bukaan pintu','3 pintu · 40 cm'],['Debit masuk','6,60 m³/det'],['Pengambilan kiri','2,85 m³/det'],['Pengambilan kanan','3,10 m³/det']].map(([l,v])=>
      <div className="row" key={l}><span>{l}</span><b>{v}</b></div>)}
     <div className="row"><span>Status</span><span className="pill">Normal</span></div>
     <div style={{marginTop:18}}><div className="row" style={{border:0,padding:0}}><span>Ketersediaan air</span><b>82%</b></div><div className="meter"><i style={{width:'82%'}}/></div></div>
     <div style={{marginTop:14}}><div className="row" style={{border:0,padding:0}}><span>Kondisi bangunan</span><b>78%</b></div><div className="meter"><i style={{width:'78%'}}/></div></div>
    </aside>
   </div>
   <div className="sec"><div><h2>Daerah Irigasi</h2><div className="sub">Klik kartu untuk membuka peta per DI.</div></div></div>
   <div className="grid">{DI.map(d=><article className="card" key={d.nama}>
     <div className="thumb"><span className="badge">{d.kondisi}</span><svg viewBox="0 0 300 110"><path d="M0 78 C70 40 120 95 180 58 S270 30 300 48" fill="none" stroke="#3aa7d6" strokeWidth="7" strokeLinecap="round"/><circle cx="180" cy="58" r="7" fill="#159947" stroke="#fff" strokeWidth="3"/></svg></div>
     <h3>{d.nama}</h3><div className="meta"><span>🌾 {d.luas}</span><span>💧 {d.debit}</span></div>
     <div className="bar"><i style={{width:d.persen+'%'}}/></div><div className="barlab"><span>Kondisi jaringan</span><b>{d.persen}%</b></div>
     <button className="btn" onClick={()=>openMap(d)}>Lihat Peta Irigasi →</button></article>)}</div>
  </main>:<main><section className="panel"><h2>{sel?`Peta Irigasi — ${sel.nama}`:'Peta Irigasi per Daerah Irigasi'}</h2>
   <p className="hint">Pilih DI dari dashboard.</p><div className="mapbox"><div><div style={{fontSize:44}}>🗺️</div>
   <b>{sel?sel.nama:'Belum ada DI dipilih'}</b><div>Peta per DI dipasang di sini (gambar, GeoJSON, Leaflet).</div></div></div></section></main>}
  <footer>Sistem Informasi Irigasi · Data masih contoh</footer></div>
}
