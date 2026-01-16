import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { extractProfileUsername, normalizeProfileUrl } from '../../../lib/utils';
import { resolveFontSize } from '../../../lib/typography';

interface TemplateProps {
  data: ResumeData;
}

export const DualToneTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experience, education, projects, skills, customSections, sections, colors, fontSize, fontFamily } = data;
  const baseFontSize = resolveFontSize(fontSize);
  const visibleSections = sections.filter((section) => section.visible).sort((a, b) => a.order - b.order);
  const hasSkills =
    skills && (
      (skills.mode === 'simple' && (skills.simple?.length ?? 0) > 0) ||
      (skills.mode === 'categorized' && (skills.categorized?.some((c) => (c.skills?.length ?? 0) > 0)))
    );

  const leftIds = ['summary', 'skills', 'custom'];

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr + '-01');
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatBulletPoints = (content: string) =>
    content.split('\n').filter((line) => line.trim()).map((line) => line.trim().replace(/^[•\-*]\s*/, ''));

  const infoRows = [
    personalInfo.email && { icon: Mail, value: personalInfo.email },
    personalInfo.phone && { icon: Phone, value: personalInfo.phone },
    personalInfo.location && { icon: MapPin, value: personalInfo.location },
    personalInfo.website && { icon: Globe, value: personalInfo.website, href: normalizeProfileUrl(personalInfo.website) },
    personalInfo.linkedin && { icon: Linkedin, value: personalInfo.linkedin, href: normalizeProfileUrl(personalInfo.linkedin, 'linkedin'), provider: 'linkedin' },
    personalInfo.github && { icon: Github, value: personalInfo.github, href: normalizeProfileUrl(personalInfo.github, 'github'), provider: 'github' }
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; value: string; href?: string; provider?: string }[];

  return (
    <div
      className="w-full h-full template-root"
      style={{
        color: colors.text,
        fontFamily: fontFamily || 'Inter, sans-serif',
        fontSize: `${baseFontSize}px`,
        lineHeight: 1.4,
        height: '100%'
      }}
    >
      <div className="flex gap-6 h-full items-stretch relative">
        {/* Left column */}
        <aside className="w-[32%] relative flex" style={{ minHeight: '100vh' }}>
          <div
            className="absolute inset-0 rounded-3xl"
            style={{ background: `linear-gradient(180deg, ${colors.primary}, ${colors.secondary})` }}
          />
          <div className="relative z-10 w-full rounded-3xl p-5 text-white space-y-5 flex flex-col">
          <div>
            <h1 className="text-2xl font-bold">{personalInfo.fullName || 'Your Name'}</h1>
            {personalInfo.jobTitle ? <p className="text-sm opacity-85">{personalInfo.jobTitle}</p> : null}
          </div>

          <div className="space-y-3">
            {infoRows.map((row, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs">
                  <row.icon className="w-4 h-4" />
                  <span>{row.href ? (<a href={row.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{extractProfileUsername(row.value)}</a>) : row.value}</span>
                </div>
            ))}
          </div>

          {visibleSections.filter((section) => leftIds.includes(section.id)).map((section) => (
            <div key={section.id} className="space-y-3">
              {section.id === 'summary' && summary && (
                <div>
                  <p className="text-xs leading-relaxed text-white/90">{summary}</p>
                </div>
              )}

              {section.id === 'skills' && hasSkills && (
                <div>
                  <h3 className="text-xs uppercase tracking-[0.4em] text-white/70 mb-2">Skills</h3>
                  {skills.mode === 'simple' ? (
                    <div className="flex flex-wrap gap-2">
                      {skills.simple.map((skill) => (
                        <span key={skill} className="px-3 py-1 text-[11px] rounded-full bg-white/15">
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {skills.categorized.map((category) => (
                        <div key={category.id}>
                          <p className="text-[11px] font-semibold text-white/80">{category.name}</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {category.skills.map((skill) => (
                              <span key={skill} className="px-2 py-0.5 text-[11px] rounded bg-white/15">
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
                    <div key={custom.id}>
                      <h4 className="text-[11px] uppercase tracking-[0.3em] text-white/70 mb-1">{custom.title}</h4>
                      {custom.type === 'bullets' ? (
                        <ul className="text-[11px] space-y-1 text-white/85">
                          {formatBulletPoints(custom.content).map((point, idx) => (
                            <li key={idx} className="flex gap-2">
                              <span>–</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] text-white/85">{custom.content}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          </div>
        </aside>

        {/* Right column */}
        <main className="w-[68%] space-y-5" style={{ paddingTop: '0.2in' }}>
          {visibleSections.filter((section) => !leftIds.includes(section.id)).map((section) => (
            <section key={section.id} className="page-break-inside-avoid">
              {section.id === 'experience' && experience.length > 0 && (
                <div>
                  <h3 className="text-xs uppercase tracking-[0.35em] mb-3" style={{ color: colors.secondary }}>
                    Experience
                  </h3>
                  <div className="space-y-4">
                    {experience.map((exp) => (
                      <article key={exp.id} className="rounded-2xl border p-4" style={{ borderColor: colors.primary + '30' }}>
                        <div className="flex justify-between gap-3">
                          <div>
                            <h4 className="text-sm font-semibold" style={{ color: colors.primary }}>
                              {exp.jobTitle}
                            </h4>
                            <p className="text-xs" style={{ color: colors.secondary }}>
                              {exp.company}
                              {exp.location && ` • ${exp.location}`}
                            </p>
                          </div>
                          <span className="text-[11px] font-medium px-3 py-1 rounded-full" style={{ backgroundColor: colors.accent + '20', color: colors.accent }}>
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
                </div>
              )}

              {section.id === 'projects' && projects.length > 0 && (
                <div>
                  <h3 className="text-xs uppercase tracking-[0.35em] mb-3" style={{ color: colors.secondary }}>
                    Projects
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {projects.map((project) => (
                      <article key={project.id} className="border rounded-2xl p-3" style={{ borderColor: colors.accent + '25' }}>
                        <div className="flex justify-between gap-3">
                          <h4 className="text-sm font-semibold">{project.title}</h4>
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
                              <span key={tech} className="px-2 py-1 text-[11px] rounded-full" style={{ backgroundColor: colors.secondary + '15', color: colors.secondary }}>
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
                  <h3 className="text-xs uppercase tracking-[0.35em] mb-3" style={{ color: colors.secondary }}>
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
            </section>
          ))}
        </main>
      </div>
    </div>
  );
};
