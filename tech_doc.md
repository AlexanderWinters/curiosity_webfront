# Technical Documentation: Curiosity of Wonders

## Overview
"Curiosity of Wonders" is a lightweight, academic-focused webfront designed to display ancient Arabic manuscripts alongside their English translations. The application is built using a modern, minimalist stack to ensure fast performance and easy maintenance.

## Tech Stack
- **Frontend Framework:** Vanilla JavaScript (ES6+)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** Custom CSS3 with CSS Grid for side-by-side layout
- **Typography:** Serif fonts for an academic aesthetic, with RTL support for Arabic text (using 'Amiri' or fallback traditional fonts).

## Project Structure
```text
/
├── data/           # Storage for manuscript source files (.txt, .json, .csv)
├── src/
│   ├── main.js     # Core application logic and manuscript registry
│   └── style.css   # Layout, typography, and responsive design
├── index.html      # Main entry point
└── package.json    # Project dependencies and scripts
```

## How It Works

### 1. Manuscript Registry
Available manuscripts are defined in `src/main.js` within the `manuscripts` array. Each object in this array requires:
- `id`: A unique string identifier.
- `title`: Display name for the dropdown selector.
- `arabicFile`: Path to the Arabic source file.
- `translationFile`: Path to the English translation source file.
- `metadataFile`: Path to the metadata source file.
- `footnotesFile`: Path to the researcher footnotes source file.

### 2. Data Loading & Parsing
The application uses the `fetch` API to retrieve files asynchronously. The `formatText` function in `src/main.js` handles three file types:
- **.txt:** Preserves line breaks and wraps content in `<p>` tags. It filters out empty lines.
- **.json:** Parses JSON data; if it's an array, it joins elements with `<br><br>`. Otherwise, it returns the stringified JSON.
- **.csv:** Splits content by newlines and wraps each line in a `<div>`.

### 3. File Formatting Details

#### Text Files (.txt)
The default and recommended format. Each non-empty line is treated as a paragraph.
- **Arabic/Translation:** Each line represents a verse, sentence, or paragraph.
- **Metadata:** Typically formatted as `Key: Value` pairs per line.
- **Footnotes:** Each footnote should be on its own line.

#### JSON Files (.json)
Useful for structured data or when specific line breaks are needed within a single "paragraph".
- **Array format:** `["Paragraph 1", "Paragraph 2"]` - will be rendered with double line breaks between elements.
- **Object format:** Rendered as a stringified JSON block (mainly for debugging or raw metadata).

#### CSV Files (.csv)
Each line in the CSV is wrapped in a `<div>`. Note that the current implementation performs a simple newline split and does not parse complex CSV structures (like quoted fields with newlines).

### 3. Layout
The interface uses a two-column CSS Grid (`.manuscript-container`).
- **Left Pane:** Arabic text with `direction: rtl` and optimized line-height for readability.
- **Right Pane:** English translation with standard LTR alignment.
The layout is responsive and collapses into a single column on mobile devices (screen width < 768px).

## Adding or Modifying Manuscripts

### Adding a New Manuscript
1. **Prepare Files:** Place your source files into the `/data/` folder. You need four files per manuscript:
   - Arabic text
   - English translation
   - Metadata (title, author, year, etc.)
   - Researcher footnotes
2. **Register in `main.js`:** Add a new object to the `manuscripts` array:
   ```javascript
   {
     id: 'unique-id-here',
     title: 'Display Title',
     arabicFile: '/data/your-arabic-file.txt',
     translationFile: '/data/your-translation-file.txt',
     metadataFile: '/data/your-metadata-file.txt',
     footnotesFile: '/data/your-footnotes-file.txt'
   }
   ```
3. **Verify:** The new entry will automatically appear in the "Select Manuscript" dropdown.

### Modifying Existing Data
- To update text, simply edit the corresponding file in the `/data/` folder.
- To change metadata (like the title), edit the entry in the `manuscripts` array in `src/main.js`.

## Development Commands
- `npm run dev`: Start the local development server.
- `npm run build`: Build the project for production.
- `npm run preview`: Preview the production build locally.
