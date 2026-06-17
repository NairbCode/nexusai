const features = [
  { icon: '⚡', title: 'Smart Automation', desc: 'Build workflows that run themselves using simple natural language commands.' },
  { icon: '🔗', title: '100+ Integrations', desc: 'Connect Slack, Notion, GitHub, Salesforce and more in seconds.' },
  { icon: '📊', title: 'AI Analytics', desc: 'Get instant insights from your data with AI-generated reports.' },
  { icon: '🛡️', title: 'Enterprise Security', desc: 'SOC 2 Type II certified with end-to-end encryption on all data.' },
  { icon: '🚀', title: 'Instant Deploy', desc: 'Go from idea to production in minutes, not weeks.' },
  { icon: '🤖', title: 'Custom AI Agents', desc: 'Train agents on your data to handle complex business tasks.' },
]

export default function Features() {
  return (
    <section id="features" style={{ padding: '4rem 2rem' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2rem', color: '#fff', marginBottom: '0.75rem', fontWeight: '600' }}>
        Everything your team needs
      </h2>
      <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '3rem' }}>
        One platform to automate, integrate, and scale.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
        {features.map(f => (
          <div key={f.title} style={{
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '16px', padding: '1.75rem'
          }}>
            <div style={{
              fontSize: '28px', marginBottom: '1rem', width: '48px', height: '48px',
              background: 'rgba(124,58,237,0.12)', borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>{f.icon}</div>
            <h3 style={{ color: '#fff', marginBottom: '8px', fontSize: '16px', fontWeight: '600' }}>{f.title}</h3>
            <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.7' }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}