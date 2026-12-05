import { Fragment, useContext, useRef } from "react";
import { LocalisationContext } from "../contexts/localisationContext";
import localisation from "../data/localisation";

export default function CvPreview({data, theme, handleExport, handleImport, handlePrint}) {
  const {lang} = useContext(LocalisationContext);
  const fileInputRef = useRef(null);
  const loc = localisation[lang] ? lang : "en"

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

  const isValid = (value) => {
    if(value === null || value === undefined) {
      return false;
    }
   
    if(typeof value === "number") {
      return Number.isFinite(value);
    }
    else if(typeof value === "string") {
      return (value.trim().length > 0);
    }

     return false;
  };

  const formatPublication = (item) => {
    const string = [];

    switch(item.format) {
      case "book":
        if(isValid(item.title)) {
          string.push(<em>{item.title}</em>);
        }

        if(isValid(item.publisher)) {
          string.push(item.publisher);
        }

        if(isValid(item.place)) {
          string.push(item.place);
        }

        if(isValid(item.year)) {
          string.push(item.year);
        }
        break;
      case "chapter":
        if(isValid(item.title)) {
          string.push(`"${item.title}"`);
        }

        if(isValid(item.author) && isValid(item.book)) {
          string.push(<>in {item.author}, <em>{item.book}</em></>);
        }
        else if(isValid(item.author)) {
          string.push("in " + item.author);
        }
        else if(isValid(item.book)) {
          string.push(<>in <em>{item.book}</em></>);
        }

        if (isValid(item.firstPage) && isValid(item.lastPage)) {
          string.push(`pp. ${item.firstPage}-${item.lastPage}`);
        } 
        else if (isValid(item.firstPage)) {
          string.push(`pp. ${item.firstPage}`);
        } 
        else if (isValid(item.lastPage)) {
          string.push(`pp. ${item.lastPage}`);
        }

        if(isValid(item.publisher)) {
          string.push(item.publisher);
        }

        if(isValid(item.place)) {
          string.push(item.place);
        }

        if(isValid(item.year)) {
          string.push(item.year);
        }
        break;
      case "article":
        if (isValid(item.title)) {
          string.push(`"${item.title}"`);
        }
        if (isValid(item.journal)) {
          string.push(<>in <em>{item.journal}</em></>);
        }
        if (isValid(item.issue)) {
          string.push(item.issue);
        }

        if (isValid(item.firstPage) && isValid(item.lastPage)) {
          string.push(`pp. ${item.firstPage}-${item.lastPage}`);
        } else if (isValid(item.firstPage)) {
          string.push(`pp. ${item.firstPage}`);
        } else if (isValid(item.lastPage)) {
          string.push(`pp. ${item.lastPage}`);
        }

        if (isValid(item.publisher)) {
          string.push(item.publisher);
        }
        if (isValid(item.place)) {
          string.push(item.place);
        }
        if (isValid(item.year)) {
          string.push(item.year);
        }
        break;
    }

    return string;
  };

  const renderString = (item) => {
    const string = formatPublication(item);
    return string.map((element, index) => (
      <Fragment key={index}>
        {index > 0 && ", "}
        {element}
      </Fragment>
    ));
  };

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

            case "publications": {
              if (section.data.length === 0) return null;
              
              let publications = {"books": [], "chapters": [], "articles": []};
              
              section.data.forEach((item) => {
                switch(item.format) {
                  case "book":
                    publications.books.push(item);
                    break;
                  case "chapter":
                    publications.chapters.push(item);
                    break;
                  case "article":
                    publications.articles.push(item);
                    break;
                }
              })

              return (
                <div className="preview-section" key={section.id}>
                  <h2>{section.title}</h2>

                  {publications.books.length > 0 && (
                    <>
                      <h3>{localisation[loc]["books"]}</h3>
                      {publications.books.map((item) => {
                        return (
                          <div key={item.id} className="publication-entry">
                            <span>
                              {renderString(item)}
                            </span>
                          </div>
                        );
                      })}
                    </>
                  )}

                  {publications.chapters.length > 0 && (
                    <>
                      <h3>{localisation[loc]["chapters"]}</h3>
                      {publications.chapters.map((item) => {
                        return (
                          <div key={item.id} className="publication-entry">
                            <span>
                              {renderString(item)}
                            </span>
                          </div>
                        );
                      })}
                    </>
                  )}
                  
                  {publications.articles.length > 0 && (
                    <>
                      <h3>{localisation[loc]["articles"]}</h3>
                      {publications.articles.map((item) => {
                        return (
                          <div key={item.id} className="publication-entry">
                            <span>
                              {renderString(item)}
                            </span>
                          </div>
                        );
                      })}
                    </>
                  )}
                </div>
              );
            }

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
          title="Print your CV"
          className="print-button"
          onClick={handlePrint}
        >
          Print
        </button>
        
        <input 
          type="file"
          accept="application/pdf"
          ref={fileInputRef}
          onChange={handleImport}
          style={{display: "none"}}
        >
        </input>
        <button
          type="button"
          title="Import your CV from PDF"
          className="import-button"
          onClick={() => fileInputRef.current?.click()}
        >
          Import from PDF
        </button>
        
        <button
          type="button"
          title="Export your CV as PDF"
          className="export-button"
          onClick={handleExport}
        >
          Export as PDF
        </button>
      </div>
    </div>
  );
}