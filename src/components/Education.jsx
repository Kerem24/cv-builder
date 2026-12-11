function Education({ educationInfo, onChange, onSave, onCancel }) {
    return (
        <form className="education-box" onSubmit={onSave}>
            <h3>Education</h3>

            <div className="input-group">
                <label htmlFor="school">School</label>
                <input
                    id="school"
                    type="text"
                    name="school"
                    placeholder="Enter school / university"
                    value={educationInfo.school}
                    onChange={onChange}
                />
            </div>

            <div className="input-group">
                <label htmlFor="degree">Degree</label>
                <input
                    id="degree"
                    type="text"
                    name="degree"
                    placeholder="Enter degree / field of study"
                    value={educationInfo.degree}
                    onChange={onChange}
                />
            </div>

            <div className="date-row">
                <div className="input-group">
                    <label htmlFor="startDate">Start Date</label>
                    <input
                        id="startDate"
                        type="text"
                        name="startDate"
                        placeholder="Enter start date"
                        value={educationInfo.startDate}
                        onChange={onChange}
                    />
                </div>

                <div className="input-group">
                    <label htmlFor="endDate">End Date</label>
                    <input
                        id="endDate"
                        type="text"
                        name="endDate"
                        placeholder="Enter end date"
                        value={educationInfo.endDate}
                        onChange={onChange}
                    />
                </div>
            </div>

            <div className="input-group">
                <label htmlFor="location">
                    Location <span>optional</span>
                </label>
                <input
                    id="location"
                    type="text"
                    name="location"
                    placeholder="Enter location"
                    value={educationInfo.location}
                    onChange={onChange}
                />
            </div>

            <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={onCancel}>
                    Cancel
                </button>
                <button type="submit" className="btn-save">
                    Save
                </button>
            </div>
        </form>
    );
}

export default Education;