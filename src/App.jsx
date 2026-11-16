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

  const addItem = () => {
    //TODO: To be impemented
  };

  const updateItem = () => {
    //TODO: To be impemented
  };

  const deleteItem = () => {
    //TODO: To be impemented
  };

  const updateTitle = () => {
    //TODO: To be impemented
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
              />
            );
          })};
        </div>
        
        <CvPreview data={cvData} />
      </div>
    </div>
  );
}