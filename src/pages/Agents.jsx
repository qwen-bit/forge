import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bot, Plus, Search, Filter, Play, Pause, Eye, Trash2, Zap, Globe, MessageSquare, Mail, GitBranch, MoreHorizontal } from 'lucide-react'

const allAgents = [
  { id: 1, name: 'Daily Briefing', desc: 'Aggregates news, emails, and calendar into a daily summary', status: 'active', runs: 847, success: 98.2, channel: 'Slack', category: 'productivity', lastRun: '2m ago', skills: ['web-search', 'email', 'calendar'] },
  { id: 2, name: 'Code Reviewer', desc: 'Reviews pull requests, checks style and logic, posts inline comments', status: 'active', runs: 312, success: 95.1, channel: 'GitHub', category: 'dev', lastRun: '8m ago', skills: ['github', 'code-analysis'] },
  { id: 3, name: 'Lead Qualifier', desc: 'Scores incoming leads, enriches with data, routes to sales', status: 'active', runs: 2031, success: 91.4, channel: 'CRM', category: 'sales', lastRun: '1m ago', skills: ['crm', 'web-search', 'email'] },
  { id: 4, name: 'Invoice Processor', desc: 'Parses invoices from email, extracts data, updates accounting', status: 'paused', runs: 156, success: 99.8, channel: 'Email', category: 'finance', lastRun: '3h ago', skills: ['email', 'pdf', 'quickbooks'] },
  { id: 5, name: 'Support Triage', desc: 'Classifies support tickets, drafts responses, escalates edge cases', status: 'active', runs: 5892, success: 93.7, channel: 'Zendesk', category: 'support', lastRun: '30s ago', skills: ['zendesk', 'knowledge-base'] },
  { id: 6, name: 'Market Monitor', desc: 'Tracks competitor pricing, social mentions, and news 24/7', status: 'active', runs: 1204, success: 97.3, channel: 'Telegram', category: 'research', lastRun: '15m ago', skills: ['web-search', 'telegram', 'analytics'] },
  { id: 7, name: 'Onboarding Bot', desc: 'Welcomes new users, sends drip sequences, answers FAQs', status: 'active', runs: 443, success: 99.1, channel: 'Email', category: 'marketing', lastRun: '45m ago', skills: ['email', 'crm'] },
  { id: 8, name: 'Data Sync Agent', desc: 'Syncs data between Salesforce, HubSpot, and internal DB', status: 'error', runs: 88, success: 72.0, channel: 'API', category: 'dev', lastRun: '1h ago', skills: ['salesforce', 'hubspot', 'api'] },
]

const categories = ['all', 'productivity', 'dev', 'sales', 'finance', 'support', 'research', 'marketing']

const channelIcons = {
  Slack: MessageSquare, GitHub: GitBranch, Email: Mail, Telegram: MessageSquare, CRM: Globe, Zendesk: Globe, API: Zap
}

export default function Agents() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('all')
  const [showNew, setShowNew] = useState(false)
  const navigate = useNavigate()

  const filtered = allAgents.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.desc.toLowerCase().includes(search.toLowerCase())
    const matchCat = cat === 'all' || a.category === cat
    return matchSearch && matchCat
  })

  return (
    <div style={{ maxWidth: 1200 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 className="font-display" style={{ fontSize: 26, fontWeight: 700, color: 'var(--forge-text-bright)', letterSpacing: '-0.02em', marginBottom: 4 }}>Agents</h1>
          <p style={{ fontSize: 13, color: 'var(--forge-text-dim)' }}>{allAgents.length} agents · {allAgents.filter(a => a.status === 'active').length} active</p>
        </div>
        <button className="btn-forge btn-primary" onClick={() => setShowNew(true)}>
          <Plus size={13} />
          New Agent
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: '0 0 260px' }}>
          <Search size={13} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--forge-text-dim)' }} />
          <input
            className="forge-input"
            style={{ paddingLeft: 32 }}
            placeholder="Search agents..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {categories.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{
              padding: '5px 12px', borderRadius: 6, fontSize: 12, fontWeight: 500, cursor: 'pointer',
              background: cat === c ? 'var(--forge-orange-dim)' : 'var(--forge-surface)',
              color: cat === c ? 'var(--forge-orange)' : 'var(--forge-text-dim)',
              border: `1px solid ${cat === c ? 'var(--forge-orange-glow)' : 'var(--forge-border)'}`,
              transition: 'all 0.15s', textTransform: 'capitalize'
            }}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Agent grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 14 }}>
        {filtered.map(agent => {
          const ChIcon = channelIcons[agent.channel] || Globe
          return (
            <div key={agent.id} className="agent-card" style={{
              background: 'var(--forge-surface)', border: '1px solid var(--forge-border)',
              borderRadius: 10, padding: '18px', cursor: 'pointer',
              opacity: agent.status === 'paused' ? 0.7 : 1
            }}
              onClick={() => navigate(`/app/agents/${agent.id}`)}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: agent.status === 'error' ? 'rgba(239,68,68,0.12)' : agent.status === 'active' ? 'var(--forge-orange-dim)' : 'var(--forge-surface2)',
                    border: `1px solid ${agent.status === 'error' ? 'rgba(239,68,68,0.2)' : agent.status === 'active' ? 'var(--forge-orange-glow)' : 'var(--forge-border2)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <Bot size={16} color={agent.status === 'error' ? '#ef4444' : agent.status === 'active' ? 'var(--forge-orange)' : 'var(--forge-text-dim)'} />
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--forge-text-bright)' }}>{agent.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                      <ChIcon size={10} color="var(--forge-text-dim)" />
                      <span style={{ fontSize: 11, color: 'var(--forge-text-dim)' }}>{agent.channel}</span>
                    </div>
                  </div>
                </div>
                <span className={`badge badge-${agent.status === 'active' ? 'green' : agent.status === 'error' ? 'red' : 'dim'}`}>
                  {agent.status}
                </span>
              </div>

              <p style={{ fontSize: 12, color: 'var(--forge-text-dim)', lineHeight: 1.5, marginBottom: 14 }}>{agent.desc}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 14 }}>
                {agent.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid var(--forge-border)' }}>
                <div style={{ display: 'flex', gap: 16 }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--forge-text-bright)', fontFamily: 'Syne, sans-serif' }}>{agent.runs.toLocaleString()}</div>
                    <div style={{ fontSize: 10, color: 'var(--forge-text-dim)' }}>runs</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: agent.success > 95 ? '#22c55e' : agent.success > 85 ? '#f97316' : '#ef4444', fontFamily: 'Syne, sans-serif' }}>{agent.success}%</div>
                    <div style={{ fontSize: 10, color: 'var(--forge-text-dim)' }}>success</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={e => { e.stopPropagation(); navigate(`/app/agents/${agent.id}`) }} style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--forge-surface2)', border: '1px solid var(--forge-border2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--forge-text-dim)' }}>
                    <Eye size={12} />
                  </button>
                  <button onClick={e => e.stopPropagation()} style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--forge-surface2)', border: '1px solid var(--forge-border2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--forge-text-dim)' }}>
                    {agent.status === 'active' ? <Pause size={12} /> : <Play size={12} />}
                  </button>
                </div>
              </div>
            </div>
          )
        })}

        {/* Create new card */}
        <div onClick={() => setShowNew(true)} style={{
          background: 'transparent', border: '1px dashed var(--forge-border2)',
          borderRadius: 10, padding: '18px', cursor: 'pointer', display: 'flex',
          flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          gap: 10, minHeight: 200, transition: 'all 0.15s'
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--forge-orange)'; e.currentTarget.style.background = 'var(--forge-orange-dim)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--forge-border2)'; e.currentTarget.style.background = 'transparent' }}
        >
          <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--forge-surface)', border: '1px solid var(--forge-border2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Plus size={16} color="var(--forge-text-dim)" />
          </div>
          <span style={{ fontSize: 13, color: 'var(--forge-text-dim)', fontWeight: 500 }}>Create new agent</span>
        </div>
      </div>

      {/* New Agent Modal */}
      {showNew && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 24 }}
          onClick={() => setShowNew(false)}
        >
          <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border2)', borderRadius: 14, padding: 32, width: 480, maxWidth: '100%' }}
            onClick={e => e.stopPropagation()}
          >
            <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--forge-text-bright)', marginBottom: 6, fontFamily: 'Syne, sans-serif' }}>Create a new agent</h2>
            <p style={{ fontSize: 13, color: 'var(--forge-text-dim)', marginBottom: 24 }}>Describe what your agent should do. Forge will configure it for you.</p>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, color: 'var(--forge-text-dim)', fontWeight: 500, display: 'block', marginBottom: 6 }}>Agent name</label>
              <input className="forge-input" placeholder="e.g. Weekly Report Generator" />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 12, color: 'var(--forge-text-dim)', fontWeight: 500, display: 'block', marginBottom: 6 }}>Describe what it should do</label>
              <textarea className="forge-input" placeholder="Every Friday at 5pm, summarize this week's sales data from Salesforce and send a Slack message to #sales-team..." rows={4} style={{ resize: 'vertical' }} />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn-forge btn-ghost" onClick={() => setShowNew(false)} style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
              <button className="btn-forge btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setShowNew(false)}>
                <Zap size={13} />
                Build Agent
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
