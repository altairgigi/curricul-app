import { SchoolNameInput } from "./SchoolNameInput";

export function Education({data, onAdd, onChange, onDelete}) {
  return (
    <div className="education-form">
      <h2>Education</h2>

      {data.map((item) => {
        return (
          <div key={item.id} className="education-entry margin-bottom-10">
            <SchoolNameInput
              key={item.id}
              item={item}
              onChange={onChange}
            />

            <div className="form-field">
              <label>Title</label>
              <input
                type="text"
                name="title"
                value={item.title || ''}
                onChange={(e) => onChange(item.id, e.target.name, e.target.value)}
              />
            </div>

            <div className="form-dates">
              <div className="form-field">
                <label>From</label>
                <input
                  type="date"
                  name="dateBegin"
                  value={item.dateBegin || ''}
                  onChange={(e) => onChange(item.id, e.target.name, e.target.value)}
                />
              </div>

              <div className="form-field">
                <label>To</label>
                <input
                  type="date"
                  name="dateEnd"
                  value={item.dateEnd || ''}
                  onChange={(e) => onChange(item.id, e.target.name, e.target.value)}
                />
              </div>

              <div className="form-field">
                <label>In Progress</label>
                <input 
                  type="checkbox"
                  name="ongoing"
                  onChange={(e) => onChange(item.id, e.target.name, e.target.checked)}
                />
              </div>
            </div>

            <div className="form-field">
              <label>Final Grade</label>
              <input
                type="text"
                name="grade"
                value={item.grade || ''}
                onChange={(e) => onChange(item.id, e.target.name, e.target.value)}
              />
            </div>

            <button type="button" className="delete-entry-button" onClick={() => onDelete(item.id)}>
              Delete
            </button>
          </div>
        );
      })}

      <button type="button" className="add-entry-button" onClick={onAdd}>
        Add Education
      </button>
    </div>
  );
}