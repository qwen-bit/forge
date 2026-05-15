import { useState } from 'react'
import { Bot, Play, Plus, Trash2, GitBranch, Mail, MessageSquare, Globe, Database, Zap, ArrowRight, X, Check, ChevronDown } from 'lucide-react'

const nodeTypes = [
  { type: 'trigger', label: 'Schedule Trigger', icon: Zap, color: '#f97316' },
  { type: 'agent', label: 'Run Agent', icon: Bot, color: '#3b82f6' },
  { type: 'condition', label: 'Condition', icon: GitBranch, color: '#a855f7' },
  { type: 'action', label: 'Send Message', icon: MessageSquare, color: '#22c55e' },
  { type: 'action', label: 'Send Email', icon: Mail, color: '#ef4444' },
  { type: 'action', label: 'HTTP Request', icon: Globe, color: '#fbbf24' },
  { type: 'data', label: 'Query Database', icon: Database, color: '#06b6d4' },
]

const workflows = [
  {
    id: 1, name: 'Lead to Deal Pipeline', active: true,
    nodes: [
      { id: 'n1', type: 'trigger', label: 'New Lead — CRM', icon: Zap, color: '#f97316', x: 60, y: 120 },
      { id: 'n2', type: 'agent', label: 'Lead Qualifier', icon: Bot, color: '#3b82f6', x: 260, y: 120 },
      { id: 'n3', type: 'condition', label: 'Score > 80?', icon: GitBranch, color: '#a855f7', x: 460, y: 120 },
      { id: 'n4', type: 'action', label: 'Notify Sales Slack', icon: MessageSquare, color: '#22c55e', x: 660, y: 60 },
      { id: 'n5', type: 'action', label: 'Add to Nurture Email', icon: Mail, color: '#ef4444', x: 660, y: 200 },
    ],
    edges: [['n1','n2'],['n2','n3'],['n3','n4'],['n3','n5']]
  }
]

function WorkflowCanvas({ workflow, onSelectNode, selectedNode }) {
  const w = 800, h = 320

  return (
    <div style={{ position: 'relative', width: '100%', background: 'var(--forge-bg)', borderRadius: 8, overflow: 'hidden', minHeight: h }}>
      {/* Grid */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--forge-border)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Edges */}
        {workflow.edges.map(([from, to]) => {
          const fromNode = workflow.nodes.find(n => n.id === from)
          const toNode = workflow.nodes.find(n => n.id === to)
          if (!fromNode || !toNode) return null
          const x1 = fromNode.x + 90, y1 = fromNode.y + 20
          const x2 = toNode.x, y2 = toNode.y + 20
          const mx = (x1 + x2) / 2
          return (
            <g key={`${from}-${to}`}>
              <path d={`M ${x1} ${y1} C ${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`}
                fill="none" stroke="var(--forge-border2)" strokeWidth="2" strokeDasharray="4 2" />
              <circle cx={x2 - 1} cy={y2} r={3} fill="var(--forge-orange)" />
            </g>
          )
        })}
      </svg>

      {/* Nodes */}
      {workflow.nodes.map(node => (
        <div key={node.id} onClick={() => onSelectNode(node.id === selectedNode ? null : node.id)}
          className="wf-node"
          style={{
            position: 'absolute', left: node.x, top: node.y, width: 110,
            borderColor: selectedNode === node.id ? 'var(--forge-orange)' : 'var(--forge-border2)',
            boxShadow: selectedNode === node.id ? `0 0 0 1px var(--forge-orange), 0 0 20px var(--forge-orange-dim)` : 'none'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 20, height: 20, borderRadius: 4, background: `${node.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <node.icon size={10} color={node.color} />
            </div>
            <span style={{ fontSize: 10, fontWeight: 500, color: 'var(--forge-text-bright)', lineHeight: 1.2 }}>{node.label}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function WorkflowBuilder() {
  const [activeWf, setActiveWf] = useState(0)
  const [selectedNode, setSelectedNode] = useState(null)
  const [showAddNode, setShowAddNode] = useState(false)
  const [wfList, setWfList] = useState(workflows)

  const current = wfList[activeWf]

  return (
    <div style={{ maxWidth: 1200, height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 className="font-display" style={{ fontSize: 26, fontWeight: 700, color: 'var(--forge-text-bright)', letterSpacing: '-0.02em', marginBottom: 4 }}>Workflows</h1>
          <p style={{ fontSize: 13, color: 'var(--forge-text-dim)' }}>Chain agents and actions visually</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn-forge btn-ghost"><Play size={13} /> Test Run</button>
          <button className="btn-forge btn-primary"><Check size={13} /> Save & Deploy</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0 }}>
        {/* Left sidebar — workflow list */}
        <div style={{ width: 220, background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--forge-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--forge-text-bright)' }}>Workflows</span>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--forge-text-dim)', display: 'flex' }}>
              <Plus size={14} />
            </button>
          </div>
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {wfList.map((wf, i) => (
              <div key={wf.id} onClick={() => setActiveWf(i)} style={{
                padding: '10px 14px', cursor: 'pointer', borderBottom: '1px solid var(--forge-border)',
                background: activeWf === i ? 'var(--forge-orange-dim)' : 'transparent',
                borderLeft: `2px solid ${activeWf === i ? 'var(--forge-orange)' : 'transparent'}`,
                transition: 'all 0.1s'
              }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--forge-text-bright)', marginBottom: 4 }}>{wf.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span className={`badge badge-${wf.active ? 'green' : 'dim'}`} style={{ fontSize: 9 }}>{wf.active ? 'Active' : 'Draft'}</span>
                  <span style={{ fontSize: 10, color: 'var(--forge-text-dim)' }}>{wf.nodes.length} nodes</span>
                </div>
              </div>
            ))}
            {/* Add workflow */}
            <div style={{ padding: '10px 14px', cursor: 'pointer', borderBottom: '1px solid var(--forge-border)', display: 'flex', alignItems: 'center', gap: 6, color: 'var(--forge-text-dim)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--forge-surface2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <Plus size={12} />
              <span style={{ fontSize: 12 }}>New workflow</span>
            </div>
          </div>
        </div>

        {/* Canvas area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0, background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, overflow: 'hidden' }}>
          {/* Toolbar */}
          <div style={{ padding: '10px 16px', borderBottom: '1px solid var(--forge-border)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--forge-text-bright)', flex: 1 }}>{current?.name}</span>
            <button onClick={() => setShowAddNode(!showAddNode)} className="btn-forge btn-ghost" style={{ fontSize: 11, padding: '5px 10px' }}>
              <Plus size={11} /> Add Node
            </button>
            {showAddNode && (
              <div style={{
                position: 'absolute', zIndex: 100, marginTop: 80,
                background: 'var(--forge-surface)', border: '1px solid var(--forge-border2)',
                borderRadius: 8, padding: 8, width: 200, boxShadow: '0 8px 32px rgba(0,0,0,0.5)'
              }}>
                {nodeTypes.map((nt, i) => (
                  <div key={i} onClick={() => setShowAddNode(false)} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px', borderRadius: 6, cursor: 'pointer', transition: 'background 0.1s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--forge-surface2)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <div style={{ width: 22, height: 22, borderRadius: 5, background: `${nt.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <nt.icon size={11} color={nt.color} />
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--forge-text)' }}>{nt.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Canvas */}
          <div style={{ flex: 1, overflow: 'auto', padding: 20 }}>
            {current && <WorkflowCanvas workflow={current} onSelectNode={setSelectedNode} selectedNode={selectedNode} />}
          </div>

          {/* Legend */}
          <div style={{ padding: '10px 16px', borderTop: '1px solid var(--forge-border)', display: 'flex', gap: 16, alignItems: 'center' }}>
            {[
              { label: 'Trigger', color: '#f97316' },
              { label: 'Agent', color: '#3b82f6' },
              { label: 'Condition', color: '#a855f7' },
              { label: 'Action', color: '#22c55e' },
              { label: 'Data', color: '#06b6d4' },
            ].map(l => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: l.color }} />
                <span style={{ fontSize: 11, color: 'var(--forge-text-dim)' }}>{l.label}</span>
              </div>
            ))}
            <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--forge-text-dim)' }}>Click a node to inspect · Drag to move</span>
          </div>
        </div>

        {/* Right panel — node inspector */}
        {selectedNode && (
          <div style={{ width: 240, background: 'var(--forge-surface)', border: '1px solid var(--forge-border)', borderRadius: 10, padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--forge-text-bright)' }}>Node Config</span>
              <button onClick={() => setSelectedNode(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--forge-text-dim)', display: 'flex' }}>
                <X size={13} />
              </button>
            </div>
            {(() => {
              const node = current?.nodes.find(n => n.id === selectedNode)
              if (!node) return null
              return (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 6, background: `${node.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <node.icon size={13} color={node.color} />
                    </div>
                    <span style={{ fontSize: 13, color: 'var(--forge-text-bright)', fontWeight: 500 }}>{node.label}</span>
                  </div>
                  <div>
                    <label style={{ fontSize: 11, color: 'var(--forge-text-dim)', display: 'block', marginBottom: 5, fontWeight: 500 }}>Label</label>
                    <input className="forge-input" defaultValue={node.label} style={{ fontSize: 12 }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, color: 'var(--forge-text-dim)', display: 'block', marginBottom: 5, fontWeight: 500 }}>Timeout (ms)</label>
                    <input className="forge-input" defaultValue="5000" style={{ fontSize: 12 }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, color: 'var(--forge-text-dim)', display: 'block', marginBottom: 5, fontWeight: 500 }}>On failure</label>
                    <select className="forge-input" style={{ fontSize: 12 }}>
                      <option>Stop workflow</option>
                      <option>Continue</option>
                      <option>Retry (3x)</option>
                    </select>
                  </div>
                  <button className="btn-forge btn-ghost" style={{ fontSize: 11, color: '#ef4444', borderColor: 'rgba(239,68,68,0.2)' }}>
                    <Trash2 size={11} color="#ef4444" /> Remove node
                  </button>
                </>
              )
            })()}
          </div>
        )}
      </div>
    </div>
  )
}
