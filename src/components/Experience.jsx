export default function Experience({id, title, data, onAdd, onUpdate, onDelete, onUpdateTitle}) {
  const handleAdd = () => {
    const newExperience = {
      id: crypto.randomUUID(),
      company: "WeDev Srl",
      role: "",
      description: "",
      dateBegin: "",
      dateEnd: "",
      ongoing: false
    };

    onAdd(id, newExperience);
  };
  
  return (
    <div className="experience-form">
      <h2>
        <input
          type="text"
          name="sectionTitle"
          value={title}
          onChange={(e) => onUpdateTitle(id, e.target.value)}
        />
      </h2>

      {data.map((item) => {
        return (
          <div key={item.id} className="experience-entry margin-bottom-10">
            <div className="form-field">
              <label>Role</label>
              <input
                type="text"
                name="role"
                value={item.role || ""}
                onChange={(e) => onUpdate(id, e.target.name, e.target.value, item.id)}
              />
            </div>

            <div className="form-field">
              <label>Company</label>
              <input
                type="text"
                name="company"
                value={item.company || ""}
                onChange={(e) => onUpdate(id, e.target.name, e.target.value, item.id)}
              />
            </div>

            <div className="form-field">
              <label>Description</label>
              <textarea
                name="description"
                value={item.description || ""}
                onChange={(e) => onUpdate(id, e.target.name, e.target.value, item.id)}
              />
            </div>

            <div className="form-dates">
              <div className="form-field">
                <label>From</label>
                  <input
                  type="date"
                  name="dateBegin"
                  value={item.dateBegin || ""}
                  onChange={(e) => onUpdate(id, e.target.name, e.target.value, item.id)}
                />
              </div>

              <div className="form-field">
                <label>To</label>
                <input
                  type="date"
                  name="dateEnd"
                  value={item.dateEnd || ""}
                  onChange={(e) => onUpdate(id, e.target.name, e.target.value, item.id)}
                />
              </div>

              <div className="form-field">
                <label>Ongoing</label>
                <input 
                  type="checkbox"
                  name="ongoing"
                  checked={item.ongoing || false}
                  onChange={(e) => onUpdate(id, e.target.name, e.target.checked, item.id)}
                />
              </div>
            </div>
            
            <button type="button" className="delete-entry-button" onClick={() => onDelete(id, item.id)}>
              Delete
            </button>
          </div>
        );
      })}

      <button type="button" className="add-entry-button" onClick={handleAdd}>
        Add Experience
      </button>
    </div>
  );
}