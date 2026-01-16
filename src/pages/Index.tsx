import React from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Palette, Download, Zap, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
// Using public SVG logo to avoid import/canvas issues

const HERO_TEMPLATE_IMAGES = [
  { id: 'business-professional', src: `${import.meta.env.BASE_URL}templates_thumb/businessprofessional.png`, label: 'Business Professional', alt: 'Business Professional resume template preview' },
  { id: 'modern-minimal', src: `${import.meta.env.BASE_URL}templates_thumb/mordernminimal.png`, label: 'Modern Minimal', alt: 'Modern Minimal resume template preview' },
  { id: 'elegant-timeline', src: `${import.meta.env.BASE_URL}templates_thumb/eleganttimeline.png`, label: 'Elegant Timeline', alt: 'Elegant Timeline resume template preview' },
  { id: 'tech-sidebar', src: `${import.meta.env.BASE_URL}templates_thumb/techsidebar.png`, label: 'Tech Sidebar', alt: 'Tech Sidebar resume template preview' },
  { id: 'creative-modern', src: `${import.meta.env.BASE_URL}templates_thumb/creativemordern.png`, label: 'Creative Modern', alt: 'Creative Modern resume template preview' },
  { id: 'executive-sidebar', src: `${import.meta.env.BASE_URL}templates_thumb/executivesidebar.png`, label: 'Executive Sidebar', alt: 'Executive Sidebar resume template preview' },
  { id: 'executive-classic', src: `${import.meta.env.BASE_URL}templates_thumb/excecuitveclassic.png`, label: 'Executive Classic', alt: 'Executive Classic resume template preview' },
  { id: 'classic', src: `${import.meta.env.BASE_URL}templates_thumb/classic.png`, label: 'Classic', alt: 'Classic resume template preview' },
  { id: 'minimal-compact', src: `${import.meta.env.BASE_URL}templates_thumb/minimalcompact.png`, label: 'Minimal Compact', alt: 'Minimal Compact resume template preview' },
  { id: 'compact-grid', src: `${import.meta.env.BASE_URL}templates_thumb/compact%20grid.png`, label: 'Compact Grid', alt: 'Compact Grid resume template preview' },
  { id: 'bold-banner', src: `${import.meta.env.BASE_URL}templates_thumb/boldbanner.png`, label: 'Bold Banner', alt: 'Bold Banner resume template preview' },
  { id: 'blue-steel', src: `${import.meta.env.BASE_URL}templates_thumb/bluesteel.png`, label: 'Blue Steel', alt: 'Blue Steel resume template preview' },
  { id: 'dual-tone', src: `${import.meta.env.BASE_URL}templates_thumb/dualtone.png`, label: 'Dual Tone', alt: 'Dual Tone resume template preview' },
  { id: 'finance', src: `${import.meta.env.BASE_URL}templates_thumb/finance.png`, label: 'Finance', alt: 'Finance resume template preview' },
  { id: 'harvard-column', src: `${import.meta.env.BASE_URL}templates_thumb/harvard.png`, label: 'Harvard Column', alt: 'Harvard Column resume template preview' },
  { id: 'obsidian-edge', src: `${import.meta.env.BASE_URL}templates_thumb/obsidian%20edge.png`, label: 'Obsidian Edge', alt: 'Obsidian Edge resume template preview' },
  { id: 'quicksilver', src: `${import.meta.env.BASE_URL}templates_thumb/quicksilver.png`, label: 'Quicksilver', alt: 'Quicksilver resume template preview' },
  { id: 'simply-blue', src: `${import.meta.env.BASE_URL}templates_thumb/sinplyblue.png`, label: 'Simply Blue', alt: 'Simply Blue resume template preview' },
  { id: 'steady-form', src: `${import.meta.env.BASE_URL}templates_thumb/steadyform.png`, label: 'Steady Form', alt: 'Steady Form resume template preview' },
  { id: 'timeline-focus', src: `${import.meta.env.BASE_URL}templates_thumb/timelinefocus.png`, label: 'Timeline Focus', alt: 'Timeline Focus resume template preview' },
  { id: 'vibrant-gradient', src: `${import.meta.env.BASE_URL}templates_thumb/vibrabtgradient.png`, label: 'Vibrant Gradient', alt: 'Vibrant Gradient resume template preview' },
] as const;

const Index = () => {
  const [activeTemplateIndex, setActiveTemplateIndex] = React.useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = React.useState(false);
  const resumeTimeoutRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (isCarouselPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveTemplateIndex((prev) => (prev + 1) % HERO_TEMPLATE_IMAGES.length);
    }, 2500);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isCarouselPaused]);

  React.useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, []);

  const scheduleResume = () => {
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
    }

    resumeTimeoutRef.current = window.setTimeout(() => {
      setIsCarouselPaused(false);
      resumeTimeoutRef.current = null;
    }, 6000);
  };

  const handleTemplateSelection = (index: number) => {
    setActiveTemplateIndex(index);
    setIsCarouselPaused(true);
    scheduleResume();
  };

  const handleCarouselPause = (pause: boolean) => {
    if (pause) {
      setIsCarouselPaused(true);
      if (resumeTimeoutRef.current) {
        window.clearTimeout(resumeTimeoutRef.current);
        resumeTimeoutRef.current = null;
      }
      return;
    }

    setIsCarouselPaused(false);
  };

  // Return inline styles for stacked carousel effect based on signed distance from active
  const getCardStyles = (index: number): React.CSSProperties => {
    const len = HERO_TEMPLATE_IMAGES.length;
    let diff = index - activeTemplateIndex;
    const half = Math.floor(len / 2);

    // wrap difference into range [-half, half]
    if (diff > half) diff -= len;
    if (diff < -half) diff += len;

    const abs = Math.abs(diff);

    // helper to produce transform with horizontal offset proportional to diff
    const xOffset = diff * 18; // percent

    const base: React.CSSProperties = {
      top: '50%',
      left: '50%',
      // GPU-accelerated transition for transform and opacity
      transition: 'transform 560ms cubic-bezier(.2,.9,.3,1), opacity 420ms ease-out',
      willChange: 'transform, opacity',
      backfaceVisibility: 'hidden',
      transformStyle: 'preserve-3d',
      WebkitBackfaceVisibility: 'hidden',
      WebkitTransformStyle: 'preserve-3d',
    } as React.CSSProperties;

    if (abs === 0) {
      return {
        ...base,
        transform: `translate(-50%, -50%) translateX(0) translateY(0) scale(1)`,
        zIndex: 20,
        opacity: 1,
        width: '86%',
        height: '86%',
        objectFit: 'contain',
      } as React.CSSProperties;
    }

    if (abs === 1) {
      return {
        ...base,
        transform: `translate(-50%, -50%) translateX(${xOffset}%) translateY(8px) scale(0.96)`,
        zIndex: 18,
        opacity: 0.98,
        width: '82%',
        height: '82%',
        objectFit: 'contain',
      } as React.CSSProperties;
    }

    if (abs === 2) {
      return {
        ...base,
        transform: `translate(-50%, -50%) translateX(${xOffset}%) translateY(16px) scale(0.92)`,
        zIndex: 16,
        opacity: 0.85,
        width: '78%',
        height: '78%',
        objectFit: 'contain',
      } as React.CSSProperties;
    }

    if (abs === 3) {
      return {
        ...base,
        transform: `translate(-50%, -50%) translateX(${xOffset}%) translateY(24px) scale(0.88)`,
        zIndex: 14,
        opacity: 0.6,
        width: '74%',
        height: '74%',
        objectFit: 'contain',
      } as React.CSSProperties;
    }

    // distant cards: push further and hide
    return {
      ...base,
      transform: `translate(-50%, -50%) translateX(${xOffset * 1.6}%) translateY(28px) scale(0.84)`,
      zIndex: 12,
      opacity: 0,
      width: '72%',
      height: '72%',
      objectFit: 'contain',
    } as React.CSSProperties;
  };

  return (
    <div className="min-h-screen bg-gradient-secondary overflow-x-hidden">
      {/* Hero Section */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-12 max-w-full overflow-x-hidden">
        <section className="grid grid-cols-1 md:grid-cols-[55%_45%] items-start gap-10 w-full pt-8 md:pt-10 lg:pt-12">
          <div className="pt-6 max-w-[560px] w-full mx-auto md:mx-0 px-1 sm:px-0 pl-8 md:pl-10 lg:pl-12">
            {/* logo removed from hero (now in navbar) */}

            <h1 className="uppercase font-semibold text-[15px] lg:text-lg xl:text-xl 2xl:text-2xl text-gray-700 dark:text-gray-200 tracking-[-0.1px] lg:tracking-[-0.2px] xl:tracking-[-0.3px] 2xl:tracking-[-0.4px] lg:[word-spacing:0.5px]">
              Free Online Resume Builder
            </h1>

            <h2 className="hero-heading font-black text-4xl tracking-[-1.5px] 500:text-5xl md:text-4xl 500:tracking-[-2px] md:tracking-[-1.5px] mq9:text-5xl mq9:tracking-[-2px] lg:tracking-[-2.5px] lg:text-6xl xl:text-7xl 2xl:text-[80px] xl:tracking-[-3px] 2xl:tracking-[-3.5px] 4xl:text-[92px] 4xl:tracking-[-5px] 4xl:leading-[1.05] text-black dark:text-white mt-3 lg:mt-4 xl:mt-5 2xl:mt-6 4xl:mt-5.5">
              Build a job-winning resume for free
            </h2>

            <p className="mt-4 lg:mt-6 text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-[520px] lg:max-w-[560px] lg:text-[20px] xl:text-[22px] 2xl:text-[24px] 4xl:text-[28px] 4xl:mt-8">
              Build your brand-new resume in as little as 5 minutes.
            </p>

            <a className="border-none cursor-pointer appearance-none touch-manipulation flex items-center justify-center text-center focus-visible:outline-blue-600 bg-indigo-600 text-white h-14 sm:h-15 lg:mt-10 mt-7 lg:h-20 w-full sm:w-max rounded-xl px-6 sm:px-8 text-base font-bold tracking-[0px] mq9:h-18 mq9:text-lg lg:text-xl 4xl:mt-12" href="/resumebuilder">
              <span className="inline-block text-center">Get started – it's free ✨</span>
            </a>

            
          </div>

          <div className="flex justify-center order-2 mt-10 md:mt-0 md:order-2 pr-0 md:pr-6 lg:pr-8">
            <div className="w-full max-w-[520px]">
              <div
                className="relative w-full min-h-[520px] overflow-visible"
                onMouseEnter={() => handleCarouselPause(true)}
                onMouseLeave={() => handleCarouselPause(false)}
              >
                {HERO_TEMPLATE_IMAGES.map((template, index) => (
                  <Link key={template.id} to={`/resumebuilder?template=${encodeURIComponent(template.id)}`} onClick={() => handleTemplateSelection(index)}>
                    <img
                      src={template.src}
                      alt={template.alt}
                      loading="lazy"
                      style={getCardStyles(index)}
                      className={`absolute rounded-lg drop-shadow-2xl select-none`}
                    />
                  </Link>
                ))}
              </div>

              {/* Template selector pills and preview caption removed — showing only stacked templates */}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-12 mb-16">
          <div className="flex flex-col items-center text-center">
            <div className="bg-primaryBlack flex size-10 md:size-12 items-center justify-center rounded-md">
              <Zap className="size-6.5 md:size-8 text-homeBackgroundColor" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-3 lg:mt-4">ATS-Friendly</h3>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="bg-primaryBlack flex size-10 md:size-12 items-center justify-center rounded-md">
              <Palette className="size-6.5 md:size-8 text-homeBackgroundColor" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-3 lg:mt-4">20+ Professional Templates</h3>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="bg-primaryBlack flex size-10 md:size-12 items-center justify-center rounded-md">
              <Download className="size-6.5 md:size-8 text-homeBackgroundColor" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-3 lg:mt-4">PDF Download</h3>
          </div>
        </div>

        {/* How it works — mirror learn.html structure (image left, text right on md+) */}
        <section className="mt-12 mb-20">
          <h2 className="heading-xl md:heading-2xl lg:heading-3xl xl:heading-4xl font-black text-center">How RESUMELY works</h2>

          <div className="grid grid-cols-1 gap-12 2xl:gap-14 mt-8 md:mt-12 lg:mt-16 xl:mt-20 justify-items-center">
            {/* Step 1 */}
            <div className="grid grid-cols-1 md:grid-cols-[4fr_5fr] lg:grid-cols-[1fr_1fr] gap-5 md:gap-8 lg:gap-16 2xl:gap-20 w-auto items-center max-w-[440px] md:max-w-full mx-auto">
              <div className="w-full md:max-w-1/2 lg:max-w-[480px] 2xl:max-w-[500px] md:justify-self-end">
                <img src={`${import.meta.env.BASE_URL}steps/addcontent.png`} alt="Quickly add your resume content" className="lazy max-w-[500px] lg:max-w-none w-full rounded-lg how-step-img object-contain max-h-[340px] md:max-h-[420px] lg:max-h-[420px]" />
              </div>
              <div className="pl-3 sm:pl-5 lg:px-0">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl lg:tracking-[-0.5px] xl:tracking-[-1px] text-gray-900 dark:text-white">1. Add content</h3>
                <p className="text-base text-gray-600 dark:text-gray-300 mt-2 sm:text-lg sm:mt-3 lg:text-xl lg:leading-relaxed lg:mt-5 max-w-[380px] sm:max-w-[460px]">
                  Build your resume — we'll guide you every step of the way to ensure it's professional and polished.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-1 md:grid-cols-[4fr_5fr] lg:grid-cols-[1fr_1fr] gap-5 md:gap-8 lg:gap-16 2xl:gap-20 w-auto items-center max-w-[440px] md:max-w-full mx-auto">
              <div className="pl-3 sm:pl-5 lg:px-0 order-2 md:order-1">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl lg:tracking-[-0.5px] xl:tracking-[-1px] text-gray-900 dark:text-white">2. Design effortlessly</h3>
                <p className="text-base text-gray-600 dark:text-gray-300 mt-2 sm:text-lg sm:mt-3 lg:text-xl lg:leading-relaxed lg:mt-5 max-w-[380px] sm:max-w-[460px]">
                  Choose from professional templates and customize every detail to suit your style and career.
                </p>
              </div>
              <div className="w-full md:max-w-1/2 lg:max-w-[480px] 2xl:max-w-[500px] justify-self-start order-1 md:order-2">
                <img src={`${import.meta.env.BASE_URL}steps/customize.png`} alt="Design effortlessly" className="lazy max-w-[500px] lg:max-w-none w-full rounded-lg how-step-img object-contain max-h-[340px] md:max-h-[420px] lg:max-h-[420px]" />
              </div>
            </div>

            {/* Step 3 (icon used for download) */}
            <div className="grid grid-cols-1 md:grid-cols-[4fr_5fr] lg:grid-cols-[1fr_1fr] gap-5 md:gap-8 lg:gap-16 2xl:gap-20 w-auto items-center max-w-[440px] md:max-w-full mx-auto">
              <div className="w-full md:max-w-1/2 lg:max-w-[480px] 2xl:max-w-[500px] justify-self-end">
                  <img src={`${import.meta.env.BASE_URL}steps/step3-download.svg`} alt="Download and share" className="lazy max-w-[500px] lg:max-w-none w-full rounded-lg how-step-img object-contain max-h-[340px] md:max-h-[420px] lg:max-h-[420px]" />
                </div>
              <div className="pl-3 sm:pl-5 lg:px-0">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl lg:tracking-[-0.5px] xl:tracking-[-1px] text-gray-900 dark:text-white">3. Download & Share</h3>
                <p className="text-base text-gray-600 dark:text-gray-300 mt-2 sm:text-lg sm:mt-3 lg:text-xl lg:leading-relaxed lg:mt-5 max-w-[380px] sm:max-w-[460px]">
                  Download your resume as a PDF.
                </p>
              </div>
            </div>
          </div>
        </section>
        <div className="flex justify-center mt-6 mb-12">
          <Link to="/resume-templates" className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow hover:opacity-90">
            View resume templates
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Index;
