import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { ResumeData } from '../../../types/resume';
import { extractProfileUsername, normalizeProfileUrl } from '../../../lib/utils';

interface TemplateProps {
  data: ResumeData;
}

const formatDate = (value?: string) => {
  if (!value) return '';
  const date = new Date(value + '-01');
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

const splitBullets = (content: string) =>
  content.split('\n').map((line) => line.trim()).filter(Boolean);

export const ObsidianEdgeTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, summary, experience, projects, education, skills, customSections, sections, colors, fontFamily, fontSize } = data;
  const orderedSections = sections.filter((section) => section.visible).sort((a, b) => a.order - b.order);
  const hasSkills =
    skills && (
      (skills.mode === 'simple' && (skills.simple?.length ?? 0) > 0) ||
      (skills.mode === 'categorized' && (skills.categorized?.some((c) => (c.skills?.length ?? 0) > 0)))
    );

  const contactRows = [
    personalInfo.email && { icon: Mail, value: personalInfo.email },
    personalInfo.phone && { icon: Phone, value: personalInfo.phone },
    personalInfo.location && { icon: MapPin, value: personalInfo.location },
    personalInfo.website && { icon: Globe, value: personalInfo.website, href: normalizeProfileUrl(personalInfo.website) },
    personalInfo.linkedin && { icon: Linkedin, value: personalInfo.linkedin, href: normalizeProfileUrl(personalInfo.linkedin, 'linkedin') },
    personalInfo.github && { icon: Github, value: personalInfo.github, href: normalizeProfileUrl(personalInfo.github, 'github') }
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; value: string }[];

  return (
    <div
      className="w-full h-full template-root"
      style={{
        fontFamily: fontFamily || 'Inter, system-ui, sans-serif',
        fontSize: typeof fontSize === 'number' ? `${fontSize}px` : undefined,
        color: '#f1f5f9',
        background: 'linear-gradient(135deg, #030712 0%, #0f172a 55%, #020617 100%)',
        minHeight: '100vh',
        boxSizing: 'border-box',
        margin: 0,
        padding: 0,
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        @page { size: auto; margin: 0; }
        html, body { height: 100%; margin: 0; }
        .template-root { min-height: 100vh; margin: 0; padding: 0; }
        .template-svg { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      ` }} />

      {/* full-page inline SVG background (prints reliably without relying on CSS backgrounds) */}
      <svg
        className="template-svg"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: -1,
          pointerEvents: 'none',
          display: 'block'
        }}
      >
        <defs>
          <linearGradient id="obsidian-bg-gradient" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#030712" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#obsidian-bg-gradient)" />
      </svg>

      <header className="p-8 sm:p-10 text-white">
        <div
          className="flex flex-row items-center justify-between gap-6"
          style={{ flexWrap: 'nowrap' }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <h1 className="text-4xl font-semibold tracking-tight" style={{ overflowWrap: 'break-word', color: '#ffffff' }}>
              {personalInfo.fullName || 'Your Name'}
            </h1>
            {personalInfo.jobTitle ? (
              <p className="text-lg text-slate-300 mt-1">{personalInfo.jobTitle}</p>
            ) : null}
          </div>
          <div className="grid gap-3 text-sm" style={{ flexShrink: 0 }}>
            {contactRows.map((row, idx) => (
              <div key={idx} className="flex items-center gap-2 text-slate-300">
                <row.icon className="w-4 h-4" style={{ color: colors.accent || '#38bdf8' }} />
                <span>{(row as any).href ? <a href={(row as any).href} target="_blank" rel="noopener noreferrer" className="hover:underline">{extractProfileUsername(row.value)}</a> : row.value}</span>
              </div>
            ))}
          </div>
        </div>
        {summary && (
          <p className="mt-6 text-base leading-relaxed text-slate-200 border-t border-slate-800 pt-6">
            {summary}
          </p>
        )}
      </header>

      <main className="p-8 sm:p-10 bg-[#020617]">
          <div className="grid gap-5">
            {orderedSections.map((section) => {
              const isSummary = section.id === 'summary';
              const hasContent = isSummary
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
                <section
                  key={section.id}
                  className={
                    isSummary
                      ? 'mb-0'
                      : section.id === 'custom'
                      ? 'mb-0'
                      : 'rounded-3xl bg-[#050b18] border border-slate-800 p-6 shadow-[0px_30px_80px_rgba(0,0,0,0.45)]'
                  }
                >
                  {!isSummary && (
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-xs uppercase tracking-[0.45em] text-slate-400">{section.title}</p>
                      <div className="h-px flex-1 ml-3" style={{ background: 'linear-gradient(90deg, transparent, rgba(148,163,184,0.4))' }} />
                    </div>
                  )}

                  {section.id === 'experience' && experience.length > 0 && (
                    <div className="space-y-5">
                      {experience.map((exp) => (
                        <article key={exp.id} className="grid gap-2">
                          <div className="flex flex-wrap items-start gap-3 justify-between">
                            <div>
                              <h3 className="text-lg font-semibold" style={{ color: colors.accent || '#38bdf8' }}>
                                {exp.company}
                              </h3>
                              <p className="text-sm text-slate-300">{exp.jobTitle}</p>
                            </div>
                            <span className="text-xs font-semibold text-slate-400 px-3 py-1 rounded-full border border-slate-700">
                              {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                            </span>
                          </div>
                          {exp.location && <p className="text-xs text-slate-500">{exp.location}</p>}
                          {exp.description && <p className="text-sm text-slate-200">{exp.description}</p>}
                          {exp.bulletPoints.filter((point) => point.trim()).length > 0 && (
                            <ul className="space-y-1 text-sm text-slate-100">
                              {exp.bulletPoints.filter((point) => point.trim()).map((point, idx) => (
                                <li key={idx} className="flex gap-2">
                                  <span className="text-slate-500">*</span>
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
                    <div className="grid gap-4">
                      {projects.map((project) => (
                        <article key={project.id} className={isSummary ? '' : 'border border-slate-700 rounded-2xl p-4 bg-black/20'}>
                          <div className="flex flex-wrap justify-between gap-3">
                            <h3 className="text-base font-semibold text-white">{project.title}</h3>
                            {(project.startDate || project.endDate) && (
                              <span className="text-xs text-slate-400">
                                {formatDate(project.startDate)} {project.endDate && `- ${formatDate(project.endDate)}`}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-200 mt-1">{project.description}</p>
                          {project.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2">
                              {project.technologies.map((tech) => (
                                <span key={tech} className="text-xs px-2 py-0.5 rounded-full border border-slate-600 text-slate-200">
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  )}

                  {section.id === 'education' && education.length > 0 && (
                    <div className="space-y-3">
                      {education.map((edu) => (
                        <article key={edu.id} className={isSummary ? '' : 'flex flex-wrap justify-between gap-3 text-sm'}>
                          <div>
                            <h3 className="text-base font-semibold text-white">{edu.degree}</h3>
                            <p className="text-slate-300">{edu.institution}</p>
                            {edu.location && <p className="text-xs text-slate-500">{edu.location}</p>}
                          </div>
                          <div className="text-right text-slate-400">
                            <p>{edu.graduationYear}</p>
                            {edu.gpa && <p>GPA: {edu.gpa}</p>}
                          </div>
                        </article>
                      ))}
                    </div>
                  )}

                  {section.id === 'skills' && hasSkills && (
                    <div className="flex flex-wrap gap-2">
                      {skills.mode === 'simple'
                        ? skills.simple.map((skill) => (
                            <span key={skill} className="text-xs px-3 py-1 rounded-full bg-slate-900 border border-slate-700">
                              {skill}
                            </span>
                          ))
                        : skills.categorized.map((category) => (
                            <div key={category.id} className="flex flex-col gap-1 text-sm">
                              <p className="font-semibold text-white">{category.name}</p>
                              <div className="flex flex-wrap gap-1">
                                {category.skills.map((skill) => (
                                  <span key={skill} className="text-xs px-2 py-0.5 rounded bg-slate-900 border border-slate-700">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                    </div>
                  )}

                  {isSummary && !summary && (
                    <p className="text-sm text-slate-200">Add a summary to showcase your professional focus.</p>
                  )}

                  {section.id === 'custom' && customSections.length > 0 && (
                    <div className="grid gap-4">
                      {customSections.filter((custom) => custom.visible).map((custom) => (
                        <article key={custom.id} className="bg-black/20 border border-slate-800 rounded-2xl p-4">
                          <h4 className="text-sm uppercase tracking-[0.3em] text-slate-400">{custom.title}</h4>
                          {custom.type === 'bullets' ? (
                            <ul className="mt-2 space-y-1 text-sm">
                              {splitBullets(custom.content).map((line, idx) => (
                                <li key={idx} className="flex gap-2">
                                  <span className="text-slate-500">•</span>
                                  <span>{line}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-sm mt-2 text-slate-200">{custom.content}</p>
                          )}
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
      </main>
    </div>
  );
};
