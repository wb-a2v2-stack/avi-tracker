import { Search } from 'lucide-react'

const STAGES = ['Initial Sales Phase','Engineering Phase','Engineering Analysis','New Opportunity','Qualification','Sustainment Phase','Closed-Won']
const OWNERS = ['Bill Marshall','Mike Murphy','Mike Maddox','Keith Fultz','Customer']

interface Props {
  search: string; setSearch: (v:string)=>void
  stageFilter: string; setStageFilter: (v:string)=>void
  ownerFilter: string; setOwnerFilter: (v:string)=>void
  count: number
}

export function Header({ search, setSearch, stageFilter, setStageFilter, ownerFilter, setOwnerFilter, count }: Props) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo-mark">A2</div>
        <div>
          <div className="logo-text">AVI Opportunity Tracker</div>
          <div className="logo-sub">AutoValve Inc. · powered by A2V2.ai</div>
        </div>
        <div className="divider" />
        <span className="badge">⬤ AI Agent Active</span>
        <div className="header-controls">
          <div className="search-wrap">
            <Search size={13} strokeWidth={2} />
            <input
              className="search-input"
              type="text"
              placeholder="Search company, aircraft…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select className="filter-select" value={stageFilter} onChange={e => setStageFilter(e.target.value)}>
            <option value="">All stages</option>
            {STAGES.map(s => <option key={s}>{s}</option>)}
          </select>
          <select className="filter-select" value={ownerFilter} onChange={e => setOwnerFilter(e.target.value)}>
            <option value="">All owners</option>
            {OWNERS.map(o => <option key={o}>{o}</option>)}
          </select>
          <span className="count-label">{count} results</span>
        </div>
      </div>
    </header>
  )
}
