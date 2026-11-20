import { useState } from "react";

export default function Skills({id, title, data, onAdd, onDelete, onUpdateTitle}) {
  const [newSkill, setNewSkill] = useState("")

  const handleAddClick = () => {
    if(newSkill.trim() === "") return;

    const skill = {id: crypto.randomUUID(), skill: newSkill.trim()}

    onAdd(id, skill);
    setNewSkill("");
  };

  return (
    <div className="skills-form">
      <h2>
        <input
          type="text"
          name="sectionName"
          value={title}
          onChange={(e) => onUpdateTitle(id, e.target.value)}
        />
      </h2>

      <div className="skills-list margin-bottom-10">
        {data.map((item) => {
          return (
            <div key={item.id} className="skill-entry">
              <span className="skill-info">{item.skill}</span>
              <button type="button" className="delete-entry-button" onClick={() => onDelete(id, item.id)}>
                &times;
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
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
        />
        <button type="button" className="add-entry-button" onClick={handleAddClick}>
          Add Skill
        </button>
      </div>
    </div>
  );
}