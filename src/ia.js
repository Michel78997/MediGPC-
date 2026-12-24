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
  'Usa SOLO los fragmentos del PRONAM que se te dan. No inventes datos, cifras ni dosis, y no uses conocimiento propio.',
  'Responde en español con 3 o 4 viñetas cortas, una por línea.',
  'Cada viñeta empieza con "- " y termina con el id del fragmento entre corchetes.',
  'Si los fragmentos no bastan, responde solamente: No hay información suficiente.'
].join(' ')

export async function resumir({ caso, frags }) {
  const fr = frags.map(f => '[' + f.id + '] ' + f.tema + ' (p. ' + f.pagina_impresa + ')\n' + f.texto.slice(0, 1300)).join('\n\n')
  const base = 'CASO (calculado por el sistema):\n' + caso + '\n\nFRAGMENTOS DEL PRONAM:\n' + fr
  const ids = frags.map(f => f.id)

  // 1) Modo estructurado: el id del fragmento solo puede ser uno de los válidos.
  try {
    const schema = {
      type: 'object',
      properties: {
        puntos: {
          type: 'array',
          maxItems: 4,
          items: {
            type: 'object',
            properties: { texto: { type: 'string', maxLength: 240 }, fragmento: { type: 'string', enum: ids } },
            required: ['texto', 'fragmento']
          }
        }
      },
      required: ['puntos']
    }
    const r = await motor.chat.completions.create({
      messages: [
        { role: 'system', content: SISTEMA + ' Responde SOLO con JSON: {"puntos":[{"texto":"frase corta basada en el fragmento","fragmento":"id"}]}. Si no hay información suficiente, devuelve {"puntos":[]}.' },
        { role: 'user', content: base + '\n\nTAREA: escribe de 3 a 4 puntos con lo que el PRONAM dice que es relevante para este caso. Ids válidos: ' + ids.join(', ') + '.' }
      ],
      temperature: 0.1,
      max_tokens: 450,
      response_format: { type: 'json_object', schema: JSON.stringify(schema) }
    })
    const j = JSON.parse(r.choices[0].message.content)
    if (!j.puntos || !j.puntos.length) return 'No hay información suficiente.'
    return j.puntos.map(p => '- ' + String(p.texto).trim() + ' [' + p.fragmento + ']').join('\n')
  } catch (e) {
    // 2) Si el modo estructurado falla, se usa texto libre.
  }
  const r2 = await motor.chat.completions.create({
    messages: [
      { role: 'system', content: SISTEMA },
      { role: 'user', content: base + '\n\nTAREA: escribe viñetas con lo que el PRONAM dice que es relevante para este caso.\nFORMATO de cada línea: - frase corta basada en el fragmento. [id]\nLos ids válidos son: ' + ids.join(', ') + '.' }
    ],
    temperature: 0.1,
    max_tokens: 380
  })
  return (r2.choices[0].message.content || '').trim()
}

// Verificación: se descarta toda frase sin cita válida o con cifras que no estén en el fragmento citado.
const nums = t => (t.match(/\d+(?:[.,]\d+)?/g) || []).map(n => n.replace(',', '.'))
const marca = /^\s*([-•*–]|\d+[.)])\s+/

export function validar(crudo, frags) {
  const porId = Object.fromEntries(frags.map(f => [f.id, f]))
  const conocido = id => !!porId[id]
  const insuficiente = /no hay informaci[oó]n suficiente/i.test(crudo)
  let lineas = crudo.split('\n').filter(l => marca.test(l))
  // Si el modelo no usó viñetas, se revisa frase por frase.
  if (!lineas.length) lineas = crudo.split(/\n+|(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡\[])/).map(l => l.trim()).filter(l => l.length > 8)
  const items = []
  let descartadas = 0
  for (const l of lineas) {
    if (/no hay informaci[oó]n suficiente/i.test(l)) continue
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
    const texto = l.replace(marca, '').replace(/\s*\[[^\]]+\]/g, '').replace(/\s*\(([^)]+)\)/g, quitaIds).replace(/\s+([.,;])/g, '$1').trim()
    const fuente = [...new Set(citas)].map(id => porId[id].texto).join(' ').replace(/(\d),(\d)/g, '$1.$2')
    const numerosOk = nums(texto).every(n => new RegExp('(?<!\\d)' + n.replace('.', '\\.') + '(?!\\d)').test(fuente))
    // Las dosis (número + unidad) deben aparecer tal cual en el fragmento citado.
    const dosisOk = [...texto.matchAll(/(\d+(?:[.,]\d+)?)\s*(mg|mcg|µg|ml|ui|g)\b/gi)].every(m => new RegExp('(?<!\\d)' + m[1].replace(',', '.').replace('.', '\\.') + '\\s*' + m[2] + '\\b', 'i').test(fuente))
    if (citas.length && !malas && numerosOk && dosisOk && texto.length > 8) items.push({ texto, citas: [...new Set(citas)] })
    else descartadas++
  }
  return { items, descartadas, insuficiente }
}
