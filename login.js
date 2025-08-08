import Header from '../components/Header'
export default function Login() {
  return (
    <div>
      <Header />
      <main className="container" style={{maxWidth:600, marginTop:30}}>
        <div style={{background:'#0b0b0b', padding:20, borderRadius:8}}>
          <h2 style={{fontSize:18}}>Login / Signup (placeholder)</h2>
          <p style={{color:'#999', fontSize:13}}>Firebase auth is optional — add keys later.</p>
          <form style={{display:'flex', flexDirection:'column', gap:10, marginTop:10}}>
            <input placeholder="Email" style={{padding:10, borderRadius:6, background:'#000', border:'1px solid #222', color:'#fff'}} />
            <input placeholder="Password" type="password" style={{padding:10, borderRadius:6, background:'#000', border:'1px solid #222', color:'#fff'}} />
            <button style={{background:'#E50914', color:'#000', padding:10, borderRadius:6, fontWeight:700}}>Sign In</button>
          </form>
        </div>
      </main>
    </div>
  )
}