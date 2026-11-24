import { useState, useEffect } from 'react';
import defaultData from './data/defaultData';
import GeneralInfo from './components/GeneralInfo';
import Education from './components/Education';
import Experience from './components/Experience';
import Languages from './components/Languages';
import Publications from './components/Publications';
import Skills from './components/Skills';
import CvPreview from './components/CvPreview';

const DATA_KEY = "CvData";
const FORM_MAP = {
  general: GeneralInfo,
  education: Education,
  experience: Experience,
  languages: Languages,
  publications: Publications,
  skills: Skills
};

export default function App() {
  const [cvData, setCvData] = useState(() => {
    const storedData = localStorage.getItem(DATA_KEY);
    return storedData ? JSON.parse(storedData) : defaultData;
  });
  const [theme, setTheme] = useState("blue");
  const [selectedSection, setSelectedSection] = useState("");

  useEffect(() => {
    localStorage.setItem(DATA_KEY, JSON.stringify(cvData))
  }, [cvData]);

  const createSection = (type) => {
    switch(type) {
      case "general":
        return {
          id: "gen-sec",
          type: "general",
          title: "Introduzione",
          data: {
            firstName: "",
            lastName: "",
            description: "",
            email: "",
            phone: "",
            address: "",
            city: ""
          }
        };

      case "education":
        return {
          id: crypto.randomUUID(),
          type: "education",
          title: "Istruzione",
          data: [
            {
              id: crypto.randomUUID(),
              school: "",
              title: "",
              dateBegin: "",
              dateEnd: "",
              ongoing: false,
              grade: ""
            }
          ]
        };

      case "experience":
        return {
          id: crypto.randomUUID(),
          type: "experience",
          title: "Carriera",
          data: [
            {
              id: crypto.randomUUID(),
              company: "",
              role: "",
              description: "",
              dateBegin: "",
              dateEnd: "",
              ongoing: false
            }
          ]
        }

      case "languages":
        return {
          id: crypto.randomUUID(),
          type: "languages",
          title: "Lingue",
          data: []
        }

      case "publications":
        return {
          id: crypto.randomUUID(),
          type: "publications",
          title: "Pubblicazioni",
          data: [
            {
              id: crypto.randomUUID(),
              title: "",
              format: "",
              journal: "",
              issue: "",
              book: "",
              author: "",
              startPage: "",
              endPage: "",
              publisher: "",
              place: "",
              year: ""
            }
          ]
        }

      case "skills":
        return {
          id: crypto.randomUUID(),
          type: "skills",
          title: "Competenze",
          data: []
        }

      default: 
        return null;
    };
  };

  const addSection = (type) => {
    const newSection = createSection(type);
    if(newSection === null) return;
    setCvData((prevData) => [...prevData, newSection]);
  };

  const deleteSection = (id) => {
    if (!window.confirm("Do you really want to delete this section?")) return;

    setCvData((prevData) => {
      return (
        prevData.filter((section) => (section.id !== id || section.type === "general"))
      );
    });
  };

  const clearSection = (id) => {
    if (!window.confirm("Do you really want to clear this section?")) return;

    setCvData((prevData) => {
      return prevData.map((section) => {
        if(section.id === id) {
          return {...createSection(section.type)}
        };

        return section;
      })
    });
  };

  const moveSection = (id, direction) => {
    setCvData((prevData) => {
      const src = cvData.findIndex(section => section.id === id);
      const dst = src + direction;
  
      if(dst <  1 || dst >= cvData.length) {
        return prevData;
      }

      const newData = [...prevData];
      [newData[src], newData[dst]] = [newData[dst], newData[src]]
      return newData;
    })
  };

  const clearCv = () => {
    if (!window.confirm("Do you really want to clear the CV?")) return;

    setCvData([
      createSection("general"),
      createSection("education"),
      createSection("experience"),
      createSection("skills")
    ]);
  };

  const addItem = (sectionId, newItem) => {
    setCvData((prevData) => (
      prevData.map((section) => {
        if(section.id === sectionId) {
          return {...section, data: [...section.data, newItem]}
        };

        return section;
      })
    ));
  };

  const updateItem = (sectionId, fieldName, newValue, itemId = null) => {
    setCvData((prevData) => (
      prevData.map((section) => {
        if(section.id === sectionId) {
          if(Array.isArray(section.data)) {
            return {...section, data: section.data.map((item) => {
              if(item.id === itemId) {
                return {...item, [fieldName]: newValue};
              }

              return item;
            })};
          }
          else {
            return {...section, data: {...section.data, [fieldName]: newValue}};
          };
        };

        return section;
      })
    ));
  };

  const deleteItem = (sectionId, itemId) => {
    setCvData((prevData) => (
      prevData.map((section) => {
        if(section.id === sectionId) {
          return {...section, data: section.data.filter(item => item.id !== itemId)};
        };

        return section;
      })
    ));
  };

  const updateTitle = (sectionId, newTitle) => {
    setCvData((prevData) => (
      prevData.map((section) => {
        if(section.id === sectionId) {
          return {...section, title: newTitle};
        };

        return section;
      })
    ));
  };

  return (
    <div className='app'>
      <header className='no-print'>
        <span>CV App</span>
      </header>
      <div className='wrapper'>
        <div className='forms-column no-print'>
          {cvData.map((section) => {
            const SectionComponent = FORM_MAP[section.type];

            if(!SectionComponent) {
              return null;
            }

            return (
              <div className="form-section" key={section.id}>
                <SectionComponent
                  id={section.id}
                  title={section.title}
                  data={section.data}
                  onAdd={addItem}
                  onUpdate={updateItem}
                  onDelete={deleteItem}
                  onUpdateTitle={updateTitle}
                />
                <div className="section-control-panel">
                  {section.type !== "general" && (
                    <>
                      <button 
                        type="button"
                        title="Move Up"
                        className="section-button"
                        onClick={() => moveSection(section.id, -1)}
                      >
                        &uarr;
                      </button>
                      <button
                        type="button" 
                        title="Move Down"
                        className="section-button" 
                        onClick={() => moveSection(section.id, +1)}
                      >
                        &darr;
                      </button>
                      <button 
                        type="button"
                        title="Delete"
                        className="section-button
                        delete-section-button"
                        onClick={() => deleteSection(section.id)}
                      >
                        &times;
                      </button>
                    </>
                  )}
                  <button
                    type="button" 
                    title="Clear"
                    className="section-button clear-section-button" 
                    onClick={() => clearSection(section.id)}>
                    &#8634;
                  </button>
                </div>
              </div>
            );
          })}
          <div className="form-control-panel">
            <div className="form-section-selector">
              <select 
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
              >
                <option value="" disabled>Choose a section</option>
                <option value="education">Education</option>
                <option value="experience">Experience</option>
                <option value="languages">Languages</option>
                <option value="publications">Publications</option>
                <option value="skills">Skills</option>
              </select>
              <button 
                type="button"
                title="Add a new section"
                disabled={!selectedSection}
                className="add-section-button"
                onClick={() => addSection(selectedSection)}
              >
                Add Section
              </button>
            </div>

            <div className='theme-selector'>
              <label>Theme</label>
              <select 
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              >
                <option value="blue">Blue</option>
                <option value="red">Red</option>
                <option value="green">Green</option>
                <option value="gray">Gray</option>
              </select>
            </div>

            <button
              type="button"
              title="Clear the CV"
              className="clear-button"
              onClick={() => clearCv()}
            >
              Clear CV
            </button>
          </div>
        </div>
        
        <CvPreview data={cvData} theme={theme}/>
      </div>
    </div>
  );
}