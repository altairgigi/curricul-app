import { useState, useEffect } from 'react';
import { defaultData } from './data/defaultData';
import { GeneralInfo } from './components/GeneralInfo';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { CvPreview } from './components/CvPreview';

const DATA_KEY = "CvData"

function App() {
  const [cvData, setCvData] = useState(() => {
    const storedData = localStorage.getItem(DATA_KEY);
    return storedData ? JSON.parse(storedData) : defaultData;
  });

  useEffect(() => {
    localStorage.setItem(DATA_KEY, JSON.stringify(cvData))
  }, [cvData]);

  const changeGeneralInfo = (e) => {
    const { name, value } = e.target;
    setCvData((previousData) => ({
      ...previousData,
      generalInfo: {
        ...previousData.generalInfo,
        [name]: value
      },
    }));
  };

  const addEducation = () => {
    const newEducation = {
      id: crypto.randomUUID(),
      school: "School/University",
      title: "Title",
      dateTo: "01/01/1970",
      dateFrom: "01/01/1970",
      grade: "0"
    };

    setCvData((previousData) => ({
      ...previousData,
      education: [...previousData.education, newEducation]
    }));
  };

  const changeEducation = (id, name, newValue) => {
    setCvData((previousData) => ({
      ...previousData,
      education: previousData.education.map((item) => {
        if(item.id === id) {
          return {...item, [name]: newValue}
        }
        return item;
      })
    }));
  };

  const deleteEducation = (idToDelete) => {
    setCvData((previousData) => ({
      ...previousData,
      education: previousData.education.filter((item) => item.id != idToDelete)
    }));
  };

  const addExperience = () => {
    const newExperience = {
      id: crypto.randomUUID(),
      company: "Company",
      role: "Role",
      description: "Description",
      dateTo: "01/01/1970",
      dateFrom: "01/01/1970",
    };

    setCvData((previousData) => ({
      ...previousData,
      experience: [...previousData.experience, newExperience]
    }));
  };

  const changeExperience = (id, name, newValue) => {
    setCvData((previousData) => ({
      ...previousData,
      experience: previousData.experience.map((item) => {
        if(item.id === id) {
          return {...item, [name]: newValue}
        }
        return item;
      })
    }));
  };

  const deleteExperience = (idToDelete) => {
    setCvData((previousData) => ({
      ...previousData,
      experience: previousData.experience.filter((item) => item.id != idToDelete)
    }));
  };

  const addSkill = (skillText) => {
    const newSkill = {
      id: crypto.randomUUID(),
      skill : skillText
    };

    setCvData((previousData) => ({
      ...previousData,
      skills: [...previousData.skills, newSkill]
    }));
  };

  const deleteSkill = (idToDelete) => {
    setCvData((previousData) => ({
      ...previousData,
      skills: previousData.skills.filter((item) => item.id != idToDelete)
    }));
  };

  return (
    <div className='app'>
      <header className='no-print'>
        <span>Curriculum App</span>
      </header>
      <div className='wrapper'>
        <div className='forms-column no-print'>
          <GeneralInfo
            data={cvData.generalInfo}
            onChange={changeGeneralInfo}
          />
          <Education
            data={cvData.education}
            onAdd={addEducation}
            onChange={changeEducation}
            onDelete={deleteEducation}
          />
          <Experience
            data={cvData.experience}
            onAdd={addExperience}
            onChange={changeExperience}
            onDelete={deleteExperience}
          />
          <Skills
            data={cvData.skills}
            onAdd={addSkill}
            onDelete={deleteSkill}
          />
        </div>
        
        <CvPreview data={cvData} />
      </div>
    </div>
  );
}

export { App };