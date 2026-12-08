# CurriculApp
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-%23323330.svg?logo=javascript&logoColor=%23F7DF1E)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat&logo=framer&logoColor=white)
![PDF](https://img.shields.io/badge/PDF_Import/Export-EC1C24?style=flat&logo=files&logoColor=white)

A web application to write and manage your resume (curriculum vitae) in an Europass-like format. Create as many sections as you need from five presets, with built-in support for English, Italian, German, French, and Spanish.

This project started as an exercise while learning React. Along the way, I added features so I and my acquaintances could actually use it, and decided to refine it, publish it in its own repository, and host it so anyone can use it anywhere.

## Features

- **Customisable sections:** Write your resume and add multiple sections choosing from five presets.
- **Colour themes:** Choose between 8 fifferent colour palettes to make your CV truly unique.
- **Built-in localisation:** Support for 5 languages: English, Italian, German, Frenche, and Spanish.
- **Reactive interface:** Collapse or rearrange sections smoothly as you build your resume.
- **Local persistence:** Save your progress locally in your browser without requiring an account.
- **PDF export:** Export your CV as a PDF either via the browser or using the internal export engine.
- **PDF import:** Re-import an exported PDF to continue editing your resume across different devices or browsers.

## Getting Started

Open the hosted web app to start building your CV directly in the browser, or follow the installation steps below to run it locally.

When you open the app for the first time, a sample resume is loaded. You can start editing it right away or clear it to begin with a clean slate using the red "Clear CV" button.

Use the flag selector in the header to choose the language of your resume and pick a theme from the selector in the control panel at the bottom. To add more sections, choose one from the selector in the control panel at the bottom and click the blue "Add section" button.

To rearrange sections, click the grey "↓" or "↑" buttons, or drag the blue handle with the "⋮" symbol to the left of a section. To collapse or expand a section, use the grey "+/-" button. You can also reset each section independently using the blue "↺" button.

To print or save the resume using the browser engine, click the green "Print CV" button, or click the dark blue "Export as PDF" button to save it using the custom internal engine. Exported PDFs can be re-imported through the yellow "Import from PDF" button to continue working across different devices or browsers.

## Tech Stack

- **React** — UI components and application state management
- **react-pdf/renderer** — Declarative PDF generation to define the exported layout
- **pdf-lib** — PDF creation and JSON attachment through arraybuffer byte copy
- **Framer Motion** — Layout transitions and UI animations to collapse/expand and reorder
- **country-flag-icons** — For the language selector
- **CSS3** — Single-file styling to obtain a clean UI/UX

## How to install

Make sure you have **npm** installed on your machine.

1. Clone the repository:
   - Run `git clone https://github.com/altairgigi/curricul-app.git` and enter the project folder
2. Install dependencies:
   - Run `npm install`
3. Start the development server:
   - Run `npm run dev`
4. Build for production (optional):
   - Run `npm run build` to generate the production bundle

## License

This project is licensed under the [GPL3.0](https://choosealicense.com/licenses/gpl-3.0/).