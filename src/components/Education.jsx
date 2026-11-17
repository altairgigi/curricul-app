import { SchoolNameInput } from "./SchoolNameInput";

export default function Education({id, title, data, onAdd, onUpdate, onDelete, onUpdateTitle}) {
  const handleAdd = () => {
    const newEducation = {
      id: crypto.randomUUID(),
      school: "",
      title: "",
      dateBegin: "",
      dateEnd: "",
      ongoing: false,
      grade: ""
    };

    onAdd(id, newEducation);
  };
  
  const handleItemChange = (itemId, fieldName, value) => {
    onUpdate(id, fieldName, value, itemId);
  };
  
  return (
    <div className="education-form">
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
          <div key={item.id} className="education-entry margin-bottom-10">
            <SchoolNameInput
              item={item}
              onChange={handleItemChange}
            />

            <div className="form-field">
              <label>Title</label>
              <input
                type="text"
                name="title"
                value={item.title || ""}
                onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
              />
            </div>

            <div className="form-dates">
              <div className="form-field">
                <label>From</label>
                <input
                  type="date"
                  name="dateBegin"
                  value={item.dateBegin || ""}
                  onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
                />
              </div>

              <div className="form-field">
                <label>To</label>
                <input
                  type="date"
                  name="dateEnd"
                  value={item.dateEnd || ""}
                  onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
                />
              </div>

              <div className="form-field">
                <label>In Progress</label>
                <input 
                  type="checkbox"
                  name="ongoing"
                  checked={item.ongoing || false}
                  onChange={(e) => handleItemChange(item.id, e.target.name, e.target.checked)}
                />
              </div>
            </div>

            <div className="form-field">
              <label>Final Grade</label>
              <input
                type="text"
                name="grade"
                value={item.grade || ""}
                onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
              />
            </div>

            <button type="button" className="delete-entry-button" onClick={() => onDelete(id, item.id)}>
              Delete
            </button>
          </div>
        );
      })}

      <button type="button" className="add-entry-button" onClick={handleAdd}>
        Add Education
      </button>
    </div>
  );
}