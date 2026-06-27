import { X, Mail, Calendar } from 'lucide-react'
import type { Opportunity } from '../data/opportunities'

const STAGE_CLASS: Record<string, string> = {
  'Initial Sales Phase': 's-initial',
  'Engineering Phase': 's-engineering',
  'Engineering Analysis': 's-engana',
  'Qualification': 's-qual',
  'Closed-Won': 's-won',
  'New Opportunity': 's-new',
  'Sustainment Phase': 's-sust',
}

function probColor(p: number) {
  if (p >= 75) return '#3FB97F'
  if (p >= 40) return '#F0A640'
  if (p > 0) return '#388BFD'
  return '#3D444D'
}

function fmtVal(v: number) {
  if (!v) return '—'
  if (v >= 1_000_000) return '$' + (v / 1_000_000).toFixed(2) + 'M'
  if (v >= 1_000) return '$' + (v / 1_000).toFixed(0) + 'K'
  return '$' + v.toLocaleString()
}

function initials(name: string) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
}

interface Props { opp: Opportunity; onClose: () => void }

export function OpportunityDrawer({ opp, onClose }: Props) {
  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-label="Opportunity detail">
        <div className="drawer-header">
          <div>
            <div className="drawer-title">{opp.name}</div>
            <div className="drawer-company">{opp.company}{opp.isFuelCap && <span className="fc-badge" style={{marginLeft:6}}>Fuel Cap</span>}</div>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close"><X size={16} /></button>
        </div>

        <div className="drawer-body">
          <div className="drawer-section">
            <div className="drawer-section-label">Overview</div>
            <div className="detail-grid">
              <div className="detail-item">
                <div className="detail-key">Opp number</div>
                <div className="detail-val mono">{opp.opportunityNumber || '—'}</div>
              </div>
              <div className="detail-item">
                <div className="detail-key">Stage</div>
                <div><span className={`stage-pill ${STAGE_CLASS[opp.stage] || 's-new'}`} style={{marginTop:2,display:'inline-block'}}>{opp.stage}</span></div>
              </div>
              <div className="detail-item">
                <div className="detail-key">Aircraft</div>
                <div className="detail-val">{opp.aircraft || '—'}</div>
              </div>
              <div className="detail-item">
                <div className="detail-key">Owner</div>
                <div className="detail-val">{opp.owner}</div>
              </div>
              <div className="detail-item">
                <div className="detail-key">Value</div>
                <div className="detail-val">{fmtVal(opp.value)}</div>
              </div>
              <div className="detail-item">
                <div className="detail-key">Close date</div>
                <div className="detail-val">{opp.closeDate || '—'}</div>
              </div>
            </div>

            <div className="prob-large">
              <div className="detail-key">Close probability</div>
              <div className="prob-large-bar">
                <div className="prob-large-fill" style={{ width: `${opp.probability}%`, background: probColor(opp.probability) }} />
              </div>
              <div className="prob-large-label">{opp.probability}% probability</div>
            </div>
          </div>

          {opp.poc && (
            <div className="drawer-section">
              <div className="drawer-section-label">Primary contact</div>
              <div className="poc-row">
                <div className="poc-avatar">{initials(opp.poc)}</div>
                <div>
                  <div className="poc-name">{opp.poc}</div>
                  <div className="poc-title">{opp.company}</div>
                </div>
              </div>
            </div>
          )}

          {opp.notes && (
            <div className="drawer-section">
              <div className="drawer-section-label">Latest notes</div>
              <div className="note-box">{opp.notes}</div>
            </div>
          )}

          <div className="drawer-section">
            <div className="drawer-section-label">A2V2 AI actions</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button
                className="btn"
                style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8 }}
                onClick={() => alert('A2V2 agent: drafting follow-up email for ' + opp.company + '…')}
              >
                <Mail size={13} /> Draft follow-up email
              </button>
              <button
                className="btn"
                style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8 }}
                onClick={() => alert('A2V2 agent: scheduling meeting with ' + opp.company + '…')}
              >
                <Calendar size={13} /> Schedule meeting
              </button>
            </div>
          </div>
        </div>

        <div className="drawer-actions">
          <button className="btn" onClick={onClose}>Close</button>
          <button className="btn primary">Edit opportunity</button>
        </div>
      </aside>
    </>
  )
}
