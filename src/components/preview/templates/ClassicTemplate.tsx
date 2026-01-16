import React from "react";
import { Mail, Phone, Linkedin, Github, Globe, MapPin } from "lucide-react";
import { ResumeData } from "../../../types/resume";
import { resolveFontSize } from "../../../lib/typography";
import { extractProfileUsername, normalizeProfileUrl } from "../../../lib/utils";

interface TemplateProps {
  data: ResumeData;
}

const SectionHeading: React.FC<{ label: string; color: string; baseFont?: number }> = ({ label, color, baseFont = 12 }) => (
  <div className="flex items-center gap-3 uppercase tracking-[0.25rem] font-semibold text-slate-800" style={{ fontSize: `${baseFont * 0.85}px` }}>
    <span>{label}</span>
    <div className="flex-1 h-px" style={{ backgroundColor: color }} />
  </div>
);

const formatDate = (value?: string) => {
  if (!value) return "";
  const date = new Date(`${value}-01`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
};

export const ClassicTemplate: React.FC<TemplateProps> = ({ data }) => {
  const {
    personalInfo,
    summary,
    experience,
    education,
    projects,
    skills,
    customSections,
    sections,
    colors,
    fontSize,
    fontFamily
  } = data;

  const baseFontSize = resolveFontSize(fontSize);
  const defaultColors = { primary: '#374151', secondary: '#6b7280', background: '#ffffff' };
  const headingColor = colors?.primary || defaultColors.primary;
  const accentColor = colors?.secondary || defaultColors.secondary;
  const backgroundColor = colors?.background || defaultColors.background;

  const visibleSections = sections.filter((section) => section.visible).sort((a, b) => a.order - b.order);
  const hasSkills =
    skills && (
      (skills.mode === 'simple' && (skills.simple?.length ?? 0) > 0) ||
      (skills.mode === 'categorized' && (skills.categorized?.some((c) => (c.skills?.length ?? 0) > 0)))
    );

  const renderContactItem = (icon: React.ReactNode, value?: React.ReactNode) => {
    if (!value) return null;
    return (
      <div className="flex items-center gap-1 text-[11px] font-medium tracking-wide">
        <span className="text-slate-700">{icon}</span>
        <span>{value}</span>
      </div>
    );
  };

  const renderSkills = () => {
    if (!skills) return null;

    if (skills.mode === "categorized" && skills.categorized.length > 0) {
      return (
        <div className="grid grid-cols-1 gap-2 text-[11px] leading-relaxed">
          {skills.categorized.map((category) => (
            <div key={category.id} className="flex gap-2">
              <span className="font-semibold min-w-[120px] text-slate-700">{category.name}:</span>
              <span className="flex-1">{category.skills.join(", ")}</span>
            </div>
          ))}
        </div>
      );
    }

    if (skills.simple.length > 0) {
      return <p className="text-[11px]">{skills.simple.join(" • ")}</p>;
    }

    return null;
  };

  const renderBullets = (items: string[]) => (
    <ul className="list-disc ml-5 space-y-1">
      {items.filter((item) => item.trim()).map((item, idx) => (
        <li key={idx} className="text-[11px] leading-normal">
          {item.trim().replace(/^[-•*]\s*/, "")}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className="template-root w-full h-full"
      style={{
        fontFamily: fontFamily || "'Times New Roman', Georgia, serif",
        color: "#111827",
        padding: "0.45in 0.55in 0.3in",
        fontSize: `${baseFontSize}px`,
        backgroundColor: backgroundColor
      }}
    >
      <header className="text-center pb-4 border-b-2" style={{ borderColor: headingColor }}>
        <h1 style={{ color: headingColor, fontSize: `${baseFontSize * 2}px`, fontWeight: 900, letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
          {personalInfo.fullName || "Your Name"}
        </h1>
        {personalInfo.jobTitle ? (
          <p style={{ fontSize: `${baseFontSize * 1.05}px`, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.35rem', color: 'rgb(100 116 139)' }}>
            {personalInfo.jobTitle}
          </p>
        ) : null}

        <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-slate-800" style={{ fontSize: `${baseFontSize}px` }}>
          {renderContactItem(<Mail className="w-3.5 h-3.5" />, personalInfo.email)}
          {renderContactItem(<Phone className="w-3.5 h-3.5" />, personalInfo.phone)}
          {renderContactItem(<MapPin className="w-3.5 h-3.5" />, personalInfo.location)}
          {personalInfo.linkedin &&
            renderContactItem(
              <Linkedin className="w-3.5 h-3.5" />,
              <a
                href={normalizeProfileUrl(personalInfo.linkedin, "linkedin")}
                className="hover:underline"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: `${baseFontSize}px` }}
              >
                {extractProfileUsername(personalInfo.linkedin)}
              </a>
            )}
          {personalInfo.github &&
            renderContactItem(
              <Github className="w-3.5 h-3.5" />,
              <a
                href={normalizeProfileUrl(personalInfo.github, "github")}
                className="hover:underline"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: `${baseFontSize}px` }}
              >
                {extractProfileUsername(personalInfo.github)}
              </a>
            )}
          {personalInfo.website &&
            renderContactItem(
              <Globe className="w-3.5 h-3.5" />,
              <a href={personalInfo.website} className="hover:underline" target="_blank" rel="noopener noreferrer" style={{ fontSize: `${baseFontSize}px` }}>
                Portfolio
              </a>
            )}
        </div>
      </header>

      <div className="mt-5 space-y-5">
        {visibleSections.map((section) => (
          <div key={section.id} className="page-break-inside-avoid">
            {section.id === "summary" && summary && (
              <div className="space-y-2">
                <SectionHeading label="Professional Summary" color={headingColor} baseFont={baseFontSize} />
                <p style={{ fontSize: `${baseFontSize}px`, lineHeight: 1.35, textAlign: 'justify' }}>{summary}</p>
              </div>
            )}

            {section.id === "skills" && hasSkills && (
              <div className="space-y-3">
                <SectionHeading label="Skills" color={headingColor} baseFont={baseFontSize} />
                <div style={{ fontSize: `${baseFontSize}px` }}>{renderSkills()}</div>
              </div>
            )}

            {section.id === "experience" && experience.length > 0 && (
              <div className="space-y-3">
                <SectionHeading label="Professional Experience" color={headingColor} />
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 style={{ fontSize: `${baseFontSize * 1.05}px`, fontWeight: 700, textTransform: 'uppercase' }}>{exp.jobTitle}</h3>
                        <p style={{ fontSize: `${baseFontSize}px`, fontWeight: 600, color: 'rgb(55 65 81)' }}>
                          {exp.company}
                          {exp.location ? `, ${exp.location}` : ""}
                        </p>
                      </div>
                      <div style={{ fontSize: `${baseFontSize}px`, fontWeight: 600, textAlign: 'right', color: accentColor }}>
                        {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate)}
                      </div>
                    </div>
                    {exp.description && <p style={{ fontSize: `${baseFontSize}px`, marginTop: '0.25rem', textAlign: 'justify' }}>{exp.description}</p>}
                    {exp.bulletPoints.some((point) => point.trim()) && (
                      <div style={{ fontSize: `${baseFontSize}px` }}>{renderBullets(exp.bulletPoints)}</div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {section.id === "education" && education.length > 0 && (
              <div className="space-y-3">
                <SectionHeading label="Education" color={headingColor} />
                {education.map((edu) => (
                  <div key={edu.id} className="flex items-start justify-between">
                    <div>
                      <h3 style={{ fontSize: `${baseFontSize * 1.05}px`, fontWeight: 700, textTransform: 'uppercase' }}>{edu.degree}</h3>
                      <p style={{ fontSize: `${baseFontSize}px`, fontWeight: 600, color: 'rgb(55 65 81)' }}>
                        {edu.institution}
                        {edu.location ? `, ${edu.location}` : ""}
                      </p>
                      {edu.honors && <p style={{ fontSize: `${baseFontSize}px`, fontStyle: 'italic' }}>{edu.honors}</p>}
                    </div>
                    <div style={{ fontSize: `${baseFontSize}px`, fontWeight: 600, color: accentColor }}>
                      {edu.graduationYear}
                      {edu.gpa && <span className="block">GPA: {edu.gpa}</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {section.id === "projects" && projects.length > 0 && (
              <div className="space-y-3">
                <SectionHeading label="Projects" color={headingColor} />
                {projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex items-start justify-between">
                      <h3 style={{ fontSize: `${baseFontSize * 1.05}px`, fontWeight: 700, textTransform: 'uppercase' }}>{project.title}</h3>
                      <span style={{ fontSize: `${baseFontSize}px`, fontWeight: 600, color: accentColor }}>
                        {project.startDate ? formatDate(project.startDate) : ""}
                        {project.endDate ? ` - ${formatDate(project.endDate)}` : ""}
                      </span>
                    </div>
                    {project.description && (
                      <p style={{ fontSize: `${baseFontSize}px`, marginTop: '0.25rem', textAlign: 'justify' }}>{project.description}</p>
                    )}
                    {project.technologies.length > 0 && (
                      <p style={{ fontSize: `${baseFontSize}px`, marginTop: '0.25rem' }}>
                        <strong>Stack:</strong> {project.technologies.join(", ")}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {section.id === "custom" && customSections.some((cs) => cs.visible) && (
              <div className="space-y-3">
                {customSections
                  .filter((cs) => cs.visible)
                  .map((custom) => (
                    <div key={custom.id}>
                      <SectionHeading label={custom.title || "Additional"} color={headingColor} baseFont={baseFontSize} />
                      {custom.type === "bullets"
                        ? <div style={{ fontSize: `${baseFontSize}px` }}>{renderBullets(custom.content.split("\n"))}</div>
                        : <p style={{ fontSize: `${baseFontSize}px`, textAlign: 'justify' }}>{custom.content}</p>}
                    </div>
                  ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
