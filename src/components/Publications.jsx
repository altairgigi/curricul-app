export default function Publications({id, title, data, onAdd, onUpdate, onDelete, onUpdateTitle}) {
  const handleAdd = () => {
    const newPublication = {
      id: crypto.randomUUID(),
      title: "",
      format: "",
      journal: "",
      issue: "",
      book: "",
      author: "",
      firstPage: "",
      lastPage: "",
      publisher: "",
      place: "",
      year: ""
    };

    onAdd(id, newPublication);
  }

  const handleItemChange = (itemId, fieldName, value) => {
    onUpdate(id, fieldName, value, itemId);
  };

  return (
    <div className="publications-form">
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
          <div key={item.id} className="publication-entry margin-bottom-10">
            <div className="form-field">
              <label>Title</label>
              <input
                type="text"
                name="title"
                value={item.title || ""}
                onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>Format</label>
              <select
                name="format"
                value={item.format || ""}
                onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
              >
                <option value="" disabled>Choose a format</option>
                <option value="book">Book</option>
                <option value="article">Article</option>
                <option value="chapter">Chapter</option>
              </select>
            </div>

            {(item.format === "article" || item.format === "chapter") && (
              <>
                {item.format === "article" && (
                  <>
                    <div className="form-field">
                      <label>Journal</label>
                      <input
                        type="text"
                        name="journal"
                        value={item.journal || ""}
                        onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
                      />
                    </div>

                    <div className="form-field">
                      <label>Issue</label>
                      <input
                        type="text"
                        name="issue"
                        value={item.issue || ""}
                        onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
                      />
                    </div>
                  </>
                )}

                {item.format === "chapter" && (
                  <>
                    <div className="form-field">
                      <label>Book</label>
                      <input
                        type="text"
                        name="book"
                        value={item.book || ""}
                        onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
                      />
                    </div>

                    <div className="form-field">
                      <label>Author(s)</label>
                      <input
                        type="text"
                        name="author"
                        value={item.author || ""}
                        onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
                      />
                    </div>
                  </>
                )}

                <div className="form-pages">
                  <div className="form-field">
                    <label>First Page</label>
                    <input
                      type="number"
                      name="firstPage"
                      value={item.firstPage || ""}
                      onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label>Last Page</label>
                    <input
                      type="number"
                      name="lastPage"
                      value={item.lastPage || ""}
                      onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}

              <div className="form-field">
              <label>Publisher</label>
              <input
                type="text"
                name="publisher"
                value={item.publisher || ""}
                onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
              />
              </div>

              <div className="form-field">
                <label>Place</label>
                <input
                  type="text"
                  name="place"
                  value={item.place || ""}
                  onChange={(e) => handleItemChange(item.id, e.target.name, e.target.value)}
                />
              </div>

              <div className="form-field">
                <label>Year</label>
                <input
                  type="number"
                  name="year"
                  value={item.year || ""}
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
        Add Publication
      </button>
    </div>  
  );
}