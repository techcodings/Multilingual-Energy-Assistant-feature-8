
import ky from 'ky'

export async function ask(base, payload){
  try {
    const res = await ky.post(`${base}/ask`, { json: payload, timeout: 8000 }).json()
    return res
  } catch (e){
    // Fallback mock if backend not available
    console.warn('Falling back to mock /ask', e?.message)
    await new Promise(r=>setTimeout(r, 600))
    return {
      answer: 'Here is a synthesized answer with an annotated map and charts.',
      confidence: 0.82,
      recommendations: [
        'Add 10kW rooftop PV in Ward-12',
        'Shift EV charging to 22:00-06:00 slot',
        'Upgrade two feeders with smart meters'
      ],
      mapFeatures: [{
        type:'Feature', properties:{name:'Proposed EV Hub', value:0.8},
        geometry:{ type:'Point', coordinates:[88.3639,22.5726] }
      }],
      charts: [
        { id:'demand', type:'line', xKey:'hour', yKey:'kW', data:
          Array.from({length:24},(_,h)=>({hour:`${h}:00`, kW: Math.round(40+30*Math.sin(h/3))})) },
        { id:'mix', type:'bar', xKey:'source', yKey:'share', data:[
          { source:'Solar', share:35 }, { source:'Wind', share:22 },
          { source:'Hydro', share:15 }, { source:'Thermal', share:28 }
        ]},
      ]
    }
  }
}

export async function analyzeImage(base, file){
  const fd = new FormData()
  fd.append('file', file)
  try{
    return await ky.post(`${base}/analyze-image`, { body: fd }).json()
  }catch(e){
    await new Promise(r=>setTimeout(r, 400))
    return { notes:'Detected solar farm with minor hotspot risk', features:[] }
  }
}
