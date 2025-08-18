import { useEffect, useState } from "react";

export default function WelcomePage() {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const userLang = navigator.language || navigator.userLanguage;
    const langCode = userLang.split("-")[0]; // 'en', 'fr', 'de', etc.
    setLanguage(langCode);
  }, []);
  
  return (
    <div className="welcome-page">
      <div className="overlay">
        {/* Rest of UI */}
        <p className="subtext">
          {language === "fr" ? "Votre confort commence ici." :
           language === "de" ? "Ihr Komfort beginnt hier." :
           "Your luxurious comfort starts here."}
        </p>
      </div>
    </div>
  );
}
