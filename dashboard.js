import Header from '../components/Header'
import { useRef } from 'react'
export default function Dashboard() {
  const summaryRef = useRef()
  const handleAIsuggest = () => {
    if (summaryRef.current) summaryRef.current.value = 'Experienced professional with strong skills in ... (AI suggestion)';
  }
  const handleDownload = async () => {
    // simple client-side print to PDF
    window.print()
  }
  return (
    <div>
      <Header />
      <main className="container" style={{display:'flex', gap:20, marginTop:20}}>
        <section style={{flex:1}}>
          <div style={{background:'#0b0b0b', padding:16, borderRadius:8}}>
            <input placeholder="Full name" style={{width:'100%', padding:10, marginBottom:8, borderRadius:6, background:'#000', color:'#fff', border:'1px solid #222'}} />
            <input placeholder="Title" style={{width:'100%', padding:10, marginBottom:8, borderRadius:6, background:'#000', color:'#fff', border:'1px solid #222'}} />
            <textarea ref={summaryRef} placeholder="Summary" style={{width:'100%', padding:10, minHeight:100, borderRadius:6, background:'#000', color:'#fff', border:'1px solid #222'}} />
            <button onClick={handleAIsuggest} style={{marginTop:8, background:'#E50914', color:'#000', padding:10, borderRadius:6}}>AI Suggest Summary</button>
          </div>
        </section>
        <aside style={{width:360}}>
          <div style={{background:'#fff', color:'#000', padding:16, borderRadius:8}}>
            <h3 style={{margin:0}}>Resume Preview</h3>
            <p id="pvName" style={{fontWeight:700}}>Your Name</p>
            <p id="pvTitle" style={{color:'#666'}}>Professional Title</p>
            <p id="pvSummary" style={{marginTop:10}}>Summary will appear here.</p>
          </div>
          <div style={{marginTop:12}}>
            <button onClick={handleDownload} style={{background:'#E50914', color:'#000', padding:10, borderRadius:6, width:'100%', fontWeight:700}}>Download PDF</button>
          </div>
        </aside>
      </main>
    </div>
  )
}