export default function Navbar() {
  return (
    <nav style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '1.2rem 2rem', borderBottom: '1px solid rgba(255,255,255,0.08)',
      position: 'sticky', top: 0, background: 'rgba(10,10,15,0.95)',
      backdropFilter: 'blur(12px)', zIndex: 100
    }}>
      <div style={{ fontSize: '20px', fontWeight: '600', color: '#fff' }}>
        Nexus<span style={{ color: '#a78bfa' }}>AI</span>
      </div>
      <div style={{ display: 'flex', gap: '2rem' }}>
        {['Features', 'Pricing', 'Docs', 'Blog'].map(item => (
          <a key={item} href={`#${item.toLowerCase()}`} style={{
            color: '#94a3b8', textDecoration: 'none', fontSize: '14px'
          }}>{item}</a>
        ))}
      </div>
      <button style={{
        background: '#7c3aed', color: '#fff', border: 'none',
        padding: '10px 22px', borderRadius: '8px', fontSize: '14px',
        cursor: 'pointer', fontWeight: '500'
      }}>Get started free</button>
    </nav>
  )
}
