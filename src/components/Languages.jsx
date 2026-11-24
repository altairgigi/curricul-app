import { useState, Fragment } from "react";

const COMPETENCES = ["speaking", "writing", "listening", "reading"];
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export default function Languages({id, title, data, onAdd, onUpdate, onDelete, onUpdateTitle}) {
  const [newLanguage, setNewLanguage] = useState("");

  const handleAdd = () => {
    if(newLanguage.trim() === "") return;

    const language = {
      id: crypto.randomUUID(),
      language: newLanguage.trim(),
      speaking: "",
      writing: "",
      listening: "",
      reading: "",
      native: false
    };

    onAdd(id, language);
    setNewLanguage("");
  }

  return (
    <div className="languages-form">
      <h2>
        <input
          type="text"
          name="sectionName"
          value={title}
          onChange={(e) => onUpdateTitle(id, e.target.value)}
        />
      </h2>

      <div className="languages-list margin-bottom-10">
        {data.map((item) => {
          return (
            <div key={item.id} className="language-entry">
              <div className="language-info">
                <span>{item.language}</span>
                <label>Native
                  <input 
                    type="checkbox"
                    name="native"
                    checked={item.native || false}
                    onChange={(e) => onUpdate(id, e.target.name, e.target.checked, item.id)}
                  />
                </label>
              </div>
              {!item.native && (
                <div className="levels-grid">
                  {COMPETENCES.map((competence) => {
                    return (
                      <Fragment key={`${item.id}-${competence}`}>
                        <span>{competence}</span>
                        {LEVELS.map((level) => {
                          return (
                            <label key={level}>
                              <input 
                                type="radio" 
                                name={`${item.id}-${competence}`} 
                                value={level} 
                                checked={item[competence] === level} 
                                onChange={() => onUpdate(id, competence, level, item.id)} 
                              /> {level}
                            </label>
                          )
                        })}
                      </Fragment>
                    )
                  })}
                </div>
              )}
              <button type="button" className="delete-entry-button" onClick={() => onDelete(id, item.id)}>
                Delete
              </button>
            </div>
          );
        })}
      </div>

      <div className="add-button-form margin-bottom-10">
        <input
          type="text"
          name="language"
          placeholder="Es. English"
          value={newLanguage}
          onChange={(e) => setNewLanguage(e.target.value)}
        />
        <button type="button" className="add-entry-button" onClick={handleAdd}>
          Add Language
        </button>
      </div>
    </div>
  );
}