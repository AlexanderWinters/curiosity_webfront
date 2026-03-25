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
      <nav>
        <a href="#" id="nav-manuscripts" class="active">Manuscripts</a>
        <a href="#" id="nav-about">About</a>
      </nav>
    </header>
    <div id="view-container">
      <div id="manuscripts-view">
        <div class="controls">
          <label for="manuscript-select">Select Manuscript:</label>
          <select id="manuscript-select">
            ${manuscripts.map(m => `<option value="${m.id}">${m.title}</option>`).join('')}
          </select>
        </div>
        <div id="content">
          <div class="loading">Loading manuscript...</div>
        </div>
      </div>
      <div id="about-view" style="display: none;">
        <div class="about-content">
          <section>
            <h2>About the Project</h2>
            <p>"Curiosity of Wonders" is an academic-focused digital platform dedicated to the preservation and study of ancient Arabic manuscripts. By providing a side-by-side view of original texts and their English translations, we aim to facilitate research, comparative analysis, and a deeper understanding of historical literature.</p>
          </section>
          
          <section>
            <h2>Our Mission</h2>
            <p>Our mission is to bridge the gap between classical Arabic scholarly traditions and modern digital accessibility. We provide researchers, students, and enthusiasts with a clean, academic interface designed for parallel reading and detailed study of historical documents.</p>
          </section>

          <section>
            <h2>Features</h2>
            <ul>
              <li><strong>Parallel View:</strong> Direct comparison of original Arabic text and modern English translation.</li>
              <li><strong>Academic Rigor:</strong> Integrated metadata and researcher footnotes for every manuscript.</li>
              <li><strong>Accessibility:</strong> A minimalist, responsive design that works across all modern devices.</li>
              <li><strong>Open Data:</strong> Support for multiple file formats including TXT, JSON, and CSV for flexible data management.</li>
            </ul>
          </section>

          <section>
            <h2>Contributing</h2>
            <p>This project is designed to be easily extensible. Researchers can contribute by providing new manuscript transcriptions, translations, and annotations. For more information on how to add new content, please refer to our technical documentation.</p>
          </section>
        </div>
      </div>
    </div>
  `

  const navManuscripts = document.querySelector('#nav-manuscripts')
  const navAbout = document.querySelector('#nav-about')
  const manuscriptsView = document.querySelector('#manuscripts-view')
  const aboutView = document.querySelector('#about-view')

  navManuscripts.addEventListener('click', (e) => {
    e.preventDefault()
    showView('manuscripts')
  })

  navAbout.addEventListener('click', (e) => {
    e.preventDefault()
    showView('about')
  })

  function showView(view) {
    if (view === 'manuscripts') {
      manuscriptsView.style.display = 'block'
      aboutView.style.display = 'none'
      navManuscripts.classList.add('active')
      navAbout.classList.remove('active')
    } else {
      manuscriptsView.style.display = 'none'
      aboutView.style.display = 'block'
      navManuscripts.classList.remove('active')
      navAbout.classList.add('active')
    }
  }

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
