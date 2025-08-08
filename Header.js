export default function Header() {
  return (
    <header style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'20px 24px'}}>
      <div style={{display:'flex', alignItems:'center', gap:12}}>
        <div style={{background:'#E50914', color:'#000', fontWeight:800, padding:'6px 10px', borderRadius:4}}>R</div>
        <div style={{fontSize:20, fontWeight:700}}>RESUME-FLIX</div>
      </div>
      <nav style={{display:'flex', gap:12}}>
        <a href="/login">Login</a>
        <a href="/dashboard" style={{background:'#E50914', color:'#000', padding:'8px 12px', borderRadius:6}}>Get Started</a>
      </nav>
    </header>
  )
}