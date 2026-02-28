import React from "react";
import { LanguageProvider } from "./context/LanguageContext";
import MainContent from "./components/mainContent";
import "./App.css";

function App() {
  return (
    <LanguageProvider>
      <div className="app">
        <MainContent />
      </div>
    </LanguageProvider>
  );
}

export default App;
