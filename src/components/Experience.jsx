function Experience({ experienceInfo, onChange, onSave, onCancel }) {
    return (
        <form className="experience-box" onSubmit={onSave}>
            <h3>Experience</h3>

            <div className="input-group">
                <label htmlFor="company">Company Name</label>
                <input
                    id="company"
                    type="text"
                    name="company"
                    placeholder="Enter company name"
                    value={experienceInfo.company}
                    onChange={onChange}
                />
            </div>

            <div className="input-group">
                <label htmlFor="position">Position Title</label>
                <input
                    id="position"
                    type="text"
                    name="position"
                    placeholder="Enter position title"
                    value={experienceInfo.position}
                    onChange={onChange}
                />
            </div>

            <div className="date-row">
                <div className="input-group">
                    <label htmlFor="expStartDate">Start Date</label>
                    <input
                        id="expStartDate"
                        type="text"
                        name="startDate"
                        placeholder="Enter start date"
                        value={experienceInfo.startDate}
                        onChange={onChange}
                    />
                </div>

                <div className="input-group">
                    <label htmlFor="expEndDate">End Date</label>
                    <input
                        id="expEndDate"
                        type="text"
                        name="endDate"
                        placeholder="Enter end date"
                        value={experienceInfo.endDate}
                        onChange={onChange}
                    />
                </div>
            </div>

            <div className="input-group">
                <label htmlFor="expLocation">
                    Location <span>optional</span>
                </label>
                <input
                    id="expLocation"
                    type="text"
                    name="location"
                    placeholder="Enter location"
                    value={experienceInfo.location}
                    onChange={onChange}
                />
            </div>

            <div className="input-group">
                <label htmlFor="description">Description <span>optional</span></label>
                <textarea
                    id="description"
                    name="description"
                    rows="4"
                    placeholder="Enter description"
                    value={experienceInfo.description}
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

export default Experience;