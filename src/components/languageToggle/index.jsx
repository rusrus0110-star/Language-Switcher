import React from "react";
import { useLanguage } from "../../context/useLanguage";
import styles from "./style.module.css";

const LanguageToggle = () => {
  const { toggleLanguage, translate, getCurrentLanguage } = useLanguage();

  const getFlag = () => {
    return getCurrentLanguage() === "en" ? "🇩🇪" : "🇬🇧";
  };

  return (
    <div className={styles.languageToggle}>
      <button
        className={styles.toggleButton}
        onClick={toggleLanguage}
        aria-label="Switch language"
      >
        <span className={styles.flag}>{getFlag()}</span>
        <span className={styles.buttonText}>{translate("switchButton")}</span>
      </button>
    </div>
  );
};

export default LanguageToggle;
