import type { Opportunity } from '../data/opportunities'

function fmt(v: number): string {
  if (v >= 1_000_000) return '$' + (v / 1_000_000).toFixed(1) + 'M'
  if (v >= 1_000) return '$' + (v / 1_000).toFixed(0) + 'K'
  return '$' + v.toLocaleString()
}

export function KpiStrip({ data }: { data: Opportunity[] }) {
  const totalVal = data.reduce((s, o) => s + o.value, 0)
  const weighted = data.reduce((s, o) => s + o.value * o.probability / 100, 0)
  const won = data.filter(o => o.stage === 'Closed-Won')
  const wonVal = won.reduce((s, o) => s + o.value, 0)
  const fc = data.filter(o => o.isFuelCap)
  const active = data.filter(o => o.stage !== 'Closed-Won').length

  return (
    <div className="kpi-strip">
      <div className="kpi-card">
        <div className="kpi-label">Total pipeline</div>
        <div className="kpi-value">{fmt(totalVal)}</div>
        <div className="kpi-sub">{active} active opportunities</div>
      </div>
      <div className="kpi-card">
        <div className="kpi-label">Weighted value</div>
        <div className="kpi-value">{fmt(weighted)}</div>
        <div className="kpi-sub">Probability-adjusted</div>
      </div>
      <div className="kpi-card">
        <div className="kpi-label">Closed won</div>
        <div className="kpi-value">{fmt(wonVal)}</div>
        <div className="kpi-sub up">{won.length} deals closed ✓</div>
      </div>
      <div className="kpi-card">
        <div className="kpi-label">Fuel cap campaign</div>
        <div className="kpi-value">{fc.length}</div>
        <div className="kpi-sub warn">prospects in outreach</div>
      </div>
    </div>
  )
}
