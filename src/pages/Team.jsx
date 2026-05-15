import { useState } from 'react'
import { Users, Plus, Mail, Shield, MoreHorizontal, Check, Crown, Eye, Trash2, Bot, GitBranch, Activity } from 'lucide-react'

const members = [
  { id: 1, name: 'Alex Rivera', email: 'alex@acme.com', role: 'owner', avatar: 'AR', joined: 'Jan 2026', agents: 8, lastActive: 'now' },
  { id: 2, name: 'Sarah Chen', email: 'sarah@acme.com', role: 'admin', avatar: 'SC', joined: 'Feb 2026', agents: 5, lastActive: '2h ago' },
  { id: 3, name: 'Marcus Johnson', email: 'marcus@acme.com', role: 'member', avatar: 'MJ', joined: 'Mar 2026', agents: 3, lastActive: 'yesterday' },
  { id: 4, name: 'Priya Patel', email: 'priya@acme.com', role: 'member', avatar: 'PP', joined: 'Apr 2026', agents: 2, lastActive: '3d ago' },
  { id: 5, name: 'Tom Walsh', email: 'tom@acme.com', role: 'viewer', avatar: 'TW', joined: 'May 2026', agents: 0, lastActive: '1w ago' },
]

const roleColors = { owner: '#f97316', admin: '#3b82f6', member: '#22c55e', viewer: '#a855f7' }
const roleIcons = { owner: Crown, admin: Shield, member: Check, viewer: Eye }

const auditLog = [
  { time: '10m ago', user: 'Alex Rivera', action: 'Deployed agent "Support Triage" to production', type: 'deploy' },
  { time: '1h ago', user: 'Sarah Chen', action: 'Invited tom@acme.com as viewer', type: 'invite' },
  { time: '2h ago', user: 'Marcus Johnson', action: 'Modified "Lead Qualifier" schedule to daily', type: 'edit' },
  { time: '4h ago', user: 'Alex Rivera', action: 'Created new workflow "Lead to Deal Pipeline"', type: 'create' },
  { time: '1d ago', user: 'Sarah Chen', action: 'Changed Marcus role from viewer → member', type: 'permission' },
  { time: '2d ago', user: 'Alex Rivera', action: 'Connected Slack workspace: acme-corp.slack.com', type: 'integration' },
]

const sharedAgents = [
  { name: 'Daily Briefing', sharedWith: ['Alex Rivera', 'Sarah Chen', 'Marcus Johnson'], runs: 847 },
  { name: 'Lead Qualifier', sharedWith: ['Alex Rivera', 'Sarah Chen'], runs: 2031 },
  { name: 'Support Triage', sharedWith: ['All members'], runs: 5892 },
]

export default function Team() {
  const [tab, setTab] = useState('members')
  const [showInvite, setShowInvite] = useState(false)

  return (
    <div style={{ maxWidth: 1100 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 className="font-display" style={{ fontSize: 26, fontWeight: 700, color: 'var(--forge-text-bright)', letterSpacing: '-0.02em', marginBottom: 4 }}>Team</h1>
          <p style={{ fontSize: 13, color: 'var(--forge-text-dim)' }}>Acme Corp workspace · {members.length} members</p>
        </div>
        <button className="btn-forge btn-primary" onClick={() => setShowInvite(true)}>
          <Plus size={13} /> Invite Member
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 2, marginBottom: 20, borderBottom: '1px solid var(--forge-border)', paddingBottom: 0 }}>
        {[['members', 'Members'], ['shared', 'Shared Agents'], ['audit', 'Audit Log'], ['roles', 'Permissions']].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} style={{
            padding: '8px 16px', background: 'none', border: 'none', cursor: 'pointer',
            fontSize: 13, fontWeight: 500, color: tab === key ? 'var(--forge-orange)' : 'var(--forge-text-dim)',
            borderBottom: `2px solid ${tab === key ? 'var(--forge-orange)' : 'transparent'}`,
            marginBottom: -1, transition: 'all 0.15s'
          }}>{label}</button>
        ))}
      </div>

      {tab === 'members' && (
        <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, overflow: 'hidden' }}>
          {members.map((member, i) => {
            const RoleIcon = roleIcons[member.role]
            const roleColor = roleColors[member.role]
            return (
              <div key={member.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderBottom: i < members.length - 1 ? '1px solid var(--forge-border)' : 'none' }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                  background: `linear-gradient(135deg, ${roleColor}80, ${roleColor}40)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 700, color: '#fff'
                }}>{member.avatar}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                    <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--forge-text-bright)' }}>{member.name}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '1px 7px', borderRadius: 100, background: `${roleColor}15`, border: `1px solid ${roleColor}30` }}>
                      <RoleIcon size={9} color={roleColor} />
                      <span style={{ fontSize: 10, color: roleColor, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{member.role}</span>
                    </div>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--forge-text-dim)' }}>{member.email}</span>
                </div>
                <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--forge-text-bright)' }}>{member.agents}</div>
                    <div style={{ fontSize: 10, color: 'var(--forge-text-dim)' }}>agents</div>
                  </div>
                  <div style={{ textAlign: 'right', minWidth: 70 }}>
                    <div style={{ fontSize: 12, color: member.lastActive === 'now' ? '#22c55e' : 'var(--forge-text-dim)' }}>{member.lastActive}</div>
                    <div style={{ fontSize: 10, color: 'var(--forge-text-dim)' }}>last active</div>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--forge-text-dim)' }}>Joined {member.joined}</div>
                  {member.role !== 'owner' && (
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--forge-text-dim)', display: 'flex', padding: 4 }}>
                      <MoreHorizontal size={14} />
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {tab === 'shared' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {sharedAgents.map((sa, i) => (
            <div key={i} style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--forge-orange-dim)', border: '1px solid var(--forge-orange-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bot size={16} color="var(--forge-orange)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--forge-text-bright)', marginBottom: 4 }}>{sa.name}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  {sa.sharedWith.map(name => (
                    <span key={name} className="skill-tag">{name}</span>
                  ))}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--forge-text-bright)', fontFamily: 'Syne, sans-serif' }}>{sa.runs.toLocaleString()}</div>
                <div style={{ fontSize: 10, color: 'var(--forge-text-dim)' }}>total runs</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'audit' && (
        <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, overflow: 'hidden' }}>
          {auditLog.map((entry, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 18px', borderBottom: i < auditLog.length - 1 ? '1px solid var(--forge-border)' : 'none' }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--forge-surface2)', border: '1px solid var(--forge-border2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Activity size={11} color="var(--forge-orange)" />
              </div>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--forge-orange)' }}>{entry.user}</span>
                <span style={{ fontSize: 12, color: 'var(--forge-text)', marginLeft: 6 }}>{entry.action}</span>
              </div>
              <span style={{ fontSize: 11, color: 'var(--forge-text-dim)', fontFamily: 'DM Mono, monospace', flexShrink: 0 }}>{entry.time}</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'roles' && (
        <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--forge-border)' }}>
                {['Permission', 'Owner', 'Admin', 'Member', 'Viewer'].map(h => (
                  <th key={h} style={{ padding: '10px 18px', fontSize: 11, fontWeight: 500, color: 'var(--forge-text-dim)', textAlign: h === 'Permission' ? 'left' : 'center', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Create agents', true, true, true, false],
                ['Delete agents', true, true, false, false],
                ['View agent runs', true, true, true, true],
                ['Manage workspace', true, true, false, false],
                ['Invite members', true, true, false, false],
                ['Change roles', true, false, false, false],
                ['Access API keys', true, true, false, false],
                ['View audit log', true, true, true, false],
              ].map(([label, ...perms], i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--forge-border)' }}>
                  <td style={{ padding: '11px 18px', fontSize: 13, color: 'var(--forge-text)' }}>{label}</td>
                  {perms.map((has, j) => (
                    <td key={j} style={{ padding: '11px 18px', textAlign: 'center' }}>
                      {has
                        ? <Check size={14} color="#22c55e" style={{ margin: '0 auto' }} />
                        : <span style={{ display: 'block', width: 14, height: 1, background: 'var(--forge-border2)', margin: '0 auto' }} />
                      }
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Invite Modal */}
      {showInvite && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
          onClick={() => setShowInvite(false)}
        >
          <div style={{ background: 'var(--forge-surface)', border: '1px solid var(--forge-border2)', borderRadius: 14, padding: 32, width: 420 }}
            onClick={e => e.stopPropagation()}
          >
            <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--forge-text-bright)', marginBottom: 6, fontFamily: 'Syne, sans-serif' }}>Invite to Forge</h2>
            <p style={{ fontSize: 13, color: 'var(--forge-text-dim)', marginBottom: 24 }}>They'll receive an email invite to join your workspace.</p>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, color: 'var(--forge-text-dim)', fontWeight: 500, display: 'block', marginBottom: 6 }}>Email address</label>
              <input className="forge-input" placeholder="colleague@company.com" type="email" />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 12, color: 'var(--forge-text-dim)', fontWeight: 500, display: 'block', marginBottom: 6 }}>Role</label>
              <select className="forge-input">
                <option>Member — can create and run agents</option>
                <option>Admin — full access except billing</option>
                <option>Viewer — read-only access</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn-forge btn-ghost" onClick={() => setShowInvite(false)} style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
              <button className="btn-forge btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setShowInvite(false)}>
                <Mail size={13} /> Send Invite
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
