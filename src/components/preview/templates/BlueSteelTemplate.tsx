import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Linkedin, Globe, Github } from 'lucide-react';
import { resolveFontSize } from '../../../lib/typography';
import { extractProfileUsername, normalizeProfileUrl } from '../../../lib/utils';

interface TemplateProps {
  data: ResumeData;
}

export const BlueSteelTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experience, education, projects, skills, customSections, sections, colors, fontSize, fontFamily } = data;
  const baseFontSize = resolveFontSize(fontSize);
  const visibleSections = sections.filter((section) => section.visible).sort((a, b) => a.order - b.order);
  const sidebarSections = ['skills', 'custom'];
  const hasSkills =
    skills && (
      (skills.mode === 'simple' && (skills.simple?.length ?? 0) > 0) ||
      (skills.mode === 'categorized' && (skills.categorized?.some((c) => (c.skills?.length ?? 0) > 0)))
    );

  const formatDate = (value?: string) => {
    if (!value) return '';
    const date = new Date(value + '-01');
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatBulletPoints = (content: string) =>
    content.split('\n').filter((line) => line.trim()).map((line) => line.trim().replace(/^[•\-*]\s*/, ''));

  const contactRows = [
    personalInfo.email && { icon: Mail, label: personalInfo.email },
    personalInfo.phone && { icon: Phone, label: personalInfo.phone },
    personalInfo.location && { icon: MapPin, label: personalInfo.location },
    personalInfo.website && { icon: Globe, label: extractProfileUsername(personalInfo.website), href: normalizeProfileUrl(personalInfo.website) },
    personalInfo.linkedin && { icon: Linkedin, label: extractProfileUsername(personalInfo.linkedin), href: normalizeProfileUrl(personalInfo.linkedin, 'linkedin') },
    personalInfo.github && { icon: Github, label: extractProfileUsername(personalInfo.github), href: normalizeProfileUrl(personalInfo.github, 'github') }
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; label: string; href?: string }[];

  const profileFact = (label: string, value?: string) => (
    value ? (
      <div key={label} className="flex items-center justify-between text-xs text-slate-600">
        <span className="font-semibold text-slate-900">{label}</span>
        <span>{value}</span>
      </div>
    ) : null
  );

  return (
    <div
      className="w-full h-full template-root"
      style={{
        fontFamily: fontFamily || 'Source Sans Pro, sans-serif',
        color: colors.text,
        fontSize: `${baseFontSize}px`,
        lineHeight: 1.45,
        paddingTop: '0.35in',
        paddingBottom: '0.35in'
      }}
    >
      <div className="flex gap-6">
        <aside className="w-[32%] space-y-4">
          <div className="rounded-3xl bg-white shadow-lg p-5 border" style={{ borderColor: colors.accent + '20' }}>
            <div className="flex items-center gap-4">
              {personalInfo.profileImage && (
                <img src={personalInfo.profileImage} alt="Profile" className="w-20 h-20 rounded-2xl object-cover shadow" />
              )}
              <div>
                <h1 className="text-2xl font-semibold" style={{ color: colors.primary }}>
                  {personalInfo.fullName || 'Your Name'}
                </h1>
                {personalInfo.jobTitle ? (
                  <p className="text-sm font-medium" style={{ color: colors.secondary }}>
                    {personalInfo.jobTitle}
                  </p>
                ) : null}
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              {contactRows.map((row, idx) => (
                <div key={idx} className="flex items-center gap-2 text-slate-600">
                  <row.icon className="w-4 h-4" style={{ color: colors.primary }} />
                  <span>{row.href ? (<a href={row.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{row.label}</a>) : row.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-1 border-t pt-3" style={{ borderColor: colors.secondary + '30' }}>
              {profileFact('Birth', personalInfo.birthDate)}
              {profileFact('Location', personalInfo.location)}
            </div>
          </div>

          {visibleSections.filter((section) => sidebarSections.includes(section.id)).map((section) => (
            <section key={section.id} className="rounded-3xl bg-slate-50 border p-4" style={{ borderColor: colors.primary + '15' }}>
              {section.id === 'skills' && hasSkills && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.4em] mb-3" style={{ color: colors.primary }}>
                    {section.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.mode === 'simple'
                      ? skills.simple.map((skill) => (
                          <span key={skill} className="px-3 py-1 text-[11px] rounded-full bg-white shadow border" style={{ borderColor: colors.secondary + '20' }}>
                            {skill}
                          </span>
                        ))
                      : skills.categorized.flatMap((category) => (
                          <div key={category.id} className="w-full">
                            <p className="text-[11px] font-semibold" style={{ color: colors.secondary }}>
                              {category.name}
                            </p>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {category.skills.map((skill) => (
                                <span key={skill} className="px-2 py-0.5 text-[11px] rounded bg-white border" style={{ borderColor: colors.secondary + '20' }}>
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                  </div>
                </>
              )}

              {section.id === 'custom' && customSections.length > 0 && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.4em] mb-3" style={{ color: colors.primary }}>
                    {section.title}
                  </h3>
                  <div className="space-y-2 text-sm">
                    {customSections.filter((custom) => custom.visible).map((custom) => (
                      <article key={custom.id}>
                        <h4 className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: colors.secondary }}>
                          {custom.title}
                        </h4>
                        {custom.type === 'bullets' ? (
                          <ul className="text-xs mt-1 space-y-1">
                            {formatBulletPoints(custom.content).map((point, idx) => (
                              <li key={idx} className="flex gap-2">
                                <span>•</span>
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
                </>
              )}
            </section>
          ))}
        </aside>

        <main className="w-[68%] space-y-4">
          {summary && (
            <div className="rounded-3xl bg-slate-900 text-white px-6 py-4">
              <p className="uppercase tracking-[0.4em] text-xs opacity-80">Professional Narrative</p>
              <p className="text-sm mt-2 leading-relaxed">{summary}</p>
            </div>
          )}

          {visibleSections
            .filter((section) => !sidebarSections.includes(section.id) && section.id !== 'summary')
            .map((section) => (
            <section key={section.id} className="rounded-3xl border p-5 page-break-inside-avoid" style={{ borderColor: colors.secondary + '20' }}>
              {section.id === 'experience' && experience.length > 0 && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.35em] mb-3" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>
                  <div className="space-y-4">
                    {experience.map((exp) => (
                      <article key={exp.id}>
                        <div className="flex justify-between gap-3 flex-wrap">
                          <div>
                            <h4 className="text-base font-semibold" style={{ color: colors.primary }}>
                              {exp.company}
                            </h4>
                            <p className="text-sm font-medium">{exp.jobTitle}</p>
                            <p className="text-xs" style={{ color: colors.secondary }}>
                              {exp.location}
                            </p>
                          </div>
                          <span className="text-xs font-semibold" style={{ color: colors.secondary }}>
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
                  <h3 className="text-xs uppercase tracking-[0.35em] mb-3" style={{ color: colors.secondary }}>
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
                </>
              )}

              {section.id === 'education' && education.length > 0 && (
                <>
                  <h3 className="text-xs uppercase tracking-[0.35em] mb-3" style={{ color: colors.secondary }}>
                    {section.title}
                  </h3>
                  <div className="space-y-3">
                    {education.map((edu) => (
                      <article key={edu.id} className="flex justify-between">
                        <div>
                          <h4 className="text-sm font-semibold">{edu.degree}</h4>
                          <p className="text-sm" style={{ color: colors.secondary }}>
                            {edu.institution}
                            {edu.location && ` • ${edu.location}`}
                          </p>
                        </div>
                        <div className="text-right text-xs" style={{ color: colors.secondary }}>
                          <p>{edu.graduationYear}</p>
                          {edu.gpa && <p>GPA: {edu.gpa}</p>}
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}
            </section>
          ))}
        </main>
      </div>
    </div>
  );
};
