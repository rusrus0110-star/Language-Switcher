import { createContext, useState } from "react";
import { translations } from "../utils/translations";

const LanguageContext = createContext(null);

function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");

  const toggleLanguage = () => {
    setLanguage((prevLang) => (prevLang === "en" ? "de" : "en"));
  };

  const translate = (key) => {
    return translations[language][key] || key;
  };

  const getCurrentLanguage = () => {
    return language;
  };

  const value = {
    language,
    toggleLanguage,
    translate,
    getCurrentLanguage,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// Экспорты в конце файла
export { LanguageContext, LanguageProvider };
