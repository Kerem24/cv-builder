function Preview({
                     personalInfo,
                     educations,
                     educationDraft,
                     experiences = [],
                     experienceDraft = {},
                 }) {
    const hasEducationDraft =
        educationDraft.school ||
        educationDraft.degree ||
        educationDraft.startDate ||
        educationDraft.endDate ||
        educationDraft.location;

    const hasExperienceDraft =
        experienceDraft.company ||
        experienceDraft.position ||
        experienceDraft.startDate ||
        experienceDraft.endDate ||
        experienceDraft.location ||
        experienceDraft.description;

    return (
        <div className="preview-box">
            <div className="preview-header">
                <h3>{personalInfo.name || "Your Name"}</h3>
                <div className="preview-contact">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>{personalInfo.phone}</span>}
                    {personalInfo.address && <span>{personalInfo.address}</span>}
                </div>
            </div>

            {(educations.length > 0 || hasEducationDraft) && (
                <div className="preview-section">
                    <h4>Education</h4>

                    {educations.map((edu) => (
                        <div key={edu.id} className="preview-item">
                            <div className="preview-item-left">
                                <p className="preview-dates">
                                    {edu.startDate}
                                    {(edu.startDate || edu.endDate) && " – "}
                                    {edu.endDate}
                                </p>
                                {edu.location && (
                                    <p className="preview-location">{edu.location}</p>
                                )}
                            </div>

                            <div className="preview-item-right">
                                <p className="preview-school">{edu.school}</p>
                                {edu.degree && <p className="preview-degree">{edu.degree}</p>}
                            </div>
                        </div>
                    ))}

                    {hasEducationDraft && (
                        <div className="preview-item">
                            <div className="preview-item-left">
                                <p className="preview-dates">
                                    {educationDraft.startDate}
                                    {(educationDraft.startDate || educationDraft.endDate) && " – "}
                                    {educationDraft.endDate}
                                </p>
                                {educationDraft.location && (
                                    <p className="preview-location">{educationDraft.location}</p>
                                )}
                            </div>

                            <div className="preview-item-right">
                                <p className="preview-school">{educationDraft.school}</p>
                                {educationDraft.degree && (
                                    <p className="preview-degree">{educationDraft.degree}</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {(experiences.length > 0 || hasExperienceDraft) && (
                <div className="preview-section">
                    <h4>Experience</h4>

                    {experiences.map((exp) => (
                        <div key={exp.id} className="preview-item">
                            <div className="preview-item-left">
                                <p className="preview-dates">
                                    {exp.startDate}
                                    {(exp.startDate || exp.endDate) && " – "}
                                    {exp.endDate}
                                </p>
                                {exp.location && (
                                    <p className="preview-location">{exp.location}</p>
                                )}
                            </div>

                            <div className="preview-item-right">
                                <p className="preview-company">{exp.company}</p>
                                {exp.position && (
                                    <p className="preview-position">{exp.position}</p>
                                )}
                                {exp.description && (
                                    <p className="preview-description">{exp.description}</p>
                                )}
                            </div>
                        </div>
                    ))}

                    {hasExperienceDraft && (
                        <div className="preview-item">
                            <div className="preview-item-left">
                                <p className="preview-dates">
                                    {experienceDraft.startDate}
                                    {(experienceDraft.startDate || experienceDraft.endDate) && " – "}
                                    {experienceDraft.endDate}
                                </p>
                                {experienceDraft.location && (
                                    <p className="preview-location">{experienceDraft.location}</p>
                                )}
                            </div>

                            <div className="preview-item-right">
                                <p className="preview-company">{experienceDraft.company}</p>
                                {experienceDraft.position && (
                                    <p className="preview-position">{experienceDraft.position}</p>
                                )}
                                {experienceDraft.description && (
                                    <p className="preview-description">{experienceDraft.description}</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default Preview;