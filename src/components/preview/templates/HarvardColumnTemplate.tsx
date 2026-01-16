import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin } from 'lucide-react';
import { resolveFontSize } from '../../../lib/typography';

interface TemplateProps {
  data: ResumeData;
}

export const HarvardColumnTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experience, education, projects, skills, customSections, sections, colors, fontSize, fontFamily } = data;
  const baseFontSize = resolveFontSize(fontSize);
  const visibleSections = sections.filter((section) => section.visible).sort((a, b) => a.order - b.order);
  const hasSkills =
    skills && (
      (skills.mode === 'simple' && (skills.simple?.length ?? 0) > 0) ||
      (skills.mode === 'categorized' && (skills.categorized?.some((c) => (c.skills?.length ?? 0) > 0)))
    );

  const leftIds = ['summary', 'experience', 'projects'];

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr + '-01');
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatBulletPoints = (content: string) =>
    content.split('\n').filter((line) => line.trim()).map((line) => line.trim().replace(/^[•\-*]\s*/, ''));

  return (
    <div
      className="w-full h-full template-root"
      style={{
        fontFamily: fontFamily || 'Lora, serif',
        color: colors.text,
        paddingTop: '0.2in',
        fontSize: `${baseFontSize}px`,
        lineHeight: 1.4
      }}
    >
      <header className="mb-5 pb-4 border-b" style={{ borderColor: colors.primary + '40' }}>
        <h1 className="text-3xl font-semibold" style={{ color: colors.primary }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {personalInfo.jobTitle ? (
          <p className="text-sm uppercase tracking-[0.4em]" style={{ color: colors.secondary }}>
            {personalInfo.jobTitle}
          </p>
        ) : null}
        <div className="flex flex-wrap gap-4 text-xs mt-3" style={{ color: colors.secondary }}>
          {personalInfo.email && (
            <span className="inline-flex items-center gap-2">
              <Mail className="w-3.5 h-3.5" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="inline-flex items-center gap-2">
              <Phone className="w-3.5 h-3.5" />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" />
              {personalInfo.location}
            </span>
          )}
        </div>
      </header>

      <div className="flex gap-6">
        <div className="w-[65%] space-y-5">
          {visibleSections.filter((section) => leftIds.includes(section.id)).map((section) => (
            <section key={section.id} className="page-break-inside-avoid">
              {section.id === 'summary' && summary && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.45em] mb-2" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>
                  <p className="text-sm leading-relaxed">{summary}</p>
                </>
              )}

              {section.id === 'experience' && experience.length > 0 && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.45em] mb-2" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>
                  <div className="space-y-4">
                    {experience.map((exp) => (
                      <article key={exp.id}>
                        <div className="flex justify-between gap-3">
                          <div>
                            <h4 className="text-base font-semibold">{exp.jobTitle}</h4>
                            <p className="text-sm" style={{ color: colors.secondary }}>
                              {exp.company}
                              {exp.location && ` • ${exp.location}`}
                            </p>
                          </div>
                          <span className="text-xs" style={{ color: colors.secondary }}>
                            {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                          </span>
                        </div>
                        {exp.description && <p className="text-sm mt-1">{exp.description}</p>}
                        {exp.bulletPoints.filter((point) => point.trim()).length > 0 && (
                          <ul className="text-sm mt-2 space-y-1">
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
                </>
              )}

              {section.id === 'projects' && projects.length > 0 && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.45em] mb-2" style={{ color: colors.secondary }}>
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
                          <div className="text-xs mt-1" style={{ color: colors.secondary }}>
                            {project.technologies.join(' • ')}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </>
              )}
            </section>
          ))}
        </div>

        <div className="w-[35%] space-y-5">
          {visibleSections.filter((section) => !leftIds.includes(section.id)).map((section) => (
            <section key={section.id} className="page-break-inside-avoid">
              {section.id === 'education' && education.length > 0 && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.45em] mb-2" style={{ color: colors.secondary }}>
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
                        {edu.honors && <p className="text-xs italic">{edu.honors}</p>}
                      </article>
                    ))}
                  </div>
                </>
              )}

              {section.id === 'skills' && hasSkills && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.45em] mb-2" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>
                  <div>
                    {skills.mode === 'simple' ? (
                      <p className="text-sm leading-relaxed">{skills.simple.join(' • ')}</p>
                    ) : (
                      <div className="space-y-2">
                        {skills.categorized.map((category) => (
                          <article key={category.id}>
                            <p className="text-sm font-semibold" style={{ color: colors.primary }}>
                              {category.name}
                            </p>
                            <p className="text-sm">{category.skills.join(', ')}</p>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              {section.id === 'custom' && customSections.length > 0 && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.45em] mb-2" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>
                  <div className="space-y-3">
                    {customSections.filter((custom) => custom.visible).map((custom) => (
                      <article key={custom.id}>
                        <h4 className="text-sm font-semibold" style={{ color: colors.primary }}>
                          {custom.title}
                        </h4>
                        {custom.type === 'bullets' ? (
                          <ul className="text-sm space-y-1 mt-1">
                            {formatBulletPoints(custom.content).map((point, idx) => (
                              <li key={idx} className="flex gap-2">
                                <span>•</span>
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
          ))}
        </div>
      </div>
    </div>
  );
};
