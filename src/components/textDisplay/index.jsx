import React from "react";
import { useLanguage } from "../../context/useLanguage";
import styles from "./style.module.css";

const TextDisplay = () => {
  const { translate } = useLanguage();

  return (
    <div className={styles.textDisplay}>
      <h1 className={styles.title}>{translate("title")}</h1>

      <div className={styles.greetingBadge}>{translate("greeting")}</div>

      <p className={styles.welcomeText}>{translate("welcome")}</p>

      <p className={styles.descriptionText}>{translate("description")}</p>

      <div className={styles.featuresSection}>
        <h3>{translate("features")}</h3>
        <ul className={styles.featuresList}>
          <li>{translate("feature1")}</li>
          <li>{translate("feature2")}</li>
          <li>{translate("feature3")}</li>
        </ul>
      </div>

      <div className={styles.currentLanguage}>
        {translate("currentLanguage")}
      </div>
    </div>
  );
};

export default TextDisplay;
