import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Bot, Store, GitBranch, Users, Settings, Flame,
  Bell, Search, ChevronDown, Plus, Zap
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { to: '/app/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/app/agents', icon: Bot, label: 'Agents' },
  { to: '/app/marketplace', icon: Store, label: 'Marketplace' },
  { to: '/app/workflow', icon: GitBranch, label: 'Workflows' },
  { to: '/app/team', icon: Users, label: 'Team' },
]

export default function AppLayout() {
  const [searchOpen, setSearchOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--forge-bg)', overflow: 'hidden' }}>
      {/* Sidebar */}
      <aside style={{
        width: 220, minWidth: 220, background: 'var(--forge-surface)', borderRight: '1px solid var(--forge-border)',
        display: 'flex', flexDirection: 'column', padding: '0 0 16px'
      }}>
        {/* Logo */}
        <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid var(--forge-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8, background: 'var(--forge-orange)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 16px var(--forge-orange-glow)'
            }}>
              <Flame size={16} color="#fff" strokeWidth={2.5} />
            </div>
            <span className="font-display" style={{ fontSize: 18, fontWeight: 700, color: 'var(--forge-text-bright)', letterSpacing: '-0.02em' }}>
              Forge
            </span>
          </div>
        </div>

        {/* Workspace selector */}
        <div style={{ padding: '12px 12px 8px' }}>
          <button style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '7px 10px', borderRadius: 6, background: 'var(--forge-surface2)',
            border: '1px solid var(--forge-border2)', cursor: 'pointer', color: 'var(--forge-text)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: 4, background: 'linear-gradient(135deg, #f97316, #fbbf24)', flexShrink: 0 }} />
              <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--forge-text-bright)' }}>Acme Corp</span>
            </div>
            <ChevronDown size={12} color="var(--forge-text-dim)" />
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '4px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to} to={to}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px',
                borderRadius: 6, textDecoration: 'none', fontSize: 13, fontWeight: 500,
                color: isActive ? 'var(--forge-orange)' : 'var(--forge-text-dim)',
                background: isActive ? 'var(--forge-orange-dim)' : 'transparent',
                transition: 'all 0.15s'
              })}
            >
              {({ isActive }) => (
                <>
                  <Icon size={15} color={isActive ? 'var(--forge-orange)' : 'var(--forge-text-dim)'} />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Quick create */}
        <div style={{ padding: '0 12px 12px' }}>
          <button
            onClick={() => navigate('/app/agents')}
            className="btn-forge btn-primary"
            style={{ width: '100%', justifyContent: 'center', fontSize: 12 }}
          >
            <Plus size={13} />
            New Agent
          </button>
        </div>

        {/* Bottom settings */}
        <div style={{ padding: '0 12px', borderTop: '1px solid var(--forge-border)', paddingTop: 12 }}>
          <NavLink to="/app/settings" style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px',
            borderRadius: 6, textDecoration: 'none', fontSize: 13, fontWeight: 500,
            color: isActive ? 'var(--forge-orange)' : 'var(--forge-text-dim)',
            background: isActive ? 'var(--forge-orange-dim)' : 'transparent',
          })}>
            {({ isActive }) => (
              <>
                <Settings size={15} color={isActive ? 'var(--forge-orange)' : 'var(--forge-text-dim)'} />
                Settings
              </>
            )}
          </NavLink>
          {/* User */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', marginTop: 4 }}>
            <div style={{
              width: 24, height: 24, borderRadius: '50%',
              background: 'linear-gradient(135deg, #f97316 0%, #a855f7 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 10, fontWeight: 700, color: '#fff'
            }}>A</div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--forge-text-bright)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Alex Rivera</div>
              <div style={{ fontSize: 10, color: 'var(--forge-text-dim)' }}>Pro Plan</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top bar */}
        <header style={{
          height: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 24px', borderBottom: '1px solid var(--forge-border)',
          background: 'var(--forge-surface)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '5px 12px',
                borderRadius: 6, background: 'var(--forge-surface2)', border: '1px solid var(--forge-border2)',
                cursor: 'pointer', color: 'var(--forge-text-dim)', fontSize: 12
              }}
            >
              <Search size={13} />
              Search anything...
              <span style={{
                marginLeft: 8, padding: '1px 5px', borderRadius: 3,
                background: 'var(--forge-border)', color: 'var(--forge-text-dim)', fontSize: 10,
                fontFamily: 'DM Mono, monospace'
              }}>⌘K</span>
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 6, background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.15)' }}>
              <Zap size={11} color="#22c55e" />
              <span style={{ fontSize: 11, color: '#22c55e', fontWeight: 500 }}>7 agents active</span>
            </div>
            <button style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--forge-text-dim)', display: 'flex' }}>
              <Bell size={16} />
              <span style={{
                position: 'absolute', top: -2, right: -2, width: 8, height: 8,
                borderRadius: '50%', background: 'var(--forge-orange)', border: '2px solid var(--forge-surface)'
              }} />
            </button>
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: 'linear-gradient(135deg, #f97316 0%, #a855f7 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 700, color: '#fff', cursor: 'pointer'
            }}>A</div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, overflow: 'auto', padding: '24px' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
