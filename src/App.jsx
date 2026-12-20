import { useState, useEffect, useRef } from 'react';
import { Reorder } from 'framer-motion';
import { LocalisationContext } from './contexts/localisationContext';
import { CURRENT_VERSION, DEFAULT_DATA, DEFAULT_LANG, DEFAULT_THEME, STORAGE_KEY } from './data/defaultData';
import Header from './components/Header';
import Footer from './components/Footer';
import FormSection from './components/FormSection';
import GeneralInfo from './components/GeneralInfo';
import Education from './components/Education';
import Experience from './components/Experience';
import Languages from './components/Languages';
import Publications from './components/Publications';
import Skills from './components/Skills';
import CvPreview from './components/CvPreview';
import { exportPdf, importPdf } from './pdf/pdfImportExport';

const FORM_MAP = {
  general: GeneralInfo,
  education: Education,
  experience: Experience,
  languages: Languages,
  publications: Publications,
  skills: Skills
};

const loadInitialState = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);

    if(data !== null) {
      const parsedData = JSON.parse(data);

      if(parsedData !== null) {
        return [
          parsedData.data ? parsedData.data : DEFAULT_DATA, 
          parsedData.lang ? parsedData.lang : DEFAULT_LANG, 
          parsedData.theme ? parsedData.theme : DEFAULT_THEME
        ];
      }
    };
  } 
  catch(error) {
    alert(`Error when loading state: ${error}`);
  }

  return [DEFAULT_DATA, DEFAULT_LANG, DEFAULT_THEME];
};

export default function App() {
  const [storedData, storedLang, storedTheme] = loadInitialState();

  const [cvData, setCvData] = useState(storedData);
  const [lang, setLang] = useState(storedLang);
  const [theme, setTheme] = useState(storedTheme);
  const [collapsedSections, setCollapsedSections] = useState({});
  const [selectedSection, setSelectedSection] = useState("");

  const fileInputRef = useRef(null);

  const [generalSection, ...draggableSections] = cvData;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({version: CURRENT_VERSION, lang: lang, theme: theme, data: cvData}))
    }
    catch(error) {
      alert(`Error when saving state: ${error}`);
    }
  }, [lang, theme, cvData]);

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

  const collapseSection = (sectionId) => {
    setCollapsedSections((prev) => {
      return {...prev, [sectionId]: !prev[sectionId]};
    });
  };

  const moveSection = (id, direction) => {
    setCvData((prevData) => {
      const src = prevData.findIndex(section => section.id === id);
      const dst = src + direction;
  
      if(dst <  1 || dst >= prevData.length) {
        return prevData;
      }

      const newData = [...prevData];
      [newData[src], newData[dst]] = [newData[dst], newData[src]]
      return newData;
    })
  };

  const handleReorder = (newOrder) => {
    setCvData(generalSection ? [generalSection, ...newOrder] : newOrder);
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

  const handlePrint = () => {
    window.print();
  };

  const handleExport = async () => {
    const payload = {version: CURRENT_VERSION, lang: lang, theme: theme, data: cvData}

    try {
      await exportPdf(payload);      
    } 
    catch (error) {
      alert(`Error when exporting pdf: ${error}`);
    }
  };

  const handleImport = async (event) => {
    const file = event.target.files?.[0];

    if(!file) {
      return;
    }

    try {
      const [importData, importLang, importTheme] = await importPdf(file);
      
      setCvData(importData);
      setLang(importLang);
      setTheme(importTheme);
    }
    catch (error) {
      alert(`Error when importing pdf: ${error}`);
    }
    finally {
      if(fileInputRef.current != null) {
        fileInputRef.current.value = ""
      }
    }
  };

  return (
    <LocalisationContext.Provider value={{lang, setLang}}>
      <div className='app'>
        <Header />
        <div className='main'>
          <div className='forms-column no-print'>
            <FormSection 
              key={generalSection.id}
              section={generalSection}
              SectionComponent={FORM_MAP[generalSection.type]}
              isCollapsed={!!collapsedSections[generalSection.id]}
              isDraggable={false}
              updateItem={updateItem}
              onToggleCollapse={collapseSection}
              clearSection={clearSection}
            />
            <Reorder.Group 
              as='div'
              axis='y'
              values={draggableSections}
              onReorder={handleReorder}
            >
              {draggableSections.map((section) => {
                const SectionComponent = FORM_MAP[section.type];

                if(!SectionComponent) {
                  return null;
                }

                return (
                  <FormSection
                    key={section.id}
                    section={section}
                    SectionComponent={SectionComponent}
                    isCollapsed={!!collapsedSections[section.id]}
                    isDraggable={true}
                    addItem={addItem}
                    updateItem={updateItem}
                    deleteItem={deleteItem}
                    onUpdateTitle={updateTitle}
                    onToggleCollapse={collapseSection}
                    moveSection={moveSection}
                    deleteSection={deleteSection}
                    clearSection={clearSection}
                  />
                );
              })}
            </Reorder.Group>
          </div>  
          <CvPreview
            data={cvData}
            theme={theme}
          />
        </div>
        <div className="control-panel no-print">
          <div className="control-panel-group">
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
              <label>Choose a theme</label>
              <select 
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              >
                <option value="blue">Blue</option>
                <option value="green">Green</option>
                <option value="teal">Teal</option>
                <option value="navy">Navy</option>
                <option value="red">Red</option>
                <option value="burgundy">Burgundy</option>
                <option value="amber">Amber</option>
                <option value="gray">Gray</option>
              </select>
            </div>
          </div>

          <div className="control-panel-group">
            <button
              type="button"
              title="Clear the CV"
              className="clear-button"
              onClick={() => clearCv()}
            >
              Clear CV
            </button>

            <button
            type="button"
            title="Print your CV"
            className="print-button"
            onClick={handlePrint}
            >
              Print CV
            </button>
          </div>

          <div className="control-panel-group">
            <button
              type="button"
              title="Export your CV as PDF"
              className="export-button"
              onClick={handleExport}
            >
              Export as PDF
            </button>

            <input 
              type="file"
              accept="application/pdf"
              ref={fileInputRef}
              onChange={handleImport}
              style={{display: "none"}}
            >
            </input>
            <button
              type="button"
              title="Import your CV from PDF"
              className="import-button"
              onClick={() => fileInputRef.current?.click()}
            >
              Import from PDF
            </button>
          </div>
        </div>
        <Footer />
      </div>
    </LocalisationContext.Provider>
  );
}