import { useState, useEffect } from 'react';
import defaultData from './data/defaultData';
import GeneralInfo from './components/GeneralInfo';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import CvPreview from './components/CvPreview';

const DATA_KEY = "CvData";
const SECTION_COMPONENTS = {
  general: GeneralInfo,
  education: Education,
  experience: Experience,
  skills: Skills
};

export default function App() {
  const [cvData, setCvData] = useState(() => {
    const storedData = localStorage.getItem(DATA_KEY);
    return storedData ? JSON.parse(storedData) : defaultData;
  });

  useEffect(() => {
    localStorage.setItem(DATA_KEY, JSON.stringify(cvData))
  }, [cvData]);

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
        <span>Curriculum App</span>
      </header>
      <div className='wrapper'>
        <div className='forms-column no-print'>
          {cvData.map((section) => {
            const SectionComponent = SECTION_COMPONENTS[section.type];

            if(!SectionComponent) {
              return null;
            }

            return (
              <SectionComponent
                key={section.id}
                id={section.id}
                title={section.title}
                data={section.data}
                onAdd={addItem}
                onUpdate={updateItem}
                onDelete={deleteItem}
                onUpdateTitle={updateTitle}
              />
            );
          })};
        </div>
        
        <CvPreview data={cvData} />
      </div>
    </div>
  );
}