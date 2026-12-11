function PersonalDetails({ personalInfo, onChange }) {
    return (
        <div className="personal-box">
            <h3>Personal Details</h3>

            <div className="input-group">
                <label htmlFor="name">Full name</label>
                <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={personalInfo.name}
                    onChange={onChange}
                />
            </div>

            <div className="input-group">
                <label htmlFor="email">
                    Email <span>recommended</span>
                </label>
                <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={personalInfo.email}
                    onChange={onChange}
                />
            </div>

            <div className="input-group">
                <label htmlFor="phone">
                    Phone number <span>recommended</span>
                </label>
                <input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={personalInfo.phone}
                    onChange={onChange}
                />
            </div>

            <div className="input-group">
                <label htmlFor="address">
                    Address <span>optional</span>
                </label>
                <input
                    id="address"
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={personalInfo.address}
                    onChange={onChange}
                />
            </div>
        </div>
    );
}

export default PersonalDetails;