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
- `arabicFile`: Path to the Arabic source file (relative to the root/public directory).
- `translationFile`: Path to the English translation source file.

### 2. Data Loading & Parsing
The application uses the `fetch` API to retrieve files asynchronously. The `formatText` function in `src/main.js` handles three file types:
- **.txt:** Preserves line breaks and wraps content in `<p>` tags.
- **.json:** Parses JSON data; if it's an array, it joins elements with double line breaks.
- **.csv:** Splits content by newlines and wraps each line in a `<div>`.

### 3. Layout
The interface uses a two-column CSS Grid (`.manuscript-container`).
- **Left Pane:** Arabic text with `direction: rtl` and optimized line-height for readability.
- **Right Pane:** English translation with standard LTR alignment.
The layout is responsive and collapses into a single column on mobile devices (screen width < 768px).

## Adding or Modifying Manuscripts

### Adding a New Manuscript
1. **Prepare Files:** Place your source files (Arabic and Translation) into the `/data/` folder. Ensure they use one of the supported formats (.txt, .json, .csv).
2. **Register in `main.js`:** Add a new object to the `manuscripts` array:
   ```javascript
   {
     id: 'unique-id-here',
     title: 'Display Title',
     arabicFile: '/data/your-arabic-file.txt',
     translationFile: '/data/your-translation-file.txt'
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
