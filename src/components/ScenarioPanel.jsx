
import React, { useState } from 'react'
import { useAppStore } from '../store/useAppStore'
import { ask } from '../utils/api'

export default function ScenarioPanel(){
  const { apiBase, language, addMessage } = useAppStore()
  const [solar, setSolar] = useState(20)
  const [evPct, setEvPct] = useState(15)
  const [storage, setStorage] = useState(5)
  const [busy, setBusy] = useState(false)

  async function run(){
    setBusy(true)
    const q = `Simulate scenario: solar=${solar}MW, EV adoption=${evPct}%, storage=${storage}MWh. Show demand curve and actions.`
    addMessage({ role:'user', content:q, ts: Date.now() })
    const resp = await ask(apiBase, { query:q, lang:language, scenario:{solar, evPct, storage} })
    addMessage({ role:'assistant', content: resp.answer, ts: Date.now() })
    setBusy(false)
  }

  return (
    <div className="card">
      <div className="font-medium mb-2">Scenario Simulation</div>
      <div className="grid grid-cols-3 gap-3">
        <div><div className="label">Solar (MW)</div><input className="input" type="number" value={solar} onChange={e=>setSolar(+e.target.value)} /></div>
        <div><div className="label">EV adoption (%)</div><input className="input" type="number" value={evPct} onChange={e=>setEvPct(+e.target.value)} /></div>
        <div><div className="label">Storage (MWh)</div><input className="input" type="number" value={storage} onChange={e=>setStorage(+e.target.value)} /></div>
      </div>
      <button className="btn mt-3" onClick={run} disabled={busy}>{busy?'Running…':'Run Scenario'}</button>
    </div>
  )
}
