import { ChevronUp, ChevronDown } from 'lucide-react'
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
  if (!v) return <span className="val-zero">—</span>
  const s = v >= 1_000_000 ? '$' + (v / 1_000_000).toFixed(1) + 'M'
    : v >= 1_000 ? '$' + (v / 1_000).toFixed(0) + 'K'
    : '$' + v.toLocaleString()
  return <span className="val-num">{s}</span>
}

type Col = keyof Opportunity

interface ColDef { key: Col; label: string; right?: boolean }

const COLS: ColDef[] = [
  { key: 'opportunityNumber', label: 'Opp #' },
  { key: 'name', label: 'Opportunity name' },
  { key: 'company', label: 'Company' },
  { key: 'aircraft', label: 'Aircraft' },
  { key: 'stage', label: 'Stage' },
  { key: 'owner', label: 'Owner' },
  { key: 'probability', label: 'Prob %' },
  { key: 'value', label: 'Value', right: true },
  { key: 'closeDate', label: 'Close date' },
]

interface Props {
  data: Opportunity[]
  sortCol: Col
  sortAsc: boolean
  onSort: (col: Col) => void
  onSelect: (o: Opportunity) => void
  selected: Opportunity | null
}

export function OpportunityTable({ data, sortCol, sortAsc, onSort, onSelect, selected }: Props) {
  if (data.length === 0) {
    return (
      <div className="table-container">
        <div className="empty">
          <strong>No opportunities found</strong>
          Try adjusting your filters or search term.
        </div>
      </div>
    )
  }

  return (
    <div className="table-container">
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {COLS.map(c => (
                <th key={c.key} className={c.right ? 'right' : ''} onClick={() => onSort(c.key)}>
                  {c.label}
                  {sortCol === c.key
                    ? sortAsc
                      ? <ChevronUp size={10} className="sort-icon active" style={{display:'inline',marginLeft:3}} />
                      : <ChevronDown size={10} className="sort-icon active" style={{display:'inline',marginLeft:3}} />
                    : <ChevronUp size={10} className="sort-icon" style={{display:'inline',marginLeft:3}} />
                  }
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map(o => (
              <tr
                key={o.id}
                className={selected?.id === o.id ? 'row-selected' : ''}
                onClick={() => onSelect(o)}
              >
                <td>
                  <span className="td-mono">{o.opportunityNumber || '—'}</span>
                </td>
                <td>
                  <span className="td-name">{o.name}</span>
                  {o.isFuelCap && <span className="fc-badge">FC</span>}
                </td>
                <td><span className="td-company">{o.company}</span></td>
                <td><span className="td-aircraft">{o.aircraft || '—'}</span></td>
                <td>
                  <span className={`stage-pill ${STAGE_CLASS[o.stage] || 's-new'}`}>{o.stage}</span>
                </td>
                <td><span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{o.owner}</span></td>
                <td>
                  <div className="prob-wrap">
                    <div className="prob-bar">
                      <div className="prob-fill" style={{ width: `${o.probability}%`, background: probColor(o.probability) }} />
                    </div>
                    <span className="prob-num">{o.probability}%</span>
                  </div>
                </td>
                <td className="td-right">{fmtVal(o.value)}</td>
                <td><span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{o.closeDate || '—'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
