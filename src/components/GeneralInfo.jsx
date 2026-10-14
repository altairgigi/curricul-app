export function GeneralInfo({data, onChange}) {
  return (
      <div className="general-info-form">
        <h2>General Information</h2>

        <div className="form-field">
          <label>First Name</label>
          <input 
            type="text"
            name="firstName"
            value={data.firstName || ''}
            onChange={onChange}
          />

          <label>First Name</label>
          <input 
            type="text"
            name="lastName"
            value={data.lastName || ''}
            onChange={onChange}
          />
        </div>

        <div className="form-field">
          <label>Description</label>
          <textarea
            name="description"
            value={data.description}
            onChange={onChange}
          />
        </div>

        <div className="form-field">
          <label>Email</label>
          <input 
            type="text"
            name="email"
            value={data.email || ''}
            onChange={onChange}
          />
        </div>


        <div className="form-field">
          <label>Phone number</label>
          <input 
            type="text"
            name="phone"
            value={data.phone || ''}
            onChange={onChange}
          />
        </div>
        
        <div className="form-field">
          <label>Address</label>
          <input 
            type="text"
            name="address"
            value={data.address || ''}
            onChange={onChange}
          />
        </div>
        
        <div className="form-field">
          <label>
            City of Residence
          </label>
          <input 
            type="text"
            name="city"
            value={data.city || ''}
            onChange={onChange}
          />
        </div>
      </div>
  );
}