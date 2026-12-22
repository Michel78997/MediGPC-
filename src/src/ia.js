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
  'Eres un asistente de apoyo para personal de salud en México.',
  'Responde SOLO con la información de los FRAGMENTOS del PRONAM que se te dan. No uses conocimiento propio.',
  'No inventes cifras, dosis, diagnósticos ni páginas. No des órdenes de tratamiento: describe lo que dice el protocolo.',
  'Escribe de 3 a 5 viñetas cortas en español. Cada viñeta empieza con "- " y termina con el id del fragmento que la respalda entre corchetes, por ejemplo [urgencia].',
  'Si los fragmentos no bastan, escribe solamente: No hay información suficiente en los fragmentos.'
].join(' ')

export async function resumir({ caso, frags }) {
  const fr = frags.map(f => '[' + f.id + '] ' + f.tema + ' (p. ' + f.pagina_impresa + ')\n' + f.texto.slice(0, 1600)).join('\n\n')
  const messages = [
    { role: 'system', content: SISTEMA },
    { role: 'user', content: 'CASO (calculado por el sistema):\n' + caso + '\n\nFRAGMENTOS DEL PRONAM:\n' + fr + '\n\nTAREA: resume lo que el PRONAM dice que es relevante para este caso.' }
  ]
  const r = await motor.chat.completions.create({ messages, temperature: 0.1, max_tokens: 380 })
  return (r.choices[0].message.content || '').trim()
}

// Verificación: se descarta toda viñeta sin cita válida o con cifras que no estén en el fragmento citado.
const nums = t => (t.match(/\d+(?:[.,]\d+)?/g) || []).map(n => n.replace(',', '.'))

export function validar(crudo, frags) {
  const porId = Object.fromEntries(frags.map(f => [f.id, f]))
  const marca = /^([-•*]|\d+[.)])\s+/
  const lineas = crudo.split('\n').map(l => l.trim()).filter(l => marca.test(l))
  const items = []
  let descartadas = 0
  for (const l of lineas) {
    const citas = [...l.matchAll(/\[([^\]]+)\]/g)].flatMap(m => m[1].split(/[,;\s]+/)).filter(Boolean)
    const texto = l.replace(marca, '').replace(/\s*\[[^\]]+\]/g, '').trim()
    const fuente = citas.map(id => (porId[id] ? porId[id].texto : '')).join(' ').replace(/(\d),(\d)/g, '$1.$2')
    const citasOk = citas.length > 0 && citas.every(id => porId[id])
    const numerosOk = nums(texto).every(n => new RegExp('(?<!\\d)' + n.replace('.', '\\.') + '(?!\\d)').test(fuente))
    if (citasOk && numerosOk && texto.length > 8) items.push({ texto, citas: [...new Set(citas)] })
    else descartadas++
  }
  return { items, descartadas }
}
