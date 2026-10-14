export function CvPreview({data}) {
  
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
      <div className="preview-cv printable">
        <div className="preview-section preview-general-info">
          <h1 className="preview-name">{data.generalInfo.firstName} {data.generalInfo.lastName}</h1>
          <h3>Description</h3>
          <span className="preview-info-description">{data.generalInfo.description}</span>
          <h3>Contacts</h3>
          <span className="preview-info-email"><strong>Email:</strong> {data.generalInfo.email}</span>
          <span className="preview-info-phone"><strong>Phone:</strong> {data.generalInfo.phone}</span>
          <span className="preview-info-address">
            <strong>Address:</strong> {data.generalInfo.address}, {data.generalInfo.city}
          </span>
        </div>
        <div className="preview-section">
          <h2>Education</h2>

          {data.education.map((item) => {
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
        <div className="preview-section">
          <h2>Experience</h2>
          
          {data.experience.map((item) => {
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
        <div className="preview-section">
          <h2>Skills</h2>
          
          <div className="preview-skills">
            {data.skills.map((item) => {
              return (
                <div key={item.id} className="skill-entry">
                  <span className="skill-info">{item.skill}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      <div className="cv-button no-print">
        <button type='button' className="print-button" onClick={handlePrint}>
          Print / Save
        </button>
      </div>
    </div>
  );
}