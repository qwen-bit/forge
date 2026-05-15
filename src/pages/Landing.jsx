import { useNavigate } from 'react-router-dom'
import { Flame, ArrowRight, Zap, Eye, Users, GitBranch, Store, Shield, ChevronRight, Terminal, BarChart2 } from 'lucide-react'
import { useState, useEffect } from 'react'

const features = [
  {
    icon: Zap,
    title: 'Zero-Setup Intelligence',
    desc: 'Deploy your first agent in 60 seconds. No self-hosting, no Docker, no YAML configs.',
    color: '#f97316'
  },
  {
    icon: Eye,
    title: 'Agent Replay',
    desc: 'Rewind any agent run step by step. See exactly what it thought, searched, and why.',
    color: '#3b82f6'
  },
  {
    icon: Users,
    title: 'Team-Native',
    desc: 'Shared agents, shared memory, role-based access. Built for teams from day one.',
    color: '#22c55e'
  },
  {
    icon: GitBranch,
    title: 'Visual Workflows',
    desc: 'Chain agents visually. Drag, connect, and test complex pipelines without code.',
    color: '#a855f7'
  },
  {
    icon: Store,
    title: 'Skill Marketplace',
    desc: '400+ community skills. Install in one click. Build and publish your own.',
    color: '#fbbf24'
  },
  {
    icon: Shield,
    title: 'Enterprise Controls',
    desc: 'Audit logs, SSO, data residency, and admin dashboards for every workspace.',
    color: '#ef4444'
  },
]

const stats = [
  { value: '400+', label: 'Community Skills' },
  { value: '<60s', label: 'To First Agent' },
  { value: '12', label: 'Integrations' },
  { value: '99.9%', label: 'Uptime SLA' },
]

const terminalLines = [
  { delay: 0, text: '$ forge deploy --agent "Daily Briefing"', color: 'var(--forge-text-dim)' },
  { delay: 600, text: '✓ Agent provisioned', color: '#22c55e' },
  { delay: 1000, text: '✓ Memory initialized (24 documents)', color: '#22c55e' },
  { delay: 1400, text: '✓ Connected: Slack, Gmail, Calendar', color: '#22c55e' },
  { delay: 1800, text: '✓ Scheduled: 08:00 daily', color: '#22c55e' },
  { delay: 2200, text: '→ Agent running at forge.ai/agents/daily-briefing', color: '#f97316' },
]

function TerminalDemo() {
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    const timers = terminalLines.map((line, i) =>
      setTimeout(() => setVisibleLines(i + 1), line.delay + 500)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div style={{
      background: 'var(--forge-surface)', border: '1px solid var(--forge-border2)',
      borderRadius: 12, overflow: 'hidden', maxWidth: 520, width: '100%'
    }}>
      {/* Terminal header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 14px', borderBottom: '1px solid var(--forge-border)' }}>
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444' }} />
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#fbbf24' }} />
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e' }} />
        <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--forge-text-dim)', fontFamily: 'DM Mono, monospace' }}>forge cli</span>
      </div>
      <div style={{ padding: '16px 20px', minHeight: 160 }}>
        {terminalLines.slice(0, visibleLines).map((line, i) => (
          <div key={i} style={{
            fontFamily: 'DM Mono, monospace', fontSize: 12, lineHeight: '1.8',
            color: line.color, opacity: i < visibleLines ? 1 : 0,
            transition: 'opacity 0.3s',
            whiteSpace: 'pre'
          }}>
            {line.text}
          </div>
        ))}
        {visibleLines < terminalLines.length && (
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 12, color: 'var(--forge-orange)', animation: 'pulse 1s infinite' }}>▊</span>
        )}
      </div>
    </div>
  )
}

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh', background: 'var(--forge-bg)', overflowX: 'hidden' }}>
      {/* Nav */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 48px', height: 64,
        borderBottom: '1px solid var(--forge-border)',
        background: 'rgba(10,11,15,0.8)', backdropFilter: 'blur(12px)',
        position: 'sticky', top: 0, zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8, background: 'var(--forge-orange)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px var(--forge-orange-glow)'
          }}>
            <Flame size={17} color="#fff" strokeWidth={2.5} />
          </div>
          <span className="font-display" style={{ fontSize: 20, fontWeight: 700, color: 'var(--forge-text-bright)', letterSpacing: '-0.03em' }}>
            Forge
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button className="btn-forge btn-ghost" style={{ fontSize: 13 }}>Docs</button>
          <button className="btn-forge btn-ghost" style={{ fontSize: 13 }}>Pricing</button>
          <button className="btn-forge btn-ghost" style={{ fontSize: 13 }}>Sign in</button>
          <button className="btn-forge btn-primary" onClick={() => navigate('/app')}>
            Get started free
            <ArrowRight size={13} />
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ position: 'relative', padding: '100px 48px 80px', textAlign: 'center', overflow: 'hidden' }}>
        {/* Grid bg */}
        <div className="forge-grid" style={{
          position: 'absolute', inset: 0, opacity: 0.4,
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)'
        }} />
        {/* Orange glow */}
        <div style={{
          position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)',
          width: 600, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 100, background: 'var(--forge-orange-dim)', border: '1px solid var(--forge-orange-glow)', marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--forge-orange)' }} />
            <span style={{ fontSize: 12, color: 'var(--forge-orange)', fontWeight: 500 }}>Now in public beta — 400+ skills available</span>
          </div>

          <h1 className="font-display" style={{
            fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.04em',
            color: 'var(--forge-text-bright)', marginBottom: 24
          }}>
            The agent platform<br />
            <span style={{ color: 'var(--forge-orange)' }} className="forge-glow-text">that grows with you.</span>
          </h1>

          <p style={{ fontSize: 18, color: 'var(--forge-text)', lineHeight: 1.6, maxWidth: 560, margin: '0 auto 40px' }}>
            Build, deploy, and collaborate on AI agents. Zero setup for consumers. Full observability for developers. Enterprise controls for teams.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn-forge btn-primary" onClick={() => navigate('/app')} style={{ fontSize: 14, padding: '10px 22px' }}>
              Start building free
              <ArrowRight size={14} />
            </button>
            <button className="btn-forge btn-ghost" style={{ fontSize: 14, padding: '10px 22px' }}>
              <Terminal size={14} />
              View CLI docs
            </button>
          </div>

          <p style={{ fontSize: 12, color: 'var(--forge-text-dim)', marginTop: 16 }}>
            No credit card required · Free tier forever · Deploy in 60 seconds
          </p>
        </div>
      </section>

      {/* Terminal demo */}
      <section style={{ padding: '20px 48px 80px', display: 'flex', justifyContent: 'center' }}>
        <TerminalDemo />
      </section>

      {/* Stats */}
      <section style={{ padding: '0 48px 80px' }}>
        <div style={{
          maxWidth: 800, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 1, background: 'var(--forge-border)', borderRadius: 12, overflow: 'hidden',
          border: '1px solid var(--forge-border)'
        }}>
          {stats.map((s, i) => (
            <div key={i} style={{ background: 'var(--forge-surface)', padding: '28px 24px', textAlign: 'center' }}>
              <div className="font-display" style={{ fontSize: 36, fontWeight: 800, color: 'var(--forge-orange)', letterSpacing: '-0.03em' }}>{s.value}</div>
              <div style={{ fontSize: 12, color: 'var(--forge-text-dim)', marginTop: 4, fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '0 48px 100px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 className="font-display" style={{ fontSize: 40, fontWeight: 800, color: 'var(--forge-text-bright)', letterSpacing: '-0.03em', marginBottom: 12 }}>
              Everything you need.<br />Nothing you don't.
            </h2>
            <p style={{ fontSize: 16, color: 'var(--forge-text-dim)', maxWidth: 480, margin: '0 auto' }}>
              Forge is the only agent platform built to serve all three audiences simultaneously.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {features.map((f, i) => (
              <div key={i} className="agent-card" style={{
                background: 'var(--forge-surface)', border: '1px solid var(--forge-border)',
                borderRadius: 12, padding: '24px'
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: `${f.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16
                }}>
                  <f.icon size={18} color={f.color} />
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--forge-text-bright)', marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--forge-text-dim)', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '0 48px 100px' }}>
        <div style={{
          maxWidth: 700, margin: '0 auto', textAlign: 'center',
          background: 'var(--forge-surface)', border: '1px solid var(--forge-border2)',
          borderRadius: 16, padding: '56px 48px', position: 'relative', overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)',
            width: 300, height: 200,
            background: 'radial-gradient(circle, rgba(249,115,22,0.2) 0%, transparent 70%)',
            pointerEvents: 'none'
          }} />
          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
              <div style={{ width: 28, height: 28, borderRadius: 7, background: 'var(--forge-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Flame size={14} color="#fff" />
              </div>
              <span className="font-display" style={{ fontSize: 18, fontWeight: 700, color: 'var(--forge-text-bright)' }}>Forge</span>
            </div>
            <h2 className="font-display" style={{ fontSize: 36, fontWeight: 800, color: 'var(--forge-text-bright)', letterSpacing: '-0.03em', marginBottom: 16 }}>
              Ready to build something<br />better?
            </h2>
            <p style={{ fontSize: 15, color: 'var(--forge-text-dim)', marginBottom: 32 }}>
              Join 12,000+ teams building with Forge. Start free, scale when you're ready.
            </p>
            <button className="btn-forge btn-primary" onClick={() => navigate('/app')} style={{ fontSize: 14, padding: '12px 28px' }}>
              Open Forge
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--forge-border)', padding: '24px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Flame size={14} color="var(--forge-orange)" />
          <span className="font-display" style={{ fontSize: 14, fontWeight: 700, color: 'var(--forge-text-dim)' }}>Forge</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--forge-text-dim)' }}>© 2026 Forge. Built to exceed expectations.</div>
        <div style={{ display: 'flex', gap: 20 }}>
          {['Privacy', 'Terms', 'Status'].map(l => (
            <a key={l} href="#" style={{ fontSize: 12, color: 'var(--forge-text-dim)', textDecoration: 'none' }}>{l}</a>
          ))}
        </div>
      </footer>
    </div>
  )
}
