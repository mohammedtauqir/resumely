import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { ResumeData } from '../../../types/resume';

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

export const WarriorRedTemplate: React.FC<TemplateProps> = ({ data }) => {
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
    personalInfo.website && { icon: Globe, value: personalInfo.website },
    personalInfo.linkedin && { icon: Linkedin, value: personalInfo.linkedin },
    personalInfo.github && { icon: Github, value: personalInfo.github }
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; value: string }[];

  return (
    <div
      className="w-full h-full"
      style={{
        fontFamily: fontFamily || 'Poppins, system-ui, sans-serif',
        fontSize: typeof fontSize === 'number' ? `${fontSize}px` : undefined,
        color: '#111827',
        backgroundColor: '#fdf2f2'
      }}
    >
      <div className="w-full h-full" style={{ backgroundColor: colors.background || '#ffffff' }}>
        <header className="p-8 text-white" style={{ background: `linear-gradient(120deg, ${colors.primary}, ${colors.secondary || '#f87171'})` }}>
          <div className="flex flex-row items-end justify-between gap-6 flex-nowrap">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight mt-2">{personalInfo.fullName || 'Your Name'}</h1>
              {personalInfo.jobTitle ? (
                <p className="text-lg text-white/80 mt-1">{personalInfo.jobTitle}</p>
              ) : null}
            </div>
            <div className="bg-white/10 rounded-2xl p-4 backdrop-blur flex-shrink-0">
              <div className="grid gap-2 text-sm">
                {contactRows.map((row, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <row.icon className="w-4 h-4 text-white" />
                    <span className="text-white/90">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {summary && (
            <p className="mt-6 text-base leading-relaxed text-white/90">
              {summary}
            </p>
          )}
        </header>

        <main className="p-8 space-y-6">
          {orderedSections.map((section) => (
            <section key={section.id} className="rounded-3xl border-2 p-5" style={{ borderColor: colors.primary || '#b91c1c', backgroundColor: '#fff7f7' }}>
              <div className="flex items-center justify-between mb-3">
                </div>

                {section.id === 'experience' && experience.length > 0 && (
                  <>
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="text-xs uppercase tracking-[0.5em] text-red-800">{section.title}</h2>
                    </div>
                <div className="space-y-4">
                  {experience.map((exp) => (
                    <article key={exp.id} className="bg-white rounded-2xl border border-red-100 p-4 shadow-sm">
                      <div className="flex flex-wrap justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-semibold text-red-900">{exp.jobTitle}</h3>
                          <p className="text-sm text-red-700">{exp.company}</p>
                        </div>
                        <span className="text-xs font-semibold text-red-800 px-3 py-1 rounded-full bg-red-100">
                          {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                        </span>
                      </div>
                      {exp.location && <p className="text-xs text-red-500 mt-1">{exp.location}</p>}
                      {exp.description && <p className="text-sm mt-2 text-slate-700">{exp.description}</p>}
                      {exp.bulletPoints.filter((point) => point.trim()).length > 0 && (
                        <ul className="mt-2 space-y-1 text-sm text-slate-800">
                          {exp.bulletPoints.filter((point) => point.trim()).map((point, idx) => (
                            <li key={idx} className="flex gap-2">
                              <span className="text-red-600">-</span>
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
                <>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xs uppercase tracking-[0.5em] text-red-800">{section.title}</h2>
                  </div>
                <div className="grid gap-3">
                  {projects.map((project) => (
                    <article key={project.id} className="bg-white rounded-2xl border border-red-100 p-4">
                      <div className="flex flex-wrap justify-between gap-2">
                        <h3 className="text-base font-semibold text-red-900">{project.title}</h3>
                        {(project.startDate || project.endDate) && (
                          <span className="text-xs text-red-700">
                            {formatDate(project.startDate)} {project.endDate && `- ${formatDate(project.endDate)}`}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-700 mt-1">{project.description}</p>
                      {project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {project.technologies.map((tech) => (
                            <span key={tech} className="text-xs px-2 py-0.5 rounded-full bg-red-50 text-red-800 border border-red-100">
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
                <>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xs uppercase tracking-[0.5em] text-red-800">{section.title}</h2>
                  </div>
                <div className="space-y-3">
                  {education.map((edu) => (
                    <article key={edu.id} className="bg-white rounded-2xl border border-red-100 p-4">
                      <div className="flex flex-wrap justify-between gap-2">
                        <div>
                          <h3 className="text-base font-semibold text-red-900">{edu.degree}</h3>
                          <p className="text-sm text-red-700">{edu.institution}</p>
                          {edu.location && <p className="text-xs text-red-500">{edu.location}</p>}
                        </div>
                        <div className="text-right text-xs text-red-700">
                          <p>{edu.graduationYear}</p>
                          {edu.gpa && <p>GPA: {edu.gpa}</p>}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {section.id === 'skills' && hasSkills && (
                <>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xs uppercase tracking-[0.5em] text-red-800">{section.title}</h2>
                  </div>
                <div className="flex flex-wrap gap-2">
                  {skills.mode === 'simple'
                    ? skills.simple.map((skill) => (
                        <span key={skill} className="text-xs font-semibold px-3 py-1 rounded-full bg-white text-red-900 border border-red-200">
                          {skill}
                        </span>
                      ))
                    : skills.categorized.map((category) => (
                        <div key={category.id} className="bg-white rounded-2xl border border-red-100 p-3">
                          <p className="text-sm font-semibold text-red-900">{category.name}</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {category.skills.map((skill) => (
                              <span key={skill} className="text-xs px-2 py-0.5 rounded-full bg-red-50 text-red-800 border border-red-100">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                </div>
              )}

              {section.id === 'summary' && summary && (
                <>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xs uppercase tracking-[0.5em] text-red-800">{section.title}</h2>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{summary}</p>
                </>
              )}

              {section.id === 'custom' && customSections.length > 0 && (
                <div className="grid gap-3">
                  {customSections.filter((custom) => custom.visible).map((custom) => (
                    <article key={custom.id} className="bg-white rounded-2xl border border-red-100 p-4">
                      <h4 className="text-xs uppercase tracking-[0.4em] text-red-800">{custom.title}</h4>
                      {custom.type === 'bullets' ? (
                        <ul className="mt-2 space-y-1 text-sm text-slate-800">
                          {splitBullets(custom.content).map((line, idx) => (
                            <li key={idx} className="flex gap-2">
                              <span className="text-red-600">*</span>
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm mt-2 text-slate-700">{custom.content}</p>
                      )}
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
