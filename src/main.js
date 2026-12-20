
import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="header">
    <div class="brand">
      <div class="logo">M</div>
      <div>
        <h1>MediGPC</h1>
        <p>Asistente clínico de apoyo</p>
      </div>
    </div>
    <span class="offline">Prototipo</span>
  </header>

  <main class="container">
    <section class="welcome">
      <h2>Asistencia clínica basada en evidencia</h2>
      <p>
        Herramienta de apoyo para profesionales de salud,
        diseñada para facilitar la consulta de Guías de
        Práctica Clínica en entornos con conectividad limitada.
      </p>
    </section>

    <section class="panel">
      <h2>Evaluación del paciente</h2>
      <p class="subtitle">Módulo inicial: hipertensión arterial en adultos</p>

      <form id="patientForm">
        <div class="grid">
          <div>
            <label for="age">Edad</label>
            <input id="age" type="number" min="18" max="120" placeholder="Ej. 45" required>
          </div>

          <div>
            <label for="sex">Sexo</label>
            <select id="sex" required>
              <option value="">Seleccionar</option>
              <option value="Femenino">Femenino</option>
              <option value="Masculino">Masculino</option>
              <option value="Otro / no especificado">Otro / no especificado</option>
            </select>
          </div>

          <div>
            <label for="systolic">Presión sistólica (mmHg)</label>
            <input id="systolic" type="number" min="1" placeholder="Ej. 140" required>
          </div>

          <div>
            <label for="diastolic">Presión diastólica (mmHg)</label>
            <input id="diastolic" type="number" min="1" placeholder="Ej. 90" required>
          </div>
        </div>

        <label for="symptoms">Síntomas actuales</label>
        <textarea id="symptoms" placeholder="Describe los síntomas del paciente..."></textarea>

        <label for="history">Antecedentes personales y familiares</label>
        <textarea id="history" placeholder="Antecedentes relevantes..."></textarea>

        <label for="labs">Estudios de laboratorio y otros datos</label>
        <textarea id="labs" placeholder="Resultados disponibles..."></textarea>

        <button type="submit">Evaluar información clínica</button>
        <button type="reset" class="secondary">Limpiar formulario</button>
      </form>
    </section>

    <section class="panel results">
      <h2>Resultados</h2>
      <div id="result">
        <p class="empty">Los datos del paciente aparecerán aquí.</p>
      </div>
    </section>

    <p class="disclaimer">
      MediGPC es un prototipo de apoyo a la decisión clínica.
      No sustituye la valoración ni el juicio del profesional de salud.
      Actualmente no realiza diagnósticos ni consulta guías automáticamente.
    </p>
  </main>

  <footer>MediGPC · Prototipo COMIA 2027</footer>
`

const form = document.querySelector('#patientForm')
const result = document.querySelector('#result')

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[character])
}

form.addEventListener('submit', event => {
  event.preventDefault()

  const fields = [
    ['Edad', document.querySelector('#age').value + ' años'],
    ['Sexo', document.querySelector('#sex').value],
    ['Presión arterial', document.querySelector('#systolic').value + '/' + document.querySelector('#diastolic').value + ' mmHg'],
    ['Síntomas', document.querySelector('#symptoms').value || 'No especificados'],
    ['Antecedentes', document.querySelector('#history').value || 'No especificados'],
    ['Estudios', document.querySelector('#labs').value || 'No especificados']
  ]

  result.innerHTML = `
    <h3>Información registrada</h3>
    ${fields.map(([label, value]) => `
      <div class="result-item">
        <strong>${escapeHTML(label)}:</strong>
        <p>${escapeHTML(value)}</p>
      </div>
    `).join('')}
    <p class="notice">
      Esta versión únicamente organiza la información ingresada.
      El análisis clínico y la consulta de GPC se integrarán posteriormente.
    </p>
  `
})

form.addEventListener('reset', () => {
  result.innerHTML = '<p class="empty">Los datos del paciente aparecerán aquí.</p>'
})
