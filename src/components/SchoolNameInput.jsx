import { useState, useEffect } from 'react'

export default function SchoolNameInput({item, onChange}) {
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!item.school || item.school.trim().length < 3 ) {
      return;
    }

    const controller = new AbortController();

    const fetchSuggestions = async () => {
      try {
        const response = await fetch(
          `http://universities.hipolabs.com/search?name=${encodeURIComponent(item.school)}`,
          {signal: controller.signal}
        )

        const data = await response.json();
        setSuggestions(data.slice(0, 10));
      }
      catch (error) {
        if (error.name !== 'AbortError') {
          console.error("Error while fetching:", error);
        }
      }
    }

    fetchSuggestions();

    return () => {
      controller.abort();
    }
  }, [item.school]);

  const handleSelectSuggestions = (schoolName) => {
    onChange(item.id, 'school', schoolName);
    setSuggestions([]);
    setIsOpen(false);
  }

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setIsOpen(false);
    }
  }

  return (
    <div className="form-field dropdown-container">
      <label>School/University Name</label>
      <input
        type="text"
        name="school"
        value={item.school || ''}
        onChange={(e) => {
          onChange(item.id, e.target.name, e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(false)}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          setTimeout(() => setIsOpen(false), 150);
        }}
      />

      {isOpen && suggestions.length > 0 && (
          <ul className='suggestion-list'>
            {suggestions.map((school, index) => {
              return(
                <li 
                  key={index}
                  onMouseDown={() => handleSelectSuggestions(school.name)}
                >
                  {school.name}
                </li>
              )
            })}
          </ul>
      )}
    </div>
  )
}