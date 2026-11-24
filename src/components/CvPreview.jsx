export default function CvPreview({data, theme}) {
  const handlePrint = () => {
    window.print();
  };

  const setOngoing = (ongoing, date) => {
    if (ongoing) {
      return "In corso";
    }

    return date;
  }

  const formatDate = (dateRaw) => {
    if (!dateRaw) {
      return "";
    }

    const [year, month, day] = dateRaw.split('-');

    if (!year || !month || !day) {
      return dateRaw;
    }

    return `${day}/${month}/${year}`;
  }

  return (
    <div className="preview-column">
      <div className="preview-cv printable" data-theme={theme}>
        {data.map((section) => {
          switch (section.type) {
            case "general":
              return (
                <div className="preview-section preview-general-info" key={section.id}>
                  <h1 className="preview-name">{section.data.firstName} {section.data.lastName}</h1>
                  <span className="preview-info-description">{section.data.description}</span>
                  <h3>Contacts</h3>
                  <span className="preview-info-email"><strong>Email:</strong> {section.data.email}</span>
                  <span className="preview-info-phone"><strong>Phone:</strong> {section.data.phone}</span>
                  <span className="preview-info-address">
                    <strong>Address:</strong> {section.data.address}, {section.data.city}
                  </span>
                </div>
              );

            case "education":
              if (section.data.length === 0) return null;

              return (
                <div className="preview-section" key={section.id}>
                  <h2>{section.title}</h2>

                  {section.data.map((item) => {
                    return (
                      <div key={item.id} className="education-entry">
                        <h3 className="education-title">{item.title}</h3>
                        <span className="education-school">Presso {item.school}</span>
                        <span className="education-date">
                          {formatDate(item.dateBegin)} - {setOngoing(item.ongoing, formatDate(item.dateEnd))}
                        </span>
                        <span className="education-grade">Voto finale: {item.grade}</span>
                      </div>
                    );
                  })}
                </div>
              );

            case "experience":
              if (section.data.length === 0) return null;
              
              return (
                <div className="preview-section" key={section.id}>
                  <h2>{section.title}</h2>
                  
                  {section.data.map((item) => {
                    return (
                      <div key={item.id} className="experience-entry">
                        <h3 className="experience-role">{item.role}</h3>
                        <span className="experience-company">Presso {item.company}</span>
                        <span className="experience-date">
                          {formatDate(item.dateBegin)} - {setOngoing(item.ongoing, formatDate(item.dateEnd))}
                        </span>
                        <span className="experience-description">{item.description}</span>
                      </div>
                    );
                  })}
                </div>
              );

            case "languages":
              if (section.data.length === 0) return null;
              
              return (
                <div className="preview-section" key={section.id}>
                  <h2>{section.title}</h2>
                  
                  <div className="preview-languages">
                    {section.data.map((item) => {
                      return (
                        <div key={item.id} className="language-entry">
                          <h3 className="language-info">{item.language}</h3>

                          {item.native ? (
                            <>
                              <span>Mothertongue</span>
                            </>
                          ) : (
                            <>
                              <span>Speaking: {item.speaking}</span>
                              <span>Writing: {item.writing}</span>
                              <span>Reading: {item.reading}</span>
                              <span>Listening: {item.listening}</span>
                            </>
                          )}

                        </div>
                      );
                    })}
                  </div>
                </div>
              );

            case "publications":
              if (section.data.length === 0) return null;
              
              return (
                <div className="preview-section" key={section.id}>
                  <h2>{section.title}</h2>
                  
                  <h3>Books</h3>
                  {section.data.map((item) => {
                    if(item.format === "book") {
                      return (
                        <div key={item.id} className="publication-entry">
                          <span>
                            <em>{item.title}</em>, {item.publisher}, {item.place}, {item.year}
                          </span>
                        </div>
                      );
                    }
                  })}

                  <h3>Book Chapters</h3>
                  {section.data.map((item) => {
                    if(item.format === "chapter") {
                      return (
                        <div key={item.id} className="publication-entry">
                          <span>
                            "{item.title}", in {item.author}, <em>{item.book}</em>, pp. {item.firstPage}-{item.lastPage}, {item.publisher}, {item.place}, {item.year}
                          </span>
                        </div>
                      );
                    }
                  })}
                  
                  <h3>Journal Articles</h3>
                  {section.data.map((item) => {
                    if(item.format === "article") {
                      return (
                        <div key={item.id} className="publication-entry">
                          <span>
                            "{item.title}", in <em>{item.journal}</em>, {item.issue}, pp. {item.firstPage}-{item.lastPage}, {item.publisher}, {item.place}, {item.year}
                          </span>
                        </div>
                      );
                    }
                  })}
                </div>
              );

            case "skills":
              if (section.data.length === 0) return null;
              
              return (
                <div className="preview-section" key={section.id}>
                  <h2>{section.title}</h2>
                  
                  <div className="preview-skills">
                    {section.data.map((item) => {
                      return (
                        <div key={item.id} className="skill-entry">
                          <span className="skill-info">{item.skill}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );

            default:
              return null;
          };
        })}
      </div>
      
      <div className="preview-control-panel no-print">
        <button
          type="button"
          title="Print or save the CV as PDF"
          className="print-button"
          onClick={handlePrint}
        >
          Print / Save
        </button>
      </div>
    </div>
  );
}