// import React, { useEffect, useRef } from 'react'
// import maplibregl from 'maplibre-gl'
// import 'maplibre-gl/dist/maplibre-gl.css'
// import { useAppStore } from '../store/useAppStore'

// export default function MapPanel() {
//   const mapRef = useRef(null)
//   const containerRef = useRef(null)
//   const { mapFeatures } = useAppStore()

//   useEffect(() => {
//     const map = new maplibregl.Map({
//       container: containerRef.current,
//       style: 'https://demotiles.maplibre.org/style.json',
//       center: [88.3639, 22.5726],
//       zoom: 9
//     })
//     mapRef.current = map
//     map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right')

//     map.on('load', () => {
//       map.addSource('assistant', {
//         type: 'geojson',
//         data: { type: 'FeatureCollection', features: [] }
//       })
//       map.addLayer({
//         id: 'assistant-circle',
//         type: 'circle',
//         source: 'assistant',
//         paint: {
//           'circle-radius': 8,
//           'circle-color': '#2563eb',
//           'circle-stroke-color': '#fff',
//           'circle-stroke-width': 2
//         }
//       })
//     })

//     return () => map.remove()
//   }, [])

//   useEffect(() => {
//     const map = mapRef.current
//     if (!map || !map.getSource('assistant')) return
//     const fc = { type: 'FeatureCollection', features: mapFeatures || [] }
//     map.getSource('assistant').setData(fc)
//     if (fc.features.length) {
//       const bbox = getBBox(fc.features.map(f => f.geometry.coordinates))
//       if (bbox) map.fitBounds(bbox, { padding: 40 })
//     }
//   }, [mapFeatures])

//   const getBBox = coords => {
//     if (!coords.length) return null
//     let minx = 180,
//       miny = 90,
//       maxx = -180,
//       maxy = -90
//     coords.forEach(c => {
//       const [x, y] = c
//       if (x < minx) minx = x
//       if (y < miny) miny = y
//       if (x > maxx) maxx = x
//       if (y > maxy) maxy = y
//     })
//     return [
//       [minx, miny],
//       [maxx, maxy]
//     ]
//   }

//   return (
//     <div className="card flex flex-col p-3 h-full">
//       <div className="font-medium mb-1 text-accent">Annotated Map</div>
//       <div
//         ref={containerRef}
//         className="flex-1 rounded-xl overflow-hidden border border-[rgba(150,255,80,0.2)] shadow-inner"
//         style={{ minHeight: '280px', marginBottom: '0px' }}
//       />
//     </div>
//   )
// }
