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
            <p>Tuḥfat al-ʿAjāʾib wa-Ṭurfat al-Gharāʼib is a thirteenth-century Arabic ʿajāʾib (wonder) geographical text, written by Abū-ʾl-Fidā Ismāʿīl Ibn Aḥmad ʿImād al-Dīn Ibn al-Athīr. It offers an array of geographical information, covering various countries and regions as well as rivers, seas, mountains, and islands. Although at least twenty-eight copies of this text survive, it has not seen targeted or detailed study.</p>
          </section>
          
          <section>
            <p>Among the geographical information which Tuḥfat al-ʿAjāʾib presents is a section on the Rūs, which also contains reflections on the peninsula of Darmūshah – something we would understand today as Denmark. It is perhaps the earliest extant Arabic geographical source to align these two places. Alongside some material not attested to elsewhere in the corpus of Arabic sources on the Rūs and the Viking world, this source contains recognisable information from earlier sources, and in turns leaves a recognisable trail within later sources on the Rūs.</p>
            <p>Taking advantage of the opportunities presented by new source material attested to across such a broad range of manuscript witnesses, A Curiosity of Wonders seeks to edit and present Abū-ʾl-Fidā Ibn al-Athīr’s information on the Rūs and Darmūshah via as many manuscripts as possible. This project tests the value of presenting each manuscript in its own right, for the sake of emphasising the mode via which this text was disseminated. Although the textual variants are relatively minor, especially when considering such a small extract of the text, this is a particularly important exercise for the sake of grounding this text in its origins. Where most of those with an academic interest in this text will not necessarily have recourse to the Arabic, far less to manuscript copies of the text, this multi-manuscript digital edition seeks to allow these researchers to orient themselves more closely against the text’s various manuscript forms. This allows for textual multivalence to be established at the outset of this source’s study, rather than immediately prioritising the authority of one manuscript over the others.</p>
            <p>In tandem with the publications planned for A Curiosity of Wonders, this site presents my editions and translations of Abū-ʾl-Fidā Ibn al-Athīr’s Rūs and Darmūshah, to make them accessible and comparable for researchers in both Arabic and English. The aim is that this tool will not only improve the visibility and accessibility of this source, but also encourage a different, more manuscript-focused way of working with the text. Via the various pages on this site, users will be able to view and compare the Arabic and English versions of each manuscript used, and review information about each manuscript.</p>
          </section>
          
          <section>
            <h2>Contributing</h2>
            <p>This project was made possible thanks to funding and support from the Centre for the World in the Viking Age (WiVA), Uppsala University Centre for Digital Humanities and Social Sciences (CDHU), and the Swedish Research Institute in Istanbul (SRII).</p>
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
