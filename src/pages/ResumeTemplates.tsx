import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { TEMPLATE_CONFIGS } from '../types/resume';

// Templates available in `public/templates_thumb`
const TEMPLATES = [
  { id: "classic", title: "Classic", img: `${import.meta.env.BASE_URL}templates_thumb/classic.png` },
  { id: "business-professional", title: "Business Professional", img: `${import.meta.env.BASE_URL}templates_thumb/businessprofessional.png` },
  { id: "modern-minimal", title: "Modern Minimal", img: `${import.meta.env.BASE_URL}templates_thumb/mordernminimal.png` },
  { id: "tech-sidebar", title: "Tech Sidebar", img: `${import.meta.env.BASE_URL}templates_thumb/techsidebar.png` },
  { id: "elegant-timeline", title: "Elegant Timeline", img: `${import.meta.env.BASE_URL}templates_thumb/eleganttimeline.png` },
  { id: "creative-modern", title: "Creative Modern", img: `${import.meta.env.BASE_URL}templates_thumb/creativemordern.png` },
  { id: "executive-sidebar", title: "Executive Sidebar", img: `${import.meta.env.BASE_URL}templates_thumb/executivesidebar.png` },
  { id: "minimal-compact", title: "Minimal Compact", img: `${import.meta.env.BASE_URL}templates_thumb/minimalcompact.png` },
  { id: "vibrant-gradient", title: "Vibrant Gradient", img: `${import.meta.env.BASE_URL}templates_thumb/vibrabtgradient.png` },
  { id: "blue-steel", title: "Blue Steel", img: `${import.meta.env.BASE_URL}templates_thumb/bluesteel.png` },
  { id: "bold-banner", title: "Bold Banner", img: `${import.meta.env.BASE_URL}templates_thumb/boldbanner.png` },
  { id: "dual-tone", title: "Dual Tone", img: `${import.meta.env.BASE_URL}templates_thumb/dualtone.png` },
  { id: "finance", title: "Finance", img: `${import.meta.env.BASE_URL}templates_thumb/finance.png` },
  { id: "harvard-column", title: "Harvard Column", img: `${import.meta.env.BASE_URL}templates_thumb/harvard.png` },
  { id: "obsidian-edge", title: "Obsidian Edge", img: `${import.meta.env.BASE_URL}templates_thumb/obsidian edge.png` },
  { id: "quick-silver", title: "Quicksilver", img: `${import.meta.env.BASE_URL}templates_thumb/quicksilver.png` },
  { id: "simply-blue", title: "Simply Blue", img: `${import.meta.env.BASE_URL}templates_thumb/sinplyblue.png` },
  { id: "steady-form", title: "Steady Form", img: `${import.meta.env.BASE_URL}templates_thumb/steadyform.png` },
  { id: "timeline-focus", title: "Timeline Focus", img: `${import.meta.env.BASE_URL}templates_thumb/timelinefocus.png` },
  { id: "executive-classic", title: "Executive Classic", img: `${import.meta.env.BASE_URL}templates_thumb/excecuitveclassic.png` },
];

const TEMPLATE_DETAILS: Record<string, any> = TEMPLATE_CONFIGS.reduce((acc, t) => {
  acc[t.id] = {
    title: t.name,
    description: t.description,
    // show only category and layout as tags (omit fontFamily)
    tags: [t.category, t.layout],
    colors: t.colorScheme,
    features: t.features,
  };
  return acc;
}, {} as Record<string, any>);

const Section: React.FC<{ name: string; items: { id: string; title: string; img: string }[] }> = ({ name, items }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const openModal = (id: string) => setOpenId(id);
  const closeModal = () => setOpenId(null);

  return (
    <>
      <section className="mt-0 md:mt-2 lg:mt-4 container mx-auto px-4 md:px-6 lg:px-8">

        <div className="w-full mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-6 px-2 sm:px-4 md:px-6 justify-items-center">
          {items.map((t) => (
            <button key={t.id} onClick={() => openModal(t.id)} className="group p-2 block max-w-full w-full text-left">
              <div className="overflow-hidden rounded-lg group-hover:opacity-90 transition-all">
                <img
                  src={t.img}
                  alt={t.title}
                  className="h-auto w-full rounded-lg shadow-lg group-hover:shadow-xl transition-shadow duration-300 object-contain template-thumb-img"
                  style={{ backgroundColor: '#fff' }}
                />
              </div>
              <span className="text-gray-800 dark:text-white text-sm lg:text-base mt-1 block font-bold font-poppins">{t.title}</span>
            </button>
          ))}

        </div>
      </section>

      {openId && (
        <div onMouseDown={(e) => { if (e.target === e.currentTarget) closeModal(); }} className="fixed inset-0 z-[9999] flex items-start md:items-center justify-center bg-black/70 pt-20 md:pt-0 p-4">
          <div className="w-full h-full md:h-auto md:mx-auto md:max-w-5xl flex flex-col md:flex-row bg-transparent">
            <div className="md:w-1/2 w-full h-3/5 md:h-auto bg-slate-800 p-4 flex items-center justify-center">
              <img
                src={(items.find(i => i.id === openId) || items[0]).img}
                alt={(TEMPLATE_DETAILS[openId]?.title) || openId}
                className="w-full h-full md:max-h-[720px] object-contain rounded-md shadow-inner"
              />
            </div>

            <div className="md:w-1/2 w-full h-2/5 md:h-auto bg-slate-900 border-t md:border-t-0 md:border-l border-slate-700 p-6 overflow-auto">
              <h2 className="text-2xl font-semibold mb-2 text-white">{TEMPLATE_DETAILS[openId]?.title || (items.find(i => i.id === openId)?.title)}</h2>
              <p className="text-sm text-slate-300 mb-4">{TEMPLATE_DETAILS[openId]?.description || 'A clean resume template.'}</p>

              <div className="mb-3">
                <div className="text-xs font-semibold text-slate-400 mb-2">Tags</div>
                <div className="flex flex-wrap gap-2">
                  {(TEMPLATE_DETAILS[openId]?.tags || ['resume']).map((tag: string) => (
                    <span key={tag} className="text-xs text-slate-200 bg-slate-800/40 border border-slate-700 px-2 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <div className="text-xs font-semibold text-slate-400 mb-2">Colors:</div>
                <div className="flex items-center gap-2 mb-3">
                  {(TEMPLATE_DETAILS[openId]?.colors || []).map((c: string, idx: number) => (
                    <span key={idx} className="w-4 h-4 rounded-full border" style={{ backgroundColor: c, borderColor: 'rgba(255,255,255,0.12)' }} />
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <div className="text-xs font-semibold text-slate-400 mb-2">Features:</div>
                <ul className="list-disc list-inside text-sm text-slate-200 space-y-1">
                  {(TEMPLATE_DETAILS[openId]?.features || ['Print ready', 'Editable']).map((f: string) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3 mt-6">
                <Link to={`/resumebuilder?template=${encodeURIComponent(openId)}`} className="inline-flex items-center gap-2 px-4 py-2 border border-slate-700 rounded-lg text-white hover:bg-slate-800">
                  <span>Use Template</span>
                </Link>
                <Link to="/resume-templates" onClick={closeModal} className="inline-flex items-center gap-2 px-4 py-2 border border-slate-700 rounded-lg text-white hover:bg-slate-800">
                  <span>Show all templates</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const RECOMMENDED_IDS = [
  'classic',
  'business-professional',
  'finance',
  'harvard-column',
  'executive-classic'
];

const ResumeTemplates: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'recommended'>('all');
  useEffect(() => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    } catch (e) {
      // ignore on non-browser env
    }
  }, []);

  const filtered = filter === 'all' ? TEMPLATES : TEMPLATES.filter(t => RECOMMENDED_IDS.includes(t.id));

  return (
    <main className="flex w-full grow flex-col items-center pageMainY max-w-[1950px]">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 mt-8 md:mt-12 lg:mt-16 mb-6 md:mb-8 lg:mb-10">
        <h1 className="flex flex-col">
          <span className="heading-4xl sm:heading-5xl font-poppins">Free Resume Templates</span>
        </h1>
        <p className="mt-3 lg:mt-4 text-lg lg:text-xl text-gray-600">Choose a template below.</p>

        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-sky-300 ${filter === 'all' ? 'bg-sky-600 text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-200 hover:bg-sky-50'}`}>
            All
          </button>

          <button
            onClick={() => setFilter('recommended')}
            className={`px-4 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-sky-300 ${filter === 'recommended' ? 'bg-sky-600 text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-200 hover:bg-sky-50'}`}>
            Recommended
          </button>
        </div>
      </div>

      <div className="w-full">
        <Section name="Templates" items={filtered} />
      </div>
    </main>
  );
};

export default ResumeTemplates;
