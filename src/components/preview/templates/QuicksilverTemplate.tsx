import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin } from 'lucide-react';
import { resolveFontSize } from '../../../lib/typography';
import { extractProfileUsername, normalizeProfileUrl } from '../../../lib/utils';

interface TemplateProps {
  data: ResumeData;
}

export const QuicksilverTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experience, education, projects, skills, customSections, sections, colors, fontSize, fontFamily } = data;
  const baseFontSize = resolveFontSize(fontSize);
  const visibleSections = sections.filter((section) => section.visible).sort((a, b) => a.order - b.order);
  const hasSkills =
    skills && (
      (skills.mode === 'simple' && (skills.simple?.length ?? 0) > 0) ||
      (skills.mode === 'categorized' && (skills.categorized?.some((c) => (c.skills?.length ?? 0) > 0)))
    );
  const sidebarIds = ['summary', 'skills', 'custom'];

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr + '-01');
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatBulletPoints = (content: string) =>
    content.split('\n').filter((line) => line.trim()).map((line) => line.trim().replace(/^[•\-*]\s*/, ''));

  const contactItems = [
    personalInfo.email && { icon: Mail, value: personalInfo.email },
    personalInfo.phone && { icon: Phone, value: personalInfo.phone },
    personalInfo.location && { icon: MapPin, value: personalInfo.location },
    personalInfo.website && { icon: Globe, value: personalInfo.website, href: personalInfo.website },
    personalInfo.linkedin && { icon: Linkedin, value: personalInfo.linkedin, href: normalizeProfileUrl(personalInfo.linkedin, 'linkedin'), provider: 'linkedin' }
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; value: string; href?: string; provider?: string }[];

  const pill = (label: string) => (
    <span key={label} className="px-2 py-0.5 text-[11px] rounded-full" style={{ backgroundColor: colors.accent + '20', color: colors.accent }}>
      {label}
    </span>
  );

  return (
    <div
      className="w-full h-full template-root"
      style={{
        fontFamily: fontFamily || 'Work Sans, sans-serif',
        color: colors.text,
        fontSize: `${baseFontSize}px`,
        lineHeight: 1.4
      }}
    >
      <div className="flex gap-6">
        <aside className="w-[30%] space-y-5">
          <div className="rounded-3xl bg-slate-900 text-white p-5 space-y-4">
            {personalInfo.profileImage && (
              <img
                src={personalInfo.profileImage}
                alt="Profile"
                className="w-20 h-20 rounded-2xl object-cover border border-white/50"
              />
            )}
            <div>
              <h1 className="text-2xl font-semibold text-white">{personalInfo.fullName || 'Your Name'}</h1>
              {personalInfo.jobTitle ? <p className="text-sm opacity-75">{personalInfo.jobTitle}</p> : null}
            </div>
            <div className="space-y-2 text-xs">
              {contactItems.map((item, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <item.icon className="w-4 h-4" />
                  <span>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{item.provider === 'linkedin' ? extractProfileUsername(item.value) : extractProfileUsername(item.value)}</a>
                    ) : (
                      item.value
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {visibleSections.filter((section) => sidebarIds.includes(section.id)).map((section) => (
            <section key={section.id} className="rounded-2xl border p-4" style={{ borderColor: colors.primary + '20' }}>
              {section.id === 'summary' && summary && (
                <p className="text-xs leading-relaxed">{summary}</p>
              )}

              {section.id === 'skills' && hasSkills && (
                <div className="flex flex-wrap gap-1">
                  {skills.mode === 'simple'
                    ? skills.simple.map((skill) => pill(skill))
                    : skills.categorized.flatMap((category) => [
                        <span key={category.id} className="text-[11px] font-semibold" style={{ color: colors.primary }}>
                          {category.name}
                        </span>,
                        ...category.skills.map((skill) => pill(skill))
                      ])}
                </div>
              )}

              {section.id === 'custom' && customSections.length > 0 && (
                <div className="space-y-2">
                  {customSections.filter((custom) => custom.visible).map((custom) => (
                    <article key={custom.id}>
                      <h4 className="text-xs font-semibold" style={{ color: colors.primary }}>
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
              )}
            </section>
          ))}
        </aside>

        <main className="w-[70%] space-y-5">
          {visibleSections.filter((section) => !sidebarIds.includes(section.id)).map((section) => (
            <section key={section.id} className="page-break-inside-avoid rounded-3xl bg-white border p-5" style={{ borderColor: colors.secondary + '25' }}>
                {section.id === 'experience' && experience.length > 0 && (
                  <>
                    <h3 className="text-xs uppercase tracking-[0.35em] mb-2" style={{ color: colors.secondary }}>
                      {section.title}
                    </h3>
                <div className="space-y-4">
                  {experience.map((exp) => (
                    <article key={exp.id}>
                      <div className="flex justify-between gap-3 flex-wrap">
                        <div>
                          <h4 className="text-base font-semibold" style={{ color: colors.primary }}>
                            {exp.jobTitle}
                          </h4>
                          <p className="text-sm" style={{ color: colors.secondary }}>
                            {exp.company}
                            {exp.location && ` • ${exp.location}`}
                          </p>
                        </div>
                        <span className="text-[11px] font-medium" style={{ color: colors.secondary }}>
                          {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                        </span>
                      </div>
                      {exp.description && <p className="text-sm mt-2">{exp.description}</p>}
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
                <div className="grid grid-cols-1 gap-3">
                  {projects.map((project) => (
                    <article key={project.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-3">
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
                          {project.technologies.map((tech) => pill(tech))}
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
                        <p className="text-xs" style={{ color: colors.secondary }}>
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
              )}
            </section>
          ))}
        </main>
      </div>
    </div>
  );
};
