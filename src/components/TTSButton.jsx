
import React, { useRef } from 'react'

export default function TTSButton({ text }){
  const utterRef = useRef(null)
  const speak = ()=>{
    const u = new SpeechSynthesisUtterance(text)
    utterRef.current = u
    window.speechSynthesis.speak(u)
  }
  const stop = ()=> window.speechSynthesis.cancel()
  return (
    <div className="flex gap-2">
      <button className="btn" onClick={speak}>🔊 Speak</button>
      <button className="btn" onClick={stop}>⏹ Stop</button>
    </div>
  )
}
