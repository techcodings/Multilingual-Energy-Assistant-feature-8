
import React, { useState } from 'react'
import { analyzeImage } from '../utils/api'
import { useAppStore } from '../store/useAppStore'

export default function UploadPanel(){
  const { apiBase } = useAppStore()
  const [note, setNote] = useState('')

  async function onFile(e){
    const f = e.target.files?.[0]
    if(!f) return
    const res = await analyzeImage(apiBase, f)
    setNote(res?.notes || 'Processed.')
  }

  return (
    <div className="card">
      <div className="font-medium mb-2">Uploads</div>
      <input type="file" className="block mb-2" onChange={onFile} />
      {note && <div className="text-sm text-gray-600">{note}</div>}
    </div>
  )
}
