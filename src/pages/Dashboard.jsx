import { Bot, Zap, CheckCircle2, AlertCircle, TrendingUp, Clock, ArrowRight, Activity, BarChart2, Play, Pause } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const agents = [
  { id: 1, name: 'Daily Briefing', status: 'active', runs: 847, lastRun: '2m ago', success: 98.2, channel: 'Slack' },
  { id: 2, name: 'Code Reviewer', status: 'active', runs: 312, lastRun: '8m ago', success: 95.1, channel: 'GitHub' },
  { id: 3, name: 'Lead Qualifier', status: 'active', runs: 2031, lastRun: '1m ago', success: 91.4, channel: 'CRM' },
  { id: 4, name: 'Invoice Processor', status: 'paused', runs: 156, lastRun: '3h ago', success: 99.8, channel: 'Email' },
  { id: 5, name: 'Support Triage', status: 'active', runs: 5892, lastRun: '30s ago', success: 93.7, channel: 'Zendesk' },
]

const activity = [
  { time: '2m ago', agent: 'Daily Briefing', action: 'Sent morning summary to #general', type: 'success' },
  { time: '8m ago', agent: 'Code Reviewer', action: 'Reviewed PR #447 — 3 suggestions posted', type: 'success' },
  { time: '12m ago', agent: 'Lead Qualifier', action: 'Qualified 4 new leads from HubSpot', type: 'success' },
  { time: '1h ago', agent: 'Support Triage', action: 'Escalated ticket #8821 — low confidence', type: 'warning' },
  { time: '2h ago', agent: 'Invoice Processor', action: 'Failed to parse PDF — retrying', type: 'error' },
  { time: '3h ago', agent: 'Daily Briefing', action: 'Generated market report (12 sources)', type: 'success' },
  { time: '4h ago', agent: 'Lead Qualifier', action: 'Routed 7 leads to sales team', type: 'success' },
]

const metrics = [
  { label: 'Total Runs Today', value: '9,238', change: '+14%', icon: Activity, color: '#f97316' },
  { label: 'Success Rate', value: '96.1%', change: '+0.8%', icon: CheckCircle2, color: '#22c55e' },
  { label: 'Active Agents', value: '7 / 12', change: '2 paused', icon: Zap, color: '#3b82f6' },
  { label: 'Avg. Response', value: '1.4s', change: '-0.2s', icon: Clock, color: '#a855f7' },
]

function SparkLine({ values, color }) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  const range = max - min || 1
  const w = 80, h = 28
  const points = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w
    const y = h - ((v - min) / range) * h
    return `${x},${y}`
  }).join(' ')
  return (
    <svg width={w} height={h} style={{ display: 'block' }}>
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
    </svg>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const sparkData = [40, 55, 48, 70, 65, 80, 75, 90, 85, 96]

  return (
    <div style={{ maxWidth: 1200 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 className="font-display" style={{ fontSize: 26, fontWeight: 700, color: 'var(--forge-text-bright)', letterSpacing: '-0.02em', marginBottom: 4 }}>
            Good morning, Alex
          </h1>
          <p style={{ fontSize: 13, color: 'var(--forge-text-dim)' }}>Thursday, May 15, 2026 · 7 agents running</p>
        </div>
        <button className="btn-forge btn-primary" onClick={() => navigate('/app/agents')}>
          <Bot size={13} />
          New Agent
        </button>
      </div>

      {/* Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
        {metrics.map((m, i) => (
          <div key={i} style={{
            background: 'var(--forge-surface)', border: '1px solid var(--forge-border)',
            borderRadius: 10, padding: '16px 18px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: 12, color: 'var(--forge-text-dim)', fontWeight: 500 }}>{m.label}</span>
              <div style={{ width: 28, height: 28, borderRadius: 6, background: `${m.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <m.icon size={13} color={m.color} />
              </div>
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--forge-text-bright)', fontFamily: 'Syne, sans-serif', letterSpacing: '-0.02em', marginBottom: 6 }}>
              {m.value}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 11, color: m.change.startsWith('+') ? '#22c55e' : m.change.startsWith('-') && m.label.includes('Response') ? '#22c55e' : 'var(--forge-text-dim)' }}>
                {m.change} vs yesterday
              </span>
              <SparkLine values={sparkData.map((v, j) => v + (Math.random() * 10 - 5))} color={m.color} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 16 }}>
        {/* Agents table */}
        <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid var(--forge-border)' }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--forge-text-bright)' }}>Your Agents</span>
            <button onClick={() => navigate('/app/agents')} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: 'var(--forge-orange)' }}>
              View all <ArrowRight size={11} />
            </button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--forge-border)' }}>
                {['Agent', 'Status', 'Runs', 'Success', 'Last Run', ''].map(h => (
                  <th key={h} style={{ padding: '8px 18px', fontSize: 11, fontWeight: 500, color: 'var(--forge-text-dim)', textAlign: 'left', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {agents.map((a, i) => (
                <tr key={a.id} onClick={() => navigate(`/app/agents/${a.id}`)} style={{ borderBottom: '1px solid var(--forge-border)', cursor: 'pointer', transition: 'background 0.1s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--forge-surface2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '12px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--forge-surface2)', border: '1px solid var(--forge-border2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Bot size={13} color="var(--forge-orange)" />
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--forge-text-bright)' }}>{a.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--forge-text-dim)' }}>{a.channel}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px 18px' }}>
                    <span className={`badge badge-${a.status === 'active' ? 'green' : 'dim'}`}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />
                      {a.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px 18px', fontSize: 13, color: 'var(--forge-text)', fontFamily: 'DM Mono, monospace' }}>{a.runs.toLocaleString()}</td>
                  <td style={{ padding: '12px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ flex: 1, height: 3, borderRadius: 2, background: 'var(--forge-border2)', maxWidth: 60 }}>
                        <div style={{ height: '100%', borderRadius: 2, background: a.success > 97 ? '#22c55e' : a.success > 93 ? '#f97316' : '#ef4444', width: `${a.success}%` }} />
                      </div>
                      <span style={{ fontSize: 11, color: 'var(--forge-text-dim)', fontFamily: 'DM Mono, monospace' }}>{a.success}%</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 18px', fontSize: 12, color: 'var(--forge-text-dim)', fontFamily: 'DM Mono, monospace' }}>{a.lastRun}</td>
                  <td style={{ padding: '12px 18px' }}>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--forge-text-dim)' }}>
                      {a.status === 'active' ? <Pause size={13} /> : <Play size={13} />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Activity feed */}
        <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--forge-border)' }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--forge-text-bright)' }}>Live Activity</span>
          </div>
          <div style={{ padding: '8px 0', overflowY: 'auto', maxHeight: 360 }}>
            {activity.map((item, i) => (
              <div key={i} style={{ padding: '10px 18px', display: 'flex', gap: 12, position: 'relative' }}>
                {i < activity.length - 1 && <div className="timeline-line" />}
                <div style={{ position: 'relative', flexShrink: 0, marginTop: 2 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: item.type === 'success' ? 'rgba(34,197,94,0.12)' : item.type === 'warning' ? 'rgba(251,191,36,0.12)' : 'rgba(239,68,68,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {item.type === 'success' && <CheckCircle2 size={11} color="#22c55e" />}
                    {item.type === 'warning' && <AlertCircle size={11} color="#fbbf24" />}
                    {item.type === 'error' && <AlertCircle size={11} color="#ef4444" />}
                  </div>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--forge-orange)', marginBottom: 2 }}>{item.agent}</div>
                  <div style={{ fontSize: 12, color: 'var(--forge-text)', lineHeight: 1.4 }}>{item.action}</div>
                  <div style={{ fontSize: 10, color: 'var(--forge-text-dim)', marginTop: 2, fontFamily: 'DM Mono, monospace' }}>{item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
