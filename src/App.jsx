import { useState } from "react";

import PersonalDetails from "./components/PersonalDetails";
import Education from "./components/Education";
import Preview from "./components/Preview";
import Experience from "./components/Experience";

import "./App.css";

function App() {
    const [personalInfo, setPersonalInfo] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
    });

    const [educations, setEducations] = useState([]);

    const [educationDraft, setEducationDraft] = useState({
        school: "",
        degree: "",
        startDate: "",
        endDate: "",
        location: "",
    });

    const handlePersonalChange = (e) => {
        const { name, value } = e.target;
        setPersonalInfo((prev) => ({ ...prev, [name]: value }));
    };

    const handleEducationChange = (e) => {
        const { name, value } = e.target;
        setEducationDraft((prev) => ({ ...prev, [name]: value }));
    };

    const handleSaveEducation = (e) => {
        e.preventDefault();
        if (!educationDraft.school.trim()) return;

        setEducations((prev) => [
            ...prev,
            { ...educationDraft, id: crypto.randomUUID() },
        ]);

        setEducationDraft({
            school: "",
            degree: "",
            startDate: "",
            endDate: "",
            location: "",
        });
    };

    const handleCancelEducation = () => {
        setEducationDraft({
            school: "",
            degree: "",
            startDate: "",
            endDate: "",
            location: "",
        });
    };


    const [experiences, setExperiences] = useState([]);
    const [experienceDraft, setExperienceDraft] = useState({
        company: "",
        position: "",
        startDate: "",
        endDate: "",
        location: "",
        description: "",
    });


    const handleExperienceChange = (e) => {
        const { name, value } = e.target;
        setExperienceDraft((prev) => ({ ...prev, [name]: value }));
    };

    const handleSaveExperience = (e) => {
        e.preventDefault();
        if (!experienceDraft.company.trim()) return;

        setExperiences((prev) => [
            ...prev,
            { ...experienceDraft, id: crypto.randomUUID() },
        ]);

        setExperienceDraft({
            company: "",
            position: "",
            startDate: "",
            endDate: "",
            location: "",
            description: "",
        });
    };

    const handleCancelExperience = () => {
        setExperienceDraft({
            company: "",
            position: "",
            startDate: "",
            endDate: "",
            location: "",
            description: "",
        });
    };
    return (
        <div id="main">
            <div className="forms-container">
                <PersonalDetails
                    personalInfo={personalInfo}
                    onChange={handlePersonalChange}
                />

                <Education
                    educationInfo={educationDraft}
                    onChange={handleEducationChange}
                    onSave={handleSaveEducation}
                    onCancel={handleCancelEducation}
                />

                <Experience
                    experienceInfo={experienceDraft}
                    onChange={handleExperienceChange}
                    onSave={handleSaveExperience}
                    onCancel={handleCancelExperience}
                />
            </div>

            <Preview
                personalInfo={personalInfo}
                educations={educations}
                educationDraft={educationDraft}
                experiences={experiences}
                experienceDraft={experienceDraft}

            />
        </div>
    );
}

export default App;