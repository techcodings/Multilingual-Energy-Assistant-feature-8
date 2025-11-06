
import React from 'react'
import { useAppStore } from '../store/useAppStore'

export default function InsightsPanel(){
  const { confidence, recommendations } = useAppStore()
  return (
    <div className="card">
      <div className="font-medium mb-2">Insights</div>
      {confidence!=null && (
        <div className="mb-2">
          <div className="text-sm">Confidence</div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div className="bg-green-500 h-2" style={{ width: `${Math.round(confidence*100)}%` }} />
          </div>
          <div className="text-xs text-gray-500 mt-1">{Math.round(confidence*100)}%</div>
        </div>
      )}
      <div>
        <div className="text-sm mb-1">Recommendations</div>
        <ul className="list-disc pl-5 space-y-1">
          {(recommendations||[]).map((r,i)=>(<li key={i}>{r}</li>))}
        </ul>
      </div>
    </div>
  )
}
