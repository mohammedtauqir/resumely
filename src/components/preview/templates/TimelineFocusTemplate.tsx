import React from 'react';
import { ResumeData } from '../../../types/resume';
import { resolveFontSize } from '../../../lib/typography';

interface TemplateProps {
  data: ResumeData;
}

export const TimelineFocusTemplate: React.FC<TemplateProps> = ({ data }) => {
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
    const date = new Date(dateStr + '-01');
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const timelineDot = (label: string) => (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium"
      style={{ backgroundColor: colors.accent + '20', color: colors.accent }}
    >
      {label}
    </span>
  );

  const formatBulletPoints = (content: string) =>
    content.split('\n').filter((line) => line.trim()).map((line) => line.trim().replace(/^[•\-*]\s*/, ''));

  return (
    <div
      className="w-full h-full template-root"
      style={{
        color: colors.text,
        fontFamily: fontFamily || 'Lato, sans-serif',
        fontSize: `${baseFontSize}px`,
        lineHeight: 1.45,
        paddingTop: '0.2in'
      }}
    >
      <header className="mb-8 pb-5 border-b" style={{ borderColor: colors.primary + '40' }}>
        <h1 className="text-3xl font-bold" style={{ color: colors.primary }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-lg font-medium" style={{ color: colors.secondary }}>
          {personalInfo.jobTitle ? personalInfo.jobTitle : null}
        </p>
        {summary && <p className="text-sm mt-3 max-w-[95%]">{summary}</p>}
      </header>

      <div className="space-y-6">
        {visibleSections.map((section) => (
          <section key={section.id} className="page-break-inside-avoid">
            {section.id === 'experience' && experience.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-[0.4em] mb-4" style={{ color: colors.secondary }}>
                  Experience Timeline
                </h3>
                <div className="relative pl-6">
                  <span
                    className="absolute left-2 top-0 bottom-0"
                    style={{ borderLeft: `2px solid ${colors.primary}` }}
                  />
                  <div className="space-y-5">
                    {experience.map((exp) => (
                      <article key={exp.id} className="relative pl-6">
                        <span
                          className="absolute left-[-8px] top-2 w-3 h-3 rounded-full"
                          style={{ backgroundColor: colors.primary }}
                        />
                        <div className="flex flex-wrap justify-between gap-2">
                          <div>
                            <h4 className="text-base font-semibold">{exp.jobTitle}</h4>
                            <p className="text-xs font-medium" style={{ color: colors.secondary }}>
                              {exp.company}
                              {exp.location && ` • ${exp.location}`}
                            </p>
                          </div>
                          {timelineDot(`${formatDate(exp.startDate)} - ${exp.current ? 'Present' : formatDate(exp.endDate)}`)}
                        </div>
                        {exp.description && <p className="text-xs mt-2">{exp.description}</p>}
                        {exp.bulletPoints.filter((point) => point.trim()).length > 0 && (
                          <ul className="text-xs mt-2 space-y-1">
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
                </div>
              </div>
            )}

            {section.id === 'projects' && projects.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-[0.4em] mb-3" style={{ color: colors.secondary }}>
                  Highlight Projects
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {projects.map((project) => (
                    <article key={project.id} className="border rounded-xl p-3" style={{ borderColor: colors.accent + '35' }}>
                      <div className="flex justify-between gap-3">
                        <h4 className="font-semibold text-sm">{project.title}</h4>
                        {(project.startDate || project.endDate) && (
                          <span className="text-[11px] font-medium" style={{ color: colors.secondary }}>
                            {formatDate(project.startDate)} {project.endDate && `- ${formatDate(project.endDate)}`}
                          </span>
                        )}
                      </div>
                      <p className="text-xs mt-2">{project.description}</p>
                      {project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {project.technologies.map((tech) => (
                            <span key={tech} className="px-2 py-0.5 text-[11px] rounded-full" style={{ backgroundColor: colors.primary + '12', color: colors.primary }}>
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            )}

            {section.id === 'education' && education.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-[0.4em] mb-3" style={{ color: colors.secondary }}>
                  Education
                </h3>
                <div className="space-y-3">
                  {education.map((edu) => (
                    <article key={edu.id} className="flex justify-between">
                      <div>
                        <h4 className="text-sm font-semibold">{edu.degree}</h4>
                        <p className="text-xs" style={{ color: colors.secondary }}>
                          {edu.institution}
                          {edu.location && ` • ${edu.location}`}
                        </p>
                        {edu.honors && <p className="text-xs italic">{edu.honors}</p>}
                      </div>
                      <div className="text-right text-xs">
                        <p>{edu.graduationYear}</p>
                        {edu.gpa && <p>GPA: {edu.gpa}</p>}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {section.id === 'skills' && hasSkills && (
              <div>
                <h3 className="text-xs uppercase tracking-[0.4em] mb-3" style={{ color: colors.secondary }}>
                  Skills
                </h3>
                {skills.mode === 'simple' ? (
                  <div className="flex flex-wrap gap-2">
                    {skills.simple.map((skill) => (
                      <span key={skill} className="px-3 py-1 text-[11px] rounded-full" style={{ backgroundColor: colors.primary + '12', color: colors.primary }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {skills.categorized.map((category) => (
                      <div key={category.id}>
                        <p className="text-[11px] font-semibold" style={{ color: colors.primary }}>
                          {category.name}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {category.skills.map((skill) => (
                            <span key={skill} className="px-2 py-0.5 text-[11px] rounded" style={{ backgroundColor: colors.accent + '15' }}>
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {section.id === 'summary' && summary && (
              <div>
                <h3 className="text-xs uppercase tracking-[0.4em] mb-2" style={{ color: colors.secondary }}>
                  Profile
                </h3>
                <p className="text-sm leading-relaxed">{summary}</p>
              </div>
            )}

            {section.id === 'custom' && customSections.length > 0 && (
              <div className="space-y-4">
                {customSections.filter((custom) => custom.visible).map((custom) => (
                  <article key={custom.id}>
                    <h4 className="text-xs uppercase tracking-[0.4em] mb-2" style={{ color: colors.secondary }}>
                      {custom.title}
                    </h4>
                    {custom.type === 'bullets' ? (
                      <ul className="text-xs space-y-1">
                        {formatBulletPoints(custom.content).map((point, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span>–</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs">{custom.content}</p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
};
