import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Bot, Play, Pause, Eye, RotateCcw, CheckCircle2, AlertCircle, Search, Globe, Mail, Database, Code2, Clock, ChevronRight, ChevronDown, Zap, BarChart2, Settings, Terminal } from 'lucide-react'

const agentData = {
  1: { name: 'Daily Briefing', desc: 'Aggregates news, emails, and calendar into a daily summary', status: 'active', runs: 847, success: 98.2, channel: 'Slack', skills: ['web-search', 'email', 'calendar'] }
}

const runHistory = [
  { id: 'run-0012', time: '2m ago', duration: '4.2s', status: 'success', steps: 8, tokens: 1240 },
  { id: 'run-0011', time: '24h ago', duration: '3.9s', status: 'success', steps: 7, tokens: 1180 },
  { id: 'run-0010', time: '48h ago', duration: '5.1s', status: 'success', steps: 9, tokens: 1390 },
  { id: 'run-0009', time: '3d ago', duration: '4.8s', status: 'warning', steps: 8, tokens: 1210 },
  { id: 'run-0008', time: '4d ago', duration: '4.1s', status: 'success', steps: 7, tokens: 1150 },
]

const replaySteps = [
  {
    id: 1, type: 'think', icon: Bot,
    title: 'Initializing agent context',
    detail: 'Loading user preferences, connected accounts, and previous run memory.',
    time: '0ms', tokens: 120, expanded: false
  },
  {
    id: 2, type: 'tool', icon: Search,
    title: 'web_search("tech news May 15 2026")',
    detail: 'Returned 18 results. Top sources: TechCrunch, The Verge, Hacker News.',
    time: '180ms', tokens: 340, expanded: false
  },
  {
    id: 3, type: 'tool', icon: Mail,
    title: 'gmail.get_unread(limit=20)',
    detail: 'Fetched 7 unread emails. 2 flagged as action-required: invoice #1042, meeting request from Sarah.',
    time: '420ms', tokens: 280, expanded: false
  },
  {
    id: 4, type: 'tool', icon: Globe,
    title: 'calendar.get_today_events()',
    detail: '3 events found: 10am Standup, 2pm Product Review, 5pm Team Sync.',
    time: '650ms', tokens: 95, expanded: false
  },
  {
    id: 5, type: 'think', icon: Bot,
    title: 'Synthesizing briefing content',
    detail: 'Ranked top 5 news items by relevance to user profile. Identified 2 priority emails. Structured daily agenda.',
    time: '720ms', tokens: 890, expanded: false
  },
  {
    id: 6, type: 'tool', icon: Code2,
    title: 'slack.post_message(channel="#general")',
    detail: 'Posted formatted briefing. 1,240 characters. Includes links to 5 articles, email summaries, and calendar view.',
    time: '1.2s', tokens: 210, expanded: false
  },
  {
    id: 7, type: 'think', icon: Bot,
    title: 'Saving run memory',
    detail: 'Stored topics covered, user context updates, and performance metadata for next run.',
    time: '1.4s', tokens: 180, expanded: false
  },
  {
    id: 8, type: 'done', icon: CheckCircle2,
    title: 'Run completed successfully',
    detail: 'Total duration: 4.2s · 1,240 tokens used · All steps passed · Next run: tomorrow 08:00',
    time: '4.2s', tokens: 0, expanded: false
  },
]

function StepRow({ step, expanded, onToggle }) {
  const typeColors = { think: '#a855f7', tool: '#3b82f6', done: '#22c55e' }
  const color = typeColors[step.type] || '#f97316'

  return (
    <div className="step-appear" style={{ borderBottom: '1px solid var(--forge-border)' }}>
      <div onClick={onToggle} style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '10px 18px',
        cursor: 'pointer', transition: 'background 0.1s'
      }}
        onMouseEnter={e => e.currentTarget.style.background = 'var(--forge-surface2)'}
        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
      >
        <div style={{ width: 26, height: 26, borderRadius: 6, background: `${color}18`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <step.icon size={12} color={color} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <span style={{ fontSize: 12, color: 'var(--forge-text-bright)', fontFamily: step.type === 'tool' ? 'DM Mono, monospace' : 'inherit' }}>
            {step.title}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          {step.tokens > 0 && <span style={{ fontSize: 10, color: 'var(--forge-text-dim)', fontFamily: 'DM Mono, monospace' }}>{step.tokens}t</span>}
          <span style={{ fontSize: 10, color: 'var(--forge-text-dim)', fontFamily: 'DM Mono, monospace' }}>{step.time}</span>
          {expanded ? <ChevronDown size={12} color="var(--forge-text-dim)" /> : <ChevronRight size={12} color="var(--forge-text-dim)" />}
        </div>
      </div>
      {expanded && (
        <div style={{ padding: '8px 18px 12px 56px' }}>
          <div style={{ fontSize: 12, color: 'var(--forge-text-dim)', lineHeight: 1.6, fontStyle: 'italic', borderLeft: `2px solid ${color}40`, paddingLeft: 12 }}>
            {step.detail}
          </div>
        </div>
      )}
    </div>
  )
}

export default function AgentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [tab, setTab] = useState('replay')
  const [selectedRun, setSelectedRun] = useState(0)
  const [expandedSteps, setExpandedSteps] = useState({})
  const [playing, setPlaying] = useState(false)
  const [visibleSteps, setVisibleSteps] = useState(replaySteps.length)

  const agent = agentData[id] || { name: 'Unknown Agent', status: 'active', runs: 0, success: 0, skills: [] }

  const toggleStep = (i) => {
    setExpandedSteps(prev => ({ ...prev, [i]: !prev[i] }))
  }

  const handleReplay = () => {
    setPlaying(true)
    setVisibleSteps(0)
    let i = 0
    const interval = setInterval(() => {
      i++
      setVisibleSteps(i)
      if (i >= replaySteps.length) { clearInterval(interval); setPlaying(false) }
    }, 400)
  }

  return (
    <div style={{ maxWidth: 1100 }}>
      {/* Back + header */}
      <div style={{ marginBottom: 24 }}>
        <button onClick={() => navigate('/app/agents')} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--forge-text-dim)', fontSize: 13, marginBottom: 14 }}>
          <ArrowLeft size={13} /> Back to Agents
        </button>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--forge-orange-dim)', border: '1px solid var(--forge-orange-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={20} color="var(--forge-orange)" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                <h1 className="font-display" style={{ fontSize: 22, fontWeight: 700, color: 'var(--forge-text-bright)', letterSpacing: '-0.02em' }}>{agent.name}</h1>
                <span className="badge badge-green">active</span>
              </div>
              <div style={{ display: 'flex', gap: 16 }}>
                <span style={{ fontSize: 12, color: 'var(--forge-text-dim)' }}>{agent.runs?.toLocaleString() || 0} total runs</span>
                <span style={{ fontSize: 12, color: 'var(--forge-text-dim)' }}>{agent.success}% success rate</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn-forge btn-ghost"><Settings size={13} /> Configure</button>
            <button className="btn-forge btn-primary"><Play size={13} /> Run now</button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 2, marginBottom: 20, borderBottom: '1px solid var(--forge-border)', paddingBottom: 0 }}>
        {[['replay', 'Replay'], ['history', 'Run History'], ['memory', 'Memory'], ['config', 'Config']].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} style={{
            padding: '8px 16px', background: 'none', border: 'none', cursor: 'pointer',
            fontSize: 13, fontWeight: 500, color: tab === key ? 'var(--forge-orange)' : 'var(--forge-text-dim)',
            borderBottom: `2px solid ${tab === key ? 'var(--forge-orange)' : 'transparent'}`,
            marginBottom: -1, transition: 'all 0.15s'
          }}>{label}</button>
        ))}
      </div>

      {tab === 'replay' && (
        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 16 }}>
          {/* Run list */}
          <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--forge-border)' }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--forge-text-bright)' }}>Recent Runs</span>
            </div>
            {runHistory.map((run, i) => (
              <div key={run.id} onClick={() => setSelectedRun(i)} style={{
                padding: '10px 14px', cursor: 'pointer', borderBottom: '1px solid var(--forge-border)',
                background: selectedRun === i ? 'var(--forge-orange-dim)' : 'transparent',
                borderLeft: `2px solid ${selectedRun === i ? 'var(--forge-orange)' : 'transparent'}`,
                transition: 'all 0.1s'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span style={{ fontSize: 11, fontFamily: 'DM Mono, monospace', color: 'var(--forge-text-bright)' }}>{run.id}</span>
                  <span className={`badge badge-${run.status === 'success' ? 'green' : 'orange'}`} style={{ fontSize: 9 }}>{run.status}</span>
                </div>
                <div style={{ fontSize: 10, color: 'var(--forge-text-dim)' }}>{run.time} · {run.duration}</div>
              </div>
            ))}
          </div>

          {/* Replay viewer */}
          <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ padding: '12px 18px', borderBottom: '1px solid var(--forge-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--forge-text-bright)' }}>
                  Agent Replay
                </span>
                <span style={{ fontSize: 10, fontFamily: 'DM Mono, monospace', color: 'var(--forge-text-dim)' }}>
                  {runHistory[selectedRun].id} · {runHistory[selectedRun].duration} · {runHistory[selectedRun].tokens} tokens
                </span>
              </div>
              <button className="btn-forge btn-ghost" onClick={handleReplay} disabled={playing} style={{ fontSize: 11, padding: '5px 10px' }}>
                <RotateCcw size={11} />
                {playing ? 'Replaying...' : 'Replay'}
              </button>
            </div>

            <div style={{ padding: 0 }}>
              {replaySteps.slice(0, visibleSteps).map((step, i) => (
                <StepRow key={step.id} step={step} expanded={!!expandedSteps[i]} onToggle={() => toggleStep(i)} />
              ))}
              {playing && (
                <div style={{ padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ display: 'flex', gap: 3 }}>
                    {[0, 1, 2].map(j => (
                      <div key={j} style={{
                        width: 4, height: 4, borderRadius: '50%', background: 'var(--forge-orange)',
                        animation: `pulse 0.8s ease-in-out ${j * 0.2}s infinite`
                      }} />
                    ))}
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--forge-text-dim)' }}>Running...</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'history' && (
        <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--forge-border)' }}>
                {['Run ID', 'Status', 'Duration', 'Steps', 'Tokens', 'Time'].map(h => (
                  <th key={h} style={{ padding: '10px 18px', fontSize: 11, fontWeight: 500, color: 'var(--forge-text-dim)', textAlign: 'left', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {runHistory.map((run, i) => (
                <tr key={run.id} style={{ borderBottom: '1px solid var(--forge-border)', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--forge-surface2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '12px 18px', fontFamily: 'DM Mono, monospace', fontSize: 12, color: 'var(--forge-text)' }}>{run.id}</td>
                  <td style={{ padding: '12px 18px' }}><span className={`badge badge-${run.status === 'success' ? 'green' : 'orange'}`}>{run.status}</span></td>
                  <td style={{ padding: '12px 18px', fontFamily: 'DM Mono, monospace', fontSize: 12, color: 'var(--forge-text)' }}>{run.duration}</td>
                  <td style={{ padding: '12px 18px', fontFamily: 'DM Mono, monospace', fontSize: 12, color: 'var(--forge-text)' }}>{run.steps}</td>
                  <td style={{ padding: '12px 18px', fontFamily: 'DM Mono, monospace', fontSize: 12, color: 'var(--forge-text)' }}>{run.tokens.toLocaleString()}</td>
                  <td style={{ padding: '12px 18px', fontSize: 12, color: 'var(--forge-text-dim)' }}>{run.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'memory' && (
        <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, padding: 24 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
            {[
              { key: 'User timezone', value: 'America/New_York' },
              { key: 'Preferred sources', value: 'TechCrunch, Hacker News, The Verge' },
              { key: 'Slack channel', value: '#general' },
              { key: 'Topics to avoid', value: 'crypto, sports' },
              { key: 'Summary style', value: 'Bullet points, 5 items max' },
              { key: 'Last briefing hash', value: 'a3f8d1...bc4' },
            ].map((item, i) => (
              <div key={i} style={{ background: 'var(--forge-surface2)', border: '1px solid var(--forge-border)', borderRadius: 8, padding: '12px 14px' }}>
                <div style={{ fontSize: 11, color: 'var(--forge-text-dim)', marginBottom: 4, fontWeight: 500 }}>{item.key}</div>
                <div style={{ fontSize: 13, color: 'var(--forge-text-bright)', fontFamily: 'DM Mono, monospace' }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'config' && (
        <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, padding: 24 }}>
          <div style={{ maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ fontSize: 12, color: 'var(--forge-text-dim)', fontWeight: 500, display: 'block', marginBottom: 6 }}>Agent name</label>
              <input className="forge-input" defaultValue="Daily Briefing" />
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--forge-text-dim)', fontWeight: 500, display: 'block', marginBottom: 6 }}>Schedule</label>
              <input className="forge-input" defaultValue="0 8 * * 1-5" />
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--forge-text-dim)', fontWeight: 500, display: 'block', marginBottom: 6 }}>Model</label>
              <input className="forge-input" defaultValue="claude-sonnet-4-6" />
            </div>
            <button className="btn-forge btn-primary" style={{ alignSelf: 'flex-start' }}>Save changes</button>
          </div>
        </div>
      )}
    </div>
  )
}
