import { Fragment, useContext } from "react";
import { LocalisationContext } from "../contexts/localisationContext";
import localisation from "../data/localisation";

export default function CvPreview({data, theme}) {
  const {lang} = useContext(LocalisationContext);
  const loc = localisation[lang] ? lang : "en"

  const handlePrint = () => {
    window.print();
  };

  const setOngoing = (ongoing, date) => {
    if (ongoing) {
      return localisation[loc]["ongoing"];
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
                  <h3>{localisation[loc]["contacts"]}</h3>
                  <span className="preview-info-email"><strong>{localisation[loc]["email"]}:</strong> {section.data.email}</span>
                  <span className="preview-info-phone"><strong>{localisation[loc]["phone"]}:</strong> {section.data.phone}</span>
                  <span className="preview-info-address">
                    <strong>{localisation[loc]["address"]}:</strong> {section.data.address}, {section.data.city}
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
                        <span className="education-school">{localisation[loc]["at"]} {item.school}</span>
                        <span className="education-date">
                          {formatDate(item.dateBegin)} - {setOngoing(item.ongoing, formatDate(item.dateEnd))}
                        </span>
                        <span className="education-grade">{localisation[loc]["final_vote"]}: {item.grade}</span>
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
                        <span className="experience-company">{localisation[loc]["at"]} {item.company}</span>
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
                    <div className="preview-languages-list">
                      <span>{localisation[loc]["native"]}</span>
                      {section.data.filter((item) => item.native).map((item) => {
                        return (
                          <Fragment key={item.id}>
                            <span className="language-name">{item.language}</span>
                          </Fragment>
                        );
                      })}
                    </div>
                    <span>{localisation[loc]["foreign"]}</span>
                    <div className="preview-languages-grid">
                      <span></span>
                      <span>{localisation[loc]["speaking"]}</span>
                      <span>{localisation[loc]["listening"]}</span>
                      <span>{localisation[loc]["writing"]}</span>
                      <span>{localisation[loc]["reading"]}</span>

                      {section.data.filter((item) => !item.native).map((item) => {
                        return (
                          <Fragment key={item.id}>
                            <span className="language-name">{item.language}</span>
                            <span className="language-level">{item.speaking || null}</span>
                            <span className="language-level">{item.listening || null}</span>
                            <span className="language-level">{item.writing || null}</span>
                            <span className="language-level">{item.reading || null}</span>
                          </Fragment>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );

            case "publications":
              if (section.data.length === 0) return null;
              
              return (
                <div className="preview-section" key={section.id}>
                  <h2>{section.title}</h2>
                  
                  <h3>{localisation[loc]["books"]}</h3>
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

                  <h3>{localisation[loc]["chapters"]}</h3>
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
                  
                  <h3>{localisation[loc]["articles"]}</h3>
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