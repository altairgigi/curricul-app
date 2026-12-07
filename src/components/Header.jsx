import { useContext } from "react";
import { GB, IT, DE, ES, FR } from "country-flag-icons/react/3x2";
import { LocalisationContext } from "../contexts/localisationContext"

const LANGUAGES = [
  {"code": "en", "label": "EN", Flag: GB},
  {"code": "it", "label": "IT", Flag: IT},
  {"code": "de", "label": "DE", Flag: DE},
  {"code": "es", "label": "ES", Flag: ES},
  {"code": "fr", "label": "FR", Flag: FR}
];

export default function Header () {
  const {lang, setLang} = useContext(LocalisationContext);

  return (
    <header className='no-print'>
        <span>CurriculApp</span>
        <div className="language-selector">
          {LANGUAGES.map((language) => {
            return (
              <button
                key={language.code}
                type="button"
                onClick={() => setLang(language.code)}
                className= {`language-button ${lang === language.code ? "active" : ""}`}
              >
                <language.Flag />
                {language.label}
              </button>
            );
          })}
        </div>
    </header>
  )
};