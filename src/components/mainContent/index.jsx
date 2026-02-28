import React from "react";
import LanguageToggle from "../languageToggle/";
import TextDisplay from "../textDisplay/";
import styles from "./style.module.css";

const MainContent = () => {
  return (
    <div className={styles.mainContent}>
      <LanguageToggle />
      <TextDisplay />
    </div>
  );
};

export default MainContent;
