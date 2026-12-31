// "Puntos clave": elige frases textuales del PRONAM según el caso. No usa IA ni internet,
// así que no puede inventar nada: cada frase aparece tal cual en el documento.

const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const STOP = new Set('de la el en y a los las un una por con para que del se al es o su sus lo como mas sin no si'.split(' '))
const GENERICAS = new Set('edad sexo presion arterial mmhg anos clasificacion sistema rango ninguna capturada capturado senales alarma detectadas comorbilidades sintomas capturados'.split(' '))
const tok = s => norm(s).split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w))

function oraciones(f) {
  return f.texto
    .split(/\n+|(?<=[.;])\s+(?=[A-ZÁÉÍÓÚÑ¿¡*•])/)
    .map(x => x.replace(/\s+/g, ' ').trim())
    .filter(x => x.length >= 30 && x.length <= 320 && !x.includes('|') && !x.includes('•') && (x.match(/:/g) || []).length < 3)
}

export function extraer({ consulta, extra = '', frags, forzar = [], max = 5 }) {
  const q = new Set(tok(consulta).filter(w => !GENERICAS.has(w)))
  const qx = new Set(tok(extra).filter(w => !GENERICAS.has(w) && !q.has(w)))
  const todas = []
  frags.forEach(f => oraciones(f).forEach(t => todas.push({ f, t, w: new Set(tok(t)) })))
  const df = {}
  todas.forEach(o => o.w.forEach(w => { df[w] = (df[w] || 0) + 1 }))
  const N = todas.length || 1
  const peso = w => Math.log(1 + N / (df[w] || N))
  todas.forEach(o => {
    o.s = 0
    q.forEach(w => { if (o.w.has(w)) o.s += 2 * peso(w) })
    qx.forEach(w => { if (o.w.has(w)) o.s += peso(w) })
  })
  const out = []
  const porFrag = {}
  const tomar = o => { out.push(o); porFrag[o.f.id] = (porFrag[o.f.id] || 0) + 1 }
  // Frases de seguridad que siempre deben aparecer si el caso lo exige.
  for (const re of forzar) {
    const o = todas.filter(x => re.test(x.t) && !out.includes(x)).sort((a, b) => b.s - a.s)[0]
    if (o) tomar(o)
  }
  for (const o of todas.filter(x => x.s > 0).sort((a, b) => b.s - a.s)) {
    if (out.length >= max) break
    if (out.includes(o) || (porFrag[o.f.id] || 0) >= 2) continue
    tomar(o)
  }
  // Si ninguna frase coincide con el texto capturado, se muestran las primeras frases de los fragmentos elegidos por regla.
  if (!out.length) frags.slice(0, 3).forEach(f => todas.filter(x => x.f.id === f.id).slice(0, 2).forEach(tomar))
  return out.map(o => ({ texto: o.t, pagina: o.f.pagina_impresa, id: o.f.id, doc: o.f.doc_corto || 'PRONAM', figura: o.f.origen !== 'texto del PDF' }))
}
