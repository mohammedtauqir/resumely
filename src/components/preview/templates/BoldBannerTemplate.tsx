import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { extractProfileUsername, normalizeProfileUrl } from '../../../lib/utils';
import { resolveFontSize } from '../../../lib/typography';

interface TemplateProps {
  data: ResumeData;
}

export const BoldBannerTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experience, education, projects, skills, customSections, sections, colors, fontSize, fontFamily } = data;
  const baseFontSize = resolveFontSize(fontSize);

  const visibleSections = sections.filter((section) => section.visible).sort((a, b) => a.order - b.order);
  const hasSkills =
    skills && (
      (skills.mode === 'simple' && (skills.simple?.length ?? 0) > 0) ||
      (skills.mode === 'categorized' && (skills.categorized?.some((c) => (c.skills?.length ?? 0) > 0)))
    );

  const hasContent = (sectionId: string) => {
    switch (sectionId) {
      case 'summary':
        return Boolean(summary && summary.trim());
      case 'experience':
        return experience && experience.length > 0;
      case 'projects':
        return projects && projects.length > 0;
      case 'education':
        return education && education.length > 0;
      case 'skills':
        return skills && ((skills.mode === 'simple' && skills.simple.length > 0) || (skills.mode === 'categorized' && skills.categorized.length > 0));
      case 'custom':
        return customSections && customSections.filter((c) => c.visible).length > 0;
      default:
        return false;
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr + '-01');
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatBulletPoints = (content: string) =>
    content.split('\n').filter((line) => line.trim()).map((line) => line.trim().replace(/^[•\-*]\s*/, ''));

  const infoChips = [
    personalInfo.email && { icon: Mail, label: personalInfo.email },
    personalInfo.phone && { icon: Phone, label: personalInfo.phone },
    personalInfo.location && { icon: MapPin, label: personalInfo.location },
    personalInfo.website && { icon: Globe, label: 'Portfolio', href: normalizeProfileUrl(personalInfo.website) },
    personalInfo.linkedin && { icon: Linkedin, label: extractProfileUsername(personalInfo.linkedin), href: normalizeProfileUrl(personalInfo.linkedin, 'linkedin') },
    personalInfo.github && { icon: Github, label: extractProfileUsername(personalInfo.github), href: normalizeProfileUrl(personalInfo.github, 'github') }
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; label: string; href?: string }[];

  return (
    <div
      className="w-full h-full template-root"
      style={{
        color: colors.text,
        fontFamily: fontFamily || 'Montserrat, sans-serif',
        fontSize: `${baseFontSize}px`,
        lineHeight: 1.4
      }}
    >
      <header
        className="rounded-3xl p-6 mb-6 text-white"
        style={{
          background: `linear-gradient(120deg, ${colors.primary}, ${colors.accent})`,
          boxShadow: '0 20px 45px rgba(15, 23, 42, 0.15)'
        }}
      >
        {personalInfo.jobTitle ? (
          <p className="uppercase tracking-[0.35em] text-xs mb-3" style={{ color: 'rgba(255,255,255,0.8)' }}>
            {personalInfo.jobTitle}
          </p>
        ) : null}
        <h1 className="text-3xl font-black mb-4">{personalInfo.fullName || 'Your Name'}</h1>
        {summary && (
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.92)' }}>
            {summary}
          </p>
        )}

        {infoChips.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {infoChips.map((item, idx) => (
              <a
                key={`${item.label}-${idx}`}
                href={item.href}
                className="px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-2"
                style={{ backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(4px)' }}
              >
                <item.icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="space-y-5">
        {visibleSections.map((section) => {
          if (!hasContent(section.id)) return null;

          return (
            <section key={section.id} className="rounded-2xl border p-4" style={{ borderColor: colors.primary + '30' }}>

            {section.id === 'summary' && summary && (
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: colors.secondary }}>
                  Profile
                </h3>
                <p className="text-sm leading-relaxed">{summary}</p>
              </div>
            )}

            {section.id === 'experience' && experience.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: colors.secondary }}>
                  Experience
                </h3>
                <div className="space-y-4">
                  {experience.map((exp) => (
                    <article key={exp.id} className="p-3 rounded-xl" style={{ backgroundColor: colors.background }}>
                      <div className="flex justify-between flex-wrap gap-2">
                        <div>
                          <h4 className="text-base font-semibold" style={{ color: colors.primary }}>
                            {exp.jobTitle}
                          </h4>
                          <p className="text-xs uppercase tracking-wide" style={{ color: colors.secondary }}>
                            {exp.company}
                            {exp.location && ` • ${exp.location}`}
                          </p>
                        </div>
                        <span className="text-xs font-medium px-3 py-1 rounded-full" style={{ backgroundColor: colors.accent + '20', color: colors.accent }}>
                          {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                        </span>
                      </div>
                      {exp.description && <p className="text-xs mt-2">{exp.description}</p>}
                      {exp.bulletPoints.filter((point) => point.trim()).length > 0 && (
                        <ul className="text-xs mt-2 space-y-1">
                          {exp.bulletPoints.filter((point) => point.trim()).map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1 w-1 h-1 rounded-full" style={{ backgroundColor: colors.primary }} />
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
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: colors.secondary }}>
                  Projects
                </h3>
                <div className="space-y-3">
                  {projects.map((project) => (
                    <article key={project.id} className="p-3 rounded-xl border" style={{ borderColor: colors.accent + '30' }}>
                      <div className="flex justify-between gap-3 flex-wrap">
                        <h4 className="font-semibold text-sm">{project.title}</h4>
                        {(project.startDate || project.endDate) && (
                          <span className="text-xs font-medium" style={{ color: colors.secondary }}>
                            {formatDate(project.startDate)} {project.endDate && `- ${formatDate(project.endDate)}`}
                          </span>
                        )}
                      </div>
                      <p className="text-xs mt-2">{project.description}</p>
                      {project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {project.technologies.map((tech) => (
                            <span key={tech} className="px-2 py-1 text-[11px] rounded-full" style={{ backgroundColor: colors.primary + '10', color: colors.primary }}>
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                      {(project.liveUrl || project.githubUrl) && (
                        <div className="text-xs mt-2 space-x-3">
                          {project.liveUrl && <span>Live: {project.liveUrl}</span>}
                          {project.githubUrl && <span>Code: {project.githubUrl}</span>}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            )}

            {section.id === 'education' && education.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: colors.secondary }}>
                  Education
                </h3>
                <div className="space-y-3">
                  {education.map((edu) => (
                    <article key={edu.id} className="flex justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-semibold">{edu.degree}</h4>
                        <p className="text-xs" style={{ color: colors.secondary }}>
                          {edu.institution}
                          {edu.location && ` • ${edu.location}`}
                        </p>
                        {edu.honors && <p className="text-xs italic">{edu.honors}</p>}
                      </div>
                      <div className="text-xs text-right">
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
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] mb-3" style={{ color: colors.secondary }}>
                  Skills Snapshot
                </h3>
                {skills.mode === 'simple' ? (
                  <div className="flex flex-wrap gap-2">
                    {skills.simple.map((skill) => (
                      <span key={skill} className="px-3 py-1 text-[11px] rounded-full" style={{ backgroundColor: colors.accent + '20', color: colors.accent }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {skills.categorized.map((category) => (
                      <div key={category.id}>
                        <p className="text-xs font-semibold mb-1" style={{ color: colors.primary }}>
                          {category.name}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {category.skills.map((skill) => (
                            <span key={skill} className="px-2 py-1 text-[11px] rounded-full border" style={{ borderColor: colors.primary + '40' }}>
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
              <div className="space-y-4">
                {customSections.filter((custom) => custom.visible).map((custom) => (
                  <article key={custom.id}>
                    <h3 className="text-sm font-semibold mb-2" style={{ color: colors.primary }}>
                      {custom.title}
                    </h3>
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
          );
        })}
      </div>
    </div>
  );
};
