import './style.css'

// Define the manuscripts available in the data folder
const manuscripts = [
  {
    id: 'fazil-1058',
    title: 'Fazil Ahmed Pasa 1058',
    arabicFile: '/data/Fazil Ahmed Pasa 1058 test.txt',
    translationFile: '/data/Fazil Ahmed Pasa 1058 translation test.txt',
    metadataFile: '/data/Fazil Ahmed Pasa 1058 metadata test.txt',
    footnotesFile: '/data/Fazil Ahmed Pasa 1058 footnotes test.txt'
  }
]

const app = document.querySelector('#app')

function renderLayout() {
  app.innerHTML = `
    <header>
      <h1>Curiosity of Wonders</h1>
      <p>Ancient Arabic Manuscripts & Translations</p>
    </header>
    <div class="controls">
      <label for="manuscript-select">Select Manuscript:</label>
      <select id="manuscript-select">
        ${manuscripts.map(m => `<option value="${m.id}">${m.title}</option>`).join('')}
      </select>
    </div>
    <div id="content">
      <div class="loading">Loading manuscript...</div>
    </div>
  `

  document.querySelector('#manuscript-select').addEventListener('change', (e) => {
    loadManuscript(e.target.value)
  })
}

async function loadManuscript(id) {
  const contentDiv = document.querySelector('#content')
  contentDiv.innerHTML = '<div class="loading">Loading manuscript...</div>'

  const manuscript = manuscripts.find(m => m.id === id)
  if (!manuscript) {
    contentDiv.innerHTML = '<div class="error">Manuscript not found.</div>'
    return
  }

  try {
    const [arabicRes, transRes, metaRes, footRes] = await Promise.all([
      fetch(manuscript.arabicFile),
      fetch(manuscript.translationFile),
      fetch(manuscript.metadataFile),
      fetch(manuscript.footnotesFile)
    ])

    if (!arabicRes.ok || !transRes.ok || !metaRes.ok || !footRes.ok) {
      throw new Error('Failed to load manuscript files.')
    }

    const arabicText = await arabicRes.text()
    const transText = await transRes.text()
    const metaText = await metaRes.text()
    const footText = await footRes.text()

    contentDiv.innerHTML = `
      <div class="metadata-section">
        <h3>Manuscript Metadata</h3>
        <div class="metadata-content">${formatText(metaText, manuscript.metadataFile)}</div>
      </div>
      <div class="manuscript-container">
        <div class="pane">
          <h2>Arabic Original</h2>
          <div class="arabic-text">${formatText(arabicText, manuscript.arabicFile)}</div>
        </div>
        <div class="pane">
          <h2>English Translation</h2>
          <div class="translation-text">${formatText(transText, manuscript.translationFile)}</div>
        </div>
      </div>
      <div class="footnotes-section">
        <h3>Researcher Footnotes</h3>
        <div class="footnotes-content">${formatText(footText, manuscript.footnotesFile)}</div>
      </div>
    `
  } catch (error) {
    contentDiv.innerHTML = `<div class="error">Error: ${error.message}</div>`
  }
}

function formatText(text, filename) {
  if (filename.endsWith('.json')) {
    try {
      const data = JSON.parse(text)
      return Array.isArray(data) ? data.join('<br><br>') : JSON.stringify(data, null, 2)
    } catch (e) {
      return text
    }
  }
  if (filename.endsWith('.csv')) {
    return text.split('\n').map(line => `<div>${line}</div>`).join('')
  }
  // Default to txt: preserve line breaks
  return text.split('\n').filter(line => line.trim() !== '').map(line => `<p>${line}</p>`).join('')
}

renderLayout()
loadManuscript(manuscripts[0].id)
