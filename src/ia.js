// IA local (WebLLM): corre en el dispositivo, sin enviar datos a ningún servidor.
// La librería se carga solo cuando se usa, para no hacer pesada la app.

export const MODELOS = [
  { clave: 'rapido', etiqueta: 'Rápido (0.5B, unos 0.9 GB)', ids: ['Qwen2.5-0.5B-Instruct-q4f16_1-MLC', 'Qwen2.5-0.5B-Instruct-q4f32_1-MLC'] },
  { clave: 'equilibrado', etiqueta: 'Equilibrado (1B)', ids: ['Llama-3.2-1B-Instruct-q4f16_1-MLC', 'Llama-3.2-1B-Instruct-q4f32_1-MLC'] },
  { clave: 'calidad', etiqueta: 'Mejor calidad (3B, unos 2.4 GB)', ids: ['Qwen2.5-3B-Instruct-q4f16_1-MLC', 'Qwen2.5-3B-Instruct-q4f32_1-MLC'] }
]

let motor = null
let cargado = null

export const iaDisponible = () => typeof navigator !== 'undefined' && !!navigator.gpu

export async function cargarMotor(clave, onProgreso) {
  if (motor && cargado === clave) return motor
  const webllm = await import('@mlc-ai/web-llm')
  const existentes = new Set(webllm.prebuiltAppConfig.model_list.map(m => m.model_id))
  const def = MODELOS.find(m => m.clave === clave) || MODELOS[1]
  const ids = def.ids.filter(id => existentes.has(id))
  if (!ids.length) throw new Error('ese modelo no está disponible en esta versión de WebLLM')
  let ultimo
  for (const id of ids) {
    const worker = new Worker(new URL('./ia-worker.js', import.meta.url), { type: 'module' })
    try {
      motor = await webllm.CreateWebWorkerMLCEngine(worker, id, { initProgressCallback: onProgreso })
      cargado = clave
      return motor
    } catch (e) {
      ultimo = e
      worker.terminate()
    }
  }
  throw ultimo
}

const SISTEMA = [
  'Eres un asistente para personal de salud en México.',
  'Usa SOLO el contenido de los fragmentos del PRONAM que se te dan. No inventes datos, cifras ni dosis, y no uses conocimiento propio.',
  'Escribe de 3 a 4 viñetas. Cada viñeta es UNA frase completa con una idea del contenido, no un título.',
  'No copies los títulos de los fragmentos ni los números de página.',
  'Cada viñeta empieza con "- " y termina con el id del fragmento entre corchetes.',
  'Si los fragmentos no bastan, responde solamente: No hay información suficiente.'
].join(' ')

export async function resumir({ caso, frags }) {
  const fr = frags.map(f => 'FRAGMENTO con id ' + f.id + ':\n' + f.texto.slice(0, 1300)).join('\n\n')
  const messages = [
    { role: 'system', content: SISTEMA },
    { role: 'user', content: 'CASO (calculado por el sistema):\n' + caso + '\n\n' + fr + '\n\nTAREA: escribe viñetas con lo que dicen los fragmentos que es relevante para este caso.\nEjemplo de formato (el contenido es solo ilustrativo): - El protocolo indica que antes de medir la presión se debe reposar 5 minutos. [id]\nIds válidos: ' + frags.map(f => f.id).join(', ') + '.' }
  ]
  const r = await motor.chat.completions.create({ messages, temperature: 0.1, max_tokens: 380 })
  return (r.choices[0].message.content || '').trim()
}

// Apoyo léxico: las palabras de contenido de la frase deben aparecer en el fragmento citado.
const NO_CONTENIDO = new Set('para pero como esta este esos esas entre sobre desde hasta cada todo toda todos todas muy mas menos debe deben puede pueden segun donde cuando'.split(' '))
const raices = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z]+/).filter(w => w.length > 3 && !NO_CONTENIDO.has(w)).map(w => w.slice(0, 5))
function apoyoLexico(texto, fuente, umbral = 0.6) {
  const mias = [...new Set(raices(texto))]
  if (mias.length < 3) return false
  const suyas = new Set(raices(fuente))
  return mias.filter(w => suyas.has(w)).length / mias.length >= umbral
}

// Verificación: se descarta toda frase sin cita válida o con cifras que no estén en el fragmento citado.
const nums = t => (t.match(/\d+(?:[.,]\d+)?/g) || []).map(n => n.replace(',', '.'))
const marca = /^\s*([-•*–]|\d+[.)])\s+/

export function validar(crudo, frags, { umbral = 0.6, caso = '' } = {}) {
  const porId = Object.fromEntries(frags.map(f => [f.id, f]))
  // En modo nube, los datos del caso también pueden citarse como [caso].
  if (caso) porId.caso = { id: 'caso', texto: caso }
  const conocido = id => !!porId[id]
  const insuficiente = /no hay informaci[oó]n suficiente/i.test(crudo)
  const lineas = []
  if (crudo.split('\n').some(l => marca.test(l))) {
    let seccion = ''
    for (const raw of crudo.split('\n')) {
      const h = raw.match(/^\s*#{1,4}\s+(.+?)\s*$/) || raw.match(/^\s*\*\*([^*]+)\*\*\s*:?\s*$/)
      if (h) { seccion = h[1].replace(/[*:]+$/g, '').trim(); continue }
      if (marca.test(raw)) lineas.push({ l: raw, seccion })
    }
  } else {
    // Si el modelo no usó viñetas, se revisa frase por frase.
    crudo.split(/\n+|(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡\[])/).map(x => x.trim()).filter(x => x.length > 8).forEach(l => lineas.push({ l, seccion: '' }))
  }
  const items = []
  const notas = []
  let descartadas = 0
  for (const { l, seccion } of lineas) {
    if (/no hay informaci[oó]n suficiente/i.test(l)) continue
    const sinMarca = l.replace(marca, '').trim()
    if (/^los fragmentos no cubren/i.test(sinMarca)) { notas.push(sinMarca.replace(/\s*\[[^\]]+\]/g, '')); continue }
    const citas = []
    let malas = 0
    for (const m of l.matchAll(/\[([^\]]+)\]/g)) {
      for (const t of m[1].split(/[,;\s]+/).map(x => x.replace(/^id[:=]/i, '')).filter(Boolean)) conocido(t) ? citas.push(t) : malas++
    }
    for (const m of l.matchAll(/\(([^)]+)\)/g)) {
      const toks = m[1].split(/[,;\s]+/).map(x => x.replace(/^id[:=]/i, '')).filter(Boolean)
      if (toks.length && toks.every(conocido)) citas.push(...toks)
    }
    const quitaIds = (m, x) => { const t = x.split(/[,;\s]+/).map(y => y.replace(/^id[:=]/i, '')).filter(Boolean); return t.length && t.every(conocido) ? '' : m }
    const texto = sinMarca.replace(/\s*\[[^\]]+\]/g, '').replace(/\s*\(([^)]+)\)/g, quitaIds).replace(/\s+([.,;])/g, '$1').trim()
    const fuente = [...new Set(citas)].map(id => porId[id].texto).join(' ').replace(/(\d),(\d)/g, '$1.$2')
    const numerosOk = nums(texto).every(n => new RegExp('(?<!\\d)' + n.replace('.', '\\.') + '(?!\\d)').test(fuente))
    // Las dosis (número + unidad) deben aparecer tal cual en la fuente citada.
    const dosisOk = [...texto.matchAll(/(\d+(?:[.,]\d+)?)\s*(mg|mcg|µg|ml|ui|g)\b/gi)].every(m => new RegExp('(?<!\\d)' + m[1].replace(',', '.').replace('.', '\\.') + '\\s*' + m[2] + '\\b', 'i').test(fuente))
    if (citas.length && !malas && numerosOk && dosisOk && apoyoLexico(texto, fuente, umbral)) items.push({ texto, citas: [...new Set(citas)], seccion })
    else descartadas++
  }
  return { items, descartadas, insuficiente, notas }
}

// IA en la nube: el servidor intermedio (/api/resumir) guarda la clave y llama a Claude.
export async function resumirNube({ caso, frags, codigo }) {
  let r
  try {
    r = await fetch('/api/resumir', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-codigo': codigo || '' },
      body: JSON.stringify({ caso, frags: frags.map(f => ({ id: f.id, tema: f.tema, pagina: f.pagina_impresa, texto: f.texto.slice(0, 3000) })) })
    })
  } catch (e) {
    throw new Error('no hay conexión con el servidor')
  }
  if (r.status === 401) throw new Error('el código de acceso es incorrecto')
  if (!r.ok) {
    let d = {}
    try { d = await r.json() } catch (e) {}
    throw new Error(d.error || 'el servidor respondió con el estado ' + r.status)
  }
  const d = await r.json()
  return d.texto || ''
}
