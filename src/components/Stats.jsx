const stats = [
  { num: '10x', label: 'Faster workflows' },
  { num: '50K+', label: 'Teams using NexusAI' },
  { num: '99.9%', label: 'Uptime SLA' },
  { num: '$2M+', label: 'Saved in productivity' },
]

export default function Stats() {
  return (
    <section style={{
      display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '1px', background: 'rgba(255,255,255,0.06)',
      borderRadius: '16px', overflow: 'hidden', margin: '0 2rem 4rem'
    }}>
      {stats.map(s => (
        <div key={s.label} style={{ background: '#0a0a0f', padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#fff' }}>{s.num}</div>
          <div style={{ fontSize: '13px', color: '#475569', marginTop: '6px' }}>{s.label}</div>
        </div>
      ))}
    </section>
  )
}