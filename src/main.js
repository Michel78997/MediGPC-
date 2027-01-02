import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="top">
    <a class="brand" href="#inicio" aria-label="Ir al inicio">
      <img src="/mascota-avatar.png" alt="" width="44" height="44">
      <span><strong>MediGPC</strong><small>Asistente clínico de apoyo</small></span>
    </a>
    <span id="estado" class="estado" role="status"></span>
  </header>

  <main>
    <section id="vista-inicio" class="vista">
      <div class="hero">
        <img class="hero-img" src="/asistente.svg" alt="MediGPC, el asistente virtual, saluda con la mano" width="220" height="270">
        alt="MediGPC, el asistente virtual, saluda con la mano" width="220" height="253">
        <div class="burbuja">
          <h1>¡Hola! Soy MediGPC</h1>
          <p>Consulto protocolos clínicos oficiales y te muestro la página de donde sale cada dato. Elige un módulo para empezar.</p>
        </div>
      </div>

      <h2 class="sec">Módulos</h2>
      <div class="modulos">
        <a class="mod activo" href="#hipertension">
          <span class="ico"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6.5 5.5 5.5 0 0 1 21.5 12C19 16.5 12 21 12 21z"/><path d="M6 12h3l1.5-3 3 6 1.5-3H18"/></svg></span>
          <h3>Hipertensión arterial</h3>
          <p>PRONAM 2026 · GPC adulto mayor</p>
          <span class="tag ok">Disponible</span>
        </a>
        <a class="mod activo" href="#diabetes">
          <span class="ico"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/></svg></span>
          <h3>Diabetes tipo 2</h3>
          <p>GPC IMSS 2018 · adultos</p>
          <span class="tag ok">Versión inicial</span>
        </a>
        <div class="mod pronto" aria-disabled="true">
          <span class="ico"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M7 12h10"/></svg></span>
          <h3>Síndrome metabólico</h3>
          <p>En preparación</p>
          <span class="tag">Próximamente</span>
        </div>
        <div class="mod pronto" aria-disabled="true">
          <span class="ico"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4c3 0 5 3 5 7s-2 9-6 9c-3 0-3-3-5-3s-4-2-4-5 3-8 10-8z"/></svg></span>
          <h3>Enfermedad renal crónica</h3>
          <p>En preparación</p>
          <span class="tag">Próximamente</span>
        </div>
      </div>

      <h2 class="sec">Dos modos de uso</h2>
      <div class="duo">
        <div class="card modo">
          <h3>Con internet</h3>
          <p>La IA redacta un resumen estructurado del caso. Cada frase cita el protocolo, y un verificador descarta lo que no pueda respaldar.</p>
        </div>
        <div class="card modo">
          <h3>Sin internet</h3>
          <p>Clasificación, señales de alarma y puntos clave con su página, para emergencias y unidades con poca conectividad.</p>
        </div>
      </div>
      <p class="disclaimer">MediGPC es un prototipo de apoyo a la decisión clínica. No sustituye la valoración ni el juicio del profesional de salud. Esta versión recupera fragmentos de protocolos y guías con reglas básicas. Usa solo datos de pacientes simulados.</p>
    </section>

    <section id="vista-modulo" class="vista" hidden>
      <a class="volver" href="#inicio">← Inicio</a>
      <section class="card">
    <h2>Evaluación del paciente</h2>
    <p class="sub">Módulo: hipertensión arterial en adultos</p>
    <form id="f" novalidate>
      <label for="edad">Edad</label>
      <input id="edad" type="number" inputmode="numeric" min="0" max="120" placeholder="Ej. 45">

      <label for="sexo">Sexo</label>
      <select id="sexo">
        <option value="">Seleccionar</option>
        <option>Femenino</option>
        <option>Masculino</option>
      </select>

      <div class="row">
        <div>
          <label for="sis">Presión sistólica (mmHg)</label>
          <input id="sis" type="number" inputmode="numeric" min="40" max="300" placeholder="Ej. 140">
        </div>
        <div>
          <label for="dia">Presión diastólica (mmHg)</label>
          <input id="dia" type="number" inputmode="numeric" min="20" max="200" placeholder="Ej. 90">
        </div>
      </div>

      <label for="sint">Síntomas actuales</label>
      <textarea id="sint" placeholder="Describe los síntomas del paciente..."></textarea>

      <label for="ant">Antecedentes personales y familiares</label>
      <textarea id="ant" placeholder="Antecedentes relevantes..."></textarea>

      <label for="lab">Estudios de laboratorio y otros datos</label>
      <textarea id="lab" placeholder="Resultados disponibles..."></textarea>

      <button class="go" type="submit">Evaluar información clínica</button>
      <button class="clear" type="button" id="limpiar">Limpiar formulario</button>
    </form>
  </section>
      <section class="card result" aria-live="polite">
    <h2>Resultados</h2>
    <div id="out"><p class="empty">Captura los datos del paciente y presiona “Evaluar información clínica”.</p></div>
  </section>
      <p class="disclaimer">MediGPC es un prototipo de apoyo a la decisión clínica. No sustituye la valoración ni el juicio del profesional de salud. Usa solo datos de pacientes simulados.</p>
    </section>

    <section id="vista-diabetes" class="vista" hidden>
      <a class="volver" href="#inicio">← Inicio</a>
      <section class="card">
    <h2>Evaluación del paciente</h2>
    <p class="sub">Módulo: diabetes mellitus tipo 2 en adultos (GPC IMSS-718-18, 2018)</p>
    <form id="fd" novalidate>
      <label for="d_edad">Edad</label>
      <input id="d_edad" type="number" inputmode="numeric" min="0" max="120" placeholder="Ej. 52">

      <label for="d_sexo">Sexo</label>
      <select id="d_sexo">
        <option value="">Seleccionar</option>
        <option>Femenino</option>
        <option>Masculino</option>
      </select>

      <div class="row">
        <div>
          <label for="d_glu">Glucosa en ayuno (mg/dL)</label>
          <input id="d_glu" type="number" inputmode="decimal" min="10" max="900" placeholder="Ej. 130">
        </div>
        <div>
          <label for="d_a1c">HbA1c (%)</label>
          <input id="d_a1c" type="number" inputmode="decimal" step="0.1" min="3" max="20" placeholder="Ej. 7.2">
        </div>
      </div>

      <label for="d_pog">Glucosa a las 2 h de carga de 75 g (mg/dL, opcional)</label>
      <input id="d_pog" type="number" inputmode="decimal" min="10" max="900" placeholder="Ej. 210">

      <label for="d_sint">Síntomas actuales</label>
      <textarea id="d_sint" placeholder="Describe los síntomas del paciente..."></textarea>

      <label for="d_ant">Antecedentes y tratamiento actual</label>
      <textarea id="d_ant" placeholder="Fármacos que usa, comorbilidades..."></textarea>

      <label for="d_lab">Estudios de laboratorio y otros datos</label>
      <textarea id="d_lab" placeholder="Creatinina, albuminuria, etc."></textarea>

      <button class="go" type="submit">Evaluar información clínica</button>
      <button class="clear" type="button" id="d_limpiar">Limpiar formulario</button>
    </form>
  </section>
      <section class="card result" aria-live="polite">
    <h2>Resultados</h2>
    <div id="outd"><p class="empty">Captura los datos del paciente y presiona “Evaluar información clínica”.</p></div>
  </section>
      <p class="disclaimer">MediGPC es un prototipo de apoyo a la decisión clínica. No sustituye la valoración ni el juicio del profesional de salud. Usa solo datos de pacientes simulados.</p>
    </section>
  </main>

  <footer>MediGPC · Prototipo COMIA 2027</footer>
`

import pronam from './data/pronam.json'
import gpcam from './data/gpc-hta-adulto-mayor.json'
import gpcdm from './data/gpc-dm2.json'
import { extraer } from './extracto.js'
import { MODELOS, iaDisponible, cargarMotor, resumir, resumirNube, validar } from './ia.js'

const FR = pronam.fragmentos
const FRAM = gpcam
const FDM = gpcdm
const TODOS = [...FR, ...FRAM, ...FDM]
const porId = id => TODOS.find(f => f.id === id)
const $ = id => document.getElementById(id)
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
let ULTIMO = null
const pag = f => (f.doc_corto || 'PRONAM') + ' p. ' + f.pagina_impresa + ' (PDF ' + f.pagina_pdf + ')'

// Alarmas basadas en los criterios de emergencia hipertensiva del PRONAM (p. 13)
const ALARMAS = [
  ['deficit neurologico|debilidad|paralisis|dificultad para hablar|habla arrastrada|desviacion de la comisura|adormecimiento', 'Déficit neurológico súbito'],
  ['dolor toracico|dolor de pecho|opresion en el pecho|dolor precordial|angina|infarto', 'Dolor torácico o posible síndrome coronario agudo'],
  ['diseccion|dolor desgarrante', 'Dolor sugestivo de disección aórtica'],
  ['falta de aire|disnea|dificultad para respirar|edema agudo', 'Disnea o posible edema agudo pulmonar / insuficiencia cardíaca aguda'],
  ['perdida subita de la vision|perdida de vision|vision borrosa|alteracion visual', 'Alteración o pérdida de la visión'],
  ['oliguria|no orina|orina muy poco', 'Posible lesión renal aguda (oliguria)'],
  ['convulsion|confusion|desorientacion|perdida de conciencia|sincope|desmayo', 'Alteración de la conciencia o convulsiones (no listado en el PRONAM)']
]

// Buscador por palabras clave (TF-IDF simple, sin acentos), uno por cada fuente
const STOP = new Set('de la el en y a los las un una por con para que del se al es o su sus lo como mas sin no si'.split(' '))
const tok = s => norm(s).split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w))
function crearBuscador(frs) {
  const df = {}
  const idx = frs.map(f => {
    const c = {}
    tok(f.tema + ' ' + f.tags + ' ' + f.texto).forEach(w => { c[w] = (c[w] || 0) + 1 })
    Object.keys(c).forEach(w => { df[w] = (df[w] || 0) + 1 })
    return { f, c, tg: new Set(tok(f.tema + ' ' + f.tags)) }
  })
  return (q, n) => {
    const qs = [...new Set(tok(q))]
    return idx.map(i => ({
      f: i.f,
      s: qs.reduce((a, w) => a + ((i.c[w] ? 1 + Math.log(i.c[w]) : 0) + (i.tg.has(w) ? 2 : 0)) * Math.log(1 + frs.length / (df[w] || frs.length)), 0)
    })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, n).map(x => x.f)
  }
}
const buscar = crearBuscador(FR)
const buscarAM = crearBuscador(FRAM)
const buscarDM = crearBuscador(FDM)

// Clasificación según la Tabla 1 del PRONAM (p. 3)
function clasificar(s, d, comorb) {
  const cs = comorb ? 130 : 140, cd = comorb ? 80 : 90
  if (s >= cs || d >= cd) {
    let n = comorb ? 'HAS con DT2, DLP, ERC o DOB (≥130 o ≥80)' : 'HAS (≥140 o ≥90)'
    if (s >= 140 && d < 90) n += ', patrón sistólico puro'
    else if (d >= 90 && s < 140) n += ', patrón diastólico puro'
    return { n, dx: true }
  }
  if (s >= 120 || d >= 80) return { n: 'Limítrofe (120-139 / 80-89)', dx: false }
  return { n: 'Normal (≤120 / ≤79)', dx: false }
}

const box = (cls, h) => '<div class="box ' + cls + '">' + h + '</div>'
const fragHTML = (f, motivo) => '<details class="frag"><summary><strong>' + esc(f.tema) + '</strong><span>' + pag(f) + '</span></summary><p class="small">Motivo: ' + esc(motivo) + (f.origen !== 'texto del PDF' ? '. Incluye una transcripción de figura o tabla.' : '') + '</p><div class="txt">' + esc(f.texto) + '</div></details>'

function evaluar() {
  const edad = parseInt($('edad').value, 10), sexo = $('sexo').value
  const s = parseInt($('sis').value, 10), d = parseInt($('dia').value, 10)
  const sint = $('sint').value.trim(), ant = $('ant').value.trim(), lab = $('lab').value.trim()
  const out = $('out')
  if (isNaN(s) || isNaN(d)) { out.innerHTML = box('warn', '<strong>Faltan datos para evaluar.</strong> Captura la presión sistólica y la diastólica.'); return }
  if (s <= d) { out.innerHTML = box('warn', '<strong>Revisa los valores.</strong> La sistólica debería ser mayor que la diastólica.'); return }

  const T = norm([sint, ant, lab].join(' '))
  const dm = /diabet|\bdt2\b/.test(T), dlp = /dislipidemia|hipercolesterol|colesterol alto|trigliceridos altos/.test(T)
  const erc = /enfermedad renal|\berc\b|insuficiencia renal|nefropatia/.test(T)
  const dob = /dano a organo|hipertrofia ventricular|retinopatia|albuminuria/.test(T)
  const comorb = dm || dlp || erc || dob
  const c = clasificar(s, d, comorb)
  const sev = s >= 180 || d >= 110
  const tS = norm(sint)
  const alarmas = ALARMAS.filter(a => new RegExp(a[0]).test(tS)).map(a => a[1])
  const H = []

  if (!isNaN(edad) && edad < 18) H.push(box('warn', 'Este módulo es para adultos y la edad capturada es menor de 18 años.'))
  if (sev && alarmas.length) H.push(box('red', '<p class="big">Posible emergencia hipertensiva</p><p>Presión ≥180/110 con síntomas de alarma. El PRONAM indica referencia inmediata a segundo o tercer nivel (p. 11) y no administrar antihipertensivos por vía sublingual.</p>'))
  else if (sev) H.push(box('red', '<p class="big">Presión en rango de urgencia o emergencia</p><p>El PRONAM define ≥180/110 mmHg (p. 11). Si no hay daño agudo a órganos blanco corresponde a urgencia; si lo hay, a emergencia. Descartarlo es el paso clave. Este prototipo interpreta el criterio como sistólica ≥180 o diastólica ≥110.</p>'))
  else if (alarmas.length) H.push(box('warn', '<p class="big">Se mencionan síntomas de alarma</p><p>Aunque la presión no llegue a 180/110, requieren valoración clínica.</p>'))

  H.push('<h3>Clasificación según el PRONAM</h3>')
  H.push(box('plain', '<p class="big">' + s + '/' + d + ' mmHg</p><p style="margin:4px 0 0">' + esc(c.n) + '</p>'))
  const nota = ['Fuente: Tabla 1 (PRONAM p. 3). ' + (comorb ? 'Se aplicó el corte ≥130/80 porque se detectó ' + [dm && 'diabetes', dlp && 'dislipidemia', erc && 'enfermedad renal crónica', dob && 'daño a órgano blanco'].filter(Boolean).join(', ') + ' en el texto (detección por palabras clave; confirma).' : 'Se aplicó el corte ≥140/90. Con diabetes, dislipidemia, ERC o daño a órgano blanco el corte es ≥130/80.')]
  if (s === 120) nota.push('La tabla lista 120 tanto en “Normal” como en “Limítrofe”.')
  if (c.dx) nota.push('El PRONAM pide confirmar con mediciones fuera de consultorio o con una repetición en visita posterior (p. 3). Objetivo de PA <130/80 deseable (p. 10).')
  H.push('<p class="small">' + nota.join(' ') + '</p>')

  if (sexo === 'Femenino' && (isNaN(edad) || edad <= 49)) H.push(box('warn', 'El algoritmo de tratamiento no aplica en mujeres en edad fértil o embarazadas (PRONAM p. 8). El PRONAM no define el rango de edad; el prototipo usa ≤49 años como referencia.'))
  if (!isNaN(edad) && edad >= 65) H.push(box('warn', '<strong>Paciente de 65 años o más.</strong> Además del PRONAM 2026 se agregan fragmentos de la GPC IMSS-238-09 (2017) para adulto mayor. Son de otro año y algunas metas de presión difieren de las del PRONAM; cada cita indica su fuente. Decide con criterio clínico.'))

  H.push('<h3>Señales de alarma detectadas</h3>')
  H.push(alarmas.length ? '<ul>' + alarmas.map(a => '<li>' + esc(a) + '</li>').join('') + '</ul>' : '<p class="empty">No se encontraron términos de alarma en los síntomas.</p>')
  H.push('<p class="small">Detección por palabras clave; no interpreta negaciones como “sin dolor de pecho”.</p>')

  const faltan = [!isNaN(edad) ? '' : 'Edad', sexo ? '' : 'Sexo', sint ? '' : 'Síntomas actuales', ant ? '' : 'Antecedentes personales y familiares', lab ? '' : 'Estudios de laboratorio y otros datos'].filter(Boolean)
  H.push('<h3>Datos faltantes</h3>')
  H.push(faltan.length ? '<ul>' + faltan.map(x => '<li>' + x + '</li>').join('') + '</ul>' : box('ok', 'Se capturaron todos los campos.'))

  // Recuperación de fragmentos
  const ids = [], why = {}
  const add = (id, r) => { if (!ids.includes(id)) { ids.push(id); why[id] = r } }
  if (c.dx || c.n.startsWith('Limítrofe')) { add('diagnostico', 'Definición de HAS'); add('tabla1', 'Puntos de corte') }
  if (sev) { add('urgencia', 'PA ≥180/110'); add('emergencia', 'PA ≥180/110'); if (alarmas.length) add('criterios_emergencia', 'Síntomas de alarma') }
  if (c.dx) { add('algoritmo', 'Manejo de HAS confirmada'); add('terapia_objetivo', 'Objetivo de PA') }
  if (!isNaN(edad) && edad >= 18 && edad <= 40) { add('jovenes', 'Edad 18-40 años'); add('secundaria', 'Sospecha de HAS secundaria') }
  if ((!isNaN(edad) && edad >= 85) || /fragil|rockwood/.test(T)) add('adultos_mayores', 'Adulto mayor o paciente frágil')
  if (/embaraz|gestacion|preeclampsia/.test(T)) add('embarazo', 'Embarazo mencionado')
  if (dm || /obesidad|sobrepeso|sindrome metabolico/.test(T)) add('diabetes_obesidad', 'Diabetes, obesidad o síndrome metabólico')
  if (erc) add('erc', 'Enfermedad renal crónica')
  if (/cardiopatia isquemica|angina cronica|infarto previo/.test(T)) add('cardiopatia_isquemica', 'Cardiopatía isquémica')
  if (/insuficiencia cardiaca/.test(T)) add('insuficiencia_cardiaca', 'Insuficiencia cardíaca')
  if (/fibrilacion auricular/.test(T)) add('fibrilacion_auricular', 'Fibrilación auricular')
  if (/\bevc\b|ictus|evento vascular|infarto cerebral/.test(T)) add('evc', 'Evento vascular cerebral')
  if (!lab) add('laboratorio', 'No se capturaron estudios')
  buscar([sint, ant, lab].join(' '), 6).filter(f => !ids.includes(f.id)).slice(0, 2).forEach(f => add(f.id, 'Coincidencia con el texto capturado'))

  // GPC de adulto mayor: solo a partir de 65 años (los de 80+ solo desde esa edad)
  if (!isNaN(edad) && edad >= 65) {
    const am = ['gpcam-17', 'gpcam-08', 'gpcam-21', 'gpcam-10']
    if (edad >= 80) am.push('gpcam-07', 'gpcam-19', 'gpcam-27')
    if (sev) am.push('gpcam-04')
    am.forEach(id => add(id, 'GPC de adulto mayor (65 años o más)'))
    buscarAM([sint, ant, lab].join(' '), 5).filter(f => !ids.includes(f.id) && (f.poblacion !== 'mayor_80' || edad >= 80)).slice(0, 2).forEach(f => add(f.id, 'Coincidencia con el texto capturado'))
  }

  // El resumen con IA usa solo fragmentos del PRONAM
  const paraIA = ids.filter(id => !id.startsWith('gpc') && !['tabla4', 'tabla5', 'tabla6', 'vacunacion'].includes(id)).slice(0, 6).map(porId).filter(Boolean)
  ULTIMO = paraIA.length ? {
    frags: paraIA,
    caso: ['Edad: ' + (isNaN(edad) ? 'no capturada' : edad + ' años'), 'Sexo: ' + (sexo || 'no capturado'), 'Presión arterial: ' + s + '/' + d + ' mmHg', 'Clasificación del sistema: ' + c.n, 'Rango de urgencia o emergencia (>=180/110): ' + (sev ? 'sí' : 'no'), 'Señales de alarma detectadas: ' + (alarmas.length ? alarmas.join('; ') : 'ninguna'), 'Comorbilidades detectadas: ' + ([dm && 'diabetes', dlp && 'dislipidemia', erc && 'enfermedad renal crónica', dob && 'daño a órgano blanco'].filter(Boolean).join(', ') || 'ninguna'), 'Síntomas: ' + (sint || 'no capturados')].join('\n')
  } : null
  const paraExtracto = ids.filter(id => !['tabla4', 'tabla5', 'tabla6', 'vacunacion', 'algoritmo'].includes(id)).map(porId).filter(Boolean)
  if (paraExtracto.length) {
    const consulta = [sint, ant, lab, c.n, alarmas.join(' '), dm ? 'diabetes' : '', erc ? 'enfermedad renal' : '', sev ? 'urgencia emergencia sublingual referencia' : ''].join(' ')
    const puntos = extraer({ consulta, extra: c.dx ? 'tratamiento objetivo control' : '', frags: paraExtracto, forzar: sev ? [/sublingual/i] : [], max: !isNaN(edad) && edad >= 65 ? 6 : 5 })
    if (puntos.length) {
      H.push('<h3>Puntos clave para este caso</h3>')
      H.push('<p class="small">Frases textuales de los documentos, elegidas automáticamente por relevancia. No son un resumen generado: cada una aparece tal cual en su fuente. Funciona sin internet y sin IA.</p>')
      H.push('<ul>' + puntos.map(p => '<li>“' + esc(p.texto) + '” <span class="small">(' + (p.doc || 'PRONAM') + ' p. ' + p.pagina + (p.figura ? ', incluye figura transcrita' : '') + ')</span></li>').join('') + '</ul>')
    }
  }
  if (ULTIMO) {
    H.push('<div class="asistente"><img src="/mascota-avatar.png" alt="" width="56" height="56" id="avatarIA"><div><h3>Resumen con IA</h3><p class="small">Asistente MediGPC</p></div></div>')
    H.push('<p class="small">Con internet, un modelo de Claude redacta un resumen usando solo los fragmentos del PRONAM. Cada frase debe citar un fragmento y el sistema descarta lo que no pueda verificar. <strong>En modo nube el caso se envía a un servidor: usa solo datos de pacientes simulados.</strong> Sin internet, usa los Puntos clave de arriba o el modo local experimental.</p>')
    H.push('<label for="motorIA">Motor</label><select id="motorIA"><option value="nube">Nube: Claude (requiere internet)</option><option value="local">Local en el dispositivo (experimental, poco confiable)</option></select>')
    H.push('<div id="cajaNube"><label for="codigoIA">Código de acceso</label><input id="codigoIA" type="password" autocomplete="off" placeholder="Código de acceso"></div>')
    H.push('<div id="cajaLocal" hidden><label for="modeloIA">Modelo local</label><select id="modeloIA">' + MODELOS.map(m => '<option value="' + m.clave + '"' + (m.clave === 'equilibrado' ? ' selected' : '') + '>' + m.etiqueta + '</option>').join('') + '</select></div>')
    H.push('<button type="button" class="clear" id="btnIA">Generar resumen con IA</button><p class="small" id="iaEstado"></p><div id="iaOut"></div>')
  }

  H.push('<h3>Fragmentos de los documentos</h3>')
  H.push('<p class="small">Texto extraído de cada fuente, sin resumir. Toca cada uno para leerlo.</p>')
  ids.map(porId).filter(Boolean).forEach(f => H.push(fragHTML(f, why[f.id])))

  H.push('<h3>Datos capturados</h3><ul>')
  if (!isNaN(edad)) H.push('<li>Edad: ' + edad + ' años</li>')
  if (sexo) H.push('<li>Sexo: ' + esc(sexo) + '</li>')
  if (sint) H.push('<li>Síntomas: ' + esc(sint) + '</li>')
  if (ant) H.push('<li>Antecedentes: ' + esc(ant) + '</li>')
  if (lab) H.push('<li>Laboratorio y otros: ' + esc(lab) + '</li>')
  H.push('</ul>')
  out.innerHTML = H.join('')
  const bIA = $('btnIA')
  if (bIA) {
    bIA.addEventListener('click', ejecutarIA)
    const mot = $('motorIA'), cod = $('codigoIA')
    const ajusta = () => { $('cajaNube').hidden = mot.value !== 'nube'; $('cajaLocal').hidden = mot.value === 'nube' }
    mot.value = 'nube'
    if (!navigator.onLine) $('iaEstado').textContent = 'Sin conexión: el resumen con IA necesita internet. Usa los Puntos clave de arriba, que funcionan sin conexión.'
    mot.addEventListener('change', ajusta)
    try { cod.value = localStorage.getItem('medigpc_codigo') || '' } catch (e) {}
    cod.addEventListener('input', () => { try { localStorage.setItem('medigpc_codigo', cod.value) } catch (e) {} })
    ajusta()
  }
}

// Módulo de diabetes: criterios de las Tablas 2 y 3 (GPC IMSS-718-18, pp. 31-32)
function evaluarDM() {
  const num = id => parseFloat($(id).value)
  const edad = parseInt($('d_edad').value, 10), sexo = $('d_sexo').value
  const glu = num('d_glu'), a1c = num('d_a1c'), pog = num('d_pog')
  const sint = $('d_sint').value.trim(), ant = $('d_ant').value.trim(), lab = $('d_lab').value.trim()
  const out = $('outd')
  if (isNaN(glu) && isNaN(a1c) && isNaN(pog)) { out.innerHTML = box('warn', '<strong>Faltan datos para evaluar.</strong> Captura al menos glucosa en ayuno, HbA1c o glucosa a las 2 horas.'); return }

  const T = norm([sint, ant, lab].join(' ')), tS = norm(sint)
  const dx = glu >= 126 || a1c >= 6.5 || pog >= 200
  const pre = !dx && ((glu >= 100 && glu < 126) || (a1c >= 5.7 && a1c < 6.5) || (pog >= 140 && pog < 200))
  const hipo = glu <= 70 || /sudoracion|temblor|hipoglucemia|confusion|dificultad para hablar/.test(tS)
  const inestable = a1c > 9 || (glu > 300 && !!sint)
  const interfiere = /embaraz|hemodialisis|transfusion|eritropoyetina|falciforme|anemia|hemoglobinopatia|insuficiencia renal|enfermedad renal/.test(T)
  const H = []

  if (!isNaN(edad) && edad < 19) H.push(box('warn', 'La guía aplica a mayores de 19 años y la edad capturada es menor.'))
  if (hipo) H.push(box('red', '<p class="big">Posible hipoglucemia</p><p>La guía considera hipoglucemia un valor ≤70 mg/dL (p. 25). Si puede tragar: 15 a 20 g de carbohidrato de acción rápida y repetir la glucosa cada 15 minutos (p. 26).</p>'))
  if (inestable) H.push(box('warn', '<p class="big">Paciente inestable según el Algoritmo 2</p><p>HbA1c >9% o glucosa >300 mg/dL con síntomas: el algoritmo indica iniciar insulina NPH (p. 28).</p>'))

  H.push('<h3>Clasificación según la GPC</h3>')
  const cls = dx ? 'Compatible con diabetes mellitus' : pre ? 'Compatible con prediabetes' : 'Sin criterios de diabetes ni prediabetes'
  const datos = [!isNaN(glu) && 'Glucosa en ayuno ' + glu + ' mg/dL', !isNaN(a1c) && 'HbA1c ' + a1c + '%', !isNaN(pog) && 'Glucosa a 2 h ' + pog + ' mg/dL'].filter(Boolean).join(' · ')
  H.push(box('plain', '<p class="big">' + esc(cls) + '</p><p style="margin:4px 0 0">' + datos + '</p>'))
  const nota = ['Criterios: diabetes si ayuno ≥126, HbA1c ≥6.5% o glucosa a 2 h ≥200 mg/dL; prediabetes si ayuno 100-125, HbA1c 5.7-6.4% o 2 h 140-199 (pp. 31-32).']
  if (dx) nota.push('En un paciente asintomático, el Algoritmo 1 pide confirmar con otro examen de sangre (p. 27).')
  if (dx && !isNaN(a1c)) nota.push(a1c < 7 ? 'HbA1c dentro de la meta (<7%, p. 21).' : 'HbA1c por encima de la meta de <7% (p. 21); con diagnóstico previo, el Algoritmo 2 pide revisar la bitácora de glucosa, hipoglucemias, apego y descartar infecciones (p. 28).')
  H.push('<p class="small">' + nota.join(' ') + '</p>')
  if (interfiere) H.push(box('warn', 'Se mencionan condiciones que pueden alterar la HbA1c (embarazo, anemia, hemodiálisis, enfermedad renal, entre otras). En esos casos la guía indica usar criterios de glucosa plasmática (pp. 15-16).'))

  H.push('<h3>Señales a vigilar</h3>')
  const al = [hipo && 'Posible hipoglucemia (≤70 mg/dL o síntomas compatibles)', inestable && 'Paciente inestable (HbA1c >9% o glucosa >300 mg/dL con síntomas)'].filter(Boolean)
  H.push(al.length ? '<ul>' + al.map(a => '<li>' + esc(a) + '</li>').join('') + '</ul>' : '<p class="empty">No se detectaron señales con los datos capturados.</p>')
  H.push('<p class="small">Detección por valores y palabras clave; no interpreta negaciones.</p>')

  const faltan = [!isNaN(edad) ? '' : 'Edad', sexo ? '' : 'Sexo', !isNaN(glu) ? '' : 'Glucosa en ayuno', !isNaN(a1c) ? '' : 'HbA1c', sint ? '' : 'Síntomas actuales', ant ? '' : 'Antecedentes y tratamiento actual', lab ? '' : 'Estudios de laboratorio'].filter(Boolean)
  H.push('<h3>Datos faltantes</h3>')
  H.push(faltan.length ? '<ul>' + faltan.map(x => '<li>' + x + '</li>').join('') + '</ul>' : box('ok', 'Se capturaron todos los campos.'))

  const ids = [], why = {}
  const add = (id, r) => { if (!ids.includes(id)) { ids.push(id); why[id] = r } }
  const v = (ids2, r) => ids2.forEach(i => add('gpcdm-' + i, r))
  if (dx) { v(['05'], 'Criterios diagnósticos'); v(['07', '08'], 'Tratamiento inicial'); v(['16', '25'], 'Metas de control') }
  if (pre) v(['06', '02', '03'], 'Prediabetes y pruebas de confirmación')
  if (!dx && !pre) v(['01'], 'Tamizaje de riesgo')
  if (interfiere) v(['04'], 'Condiciones que alteran la HbA1c')
  if (/metformina/.test(T)) v(['14', '15', '10'], 'Paciente con metformina')
  if (/glibenclamida|glimepirida|gliclazida|sulfonilurea/.test(T)) v(['11', '15'], 'Uso de sulfonilureas')
  if (/pioglitazona|glitazona/.test(T)) v(['12'], 'Uso de tiazolidinedionas')
  if (/sitagliptina|vildagliptina|\bdpp/.test(T)) v(['14', '13'], 'Inhibidores DPP-4')
  if (/insulina|glargina|\bnph\b/.test(T) || inestable) v(['18', '19', '26'], 'Insulina')
  if (/albuminuria|proteinuria|nefropatia|renal/.test(T)) v(['20', '21'], 'Daño renal')
  if (/hipertension|presion alta/.test(T)) v(['22'], 'Hipertensión asociada')
  if (hipo) v(['23', '24'], 'Posible hipoglucemia')
  buscarDM([sint, ant, lab].join(' '), 6).filter(f => !ids.includes(f.id)).slice(0, 2).forEach(f => add(f.id, 'Coincidencia con el texto capturado'))

  const frs = ids.map(porId).filter(Boolean)
  if (frs.length) {
    const consulta = [sint, ant, lab, cls, al.join(' '), dx ? 'metformina metas tratamiento' : ''].join(' ')
    const puntos = extraer({ consulta, extra: '', frags: frs, forzar: hipo ? [/carbohidrato/i] : [], max: 5 })
    if (puntos.length) {
      H.push('<h3>Puntos clave para este caso</h3>')
      H.push('<p class="small">Frases textuales de la guía, elegidas automáticamente por relevancia. No son un resumen generado. Funciona sin internet.</p>')
      H.push('<ul>' + puntos.map(p => '<li>“' + esc(p.texto) + '” <span class="small">(' + p.doc + ' p. ' + p.pagina + ')</span></li>').join('') + '</ul>')
    }
  }
  H.push('<p class="small">El resumen con IA llegará a este módulo en una siguiente versión.</p>')
  H.push('<h3>Fragmentos de la guía</h3><p class="small">Texto extraído de la guía, sin resumir. Toca cada uno para leerlo.</p>')
  frs.forEach(f => H.push(fragHTML(f, why[f.id])))

  H.push('<h3>Datos capturados</h3><ul>')
  if (!isNaN(edad)) H.push('<li>Edad: ' + edad + ' años</li>')
  if (sexo) H.push('<li>Sexo: ' + esc(sexo) + '</li>')
  if (sint) H.push('<li>Síntomas: ' + esc(sint) + '</li>')
  if (ant) H.push('<li>Antecedentes y tratamiento: ' + esc(ant) + '</li>')
  if (lab) H.push('<li>Laboratorio y otros: ' + esc(lab) + '</li>')
  H.push('</ul>')
  out.innerHTML = H.join('')
}

async function ejecutarIA() {
  const est = $('iaEstado'), sal = $('iaOut'), btn = $('btnIA')
  if (!ULTIMO) return
  const nube = $('motorIA').value === 'nube'
  btn.disabled = true
  sal.innerHTML = ''
  const av = $('avatarIA')
  if (av) av.classList.add('pensando')
  try {
    const usados = nube ? ULTIMO.frags : ULTIMO.frags.slice(0, 4)
    let crudo
    if (nube) {
      if (!navigator.onLine) throw new Error('no hay conexión a internet')
      est.textContent = 'Consultando a Claude...'
      crudo = await resumirNube({ caso: ULTIMO.caso, frags: usados, codigo: $('codigoIA').value.trim() })
    } else {
      if (!iaDisponible()) throw new Error('este navegador no admite IA local (WebGPU)')
      est.textContent = 'Preparando el modelo local. La primera vez descarga varios cientos de MB: usa wifi y no cierres la app.'
      await cargarMotor($('modeloIA').value, r => { est.textContent = Math.round((r.progress || 0) * 100) + '% · ' + (r.text || 'cargando') })
      est.textContent = 'Generando resumen...'
      crudo = await resumir({ caso: ULTIMO.caso, frags: usados })
    }
    const v = validar(crudo, usados, { umbral: nube ? 0.5 : 0.6, caso: nube ? ULTIMO.caso : '' })
    est.textContent = ''
    let h = box('warn', (nube ? 'Resumen generado por Claude en la nube a partir de los fragmentos del PRONAM. ' : 'Resumen generado por un modelo pequeño que corre en el dispositivo. ') + 'Puede equivocarse: verifica con los fragmentos y con tu criterio clínico.')
    if (v.items.length) {
      const grupos = []
      v.items.forEach(i => { let g = grupos.find(x => x.t === i.seccion); if (!g) { g = { t: i.seccion, it: [] }; grupos.push(g) } g.it.push(i) })
      const fuente = id => id === 'caso' ? 'datos del caso' : (porId(id).doc_corto || 'PRONAM') + ' p. ' + porId(id).pagina_impresa
      h += grupos.map(g => (g.t ? '<h4 style="margin:18px 0 4px;color:var(--title);font-size:17px">' + esc(g.t) + '</h4>' : '') + '<ul>' + g.it.map(i => '<li>' + esc(i.texto) + ' <span class="small">(' + i.citas.map(fuente).join('; ') + ')</span></li>').join('') + '</ul>').join('')
    } else {
      h += '<p class="empty">' + (v.insuficiente ? 'El modelo indicó que los fragmentos no bastan para resumir este caso. ' : 'El modelo no produjo una respuesta que se pueda verificar con los fragmentos. ') + 'Usa los Puntos clave y los fragmentos.</p>'
    }
    if (v.notas.length) h += '<p class="small"><strong>Limitaciones:</strong> ' + v.notas.map(esc).join(' ') + '</p>'
    if (v.descartadas) h += '<p class="small">Se descartaron ' + v.descartadas + ' frases que no pudieron verificarse (sin cita válida o con cifras que no aparecen en el fragmento).</p>'
    h += '<details class="frag"><summary><strong>Ver respuesta original del modelo</strong></summary><div class="txt">' + esc(crudo || '(vacía)') + '</div></details>'
    sal.innerHTML = h
  } catch (e) {
    est.textContent = 'No se pudo generar el resumen: ' + (e && e.message ? e.message : e) + '. La app sigue funcionando con los Puntos clave y los fragmentos.'
  } finally {
    btn.disabled = false
    if (av) av.classList.remove('pensando')
  }
}

const VACIO = '<p class="empty">Captura los datos del paciente y presiona “Evaluar información clínica”.</p>'
$('f').addEventListener('submit', e => { e.preventDefault(); evaluar() })
$('limpiar').addEventListener('click', () => { $('f').reset(); $('out').innerHTML = VACIO })
$('fd').addEventListener('submit', e => { e.preventDefault(); evaluarDM() })
$('d_limpiar').addEventListener('click', () => { $('fd').reset(); $('outd').innerHTML = VACIO })

// Navegación entre la pantalla de inicio y los módulos
function ruta() {
  const h = location.hash
  $('vista-inicio').hidden = h === '#hipertension' || h === '#diabetes'
  $('vista-modulo').hidden = h !== '#hipertension'
  $('vista-diabetes').hidden = h !== '#diabetes'
  window.scrollTo(0, 0)
}
window.addEventListener('hashchange', ruta)
ruta()

// Indicador de conexión
function estado() {
  const e = $('estado')
  const on = navigator.onLine
  e.textContent = on ? 'Con conexión · IA disponible' : 'Sin conexión · puntos clave'
  e.className = 'estado ' + (on ? 'on' : 'off')
}
window.addEventListener('online', estado)
window.addEventListener('offline', estado)
estado()

// Guardar la app para uso sin internet (solo en la versión publicada)
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}
