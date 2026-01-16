import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin } from 'lucide-react';
import { resolveFontSize } from '../../../lib/typography';

interface TemplateProps {
  data: ResumeData;
}

export const SimplyBlueTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experience, education, projects, skills, customSections, sections, colors, fontSize, fontFamily } = data;
  const baseFontSize = resolveFontSize(fontSize);
  const visibleSections = sections.filter((section) => section.visible).sort((a, b) => a.order - b.order);
  const hasSkills =
    skills && (
      (skills.mode === 'simple' && (skills.simple?.length ?? 0) > 0) ||
      (skills.mode === 'categorized' && (skills.categorized?.some((c) => (c.skills?.length ?? 0) > 0)))
    );

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr + '-01');
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatBulletPoints = (content: string) =>
    content.split('\n').filter((line) => line.trim()).map((line) => line.trim().replace(/^[•\-*]\s*/, ''));

  const pill = (label: string) => (
    <span key={label} className="px-3 py-1 text-[11px] rounded-full" style={{ backgroundColor: colors.primary + '15', color: colors.primary }}>
      {label}
    </span>
  );

  return (
    <div
      className="w-full h-full template-root"
      style={{
        fontFamily: fontFamily || 'Nunito, sans-serif',
        color: colors.text,
        fontSize: `${baseFontSize}px`,
        lineHeight: 1.45
      }}
    >
      <header className="mb-6 p-5 rounded-3xl" style={{ backgroundColor: colors.primary + '10' }}>
        <h1 className="text-3xl font-bold" style={{ color: colors.primary }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {personalInfo.jobTitle ? (
          <p className="text-base font-medium" style={{ color: colors.secondary }}>
            {personalInfo.jobTitle}
          </p>
        ) : null}
        <div className="flex flex-wrap gap-4 text-sm mt-3" style={{ color: colors.secondary }}>
          {personalInfo.email && (
            <span className="inline-flex items-center gap-2">
              <Mail className="w-4 h-4" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="inline-flex items-center gap-2">
              <Phone className="w-4 h-4" />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {personalInfo.location}
            </span>
          )}
        </div>
      </header>

      <div className="space-y-5">
        {visibleSections.map((section) => {
          const isSummary = section.id === 'summary';
          const hasContent = isSummary
            ? Boolean(summary)
            : section.id === 'experience'
            ? experience.length > 0
            : section.id === 'projects'
            ? projects.length > 0
            : section.id === 'education'
            ? education.length > 0
            : section.id === 'skills'
            ? hasSkills
            : section.id === 'custom'
            ? customSections.length > 0
            : false;

          if (!hasContent) return null;

          return (
            <section key={section.id} className="p-4 rounded-2xl border" style={{ borderColor: colors.primary + '20' }}>
              {section.id === 'summary' && summary && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.4em] mb-3" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>
                  <p className="text-sm leading-relaxed">{summary}</p>
                </>
              )}

              {section.id === 'experience' && experience.length > 0 && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.4em] mb-3" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>
                  <div className="space-y-4">
                    {experience.map((exp) => (
                      <article key={exp.id}>
                        <div className="flex justify-between gap-3 flex-wrap">
                          <div>
                            <h4 className="text-base font-semibold">{exp.jobTitle}</h4>
                            <p className="text-sm" style={{ color: colors.secondary }}>
                              {exp.company}
                              {exp.location && ` • ${exp.location}`}
                            </p>
                          </div>
                          <span className="text-xs font-medium" style={{ color: colors.secondary }}>
                            {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                          </span>
                        </div>
                        {exp.description && <p className="text-sm mt-2">{exp.description}</p>}
                        {exp.bulletPoints.filter((point) => point.trim()).length > 0 && (
                          <ul className="text-sm mt-2 space-y-1">
                            {exp.bulletPoints.filter((point) => point.trim()).map((point, idx) => (
                              <li key={idx} className="flex gap-2">
                                <span>•</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    ))}
                  </div>
                </>
              )}

              {section.id === 'projects' && projects.length > 0 && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.4em] mb-3" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>
                  <div className="space-y-3">
                    {projects.map((project) => (
                      <article key={project.id}>
                        <div className="flex justify-between gap-3">
                          <h4 className="text-sm font-semibold">{project.title}</h4>
                          {(project.startDate || project.endDate) && (
                            <span className="text-xs" style={{ color: colors.secondary }}>
                              {formatDate(project.startDate)} {project.endDate && `- ${formatDate(project.endDate)}`}
                            </span>
                          )}
                        </div>
                        <p className="text-sm mt-1">{project.description}</p>
                        {project.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {project.technologies.map((tech) => pill(tech))}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </>
              )}

              {section.id === 'education' && education.length > 0 && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.4em] mb-3" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>
                  <div className="space-y-3">
                    {education.map((edu) => (
                      <article key={edu.id}>
                        <h4 className="text-sm font-semibold">{edu.degree}</h4>
                        <p className="text-sm" style={{ color: colors.secondary }}>
                          {edu.institution}
                          {edu.location && ` • ${edu.location}`}
                        </p>
                        <p className="text-xs" style={{ color: colors.secondary }}>
                          {edu.graduationYear}
                          {edu.gpa && ` • GPA ${edu.gpa}`}
                        </p>
                      </article>
                    ))}
                  </div>
                </>
              )}

              {section.id === 'skills' && hasSkills && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.4em] mb-3" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.mode === 'simple'
                      ? skills.simple.map((skill) => pill(skill))
                      : skills.categorized.flatMap((category) => [
                          <span key={category.id} className="text-xs font-semibold" style={{ color: colors.primary }}>
                            {category.name}
                          </span>,
                          ...category.skills.map((skill) => pill(`${skill}`))
                        ])}
                  </div>
                </>
              )}

              {section.id === 'custom' && customSections.length > 0 && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.4em] mb-3" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>
                  <div className="space-y-3">
                    {customSections.filter((custom) => custom.visible).map((custom) => (
                      <article key={custom.id}>
                        <h4 className="text-sm font-semibold" style={{ color: colors.primary }}>
                          {custom.title}
                        </h4>
                        {custom.type === 'bullets' ? (
                          <ul className="text-sm mt-1 space-y-1">
                            {formatBulletPoints(custom.content).map((point, idx) => (
                              <li key={idx} className="flex gap-2">
                                <span>–</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm mt-1">{custom.content}</p>
                        )}
                      </article>
                    ))}
                  </div>
                </>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
