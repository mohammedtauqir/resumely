import React from 'react';
import { ResumeData } from '../../../types/resume';
import { resolveFontSize } from '../../../lib/typography';

interface TemplateProps {
  data: ResumeData;
}

export const CompactGridTemplate: React.FC<TemplateProps> = ({ data }) => {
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

  const formatBulletPoints = (content: string) =>
    content.split('\n').filter((line) => line.trim()).map((line) => line.trim().replace(/^[•\-*]\s*/, ''));

  const statCard = (label: string, value?: string | number) => (
    <div className="rounded-2xl p-3" style={{ backgroundColor: colors.primary + '10' }}>
      <p className="text-[11px] uppercase tracking-[0.4em]" style={{ color: colors.primary }}>
        {label}
      </p>
      <p className="text-xl font-semibold" style={{ color: colors.text }}>
        {value || '—'}
      </p>
    </div>
  );

  return (
    <div
      className="w-full h-full template-root"
      style={{
        color: colors.text,
        fontFamily: fontFamily || 'Rubik, sans-serif',
        paddingTop: '0.2in',
        fontSize: `${baseFontSize}px`,
        lineHeight: 1.35
      }}
    >
      <header className="mb-6">
        <h1 className="text-3xl font-semibold" style={{ color: colors.primary }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {personalInfo.jobTitle ? (
          <p className="text-sm uppercase tracking-[0.4em]" style={{ color: colors.secondary }}>
            {personalInfo.jobTitle}
          </p>
        ) : null}
        {summary && <p className="text-sm mt-3 max-w-[90%]">{summary}</p>}
      </header>

      <div className="grid grid-cols-2 gap-4">
        {visibleSections.map((section) => (
          <section key={section.id} className="rounded-2xl border p-4" style={{ borderColor: colors.primary + '20' }}>
            {section.id === 'summary' && summary && (
              <p className="text-xs leading-relaxed">{summary}</p>
            )}

            {section.id === 'experience' && experience.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-[0.4em] mb-2" style={{ color: colors.secondary }}>
                  Experience
                </h3>
                <div className="space-y-3">
                  {experience.map((exp) => (
                    <article key={exp.id} className="rounded-xl bg-white shadow-sm p-3">
                      <h4 className="text-sm font-semibold" style={{ color: colors.primary }}>
                        {exp.jobTitle}
                      </h4>
                      <p className="text-xs" style={{ color: colors.secondary }}>
                        {exp.company}
                        {exp.location && ` • ${exp.location}`}
                      </p>
                      <p className="text-[11px] mt-1" style={{ color: colors.secondary }}>
                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </p>
                      {exp.description && <p className="text-xs mt-1">{exp.description}</p>}
                      {exp.bulletPoints.filter((point) => point.trim()).length > 0 && (
                        <ul className="text-[11px] mt-2 space-y-1">
                          {exp.bulletPoints.filter((point) => point.trim()).map((point, idx) => (
                            <li key={idx} className="flex gap-2">
                              <span>–</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            )}

            {section.id === 'projects' && projects.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-[0.4em] mb-2" style={{ color: colors.secondary }}>
                  Projects
                </h3>
                <div className="space-y-3">
                  {projects.map((project) => (
                    <article key={project.id} className="rounded-xl border p-3" style={{ borderColor: colors.accent + '20' }}>
                      <div className="flex justify-between gap-3">
                        <h4 className="text-sm font-semibold">{project.title}</h4>
                        {(project.startDate || project.endDate) && (
                          <span className="text-[11px]" style={{ color: colors.secondary }}>
                            {formatDate(project.startDate)} {project.endDate && `- ${formatDate(project.endDate)}`}
                          </span>
                        )}
                      </div>
                      <p className="text-xs mt-1">{project.description}</p>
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
                <h3 className="text-xs uppercase tracking-[0.4em] mb-2" style={{ color: colors.secondary }}>
                  Education
                </h3>
                <div className="space-y-2">
                  {education.map((edu) => (
                    <article key={edu.id}>
                      <h4 className="text-sm font-semibold">{edu.degree}</h4>
                      <p className="text-xs" style={{ color: colors.secondary }}>
                        {edu.institution}
                        {edu.location && ` • ${edu.location}`}
                      </p>
                      <p className="text-[11px] mt-1" style={{ color: colors.secondary }}>
                        {edu.graduationYear}
                        {edu.gpa && ` • GPA ${edu.gpa}`}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {section.id === 'skills' && hasSkills && (
              <div>
                <h3 className="text-xs uppercase tracking-[0.4em] mb-2" style={{ color: colors.secondary }}>
                  Skills
                </h3>
                {skills.mode === 'simple' ? (
                  <div className="flex flex-wrap gap-1">
                    {skills.simple.map((skill) => (
                      <span key={skill} className="px-2 py-1 text-[11px] rounded-full" style={{ backgroundColor: colors.accent + '20', color: colors.accent }}>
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
                            <span key={skill} className="px-2 py-0.5 text-[11px] rounded" style={{ backgroundColor: colors.secondary + '10' }}>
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

            {section.id === 'custom' && customSections.length > 0 && (
              <div className="space-y-3">
                {customSections.filter((custom) => custom.visible).map((custom) => (
                  <article key={custom.id}>
                    <h4 className="text-xs uppercase tracking-[0.4em] mb-1" style={{ color: colors.secondary }}>
                      {custom.title}
                    </h4>
                    {custom.type === 'bullets' ? (
                      <ul className="text-[11px] space-y-1">
                        {formatBulletPoints(custom.content).map((point, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span>•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[11px]">{custom.content}</p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {statCard('Years Exp', experience.length > 0 ? `${experience.length}+` : undefined)}
        {statCard('Projects', projects.length)}
        {statCard('Degrees', education.length)}
      </div>
    </div>
  );
};
