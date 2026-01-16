import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';
import { resolveFontSize } from '../../../lib/typography';
import { extractProfileUsername, normalizeProfileUrl } from '../../../lib/utils';

interface TemplateProps {
  data: ResumeData;
}

export const SteadyFormTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experience, education, projects, skills, customSections, sections, colors, fontSize, fontFamily } = data;
  const baseFontSize = resolveFontSize(fontSize);
  const visibleSections = sections.filter((section) => section.visible).sort((a, b) => a.order - b.order);
  const hasSkills =
    skills && (
      (skills.mode === 'simple' && (skills.simple?.length ?? 0) > 0) ||
      (skills.mode === 'categorized' && (skills.categorized?.some((c) => (c.skills?.length ?? 0) > 0)))
    );
  const leftIds = ['summary', 'experience'];

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr + '-01');
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatBulletPoints = (content: string) =>
    content.split('\n').filter((line) => line.trim()).map((line) => line.trim().replace(/^[•\-*]\s*/, ''));

  const contact = [
    personalInfo.email && { icon: Mail, label: personalInfo.email },
    personalInfo.phone && { icon: Phone, label: personalInfo.phone },
    personalInfo.location && { icon: MapPin, label: personalInfo.location },
    personalInfo.linkedin && { icon: Linkedin, label: personalInfo.linkedin, href: normalizeProfileUrl(personalInfo.linkedin, 'linkedin') },
    personalInfo.website && { icon: Globe, label: personalInfo.website, href: normalizeProfileUrl(personalInfo.website) }
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; label: string; href?: string }[];

  return (
    <div
      className="w-full h-full template-root"
      style={{
        fontFamily: fontFamily || 'Karla, sans-serif',
        color: colors.text,
        fontSize: `${baseFontSize}px`,
        lineHeight: 1.4,
        paddingTop: '0.35in',
        paddingBottom: '0.35in',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      <header className="mb-5">
        <h1 className="text-3xl font-bold" style={{ color: colors.primary }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {personalInfo.jobTitle ? (
          <p className="text-base font-medium" style={{ color: colors.secondary }}>
            {personalInfo.jobTitle}
          </p>
        ) : null}
        {contact.length > 0 && (
          <div className="flex flex-wrap gap-3 text-xs mt-2" style={{ color: colors.secondary }}>
            {contact.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-2">
                <item.icon className="w-4 h-4" />
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{extractProfileUsername(item.label)}</a>
                ) : (
                  item.label
                )}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="flex gap-6" style={{ boxSizing: 'border-box' }}>
        <div style={{ width: "calc(60% - 0.25in)", minWidth: 0 }} className="space-y-5">
          {visibleSections.filter((section) => leftIds.includes(section.id)).map((section) => {
            if (section.id === 'summary' && summary) {
              return (
                <section key={section.id} className="page-break-inside-avoid">
                  <h3 className="text-xs uppercase tracking-[0.35em] mb-2" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>
                  <p className="text-sm leading-relaxed">{summary}</p>
                </section>
              );
            }

            if (section.id === 'experience' && experience.length > 0) {
              return (
                <section key={section.id} className="page-break-inside-avoid">
                  <h3 className="text-xs uppercase tracking-[0.35em] mb-2" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>

                  <div className="space-y-4">
                    {experience.map((exp) => (
                      <article key={exp.id} className="rounded-2xl border p-4" style={{ borderColor: colors.primary + '25' }}>
                        <div className="flex justify-between gap-3 flex-wrap">
                          <div>
                            <h4 className="text-sm font-semibold" style={{ color: colors.primary }}>
                              {exp.jobTitle}
                            </h4>
                            <p className="text-xs" style={{ color: colors.secondary }}>
                              {exp.company}
                              {exp.location && ` • ${exp.location}`}
                            </p>
                          </div>
                          <span className="text-[11px] font-medium px-3 py-1 rounded-full" style={{ backgroundColor: colors.accent + '25', color: colors.accent }}>
                            {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                          </span>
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
                </section>
              );
            }

            return null;
          })}
        </div>

        <div style={{ width: "calc(40% - 0.25in)", minWidth: 0 }} className="space-y-5">
          {visibleSections.filter((section) => !leftIds.includes(section.id)).map((section) => {
            if (section.id === 'projects' && projects.length > 0) {
              return (
                <section key={section.id} className="page-break-inside-avoid">
                  <h3 className="text-xs uppercase tracking-[0.35em] mb-2" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>

                  <div className="space-y-3">
                    {projects.map((project) => (
                      <article key={project.id} className="border rounded-2xl p-3" style={{ borderColor: colors.secondary + '25' }}>
                        <h4 className="text-sm font-semibold">{project.title}</h4>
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
                </section>
              );
            }

            if (section.id === 'education' && education.length > 0) {
              return (
                <section key={section.id} className="page-break-inside-avoid">
                  <h3 className="text-xs uppercase tracking-[0.35em] mb-2" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>

                  <div className="space-y-2">
                    {education.map((edu) => (
                      <article key={edu.id}>
                        <h4 className="text-sm font-semibold">{edu.degree}</h4>
                        <p className="text-xs" style={{ color: colors.secondary }}>
                          {edu.institution}
                          {edu.location && ` • ${edu.location}`}
                        </p>
                        <p className="text-[11px]" style={{ color: colors.secondary }}>
                          {edu.graduationYear}
                          {edu.gpa && ` • GPA ${edu.gpa}`}
                        </p>
                      </article>
                    ))}
                  </div>
                </section>
              );
            }

            if (section.id === 'skills' && hasSkills) {
              return (
                <section key={section.id} className="page-break-inside-avoid">
                  <h3 className="text-xs uppercase tracking-[0.35em] mb-2" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>

                  <div>
                    {skills.mode === 'simple' ? (
                      <div className="flex flex-wrap gap-1">
                        {skills.simple.map((skill) => (
                          <span key={skill} className="px-2 py-1 text-[11px] rounded-full" style={{ backgroundColor: colors.accent + '15', color: colors.accent }}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-1">
                        {skills.categorized.map((category) => (
                          <p key={category.id} className="text-sm">
                            <span className="font-semibold" style={{ color: colors.primary }}>
                              {category.name}:
                            </span>{' '}
                            {category.skills.join(', ')}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </section>
              );
            }

            if (section.id === 'custom' && customSections.length > 0) {
              return (
                <section key={section.id} className="page-break-inside-avoid">
                  <h3 className="text-xs uppercase tracking-[0.35em] mb-2" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>

                  <div className="space-y-3">
                    {customSections.filter((custom) => custom.visible).map((custom) => (
                      <article key={custom.id}>
                        <h4 className="text-sm font-semibold" style={{ color: colors.primary }}>
                          {custom.title}
                        </h4>
                        {custom.type === 'bullets' ? (
                          <ul className="text-xs mt-1 space-y-1">
                            {formatBulletPoints(custom.content).map((point, idx) => (
                              <li key={idx} className="flex gap-2">
                                <span>–</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-xs mt-1">{custom.content}</p>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              );
            }

            return null;
          })}
        </div>
      </div>
    </div>
  );
};
