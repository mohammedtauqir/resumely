import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { extractProfileUsername, normalizeProfileUrl } from '../../../lib/utils';
import { resolveFontSize } from '../../../lib/typography';

interface TemplateProps {
  data: ResumeData;
}

export const VibrantGradientTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experience, education, projects, skills, customSections, sections, colors, fontSize, fontFamily } = data;
  const baseFontSize = resolveFontSize(fontSize);

  const visibleSections = sections.filter((section) => section.visible).sort((a, b) => a.order - b.order);
  const hasSkills =
    skills && (
      (skills.mode === 'simple' && (skills.simple?.length ?? 0) > 0) ||
      (skills.mode === 'categorized' && (skills.categorized?.some((c) => (c.skills?.length ?? 0) > 0)))
    );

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

  const cardBase = 'rounded-xl shadow-md border border-black/5 px-5 py-4 space-y-2 page-break-inside-avoid';

  return (
    <div
      className="w-full h-full leading-relaxed template-root"
      style={{ color: colors.text, fontFamily: fontFamily || 'Nunito, Inter, sans-serif', fontSize: `${baseFontSize}px` }}
    >
      <header className="mb-5 rounded-2xl p-6 text-white" style={{ background: `linear-gradient(120deg, ${colors.primary}, ${colors.accent})` }}>
        <h1 className="text-3xl font-semibold">{personalInfo.fullName || 'Your Name'}</h1>
        {personalInfo.jobTitle ? (
          <p className="text-lg opacity-90">{personalInfo.jobTitle}</p>
        ) : null}
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-3 opacity-80">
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
              {personalInfo.website}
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
      </header>

      <div className="space-y-4">
        {visibleSections.some((section) => section.id === 'summary') && summary && (
          <section className={`${cardBase}`} style={{ backgroundColor: colors.background }}>
            <h3 className="text-xs font-semibold tracking-[0.3em]" style={{ color: colors.primary }}>
              PROFILE
            </h3>
            <p className="text-justify">{summary}</p>
          </section>
        )}

        {visibleSections.some((section) => section.id === 'experience') && experience.length > 0 && (
          <section className={`${cardBase}`} style={{ backgroundColor: colors.background }}>
            <h3 className="text-xs font-semibold tracking-[0.3em]" style={{ color: colors.primary }}>
              EXPERIENCE
            </h3>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-center justify-between text-xs">
                    <p className="font-semibold">{exp.jobTitle}</p>
                    <span style={{ color: colors.secondary }}>
                      {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <p className="text-xs" style={{ color: colors.secondary }}>
                    {exp.company}
                    {exp.location && ` • ${exp.location}`}
                  </p>
                  {exp.description && <p className="text-xs mt-1">{exp.description}</p>}
                  {exp.bulletPoints.filter((point) => point.trim()).length > 0 && (
                    <ul className="mt-1 space-y-1 list-disc ml-5">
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
          <section className={`${cardBase}`} style={{ backgroundColor: colors.background }}>
            <h3 className="text-xs font-semibold tracking-[0.3em]" style={{ color: colors.primary }}>
              PROJECT HIGHLIGHTS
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
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-full text-[10px]"
                          style={{ backgroundColor: colors.primary + '15', color: colors.primary }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {visibleSections.some((section) => section.id === 'education') && education.length > 0 && (
            <section className={`${cardBase}`} style={{ backgroundColor: colors.background }}>
              <h3 className="text-xs font-semibold tracking-[0.3em]" style={{ color: colors.primary }}>
                EDUCATION
              </h3>
              <div className="space-y-2.5">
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

          {visibleSections.some((section) => section.id === 'skills') && hasSkills && (
            <section className={`${cardBase}`} style={{ backgroundColor: colors.background }}>
              <h3 className="text-xs font-semibold tracking-[0.3em]" style={{ color: colors.primary }}>
                TOOLKIT
              </h3>
              {skills.mode === 'simple' ? (
                <div className="flex flex-wrap gap-1.5">
                  {skills.simple.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-full text-[10px]"
                      style={{ backgroundColor: colors.secondary + '25', color: colors.text }}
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
        </div>

        {customSections.filter((section) => section.visible).length > 0 && (
          <section className={`${cardBase}`} style={{ backgroundColor: colors.background }}>
            <h3 className="text-xs font-semibold tracking-[0.3em]" style={{ color: colors.primary }}>
              ADDITIONAL HIGHLIGHTS
            </h3>
            <div className="space-y-3">
              {customSections
                .filter((section) => section.visible)
                .sort((a, b) => a.order - b.order)
                .map((section) => (
                  <div key={section.id}>
                    <p className="font-semibold mb-1" style={{ color: colors.secondary }}>
                      {section.title}
                    </p>
                    {section.type === 'bullets' ? (
                      <ul className="list-disc ml-5 space-y-1">
                        {formatBulletPoints(section.content).map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>{section.content}</p>
                    )}
                  </div>
                ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
