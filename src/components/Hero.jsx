export default function Hero() {
  return (
    <section style={{ textAlign: 'center', padding: '6rem 2rem 4rem' }}>
      <div style={{
        display: 'inline-block', background: 'rgba(124,58,237,0.15)',
        color: '#a78bfa', border: '1px solid rgba(124,58,237,0.3)',
        borderRadius: '20px', fontSize: '13px', padding: '5px 16px', marginBottom: '2rem'
      }}>
        ✦ Powered by GPT-4 & Claude
      </div>
      <h1 style={{
        fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: '700',
        color: '#fff', lineHeight: '1.15', letterSpacing: '-1.5px', marginBottom: '1.5rem'
      }}>
        Automate your workflow<br />
        with <span style={{ color: '#a78bfa' }}>AI intelligence</span>
      </h1>
      <p style={{
        fontSize: '18px', color: '#64748b', maxWidth: '520px',
        margin: '0 auto 2.5rem', lineHeight: '1.7'
      }}>
        NexusAI connects your tools, automates repetitive tasks,
        and lets your team focus on what truly matters.
      </p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button style={{
          background: '#7c3aed', color: '#fff', border: 'none',
          padding: '14px 28px', borderRadius: '10px', fontSize: '16px',
          cursor: 'pointer', fontWeight: '600'
        }}>Start free trial</button>
        <button style={{
          background: 'transparent', color: '#94a3b8',
          border: '1px solid rgba(255,255,255,0.15)',
          padding: '14px 28px', borderRadius: '10px', fontSize: '16px', cursor: 'pointer'
        }}>Watch demo →</button>
      </div>
    </section>
  )
}