export function Experience({data, onAdd, onChange, onDelete}) {
  return (
    <div className="experience-form">
      <h2>Experience</h2>

      {data.map((item) => {
        return (
          <div key={item.id} className="experience-entry margin-bottom-10">
            <div className="form-field">
              <label>Role</label>
              <input
                type="text"
                name="role"
                value={item.role || ''}
                onChange={(e) => onChange(item.id, e.target.name, e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>Company</label>
              <input
                type="text"
                name="company"
                value={item.company || ''}
                onChange={(e) => onChange(item.id, e.target.name, e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>Description</label>
              <textarea
                name="description"
                value={item.description || ''}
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
                <label>Ongoing</label>
                <input 
                  type="checkbox"
                  name="ongoing"
                  onChange={(e) => onChange(item.id, e.target.name, e.target.checked)}
                />
              </div>
            </div>
            
            <button type="button" className="delete-entry-button" onClick={() => onDelete(item.id)}>
              Delete
            </button>
          </div>
        );
      })}

      <button type="button" className="add-entry-button" onClick={onAdd}>
        Add Experience
      </button>
    </div>
  );
}