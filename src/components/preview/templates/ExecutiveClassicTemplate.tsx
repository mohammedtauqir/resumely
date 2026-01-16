import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { resolveFontSize } from '../../../lib/typography';
import { extractProfileUsername, normalizeProfileUrl } from '../../../lib/utils';

interface TemplateProps {
  data: ResumeData;
}

export const ExecutiveClassicTemplate: React.FC<TemplateProps> = ({ data }) => {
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

  const contactItems = [
    personalInfo.email && { icon: Mail, label: personalInfo.email },
    personalInfo.phone && { icon: Phone, label: personalInfo.phone },
    personalInfo.location && { icon: MapPin, label: personalInfo.location },
    personalInfo.website && { icon: Globe, label: extractProfileUsername(personalInfo.website), href: normalizeProfileUrl(personalInfo.website) },
    personalInfo.linkedin && { icon: Linkedin, label: extractProfileUsername(personalInfo.linkedin), href: normalizeProfileUrl(personalInfo.linkedin, 'linkedin') },
    personalInfo.github && { icon: Github, label: extractProfileUsername(personalInfo.github), href: normalizeProfileUrl(personalInfo.github, 'github') }
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; label: string; href?: string }[];

  return (
    <div
      className="w-full h-full template-root"
      style={{
        color: colors.text,
        fontFamily: fontFamily || 'Merriweather, serif',
        paddingTop: '0.2in',
        fontSize: `${baseFontSize}px`,
        lineHeight: 1.45
      }}
    >
      <header className="pb-4 mb-4 border-b" style={{ borderColor: colors.primary + '40' }}>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h1 className="text-3xl font-bold tracking-tight" style={{ color: colors.primary }}>
              {personalInfo.fullName || 'Your Name'}
            </h1>
            {personalInfo.jobTitle ? (
              <p className="text-sm uppercase tracking-[0.4em]" style={{ color: colors.secondary }}>
                {personalInfo.jobTitle}
              </p>
            ) : null}
          </div>
        </div>
        {contactItems.length > 0 && (
          <div className="flex flex-wrap gap-4 text-xs mt-3">
            {contactItems.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-2 font-medium">
                <item.icon className="w-3.5 h-3.5" />
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{item.label}</a>
                ) : (
                  item.label
                )}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="space-y-5">
        {visibleSections.map((section) => {
          const hasContent = section.id === 'summary'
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
            <section key={section.id} className="page-break-inside-avoid">
              <h3
                className="text-xs uppercase tracking-[0.45em] font-semibold mb-2 pb-1 border-b"
                style={{ color: colors.secondary, borderColor: colors.secondary + '30' }}
              >
                {section.title}
              </h3>

              {section.id === 'summary' && summary && <p className="text-sm leading-relaxed">{summary}</p>}

              {section.id === 'experience' && experience.length > 0 && (
                <div className="space-y-4">
                  {experience.map((exp) => (
                    <article key={exp.id}>
                      <div className="flex justify-between gap-4 flex-wrap">
                        <div>
                          <h4 className="text-base font-semibold" style={{ color: colors.primary }}>
                            {exp.jobTitle}
                          </h4>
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
                        <ul className="mt-2 space-y-1 text-sm">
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
              )}

              {section.id === 'projects' && projects.length > 0 && (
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
              )}

              {section.id === 'education' && education.length > 0 && (
                <div className="space-y-3">
                  {education.map((edu) => (
                    <article key={edu.id} className="flex justify-between">
                      <div>
                        <h4 className="text-sm font-semibold">{edu.degree}</h4>
                        <p className="text-sm" style={{ color: colors.secondary }}>
                          {edu.institution}
                          {edu.location && ` • ${edu.location}`}
                        </p>
                        {edu.honors && <p className="text-xs italic">{edu.honors}</p>}
                      </div>
                      <div className="text-right text-xs" style={{ color: colors.secondary }}>
                        <p>{edu.graduationYear}</p>
                        {edu.gpa && <p>GPA: {edu.gpa}</p>}
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {section.id === 'skills' && hasSkills && (
                <div>
                  {skills.mode === 'simple' ? (
                    <p className="text-sm">{skills.simple.join(' • ')}</p>
                  ) : (
                    <div className="space-y-2">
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
              )}

              {section.id === 'custom' && customSections.length > 0 && (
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
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
