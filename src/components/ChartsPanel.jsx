
import React from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { useAppStore } from '../store/useAppStore'

export default function ChartsPanel(){
  const { charts } = useAppStore()
  if(!charts?.length) return <div className="card">No charts yet. Ask something like: "EV load profile today?"</div>
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {charts.map(ch=> (
        <div className="card" key={ch.id}>
          <div className="font-medium mb-2 capitalize">{ch.id}</div>
          <ResponsiveContainer width="100%" height={260}>
            {ch.type==='bar' ? (
              <BarChart data={ch.data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey={ch.xKey} /><YAxis /><Tooltip />
                <Bar dataKey={ch.yKey} />
              </BarChart>
            ):(
              <LineChart data={ch.data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey={ch.xKey} /><YAxis /><Tooltip />
                <Line type="monotone" dataKey={ch.yKey} dot={false} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      ))}
    </div>
  )
}
