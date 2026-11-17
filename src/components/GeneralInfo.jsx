export default function GeneralInfo({id, title, data, onUpdate, onUpdateTitle}) {
  return (
      <div className="general-info-form">
        <h2>
          <input
          type="text"
          name="sectionTitle"
          value={title}
          onChange={(e) => onUpdateTitle(id, e.target.value)}
          />
        </h2>

        <div className="form-field">
          <label>First Name</label>
          <input 
            type="text"
            name="firstName"
            value={data.firstName || ""}
            onChange={(e) => onUpdate(id, e.target.name, e.target.value)}
          />

          <label>Last Name</label>
          <input 
            type="text"
            name="lastName"
            value={data.lastName || ""}
            onChange={(e) => onUpdate(id, e.target.name, e.target.value)}
          />
        </div>

        <div className="form-field">
          <label>Description</label>
          <textarea
            name="description"
            value={data.description || ""}
            onChange={(e) => onUpdate(id, e.target.name, e.target.value)}
          />
        </div>

        <div className="form-field">
          <label>Email</label>
          <input 
            type="text"
            name="email"
            value={data.email || ""}
            onChange={(e) => onUpdate(id, e.target.name, e.target.value)}
          />
        </div>


        <div className="form-field">
          <label>Phone number</label>
          <input 
            type="text"
            name="phone"
            value={data.phone || ""}
            onChange={(e) => onUpdate(id, e.target.name, e.target.value)}
          />
        </div>
        
        <div className="form-field">
          <label>Address</label>
          <input 
            type="text"
            name="address"
            value={data.address || ""}
            onChange={(e) => onUpdate(id, e.target.name, e.target.value)}
          />
        </div>
        
        <div className="form-field">
          <label>
            City of Residence
          </label>
          <input 
            type="text"
            name="city"
            value={data.city || ""}
            onChange={(e) => onUpdate(id, e.target.name, e.target.value)}
          />
        </div>
      </div>
  );
}