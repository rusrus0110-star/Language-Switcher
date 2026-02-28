# Language Switcher

A simple React application demonstrating language switching between English and German using React Context API.

## Features

- 🌐 Switch between English and German
- 🎨 Modern and responsive design
- ⚡ Fast and smooth transitions
- 🔄 React Context for state management
- 💅 CSS Modules for styling

## Project Structure

src/ ├── assets/ ├── components/ │ ├── languageToggle/ │ │ ├── index.jsx │ │ └── style.module.css │ ├── mainContent/ │ │ ├── index.jsx │ │ └── style.module.css │ └── textDisplay/ │ ├── index.jsx │ └── style.module.css ├── context/ │ ├── LanguageContext.jsx │ └── useLanguage.js ├── utils/ │ └── translations.js ├── App.css ├── App.jsx ├── index.css └── main.jsx

How It Works
##Context API Implementation
The application uses React Context API to manage the language state globally:

LanguageContext.jsx - Creates the context and provides the language state
useLanguage.js - Custom hook to access the language context
translations.js - Contains all text translations for both languages
Component Structure
LanguageToggle - Button to switch between languages
TextDisplay - Shows translated content
MainContent - Container component that wraps everything

Key Concepts Demonstrated
✅ React Context API for global state management
✅ Custom hooks for reusable logic
✅ Component composition
✅ CSS Modules for scoped styling
✅ Conditional rendering based on state

Customization
Adding a New Language
Add translations to src/utils/translations.js:

![App Screenshot](./screenshot.png)
