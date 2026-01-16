import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { resolveFontSize } from '../../../lib/typography';
import { extractProfileUsername, normalizeProfileUrl } from '../../../lib/utils';

interface TemplateProps {
  data: ResumeData;
}

export const MinimalCompactTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experience, education, projects, skills, customSections, sections, colors, fontSize, fontFamily } = data;
  const baseFontSize = resolveFontSize(fontSize);

  const visibleSections = sections.filter((section) => section.visible).sort((a, b) => a.order - b.order);
  const hasSkills =
    skills && (
      (skills.mode === 'simple' && (skills.simple?.length ?? 0) > 0) ||
      (skills.mode === 'categorized' && (skills.categorized?.some((c) => (c.skills?.length ?? 0) > 0)))
    );

  const leftCustomSections = customSections
    .filter((section) => section.visible && section.placement === 'left')
    .sort((a, b) => a.order - b.order);
  const rightCustomSections = customSections
    .filter((section) => section.visible && section.placement !== 'left')
    .sort((a, b) => a.order - b.order);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(`${dateStr}-01`);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatBulletPoints = (content: string) =>
    content
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => line.replace(/^[•\-*]\s*/, ''));

  return (
    <div
      className="w-full h-full leading-relaxed template-root"
      style={{
        color: colors.text,
        fontFamily: fontFamily || 'Helvetica Neue, Inter, sans-serif',
        fontSize: `${baseFontSize}px`,
        paddingTop: '0.4in'
      }}
    >
      <header className="pb-4 mb-4 border-b" style={{ borderColor: colors.secondary }}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold" style={{ color: colors.primary }}>
              {personalInfo.fullName || 'Your Name'}
            </h1>
            {personalInfo.jobTitle ? (
              <p className="text-base" style={{ color: colors.secondary }}>
                {personalInfo.jobTitle}
              </p>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs">
            {personalInfo.email && (
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" />
                {personalInfo.email}
              </span>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" />
                {personalInfo.phone}
              </span>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {personalInfo.location}
              </span>
            )}
            {personalInfo.website && (
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5" />
                <a href={normalizeProfileUrl(personalInfo.website)} target="_blank" rel="noopener noreferrer" className="hover:underline">{extractProfileUsername(personalInfo.website)}</a>
              </span>
            )}
            {personalInfo.linkedin && (
              <span className="flex items-center gap-1">
                <Linkedin className="w-3.5 h-3.5" />
                <a href={normalizeProfileUrl(personalInfo.linkedin, 'linkedin')} target="_blank" rel="noopener noreferrer" className="hover:underline">{extractProfileUsername(personalInfo.linkedin)}</a>
              </span>
            )}
            {personalInfo.github && (
              <span className="flex items-center gap-1">
                <Github className="w-3.5 h-3.5" />
                <a href={normalizeProfileUrl(personalInfo.github, 'github')} target="_blank" rel="noopener noreferrer" className="hover:underline">{extractProfileUsername(personalInfo.github)}</a>
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-[1.05fr_1.35fr]">
        <div className="space-y-6">
          {visibleSections.some((section) => section.id === 'summary') && summary && (
            <section>
              <h3 className="text-xs font-semibold tracking-[0.2em] mb-2" style={{ color: colors.primary }}>
                SUMMARY
              </h3>
              <p className="text-justify">{summary}</p>
            </section>
          )}

          {visibleSections.some((section) => section.id === 'skills') && hasSkills && (
            <section>
              <h3 className="text-xs font-semibold tracking-[0.2em] mb-2" style={{ color: colors.primary }}>
                SKILLS
              </h3>
              {skills.mode === 'simple' ? (
                <div className="flex flex-wrap gap-1.5">
                  {skills.simple.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-full text-[10px]"
                      style={{ backgroundColor: colors.accent + '22', color: colors.primary }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="space-y-1.5">
                  {skills.categorized.map((category) => (
                    <div key={category.id}>
                      <p className="font-semibold" style={{ color: colors.secondary }}>
                        {category.name}
                      </p>
                      <p>{category.skills.join(', ')}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {visibleSections.some((section) => section.id === 'education') && education.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold tracking-[0.2em] mb-2" style={{ color: colors.primary }}>
                EDUCATION
              </h3>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <p className="font-semibold">{edu.degree}</p>
                    <p className="text-xs" style={{ color: colors.secondary }}>
                      {edu.institution}
                    </p>
                    <p className="text-xs">{edu.graduationYear}</p>
                    {edu.gpa && <p className="text-xs">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {leftCustomSections.map((custom) => (
            <section key={custom.id}>
              <h3 className="text-xs font-semibold tracking-[0.2em] mb-2" style={{ color: colors.primary }}>
                {custom.title.toUpperCase()}
              </h3>
              {custom.type === 'bullets' ? (
                <ul className="list-disc ml-4 space-y-1">
                  {formatBulletPoints(custom.content).map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{custom.content}</p>
              )}
            </section>
          ))}
        </div>

        <div className="space-y-6">
          {visibleSections.some((section) => section.id === 'experience') && experience.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold tracking-[0.2em] mb-2" style={{ color: colors.primary }}>
                EXPERIENCE
              </h3>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id} className="page-break-inside-avoid">
                    <div className="flex items-center justify-between text-xs">
                      <p className="font-semibold">{exp.jobTitle}</p>
                      <p style={{ color: colors.secondary }}>
                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </p>
                    </div>
                    <p className="text-xs" style={{ color: colors.secondary }}>
                      {exp.company}
                      {exp.location && ` • ${exp.location}`}
                    </p>
                    {exp.description && <p className="text-xs mt-1">{exp.description}</p>}
                    {exp.bulletPoints.filter((point) => point.trim()).length > 0 && (
                      <ul className="list-disc ml-4 mt-1 space-y-1">
                        {exp.bulletPoints
                          .filter((point) => point.trim())
                          .map((point, idx) => (
                            <li key={idx} className="text-xs">
                              {point}
                            </li>
                          ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {visibleSections.some((section) => section.id === 'projects') && projects.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold tracking-[0.2em] mb-2" style={{ color: colors.primary }}>
                PROJECTS
              </h3>
              <div className="space-y-3">
                {projects.map((project) => (
                  <div key={project.id}>
                    <div className="flex items-center justify-between text-xs">
                      <p className="font-semibold">{project.title}</p>
                      {(project.startDate || project.endDate) && (
                        <span style={{ color: colors.secondary }}>
                          {formatDate(project.startDate || '')}
                          {project.endDate && ` - ${formatDate(project.endDate)}`}
                        </span>
                      )}
                    </div>
                    <p className="text-xs mt-1">{project.description}</p>
                    {project.technologies.length > 0 && (
                      <p className="text-[11px] mt-1">
                        <strong>Stack:</strong> {project.technologies.join(', ')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {rightCustomSections.map((custom) => (
            <section key={custom.id}>
              <h3 className="text-xs font-semibold tracking-[0.2em] mb-2" style={{ color: colors.primary }}>
                {custom.title.toUpperCase()}
              </h3>
              {custom.type === 'bullets' ? (
                <ul className="list-disc ml-4 space-y-1">
                  {formatBulletPoints(custom.content).map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{custom.content}</p>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
