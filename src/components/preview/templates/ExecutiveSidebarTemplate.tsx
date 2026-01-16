import React from 'react';
import { ResumeData } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { resolveFontSize } from '../../../lib/typography';
import { extractProfileUsername, normalizeProfileUrl } from '../../../lib/utils';

interface TemplateProps {
  data: ResumeData;
}

export const ExecutiveSidebarTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experience, education, projects, skills, customSections, sections, colors, fontSize, fontFamily } = data;
  const baseFontSize = resolveFontSize(fontSize);

  const visibleSections = sections.filter((section) => section.visible).sort((a, b) => a.order - b.order);
  const hasSkills =
    skills && (
      (skills.mode === 'simple' && (skills.simple?.length ?? 0) > 0) ||
      (skills.mode === 'categorized' && (skills.categorized?.some((c) => (c.skills?.length ?? 0) > 0)))
    );

  const leftCustomSections = customSections
    .filter((section) => section.visible && section.placement === 'left')
    .sort((a, b) => a.order - b.order);
  const rightCustomSections = customSections
    .filter((section) => section.visible && section.placement !== 'left')
    .sort((a, b) => a.order - b.order);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(`${dateStr}-01`);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatBulletPoints = (content: string) =>
    content
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => line.replace(/^[•\-*]\s*/, ''));

  return (
    <div
      className="w-full h-full flex leading-relaxed template-root items-stretch"
      style={{ fontFamily: fontFamily || 'Playfair Display, serif', color: colors.text, fontSize: `${baseFontSize}px`, height: '100%' }}
    >
      <aside className="w-2/5 min-h-full relative flex" style={{ minHeight: '100vh' }}>
        <div className="absolute inset-0" style={{ backgroundColor: colors.primary }} />
        <div className="relative z-10 w-full p-6 flex flex-col gap-6" style={{ color: '#f8fafc' }}>
        <div>
          <h1 className="text-3xl font-semibold">{personalInfo.fullName || 'Your Name'}</h1>
          {personalInfo.jobTitle ? (
            <p className="text-base opacity-80">{personalInfo.jobTitle}</p>
          ) : null}
        </div>

        {(
          personalInfo.email ||
          personalInfo.phone ||
          personalInfo.location ||
          personalInfo.website ||
          personalInfo.linkedin ||
          personalInfo.github
        ) && (
          <div>
            <h3 className="text-xs tracking-[0.3em] mb-2">CONTACT</h3>
            <div className="space-y-1.5 text-xs">
              {personalInfo.email && (
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5" />
                  {personalInfo.email}
                </p>
              )}
              {personalInfo.phone && (
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5" />
                  {personalInfo.phone}
                </p>
              )}
              {personalInfo.location && (
                <p className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5" />
                  {personalInfo.location}
                </p>
              )}
              {personalInfo.website && (
                <p className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5" />
                  {personalInfo.website}
                </p>
              )}
              {personalInfo.linkedin && (
                <p className="flex items-center gap-2">
                  <Linkedin className="w-3.5 h-3.5" />
                  <a href={normalizeProfileUrl(personalInfo.linkedin, 'linkedin')} target="_blank" rel="noopener noreferrer" className="hover:underline">{extractProfileUsername(personalInfo.linkedin)}</a>
                </p>
              )}
              {personalInfo.github && (
                <p className="flex items-center gap-2">
                  <Github className="w-3.5 h-3.5" />
                  <a href={normalizeProfileUrl(personalInfo.github, 'github')} target="_blank" rel="noopener noreferrer" className="hover:underline">{extractProfileUsername(personalInfo.github)}</a>
                </p>
              )}
            </div>
          </div>
        )}

        {visibleSections.some((section) => section.id === 'skills') && hasSkills && (
          <div>
            <h3 className="text-xs tracking-[0.3em] mb-2">SKILLS</h3>
            {skills.mode === 'simple' ? (
              <div className="flex flex-wrap gap-1">
                {skills.simple.map((skill) => (
                  <span key={skill} className="px-2 py-0.5 rounded-full text-[10px] border border-white/30">
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {skills.categorized.map((category) => (
                  <div key={category.id}>
                    <p className="font-semibold">{category.name}</p>
                    <p className="text-xs opacity-80">{category.skills.join(', ')}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {visibleSections.some((section) => section.id === 'education') && education.length > 0 && (
          <div>
            <h3 className="text-xs tracking-[0.3em] mb-2">EDUCATION</h3>
            <div className="space-y-2">
              {education.map((edu) => (
                <div key={edu.id}>
                  <p className="font-semibold">{edu.degree}</p>
                  <p className="text-xs">{edu.institution}</p>
                  <p className="text-xs opacity-80">{edu.graduationYear}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {leftCustomSections.length > 0 && (
          <div>
            {leftCustomSections.map((section) => (
              <div key={section.id} className="mb-3">
                <h3 className="text-xs tracking-[0.3em] mb-2">{section.title.toUpperCase()}</h3>
                {section.type === 'bullets' ? (
                  <ul className="ml-4 list-disc space-y-1 text-xs">
                    {formatBulletPoints(section.content).map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs opacity-90">{section.content}</p>
                )}
              </div>
            ))}
          </div>
        )}
        </div>
      </aside>

      <main className="w-3/5 p-8 bg-white space-y-6" style={{ color: colors.text }}>
        {visibleSections.some((section) => section.id === 'summary') && summary && (
          <section>
            <h3 className="text-sm font-semibold tracking-[0.3em] mb-2" style={{ color: colors.secondary }}>
              SUMMARY
            </h3>
            <p className="text-justify">{summary}</p>
          </section>
        )}

        {visibleSections.some((section) => section.id === 'experience') && experience.length > 0 && (
          <section>
            <h3 className="text-sm font-semibold tracking-[0.3em] mb-3" style={{ color: colors.secondary }}>
              EXPERIENCE
            </h3>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id} className="page-break-inside-avoid">
                  <div className="flex items-center justify-between text-xs">
                    <p className="font-semibold text-base" style={{ color: colors.primary }}>
                      {exp.jobTitle}
                    </p>
                    <span style={{ color: colors.secondary }}>
                      {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <p className="text-xs mb-1" style={{ color: colors.secondary }}>
                    {exp.company}
                    {exp.location && ` • ${exp.location}`}
                  </p>
                  {exp.description && <p className="text-xs mb-1">{exp.description}</p>}
                  {exp.bulletPoints.filter((point) => point.trim()).length > 0 && (
                    <ul className="list-disc ml-5 space-y-1">
                      {exp.bulletPoints
                        .filter((point) => point.trim())
                        .map((point, idx) => (
                          <li key={idx} className="text-xs">
                            {point}
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {visibleSections.some((section) => section.id === 'projects') && projects.length > 0 && (
          <section>
            <h3 className="text-sm font-semibold tracking-[0.3em] mb-3" style={{ color: colors.secondary }}>
              KEY PROJECTS
            </h3>
            <div className="space-y-3">
              {projects.map((project) => (
                <div key={project.id}>
                  <div className="flex items-center justify-between text-xs">
                    <p className="font-semibold">{project.title}</p>
                    {(project.startDate || project.endDate) && (
                      <span style={{ color: colors.secondary }}>
                        {formatDate(project.startDate || '')}
                        {project.endDate && ` - ${formatDate(project.endDate)}`}
                      </span>
                    )}
                  </div>
                  <p className="text-xs mt-1">{project.description}</p>
                  {project.technologies.length > 0 && (
                    <p className="text-[11px] mt-1">
                      <strong>Stack:</strong> {project.technologies.join(', ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {visibleSections.some((section) => section.id === 'custom') && rightCustomSections.length > 0 && (
          <section>
            <h3 className="text-sm font-semibold tracking-[0.3em] mb-3" style={{ color: colors.secondary }}>
              ADDITIONAL DETAILS
            </h3>
            <div className="space-y-3">
              {rightCustomSections.map((section) => (
                <div key={section.id}>
                  <p className="font-semibold" style={{ color: colors.primary }}>
                    {section.title}
                  </p>
                  {section.type === 'bullets' ? (
                    <ul className="list-disc ml-5 space-y-1 text-xs">
                      {formatBulletPoints(section.content).map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs">{section.content}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
