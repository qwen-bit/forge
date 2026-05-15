import { useState } from 'react'
import { Search, Star, Download, CheckCircle2, Zap, Globe, Mail, MessageSquare, GitBranch, Database, BarChart2, FileText, Calendar, CreditCard, Cpu } from 'lucide-react'

const categories = ['All', 'Communication', 'Dev Tools', 'Data', 'Finance', 'Productivity', 'Analytics', 'AI']

const skills = [
  { id: 1, name: 'Gmail Integration', desc: 'Read, send, and manage emails. Supports labels, threads, and attachments.', icon: Mail, color: '#ef4444', installs: 28400, stars: 4.8, category: 'Communication', installed: true, official: true, tags: ['email', 'google'] },
  { id: 2, name: 'Slack Messenger', desc: 'Post messages, manage channels, react to messages, and read threads.', icon: MessageSquare, color: '#4a154b', installs: 31200, stars: 4.9, category: 'Communication', installed: true, official: true, tags: ['slack', 'messaging'] },
  { id: 3, name: 'GitHub Actions', desc: 'Read PRs, post comments, manage issues, and trigger workflows.', icon: GitBranch, color: '#f0f6fc', installs: 19800, stars: 4.7, category: 'Dev Tools', installed: false, official: true, tags: ['github', 'git', 'ci'] },
  { id: 4, name: 'Web Scraper Pro', desc: 'Extract structured data from any website. JavaScript rendering support.', icon: Globe, color: '#3b82f6', installs: 14600, stars: 4.5, category: 'Data', installed: false, official: false, tags: ['scraping', 'data'] },
  { id: 5, name: 'Stripe Billing', desc: 'Query invoices, customers, and charges. Create payment links.', icon: CreditCard, color: '#635bff', installs: 9200, stars: 4.6, category: 'Finance', installed: false, official: true, tags: ['stripe', 'payments', 'finance'] },
  { id: 6, name: 'Google Calendar', desc: 'Read events, create meetings, and check availability.', icon: Calendar, color: '#1a73e8', installs: 22000, stars: 4.8, category: 'Productivity', installed: true, official: true, tags: ['calendar', 'google'] },
  { id: 7, name: 'PostgreSQL Query', desc: 'Run read queries against your Postgres database. Schema introspection.', icon: Database, color: '#336791', installs: 11300, stars: 4.4, category: 'Data', installed: false, official: false, tags: ['postgres', 'sql', 'database'] },
  { id: 8, name: 'PDF Extractor', desc: 'Extract text, tables, and data from PDF documents.', icon: FileText, color: '#f97316', installs: 8700, stars: 4.3, category: 'Data', installed: true, official: false, tags: ['pdf', 'documents'] },
  { id: 9, name: 'Analytics Dashboard', desc: 'Query Google Analytics, pull metrics, and generate summaries.', icon: BarChart2, color: '#22c55e', installs: 6200, stars: 4.2, category: 'Analytics', installed: false, official: false, tags: ['analytics', 'google'] },
  { id: 10, name: 'OpenAI Vision', desc: 'Analyze images, diagrams, and screenshots using GPT-4 Vision.', icon: Cpu, color: '#a855f7', installs: 17500, stars: 4.7, category: 'AI', installed: false, official: false, tags: ['vision', 'ai', 'images'] },
  { id: 11, name: 'Notion Writer', desc: 'Create pages, update databases, and read content from Notion.', icon: FileText, color: '#f0f6fc', installs: 13400, stars: 4.6, category: 'Productivity', installed: false, official: false, tags: ['notion', 'docs'] },
  { id: 12, name: 'Twilio SMS', desc: 'Send SMS, WhatsApp, and voice messages programmatically.', icon: MessageSquare, color: '#f22f46', installs: 7800, stars: 4.5, category: 'Communication', installed: false, official: true, tags: ['sms', 'twilio', 'messaging'] },
]

function Stars({ count }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={10} color={i <= Math.round(count) ? '#fbbf24' : 'var(--forge-border2)'} fill={i <= Math.round(count) ? '#fbbf24' : 'none'} />
      ))}
      <span style={{ fontSize: 11, color: 'var(--forge-text-dim)', marginLeft: 2 }}>{count}</span>
    </div>
  )
}

export default function Marketplace() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')
  const [installed, setInstalled] = useState(() => new Set(skills.filter(s => s.installed).map(s => s.id)))

  const filtered = skills.filter(s => {
    const q = search.toLowerCase()
    const matchSearch = s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q) || s.tags.some(t => t.includes(q))
    const matchCat = cat === 'All' || s.category === cat
    return matchSearch && matchCat
  })

  const toggle = (id) => {
    setInstalled(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
  }

  return (
    <div style={{ maxWidth: 1200 }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 className="font-display" style={{ fontSize: 26, fontWeight: 700, color: 'var(--forge-text-bright)', letterSpacing: '-0.02em', marginBottom: 4 }}>Skill Marketplace</h1>
        <p style={{ fontSize: 13, color: 'var(--forge-text-dim)' }}>{skills.length} skills available · {installed.size} installed</p>
      </div>

      {/* Featured banner */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(249,115,22,0.15) 0%, rgba(168,85,247,0.15) 100%)',
        border: '1px solid var(--forge-orange-glow)', borderRadius: 12, padding: '20px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--forge-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={18} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--forge-text-bright)', marginBottom: 2 }}>Publish your own skill</div>
            <div style={{ fontSize: 12, color: 'var(--forge-text-dim)' }}>Share tools with the community. Earn credits when others install your skills.</div>
          </div>
        </div>
        <button className="btn-forge btn-primary" style={{ flexShrink: 0 }}>Create Skill</button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '0 0 280px' }}>
          <Search size={13} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--forge-text-dim)' }} />
          <input className="forge-input" style={{ paddingLeft: 32 }} placeholder="Search skills..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {categories.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{
              padding: '5px 12px', borderRadius: 6, fontSize: 12, fontWeight: 500, cursor: 'pointer',
              background: cat === c ? 'var(--forge-orange-dim)' : 'var(--forge-surface)',
              color: cat === c ? 'var(--forge-orange)' : 'var(--forge-text-dim)',
              border: `1px solid ${cat === c ? 'var(--forge-orange-glow)' : 'var(--forge-border)'}`,
              transition: 'all 0.15s'
            }}>{c}</button>
          ))}
        </div>
      </div>

      {/* Skills grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 }}>
        {filtered.map(skill => (
          <div key={skill.id} className="agent-card" style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, padding: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: `${skill.color}18`, border: `1px solid ${skill.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <skill.icon size={16} color={skill.color} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--forge-text-bright)' }}>{skill.name}</span>
                    {skill.official && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <CheckCircle2 size={11} color="#3b82f6" />
                      </span>
                    )}
                  </div>
                  <span className="badge badge-dim" style={{ fontSize: 9, padding: '1px 5px' }}>{skill.category}</span>
                </div>
              </div>
              {installed.has(skill.id) && (
                <span className="badge badge-green" style={{ fontSize: 9 }}>Installed</span>
              )}
            </div>

            <p style={{ fontSize: 12, color: 'var(--forge-text-dim)', lineHeight: 1.5, marginBottom: 12 }}>{skill.desc}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 14 }}>
              {skill.tags.map(t => <span key={t} className="skill-tag">{t}</span>)}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid var(--forge-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Stars count={skill.stars} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Download size={10} color="var(--forge-text-dim)" />
                  <span style={{ fontSize: 11, color: 'var(--forge-text-dim)' }}>{(skill.installs / 1000).toFixed(1)}k</span>
                </div>
              </div>
              <button
                onClick={() => toggle(skill.id)}
                className={`btn-forge ${installed.has(skill.id) ? 'btn-ghost' : 'btn-primary'}`}
                style={{ fontSize: 11, padding: '5px 12px' }}
              >
                {installed.has(skill.id) ? 'Uninstall' : 'Install'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
