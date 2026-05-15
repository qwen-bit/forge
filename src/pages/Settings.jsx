import { useState } from 'react'
import { Key, Copy, Eye, EyeOff, Trash2, Plus, Check, Globe, MessageSquare, GitBranch, Mail, Zap, Shield, Bell, Cpu, RefreshCw } from 'lucide-react'

const apiKeys = [
  { id: 1, name: 'Production', key: 'fge_prod_sk_...8f4a', created: 'Jan 14, 2026', lastUsed: '2m ago', perms: ['read', 'write', 'deploy'] },
  { id: 2, name: 'Development', key: 'fge_dev_sk_...3c1b', created: 'Mar 2, 2026', lastUsed: '1d ago', perms: ['read', 'write'] },
  { id: 3, name: 'CI/CD Pipeline', key: 'fge_ci_sk_...9d7e', created: 'Apr 10, 2026', lastUsed: '4h ago', perms: ['deploy'] },
]

const integrations = [
  { name: 'Slack', icon: MessageSquare, color: '#4a154b', status: 'connected', account: 'acme-corp.slack.com' },
  { name: 'GitHub', icon: GitBranch, color: '#f0f6fc', status: 'connected', account: 'github.com/acme-corp' },
  { name: 'Gmail', icon: Mail, color: '#ef4444', status: 'connected', account: 'alex@acme.com' },
  { name: 'Zapier', icon: Zap, color: '#ff6200', status: 'disconnected', account: null },
  { name: 'Webhook', icon: Globe, color: '#3b82f6', status: 'connected', account: 'https://hooks.acme.com/forge' },
]

const models = [
  { id: 'claude-sonnet-4-6', label: 'Claude Sonnet 4.6', badge: 'Default', desc: 'Best balance of speed and intelligence' },
  { id: 'claude-opus-4-6', label: 'Claude Opus 4.6', badge: 'Most Capable', desc: 'Maximum intelligence for complex reasoning' },
  { id: 'claude-haiku-4-5', label: 'Claude Haiku 4.5', badge: 'Fastest', desc: 'Ultra-fast for high-volume simple tasks' },
]

export default function Settings() {
  const [tab, setTab] = useState('api')
  const [showKey, setShowKey] = useState({})
  const [selectedModel, setSelectedModel] = useState('claude-sonnet-4-6')
  const [copied, setCopied] = useState(null)

  const handleCopy = (id) => {
    setCopied(id)
    setTimeout(() => setCopied(null), 1500)
  }

  return (
    <div style={{ maxWidth: 900 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="font-display" style={{ fontSize: 26, fontWeight: 700, color: 'var(--forge-text-bright)', letterSpacing: '-0.02em', marginBottom: 4 }}>Settings</h1>
        <p style={{ fontSize: 13, color: 'var(--forge-text-dim)' }}>Manage your workspace, integrations, and credentials</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 2, marginBottom: 24, borderBottom: '1px solid var(--forge-border)' }}>
        {[['api', 'API Keys'], ['integrations', 'Integrations'], ['models', 'Models'], ['notifications', 'Notifications'], ['billing', 'Billing']].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} style={{
            padding: '8px 16px', background: 'none', border: 'none', cursor: 'pointer',
            fontSize: 13, fontWeight: 500, color: tab === key ? 'var(--forge-orange)' : 'var(--forge-text-dim)',
            borderBottom: `2px solid ${tab === key ? 'var(--forge-orange)' : 'transparent'}`,
            marginBottom: -1, transition: 'all 0.15s'
          }}>{label}</button>
        ))}
      </div>

      {tab === 'api' && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--forge-text-bright)', marginBottom: 2 }}>API Keys</div>
              <div style={{ fontSize: 12, color: 'var(--forge-text-dim)' }}>Use these to authenticate the Forge CLI and API</div>
            </div>
            <button className="btn-forge btn-primary" style={{ fontSize: 12 }}>
              <Plus size={12} /> New Key
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {apiKeys.map(k => (
              <div key={k.id} style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, padding: '14px 18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--forge-orange-dim)', border: '1px solid var(--forge-orange-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Key size={12} color="var(--forge-orange)" />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--forge-text-bright)' }}>{k.name}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {k.perms.map(p => <span key={p} className="skill-tag">{p}</span>)}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <code style={{ flex: 1, fontFamily: 'DM Mono, monospace', fontSize: 12, color: 'var(--forge-text-dim)', background: 'var(--forge-surface2)', padding: '6px 10px', borderRadius: 6, border: '1px solid var(--forge-border)' }}>
                    {showKey[k.id] ? k.key.replace('...', 'sk-actual-key-hidden') : k.key}
                  </code>
                  <button onClick={() => setShowKey(p => ({ ...p, [k.id]: !p[k.id] }))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--forge-text-dim)', display: 'flex' }}>
                    {showKey[k.id] ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                  <button onClick={() => handleCopy(k.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: copied === k.id ? '#22c55e' : 'var(--forge-text-dim)', display: 'flex' }}>
                    {copied === k.id ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', display: 'flex' }}>
                    <Trash2 size={14} />
                  </button>
                </div>
                <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
                  <span style={{ fontSize: 11, color: 'var(--forge-text-dim)' }}>Created {k.created}</span>
                  <span style={{ fontSize: 11, color: 'var(--forge-text-dim)' }}>Last used {k.lastUsed}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'integrations' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {integrations.map(int => (
            <div key={int.name} style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: `${int.color}18`, border: `1px solid ${int.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <int.icon size={16} color={int.color} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--forge-text-bright)', marginBottom: 2 }}>{int.name}</div>
                <div style={{ fontSize: 12, color: 'var(--forge-text-dim)' }}>
                  {int.status === 'connected' ? int.account : 'Not connected'}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className={`badge badge-${int.status === 'connected' ? 'green' : 'dim'}`}>{int.status}</span>
                {int.status === 'connected'
                  ? <button className="btn-forge btn-ghost" style={{ fontSize: 11, padding: '5px 10px' }}><RefreshCw size={10} /> Reconnect</button>
                  : <button className="btn-forge btn-primary" style={{ fontSize: 11, padding: '5px 12px' }}>Connect</button>
                }
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'models' && (
        <div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--forge-text-bright)', marginBottom: 2 }}>Default Model</div>
            <div style={{ fontSize: 12, color: 'var(--forge-text-dim)' }}>Used for all new agents unless overridden per-agent</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {models.map(m => (
              <div key={m.id} onClick={() => setSelectedModel(m.id)} style={{
                background: 'var(--forge-surface)', border: `1px solid ${selectedModel === m.id ? 'var(--forge-orange)' : 'var(--forge-border)'}`,
                borderRadius: 10, padding: '14px 18px', cursor: 'pointer', transition: 'all 0.15s',
                boxShadow: selectedModel === m.id ? '0 0 0 1px var(--forge-orange), 0 0 20px var(--forge-orange-dim)' : 'none'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: selectedModel === m.id ? 'var(--forge-orange-dim)' : 'var(--forge-surface2)', border: `1px solid ${selectedModel === m.id ? 'var(--forge-orange-glow)' : 'var(--forge-border2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Cpu size={14} color={selectedModel === m.id ? 'var(--forge-orange)' : 'var(--forge-text-dim)'} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                      <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--forge-text-bright)' }}>{m.label}</span>
                      <span className="badge badge-orange" style={{ fontSize: 9 }}>{m.badge}</span>
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--forge-text-dim)' }}>{m.desc}</span>
                  </div>
                  {selectedModel === m.id && (
                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--forge-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Check size={11} color="#fff" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'notifications' && (
        <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, overflow: 'hidden' }}>
          {[
            { label: 'Agent run failures', desc: 'Get notified when an agent fails', enabled: true },
            { label: 'Agent run completions', desc: 'Notify after every successful run', enabled: false },
            { label: 'New team member joined', desc: 'When someone accepts your invite', enabled: true },
            { label: 'API key usage alerts', desc: 'When a key approaches its rate limit', enabled: true },
            { label: 'Weekly digest', desc: 'Summary of agent activity every Monday', enabled: true },
            { label: 'Skill marketplace updates', desc: 'When installed skills get updates', enabled: false },
          ].map((item, i, arr) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: i < arr.length - 1 ? '1px solid var(--forge-border)' : 'none' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--forge-text-bright)', marginBottom: 2 }}>{item.label}</div>
                <div style={{ fontSize: 12, color: 'var(--forge-text-dim)' }}>{item.desc}</div>
              </div>
              <div
                onClick={() => {}}
                style={{
                  width: 38, height: 21, borderRadius: 100, cursor: 'pointer', transition: 'all 0.2s',
                  background: item.enabled ? 'var(--forge-orange)' : 'var(--forge-border2)',
                  position: 'relative'
                }}
              >
                <div style={{
                  position: 'absolute', top: 3, left: item.enabled ? 20 : 3, width: 15, height: 15,
                  borderRadius: '50%', background: '#fff', transition: 'all 0.2s'
                }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'billing' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: 'linear-gradient(135deg, rgba(249,115,22,0.15), rgba(168,85,247,0.15))', border: '1px solid var(--forge-orange-glow)', borderRadius: 12, padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--forge-orange)', fontWeight: 600, marginBottom: 4 }}>PRO PLAN</div>
                <div className="font-display" style={{ fontSize: 32, fontWeight: 800, color: 'var(--forge-text-bright)', letterSpacing: '-0.02em' }}>$49<span style={{ fontSize: 16, fontWeight: 400, color: 'var(--forge-text-dim)' }}>/mo</span></div>
                <div style={{ fontSize: 12, color: 'var(--forge-text-dim)', marginTop: 4 }}>Renews June 15, 2026</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12, color: 'var(--forge-text-dim)', marginBottom: 8 }}>5 members · Unlimited agents</div>
                <button className="btn-forge btn-ghost" style={{ fontSize: 12 }}>Manage plan</button>
              </div>
            </div>
          </div>
          <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--forge-text-bright)', marginBottom: 14 }}>This month's usage</div>
            {[
              { label: 'Agent runs', used: 9238, limit: 50000 },
              { label: 'AI tokens', used: 2400000, limit: 10000000 },
              { label: 'Active agents', used: 7, limit: null },
            ].map(item => (
              <div key={item.label} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: 'var(--forge-text)' }}>{item.label}</span>
                  <span style={{ fontSize: 12, color: 'var(--forge-text-dim)', fontFamily: 'DM Mono, monospace' }}>
                    {item.used.toLocaleString()}{item.limit ? ` / ${item.limit.toLocaleString()}` : ''}
                  </span>
                </div>
                {item.limit && (
                  <div style={{ height: 4, borderRadius: 2, background: 'var(--forge-border2)' }}>
                    <div style={{ height: '100%', borderRadius: 2, background: 'var(--forge-orange)', width: `${(item.used / item.limit) * 100}%`, transition: 'width 0.3s' }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
