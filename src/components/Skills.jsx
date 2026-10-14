import { useState } from "react";

export function Skills({data, onAdd, onDelete}) {
  const [newSkillText, setNewSkill] = useState()

  const handleAddClick = () => {
    if(newSkillText.trim() === '') return;

    onAdd(newSkillText);
    setNewSkill('');
  };

  return (
    <div className="skills-form">
      <h2>Skills</h2>

      <div className="skills-list margin-bottom-10">
        {data.map((item) => {
          return (
            <div key={item.id} className="skill-entry">
              <span className="skill-info">{item.skill}</span>
              <button type="button" className="delete-entry-button" onClick={() => onDelete(item.id)}>
                X
              </button>
            </div>
          );
        })}
      </div>

      <div className="skill-form margin-bottom-10">
        <input
          type="text"
          name="skill"
          placeholder="Es. Microsoft Office"
          value={newSkillText}
          onChange={(e) => setNewSkill(e.target.value)}
        />
        <button type="button" className="add-entry-button" onClick={handleAddClick}>
          Add Skill
        </button>
      </div>
    </div>
  );
}