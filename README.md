# Curiosity of Wonders

"Curiosity of Wonders" is an academic web platform dedicated to the study of ancient Arabic manuscripts and their English translations. It provides a side-by-side view to facilitate cross-referencing and comparative analysis.

## Features
- **Parallel Reading:** View original Arabic text and its translation simultaneously.
- **Academic Interface:** Designed for readability with serif fonts and a distraction-free layout.
- **Multiple Manuscripts:** Browse and switch between different historical texts.
- **Modern Performance:** Fast, responsive, and works on both desktop and mobile.

## Getting Started

### Prerequisites
To run this project locally, you will need [Node.js](https://nodejs.org/) installed on your computer.

### Installation
1. Clone or download the project folder.
2. Open your terminal in the project directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the application:
   ```bash
   npm run dev
   ```
5. Open the link displayed in your terminal (usually `http://localhost:5173`) in your web browser.

## For Researchers and Content Contributors

You can easily add new manuscripts to the collection without advanced programming knowledge:

1. **Prepare your text files:** Save your Arabic text and English translation as separate files (e.g., `.txt`, `.json`, or `.csv`).
2. **Place files in the `data` folder:** Move your new files into the `data/` directory.
3. **Register the manuscript:**
   - Open `src/main.js` in a text editor.
   - Look for the `manuscripts` list at the top.
   - Add a new entry with your manuscript's information.
4. **Refresh the website:** Your new manuscript will now be available in the dropdown selector.

## License
Created for academic and research purposes.
