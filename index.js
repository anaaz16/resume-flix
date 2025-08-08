import Header from '../components/Header'
export default function Home() {
  return (
    <div>
      <Header />
      <main className="container" style={{textAlign:'center', paddingTop:40}}>
        <h1 style={{fontSize:36, fontWeight:800}}>Streamline Your Career. One Resume at a Time.</h1>
        <p style={{color:'#aaa', marginTop:12}}>RESUME-FLIX helps you build clean, recruiter-ready resumes — fast.</p>
        <div style={{marginTop:20}}>
          <a href="/dashboard" style={{background:'#E50914', color:'#000', padding:'12px 20px', borderRadius:8, fontWeight:700}}>Start Building</a>
        </div>
      </main>
    </div>
  )
}