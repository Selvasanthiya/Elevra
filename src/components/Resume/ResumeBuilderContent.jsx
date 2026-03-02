// src/components/Resume/ResumeBuilderContent.jsx

import React, { useState, useRef } from "react";
import { Download } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

// --- TEMPLATE AND FONT DEFINITIONS ---

const templateStyles = {
    classic: { background: "#FFFFFF", color: "#000000", accent: "#4338CA" },
    modern: { background: "#F9FAFB", color: "#111827", accent: "#EF4444" },
    elegant: { background: "#FAFAF9", color: "#374151", accent: "#10B981" },
    minimalist: { background: "#FFFFFF", color: "#374151", accent: "#1F2937" },
    techFocus: { background: "#FFFFFF", color: "#111827", accent: "#0077B5" }, // LinkedIn Blue Accent
};

const fontOptions = {
    Arial: "Arial, sans-serif",
    Times: "Times New Roman, serif",
    Roboto: "Roboto, sans-serif",
    'Open Sans': "'Open Sans', sans-serif",
    Montserrat: "'Montserrat', sans-serif",
    Lato: "'Lato', sans-serif",
};

// --- MAIN COMPONENT ---

const ResumeBuilderContent = () => {
    const [resumeData, setResumeData] = useState({
        personalInfo: {
            name: "Jane Doe",
            email: "jane.doe@example.com",
            phone: "+91 98765 43210",
            address: "Coimbatore, India",
            linkedin: "linkedin.com/in/janedoe",
            github: "github.com/janedoe",
        },
        areaOfInterest: "Seeking a challenging role in Full-Stack Development utilizing modern web technologies and agile methodologies.",
        education: [{ degree: "M.Tech in AI", institution: "IIT Madras", year: "2020", grade: "9.2 CGPA" }],
        projects: [{ title: "E-commerce Platform", description: "Developed a full-stack e-commerce site using React, Node.js, and MongoDB." }],
        internships: [{ title: "Software Intern", organization: "Tech Solutions Inc.", duration: "6 Months", description: "Contributed to backend API development and testing." }],
        achievements: ["Awarded 'Top Developer' for Q4 2023.", "Secured 1st place in National Hackathon."],
        extracurricular: ["Volunteer at Code-for-Change Foundation.", "Organized college technical symposium."],
    });

    const [template, setTemplate] = useState("minimalist");
    const [fontStyle, setFontStyle] = useState("Open Sans"); // Stores the font name (e.g., "Open Sans")
    const pdfRef = useRef();

    const handleInputChange = (section, key, value, index = null) => {
        if (index !== null) {
            const updated = [...resumeData[section]];
            if (typeof updated[index] === "object") updated[index][key] = value;
            else updated[index] = value;
            setResumeData({ ...resumeData, [section]: updated });
        } else {
            setResumeData({
                ...resumeData,
                [section]: { ...resumeData[section], [key]: value },
            });
        }
    };

    const addField = (section) => {
        const newItem =
            section === "education"
                ? { degree: "", institution: "", year: "", grade: "" }
                : section === "projects"
                    ? { title: "", description: "" }
                    : section === "internships"
                        ? { title: "", organization: "", duration: "", description: "" }
                        : "";
        setResumeData({ ...resumeData, [section]: [...resumeData[section], newItem] });
    };

    const addListItem = (section) => {
        setResumeData({ ...resumeData, [section]: [...resumeData[section], ""] });
    };

    const downloadPDF = async () => {
        const element = pdfRef.current;
        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "mm", "a4");
        const width = pdf.internal.pageSize.getWidth();
        const height = (canvas.height * width) / canvas.width;
        pdf.addImage(imgData, "PNG", 0, 0, width, height);
        pdf.save(`${resumeData.personalInfo.name || "resume"}.pdf`);
    };

    const TemplateDisplay = ({ data }) => {
        const style = templateStyles[template];
        const isColumnLayout = template === 'minimalist' || template === 'techFocus';
        // ⭐️ CORRECTED FONT LOOKUP: Use the fontStyle name to get the CSS string
        const currentFontFamily = fontOptions[fontStyle]; 

        // Conditional rendering for Minimalist/Tech-Focus template layout
        if (isColumnLayout) {
            return (
                <div
                    ref={pdfRef}
                    style={{
                        ...style,
                        // ⭐️ APPLYING THE CORRECT FONT CSS STRING
                        fontFamily: currentFontFamily, 
                        display: 'flex',
                        height: '1120px', // A4 height approximation
                        border: '1px solid #ccc',
                        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                    }}
                >
                    {/* LEFT COLUMN (Sidebar) */}
                    <div style={{ width: '30%', padding: '1.5rem', background: template === 'minimalist' ? '#F3F4F6' : style.accent, color: template === 'minimalist' ? style.color : '#FFFFFF' }}>
                        <h3 style={{ borderBottom: `2px solid ${template === 'minimalist' ? style.accent : '#FFFFFF'}`, paddingBottom: '0.5rem', marginBottom: '1rem', fontSize: '1.1rem' }}>Contact</h3>
                        <div style={{ fontSize: '0.9rem' }}>
                            <p>{data.personalInfo.phone}</p>
                            <p>{data.personalInfo.email}</p>
                            <p>{data.personalInfo.address}</p>
                            <p style={{ marginTop: '0.5rem' }}>**LinkedIn:** {data.personalInfo.linkedin}</p>
                            <p>**GitHub:** {data.personalInfo.github}</p>
                        </div>
                        
                        <h3 style={{ borderBottom: `2px solid ${template === 'minimalist' ? style.accent : '#FFFFFF'}`, paddingBottom: '0.5rem', marginTop: '1.5rem', marginBottom: '1rem', fontSize: '1.1rem' }}>Education</h3>
                        {data.education.map((edu, i) => (
                            <div key={i} style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
                                <p style={{ fontWeight: 'bold', margin: 0 }}>{edu.degree}</p>
                                <p style={{ margin: '0.1rem 0', fontStyle: 'italic' }}>{edu.institution}</p>
                                <p style={{ margin: 0 }}>{edu.year} · {edu.grade}</p>
                            </div>
                        ))}

                        <h3 style={{ borderBottom: `2px solid ${template === 'minimalist' ? style.accent : '#FFFFFF'}`, paddingBottom: '0.5rem', marginTop: '1.5rem', marginBottom: '1rem', fontSize: '1.1rem' }}>Activities</h3>
                        <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.9rem' }}>
                            {data.extracurricular.map((a, i) => (
                                a.trim() && <li key={i}>{a}</li>
                            ))}
                        </ul>

                    </div>
                    
                    {/* RIGHT COLUMN (Content) */}
                    <div style={{ width: '70%', padding: '1.5rem', background: style.background, color: style.color }}>
                        <h1 style={{ fontSize: "2.5rem", color: style.accent, marginBottom: "0.5rem", borderBottom: `3px solid ${style.accent}` }}>
                            {data.personalInfo.name}
                        </h1>

                        <h2 style={{ color: style.accent, fontSize: '1.2rem', marginTop: "1rem" }}>Profile Summary</h2>
                        <p style={{ fontSize: '0.95rem', lineHeight: 1.4 }}>{data.areaOfInterest}</p>

                        <h2 style={{ color: style.accent, fontSize: '1.2rem', marginTop: "1rem" }}>Projects</h2>
                        {data.projects.map((p, i) => (
                            <div key={i} style={{ marginBottom: '1rem' }}>
                                <p style={{ fontWeight: 'bold', margin: '0.3rem 0', color: style.accent }}>{p.title}</p>
                                <p style={{ margin: 0, fontSize: '0.95rem' }}>{p.description}</p>
                            </div>
                        ))}

                        <h2 style={{ color: style.accent, fontSize: '1.2rem', marginTop: "1rem" }}>Internships / Experience</h2>
                        {data.internships.map((intern, i) => (
                            <div key={i} style={{ marginBottom: '1rem' }}>
                                <p style={{ fontWeight: 'bold', margin: '0.3rem 0', color: style.accent }}>{intern.title} <span style={{ fontWeight: 'normal' }}>@ {intern.organization}</span></p>
                                <p style={{ margin: 0, fontStyle: 'italic', fontSize: '0.85rem' }}>{intern.duration}</p>
                                <p style={{ margin: '0.3rem 0', fontSize: '0.95rem' }}>{intern.description}</p>
                            </div>
                        ))}

                        <h2 style={{ color: style.accent, fontSize: '1.2rem', marginTop: "1rem" }}>Key Achievements</h2>
                        <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.95rem' }}>
                            {data.achievements.map((a, i) => (
                                a.trim() && <li key={i}>{a}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            );
        }

        // Default Template Rendering (Classic, Modern, Elegant)
        return (
            <div
                ref={pdfRef}
                style={{
                    ...style,
                    // ⭐️ APPLYING THE CORRECT FONT CSS STRING
                    fontFamily: currentFontFamily,
                    padding: "1.5rem",
                    borderRadius: "10px",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                    border: `1px solid ${style.accent}`,
                }}
            >
                <h1 style={{ fontSize: "2rem", color: style.accent, marginBottom: "0.2rem" }}>
                    {data.personalInfo.name}
                </h1>
                <p style={{ borderBottom: `2px solid ${style.accent}`, paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                    {data.personalInfo.email} | {data.personalInfo.phone} | {data.personalInfo.address}
                    <br/>
                    **LinkedIn:** {data.personalInfo.linkedin} | **GitHub:** {data.personalInfo.github}
                </p>

                <h2 style={{ marginTop: "1rem", color: style.accent }}>Area of Interest</h2>
                <p>{data.areaOfInterest}</p>

                <h2 style={{ marginTop: "1rem", color: style.accent }}>Education</h2>
                {data.education.map((edu, i) => (
                    <p key={i}>
                        **{edu.degree}** | {edu.institution} ({edu.year}) – *{edu.grade}*
                    </p>
                ))}

                <h2 style={{ marginTop: "1rem", color: style.accent }}>Projects</h2>
                {data.projects.map((p, i) => (
                    <p key={i}>
                        **{p.title}**: {p.description}
                    </p>
                ))}

                <h2 style={{ marginTop: "1rem", color: style.accent }}>Internships</h2>
                {data.internships.map((intern, i) => (
                    <p key={i}>
                        **{intern.title}** at {intern.organization} ({intern.duration}) – {intern.description}
                    </p>
                ))}

                <h2 style={{ marginTop: "1rem", color: style.accent }}>Achievements</h2>
                <ul>
                    {data.achievements.map((a, i) => (
                        a.trim() && <li key={i}>{a}</li>
                    ))}
                </ul>

                <h2 style={{ marginTop: "1rem", color: style.accent }}>Extra-Curricular Activities</h2>
                <ul>
                    {data.extracurricular.map((a, i) => (
                        a.trim() && <li key={i}>{a}</li>
                    ))}
                </ul>
            </div>
        );
    };

    return (
        <div
            style={{
                display: "flex",
                height: "100vh",
                // Use the selected font style for the builder interface itself
                fontFamily: fontOptions[fontStyle], 
                background: "#f8fafc",
            }}
        >
            {/* LEFT PANEL */}
            <div
                style={{
                    width: "45%",
                    overflowY: "auto",
                    padding: "1.5rem",
                    borderRight: "2px solid #e5e7eb",
                }}
            >
                <h2 style={{ color: "#4338CA" }}>Edit Your Resume</h2>

                <h3 style={{ marginTop: "1rem", color: "#1e3a8a" }}>Personal Information</h3>
                {Object.keys(resumeData.personalInfo).map((key) => (
                    <input
                        key={key}
                        placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                        value={resumeData.personalInfo[key]}
                        onChange={(e) => handleInputChange("personalInfo", key, e.target.value)}
                        style={{
                            display: "block",
                            width: "100%",
                            marginBottom: "0.5rem",
                            padding: "0.5rem",
                            border: "1px solid #d1d5db",
                            borderRadius: "6px",
                        }}
                    />
                ))}

                <h3 style={{ marginTop: "1rem", color: "#1e3a8a" }}>Area of Interest / Summary</h3>
                <textarea
                    value={resumeData.areaOfInterest}
                    onChange={(e) => setResumeData({ ...resumeData, areaOfInterest: e.target.value })}
                    style={{
                        width: "100%",
                        height: "60px",
                        marginBottom: "1rem",
                        padding: "0.5rem",
                        border: "1px solid #d1d5db",
                        borderRadius: "6px",
                    }}
                />

                {/* Education */}
                <h3 style={{ marginTop: "1rem", color: "#1e3a8a" }}>Education</h3>
                {resumeData.education.map((edu, i) => (
                    <div key={i} style={{ marginBottom: "0.5rem", border: "1px solid #e5e7eb", padding: '10px', borderRadius: '4px' }}>
                        <input
                            placeholder="Degree"
                            value={edu.degree}
                            onChange={(e) => handleInputChange("education", "degree", e.target.value, i)}
                            style={{
                                width: "100%",
                                marginBottom: "0.3rem",
                                padding: "0.5rem",
                                border: "1px solid #d1d5db",
                                borderRadius: "6px",
                            }}
                        />
                        <input
                            placeholder="Institution"
                            value={edu.institution}
                            onChange={(e) => handleInputChange("education", "institution", e.target.value, i)}
                            style={{
                                width: "100%",
                                marginBottom: "0.3rem",
                                padding: "0.5rem",
                                border: "1px solid #d1d5db",
                                borderRadius: "6px",
                            }}
                        />
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <input
                              placeholder="Year"
                              value={edu.year}
                              onChange={(e) => handleInputChange("education", "year", e.target.value, i)}
                              style={{
                                  width: "50%",
                                  marginBottom: "0.3rem",
                                  padding: "0.5rem",
                                  border: "1px solid #d1d5db",
                                  borderRadius: "6px",
                              }}
                          />
                          <input
                              placeholder="Grade/CGPA"
                              value={edu.grade}
                              onChange={(e) => handleInputChange("education", "grade", e.target.value, i)}
                              style={{
                                  width: "50%",
                                  marginBottom: "0.3rem",
                                  padding: "0.5rem",
                                  border: "1px solid #d1d5db",
                                  borderRadius: "6px",
                              }}
                          />
                        </div>
                    </div>
                ))}
                <button
                    onClick={() => addField("education")}
                    style={{
                        background: "#6366f1",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        padding: "0.4rem 0.8rem",
                        marginBottom: "1rem",
                        cursor: "pointer",
                    }}
                >
                    + Add Education
                </button>

                {/* Projects */}
                <h3 style={{ color: "#1e3a8a" }}>Projects</h3>
                {resumeData.projects.map((p, i) => (
                    <div key={i} style={{ marginBottom: "0.5rem", border: "1px solid #e5e7eb", padding: '10px', borderRadius: '4px' }}>
                        <input
                            placeholder="Project Title"
                            value={p.title}
                            onChange={(e) => handleInputChange("projects", "title", e.target.value, i)}
                            style={{
                                width: "100%",
                                marginBottom: "0.3rem",
                                padding: "0.5rem",
                                border: "1px solid #d1d5db",
                                borderRadius: "6px",
                            }}
                        />
                        <textarea
                            placeholder="Description (Use bullet points for clarity)"
                            value={p.description}
                            onChange={(e) => handleInputChange("projects", "description", e.target.value, i)}
                            style={{
                                width: "100%",
                                height: "60px",
                                marginBottom: "0.5rem",
                                padding: "0.5rem",
                                border: "1px solid #d1d5db",
                                borderRadius: "6px",
                            }}
                        />
                    </div>
                ))}
                <button
                    onClick={() => addField("projects")}
                    style={{
                        background: "#6366f1",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        padding: "0.4rem 0.8rem",
                        marginBottom: "1rem",
                        cursor: "pointer",
                    }}
                >
                    + Add Project
                </button>

                {/* Internships */}
                <h3 style={{ color: "#1e3a8a" }}>Internships</h3>
                {resumeData.internships.map((intern, i) => (
                    <div key={i} style={{ marginBottom: "0.5rem", border: "1px solid #e5e7eb", padding: '10px', borderRadius: '4px' }}>
                        <input
                            placeholder="Title"
                            value={intern.title}
                            onChange={(e) => handleInputChange("internships", "title", e.target.value, i)}
                            style={{
                                width: "100%",
                                marginBottom: "0.3rem",
                                padding: "0.5rem",
                                border: "1px solid #d1d5db",
                                borderRadius: "6px",
                            }}
                        />
                        <input
                            placeholder="Organization"
                            value={intern.organization}
                            onChange={(e) => handleInputChange("internships", "organization", e.target.value, i)}
                            style={{
                                width: "100%",
                                marginBottom: "0.3rem",
                                padding: "0.5rem",
                                border: "1px solid #d1d5db",
                                borderRadius: "6px",
                            }}
                        />
                        <input
                            placeholder="Duration"
                            value={intern.duration}
                            onChange={(e) => handleInputChange("internships", "duration", e.target.value, i)}
                            style={{
                                width: "100%",
                                marginBottom: "0.3rem",
                                padding: "0.5rem",
                                border: "1px solid #d1d5db",
                                borderRadius: "6px",
                            }}
                        />
                        <textarea
                            placeholder="Description (Achievements and Responsibilities)"
                            value={intern.description}
                            onChange={(e) => handleInputChange("internships", "description", e.target.value, i)}
                            style={{
                                width: "100%",
                                height: "60px",
                                marginBottom: "0.5rem",
                                padding: "0.5rem",
                                border: "1px solid #d1d5db",
                                borderRadius: "6px",
                            }}
                        />
                    </div>
                ))}
                <button
                    onClick={() => addField("internships")}
                    style={{
                        background: "#6366f1",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        padding: "0.4rem 0.8rem",
                        marginBottom: "1rem",
                        cursor: "pointer",
                    }}
                >
                    + Add Internship
                </button>

                {/* Achievements */}
                <h3 style={{ color: "#1e3a8a" }}>Achievements/Skills</h3>
                {resumeData.achievements.map((ach, i) => (
                    <input
                        key={i}
                        placeholder="Achievement / Skill (e.g., Python, AWS)"
                        value={ach}
                        onChange={(e) => handleInputChange("achievements", null, e.target.value, i)}
                        style={{
                            width: "100%",
                            marginBottom: "0.5rem",
                            padding: "0.5rem",
                            border: "1px solid #d1d5db",
                            borderRadius: "6px",
                        }}
                    />
                ))}
                <button
                    onClick={() => addListItem("achievements")}
                    style={{
                        background: "#6366f1",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        padding: "0.4rem 0.8rem",
                        marginBottom: "1rem",
                        cursor: "pointer",
                    }}
                >
                    + Add Achievement/Skill
                </button>

                {/* Extra-Curricular Activities */}
                <h3 style={{ color: "#1e3a8a" }}>Extra-Curricular Activities</h3>
                {resumeData.extracurricular.map((ex, i) => (
                    <input
                        key={i}
                        placeholder="Activity"
                        value={ex}
                        onChange={(e) => handleInputChange("extracurricular", null, e.target.value, i)}
                        style={{
                            width: "100%",
                            marginBottom: "0.5rem",
                            padding: "0.5rem",
                            border: "1px solid #d1d5db",
                            borderRadius: "6px",
                        }}
                    />
                ))}
                <button
                    onClick={() => addListItem("extracurricular")}
                    style={{
                        background: "#6366f1",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        padding: "0.4rem 0.8rem",
                        marginBottom: "1rem",
                        cursor: "pointer",
                    }}
                >
                    + Add Activity
                </button>

                <div style={{ marginTop: "1rem" }}>
                    <button
                        onClick={downloadPDF}
                        style={{
                            background: "#4338CA",
                            color: "white",
                            padding: "0.6rem 1.2rem",
                            borderRadius: "6px",
                            border: "none",
                            cursor: "pointer",
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                        }}
                    >
                        <Download size={20} /> Download as PDF
                    </button>
                </div>
            </div>

            {/* RIGHT PANEL */}
            <div style={{ width: "55%", overflowY: "auto", padding: "1rem" }}>
                <h3 style={{ color: "#4338CA", marginBottom: "1rem" }}>Live Preview</h3>

                <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
                    {/* Template Selector */}
                    <select 
                      value={template} 
                      onChange={(e) => setTemplate(e.target.value)}
                      style={{ padding: '0.5rem', borderRadius: '6px' }}
                    >
                        {Object.keys(templateStyles).map((t) => (
                            <option key={t} value={t}>
                                {t.charAt(0).toUpperCase() + t.slice(1)} Template
                            </option>
                        ))}
                    </select>
                    {/* Font Selector */}
                    <select 
                      value={fontStyle} 
                      onChange={(e) => setFontStyle(e.target.value)}
                      style={{ padding: '0.5rem', borderRadius: '6px' }}
                    >
                        {/* Use the font name as the key for display */}
                        {Object.keys(fontOptions).map((name) => ( 
                            <option key={name} value={name}>
                                {name}
                            </option>
                        ))}
                    </select>
                </div>

                <TemplateDisplay data={resumeData} />
            </div>
        </div>
    );
};

export default ResumeBuilderContent;