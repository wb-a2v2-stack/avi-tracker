import { useState } from 'react'
import { Header } from './components/Header'
import { KpiStrip } from './components/KpiStrip'
import { OpportunityTable } from './components/OpportunityTable'
import { OpportunityDrawer } from './components/OpportunityDrawer'
import { opportunities } from './data/opportunities'
import type { Opportunity } from './data/opportunities'
import './index.css'

export default function App() {
  const [search, setSearch] = useState('')
  const [stageFilter, setStageFilter] = useState('')
  const [ownerFilter, setOwnerFilter] = useState('')
  const [sortCol, setSortCol] = useState<keyof Opportunity>('company')
  const [sortAsc, setSortAsc] = useState(true)
  const [selected, setSelected] = useState<Opportunity | null>(null)

  const filtered = opportunities.filter(o => {
    const q = search.toLowerCase()
    const matchQ = !q ||
      o.name.toLowerCase().includes(q) ||
      o.company.toLowerCase().includes(q) ||
      o.opportunityNumber.toLowerCase().includes(q) ||
      (o.aircraft || '').toLowerCase().includes(q) ||
      (o.poc || '').toLowerCase().includes(q)
    const matchStage = !stageFilter || o.stage === stageFilter
    const matchOwner = !ownerFilter || o.owner === ownerFilter
    return matchQ && matchStage && matchOwner
  }).sort((a, b) => {
    const av = a[sortCol] ?? ''
    const bv = b[sortCol] ?? ''
    if (typeof av === 'number' && typeof bv === 'number') return sortAsc ? av - bv : bv - av
    return sortAsc
      ? String(av).localeCompare(String(bv))
      : String(bv).localeCompare(String(av))
  })

  const handleSort = (col: keyof Opportunity) => {
    if (col === sortCol) setSortAsc(a => !a)
    else { setSortCol(col); setSortAsc(true) }
  }

  return (
    <div className="app">
      <Header
        search={search}
        setSearch={setSearch}
        stageFilter={stageFilter}
        setStageFilter={setStageFilter}
        ownerFilter={ownerFilter}
        setOwnerFilter={setOwnerFilter}
        count={filtered.length}
      />
      <main className="main">
        <KpiStrip data={opportunities} />
        <OpportunityTable
          data={filtered}
          sortCol={sortCol}
          sortAsc={sortAsc}
          onSort={handleSort}
          onSelect={setSelected}
          selected={selected}
        />
      </main>
      {selected && (
        <OpportunityDrawer opp={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}
