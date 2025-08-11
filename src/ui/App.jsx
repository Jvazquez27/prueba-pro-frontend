import React, { useEffect, useState } from 'react'

const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

export default function App(){
  const [ops, setOps] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(()=>{
    fetch(API + '/ops').then(r=>r.json()).then(setOps).catch(e=>setError(String(e))).finally(()=>setLoading(false))
  }, [])

  return (
    <>
    <header>
      <div className="brand"><div className="logo">P</div><div><div className="muted" style={{fontSize:12}}>Demo</div><div style={{fontWeight:600}}>prueba.pro</div></div></div>
      <div className="muted">API: {API}</div>
    </header>
    <div className="wrap">
      <div className="grid">
        <div className="card">
          <h3>Operaciones</h3>
          {loading ? <p className="muted">Cargando…</p> : error ? <p style={{color:'#ff8080'}}>{error}</p> : (
            <table>
              <thead><tr><th>Ref</th><th>BL/AWB</th><th>Cliente</th><th>Ruta</th><th>ETA</th></tr></thead>
              <tbody>
                {ops.map(op => (
                  <tr key={op.id} onClick={()=>setSelected(op)} style={{cursor:'pointer'}}>
                    <td style={{fontWeight:600}}>{op.id}</td>
                    <td>{op.bl}</td>
                    <td>{op.client}</td>
                    <td>{op.origin} → {op.destination}</td>
                    <td>{op.eta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <div className="card">
          <h3>Detalle</h3>
          {!selected ? <p className="muted">Selecciona una operación…</p> : (
            <div>
              <p><b>Ref:</b> {selected.id}</p>
              <p><b>Estatus:</b> {selected.status}</p>
              <p><b>Cliente:</b> {selected.client}</p>
              <p><b>BL:</b> {selected.bl}</p>
              <div style={{display:'flex', gap:8, marginTop:10}}>
                <button className="btn" onClick={async ()=>{
                  const r = await fetch(API + '/ops/' + selected.id + '/invoice', {method:'POST'})
                  const data = await r.json()
                  alert('Factura creada: ' + data.number)
                }}>Emitir factura (mock)</button>
                <button className="btn" onClick={async ()=>{
                  const r = await fetch(API + '/ops/' + selected.id + '/notify-slack', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ channel:'#ops-zenda', message:`Arribo en 24h · ${selected.id}` })})
                  const data = await r.json()
                  alert('Notificación lista para Slack (mock)')
                }}>Notificar Slack (mock)</button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="card">
        <h3>Cómo funciona</h3>
        <ol>
          <li>Este front pide <code>/ops</code> al backend para listar operaciones.</li>
          <li>Al hacer clic, puedes emitir una factura (mock) o notificar a Slack (mock).</li>
          <li>Configura <code>VITE_API_BASE_URL</code> para apuntar a tu backend en la nube.</li>
        </ol>
      </div>
    </div>
    </>
  )
}
