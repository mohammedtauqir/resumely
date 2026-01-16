import React from 'react';
import { useResume } from '../../contexts/ResumeContext';
import { TechSidebarTemplate } from './templates/TechSidebarTemplate';
import { BusinessProfessionalTemplate } from './templates/BusinessProfessionalTemplate';
import { ModernMinimalTemplate } from './templates/ModernMinimalTemplate';
import { ElegantTimelineTemplate } from './templates/ElegantTimelineTemplate';
import { CreativeModernTemplate } from './templates/CreativeModernTemplate';
import { MinimalCompactTemplate } from './templates/MinimalCompactTemplate';
import { VibrantGradientTemplate } from './templates/VibrantGradientTemplate';
import { ExecutiveSidebarTemplate } from './templates/ExecutiveSidebarTemplate';
import { BoldBannerTemplate } from './templates/BoldBannerTemplate';
import { TimelineFocusTemplate } from './templates/TimelineFocusTemplate';
import { DualToneTemplate } from './templates/DualToneTemplate';
import { CompactGridTemplate } from './templates/CompactGridTemplate';
import { ExecutiveClassicTemplate } from './templates/ExecutiveClassicTemplate';
import { HarvardColumnTemplate } from './templates/HarvardColumnTemplate';
import { SimplyBlueTemplate } from './templates/SimplyBlueTemplate';
import { BlueSteelTemplate } from './templates/BlueSteelTemplate';
import { FinanceTemplate } from './templates/FinanceTemplate';
import { SteadyFormTemplate } from './templates/SteadyFormTemplate';
import { QuicksilverTemplate } from './templates/QuicksilverTemplate';
import { ObsidianEdgeTemplate } from './templates/ObsidianEdgeTemplate';
import { ClassicTemplate } from './templates/ClassicTemplate';
import { resolveFontSize, DEFAULT_FONT_SIZE } from '../../lib/typography';
import { OBSIDIAN_PRINT_CONFIG } from '../../types/resume';

export const ResumePreview: React.FC = () => {
  const { state } = useResume();
  const { resumeData } = state;
  const baseFontSize = resolveFontSize(resumeData.fontSize);
  const fontScale = baseFontSize / DEFAULT_FONT_SIZE;
  const previewShellRef = React.useRef<HTMLDivElement | null>(null);
  const initialWidth = typeof window !== 'undefined' ? window.innerWidth - 96 : 760;
  const initialHeight = typeof window !== 'undefined' ? window.innerHeight - 280 : 600;
  const [availableSize, setAvailableSize] = React.useState({
    width: Math.max(320, initialWidth),
    height: Math.max(320, initialHeight)
  });
  const resumeContentRef = React.useRef<HTMLDivElement | null>(null);
  const isA4 = resumeData.pageFormat === 'a4';
  const pageHeightPx = isA4 ? 297 * 3.779 : 11 * 96;
  const pageWidthPx = isA4 ? 210 * 3.779 : 8.5 * 96;
  const PX_PER_INCH = 96;
  const PAGE_PADDING_IN = 0;
  const pagePaddingPx = PAGE_PADDING_IN * PX_PER_INCH;
  const [contentHeightPx, setContentHeightPx] = React.useState(pageHeightPx);

  React.useEffect(() => {
    const target = resumeContentRef.current;
    if (!target) return;
    const updateOverflow = () => {
      setContentHeightPx(target.scrollHeight);
    };
    updateOverflow();
    const resizeObserver = new ResizeObserver(updateOverflow);
    resizeObserver.observe(target);
    const mutationObserver = new MutationObserver(updateOverflow);
    mutationObserver.observe(target, { childList: true, subtree: true, attributes: true, characterData: true });
    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [pagePaddingPx, state.resumeData.template, state.resumeData.sections, state.resumeData.fontSize, state.resumeData.summary, state.resumeData.experience, state.resumeData.projects, state.resumeData.education, state.resumeData.skills]);

  React.useEffect(() => {
    if (!previewShellRef.current || typeof ResizeObserver === 'undefined') return;
    const shell = previewShellRef.current;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      const paddingAdjustment = 16; // account for p-2 container padding (8px per side)
      const width = Math.max(260, entry.contentRect.width - paddingAdjustment);
      const height = Math.max(300, entry.contentRect.height - paddingAdjustment);
      setAvailableSize({ width, height });
    });
    observer.observe(shell);
    return () => observer.disconnect();
  }, []);

  // Prepare/cleanup page-break adjustments before/after print.
  React.useEffect(() => {
    const container = resumeContentRef.current;
    if (!container) return;

    const adjustSectionsForPrint = () => {
      try {
        const rootRect = container.getBoundingClientRect();
        const sections = container.querySelectorAll('.template-root section');
        sections.forEach((el) => {
          const elRect = (el as HTMLElement).getBoundingClientRect();
          const top = elRect.top - rootRect.top + container.scrollTop;
          const height = elRect.height;
          const bottom = top + height;
          const pageIndex = Math.floor(top / pageHeightPx);
          const pageBottom = (pageIndex + 1) * pageHeightPx;

          (el as HTMLElement).classList.remove('force-page-break', 'allow-break');

          // If the block is larger than a full page, allow it to break normally
          if (height >= pageHeightPx - 1) {
            (el as HTMLElement).classList.add('allow-break');
            return;
          }

          // If the block would be split across the page boundary, force it to start on the next page
          if (bottom > pageBottom - 1) {
            (el as HTMLElement).classList.add('force-page-break');
          }
        });
      } catch (e) {
        // swallow
      }
    };

    const cleanupSectionsAfterPrint = () => {
      try {
        const sections = container.querySelectorAll('.template-root section.force-page-break, .template-root section.allow-break');
        sections.forEach((el) => {
          (el as HTMLElement).classList.remove('force-page-break', 'allow-break');
        });
      } catch (e) {
        // swallow
      }
    };

    // Expose global hooks so export flows can call them before capture
    (window as any).__resume_prepare_for_print = adjustSectionsForPrint;
    (window as any).__resume_cleanup_after_print = cleanupSectionsAfterPrint;

    // Browser print hooks
    window.addEventListener('beforeprint', adjustSectionsForPrint);
    window.addEventListener('afterprint', cleanupSectionsAfterPrint);

    return () => {
      (window as any).__resume_prepare_for_print = undefined;
      (window as any).__resume_cleanup_after_print = undefined;
      window.removeEventListener('beforeprint', adjustSectionsForPrint);
      window.removeEventListener('afterprint', cleanupSectionsAfterPrint);
    };
  }, [pageHeightPx]);

  const renderTemplate = () => {
    switch (resumeData.template) {
      case 'tech-sidebar':
        return <TechSidebarTemplate data={resumeData} />;
      case 'business-professional':
        return <BusinessProfessionalTemplate data={resumeData} />;
      case 'modern-minimal':
        return <ModernMinimalTemplate data={resumeData} />;
      case 'elegant-timeline':
        return <ElegantTimelineTemplate data={resumeData} />;
      case 'creative-modern':
        return <CreativeModernTemplate data={resumeData} />;
      case 'minimal-compact':
        return <MinimalCompactTemplate data={resumeData} />;
      case 'vibrant-gradient':
        return <VibrantGradientTemplate data={resumeData} />;
      case 'executive-sidebar':
        return <ExecutiveSidebarTemplate data={resumeData} />;
      case 'bold-banner':
        return <BoldBannerTemplate data={resumeData} />;
      case 'timeline-focus':
        return <TimelineFocusTemplate data={resumeData} />;
      case 'dual-tone':
        return <DualToneTemplate data={resumeData} />;
      case 'compact-grid':
        return <CompactGridTemplate data={resumeData} />;
        case 'executive-classic':
          return <ExecutiveClassicTemplate data={resumeData} />;
        case 'harvard-column':
          return <HarvardColumnTemplate data={resumeData} />;
        case 'simply-blue':
          return <SimplyBlueTemplate data={resumeData} />;
        case 'blue-steel':
          return <BlueSteelTemplate data={resumeData} />;
        case 'finance':
          return <FinanceTemplate data={resumeData} />;
        case 'steady-form':
          return <SteadyFormTemplate data={resumeData} />;
        case 'quicksilver':
          return <QuicksilverTemplate data={resumeData} />;
        case 'obsidian-edge':
          return <ObsidianEdgeTemplate data={resumeData} />;
        case 'classic':
          return <ClassicTemplate data={resumeData} />;
      default:
        return <TechSidebarTemplate data={resumeData} />;
    }
  };

  // Calculate scale to fit within available container width/height responsively
  const pageWidth = pageWidthPx; // base page width in px
  const pageHeight = pageHeightPx; // base page height in px

  // Use viewport to determine available space, fall back to sensible defaults
  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 800;

  const containerWidth = availableSize.width;
  const containerHeight = availableSize.height;

  const scaleWidth = containerWidth / pageWidth;
  const scaleHeight = containerHeight / pageHeight;
  const MIN_SCALE = 0.92;
  const computedScale = Math.min(scaleWidth, scaleHeight, 1);
  const scale = Math.max(computedScale, MIN_SCALE);
  const scaledWidth = pageWidth * scale;
  const dynamicHeightPx = Math.max(contentHeightPx, pageHeight);
  const scaledHeight = dynamicHeightPx * scale;
  const pageCount = Math.max(1, Math.ceil(contentHeightPx / pageHeightPx));
  const pageBoundaries = React.useMemo(() => {
    if (pageCount <= 1) return [] as number[];
    return Array.from({ length: pageCount - 1 }, (_, idx) => ((idx + 1) * pageHeightPx) - pagePaddingPx);
  }, [contentHeightPx, pageHeightPx, pageCount, pagePaddingPx]);

  const isObsidianEdge = resumeData.template === 'obsidian-edge';
  const obsidianGradient = 'linear-gradient(135deg, #030712 0%, #0f172a 55%, #020617 100%)';
  const resumeBackground = isObsidianEdge ? obsidianGradient : '#ffffff';
  const resumeTextColor = isObsidianEdge ? '#f1f5f9' : '#1f2937';

  const resumeContentStyle: React.CSSProperties = {
    width: isA4 ? '210mm' : '8.5in',
    minHeight: isA4 ? '297mm' : '11in',
    height: 'auto',
    fontSize: `${baseFontSize}px`,
    lineHeight: '1.35',
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
    padding: 0,
    backgroundColor: resumeBackground,
    color: resumeTextColor,
    boxSizing: 'border-box',
    transform: `scale(${scale})`,
    transformOrigin: 'top left',
    '--resume-font-scale': fontScale.toString(),
    '--resume-font-base': `${baseFontSize}px`
  };

  // Prepare print-time section page-breaks: when a section won't fully fit
  // in the remaining space on a page, mark it so it starts on the next page.
  React.useEffect(() => {
    const root = resumeContentRef.current;
    if (!root) return;

    const preparePrintSections = () => {
      const sections = Array.from(root.querySelectorAll('section')) as HTMLElement[];
      // remove previous markers
      sections.forEach((s) => s.classList.remove('force-page-break-before'));

      // compute using unscaled dimensions (preview applies `transform: scale()`)
      const currentScale = scale || 1;
      sections.forEach((s) => {
        const top = s.offsetTop / currentScale;
        const height = s.offsetHeight / currentScale;
        const mod = top % pageHeight;
        const remaining = pageHeight - mod;
        // if it doesn't fit, force it to the next page
        if (height > remaining) {
          s.classList.add('force-page-break-before');
        }
      });
    };

    const cleanupPrintSections = () => {
      const sections = Array.from(root.querySelectorAll('section')) as HTMLElement[];
      sections.forEach((s) => s.classList.remove('force-page-break-before'));
    };

    window.addEventListener('beforeprint', preparePrintSections);
    window.addEventListener('afterprint', cleanupPrintSections);

    // Also prepare ahead of time when user triggers export flows that capture DOM
    // (call once on mount to keep preview up-to-date)
    preparePrintSections();

    return () => {
      window.removeEventListener('beforeprint', preparePrintSections);
      window.removeEventListener('afterprint', cleanupPrintSections);
    };
  }, [pageHeight, resumeData, scale]);

  // When switching templates, reset scroll to the top of the preview
  React.useEffect(() => {
    const shell = previewShellRef.current;
    if (!shell) return;
    shell.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [resumeData.template]);

  return (
    <div ref={previewShellRef} className="w-full h-full p-2 overflow-auto flex justify-center items-start">
      <div
        className="relative bg-white rounded-lg shadow-xl w-full max-w-full"
        style={{ maxHeight: '100%', minHeight: scaledHeight, height: scaledHeight }}
        data-print-shell="true"
      >
        <div
          data-print-wrapper="true"
          style={{
            width: `${Math.round(scaledWidth)}px`,
            height: `${Math.round(scaledHeight)}px`,
            maxWidth: '100%',
            margin: '0 auto',
            overflow: 'hidden',
            position: 'relative'
          }}
        >
          <div
            id="resume-content"
            ref={resumeContentRef}
            className="relative print:shadow-none print:rounded-none"
            data-font-scale={fontScale.toFixed(4)}
            data-template={resumeData.template}
            style={resumeContentStyle}
          >
            {/* Ensure Tailwind text- sizing inside the preview scales with the chosen base font size */}
            <style
              dangerouslySetInnerHTML={{
                __html: `
                  #resume-content { --resume-font-scale: ${fontScale.toFixed(4)}; }
                  #resume-content .text-xs { font-size: calc(0.75rem * var(--resume-font-scale)) !important; }
                  #resume-content .text-sm { font-size: calc(0.875rem * var(--resume-font-scale)) !important; }
                  #resume-content .text-base { font-size: calc(1rem * var(--resume-font-scale)) !important; }
                  #resume-content .text-lg { font-size: calc(1.125rem * var(--resume-font-scale)) !important; }
                  #resume-content .text-xl { font-size: calc(1.25rem * var(--resume-font-scale)) !important; }
                  #resume-content .text-2xl { font-size: calc(1.5rem * var(--resume-font-scale)) !important; }
                  #resume-content .text-3xl { font-size: calc(1.875rem * var(--resume-font-scale)) !important; }
                  #resume-content .text-4xl { font-size: calc(2.25rem * var(--resume-font-scale)) !important; }
                `
              }}
            />
            {/* Print CSS to request zero page margins and remove shadows/borders */}
            <style
              dangerouslySetInnerHTML={{
                __html: `
                  /* For multi-page prints: keep sides full-bleed, add top gutter on subsequent pages */
                  @page { size: ${isA4 ? 'A4' : 'Letter'}; margin: ${isObsidianEdge ? `${OBSIDIAN_PRINT_CONFIG.subsequentTopMarginIn}in` : '0.5in'} 0 0 0; }
                  @page :first { margin-top: 0; }
                  @media print {
                    html, body { margin: 0; padding: 0; height: 100%; }
                    /* Remove preview-only decorations */
                    #resume-content { box-shadow: none !important; border-radius: 0 !important; }
                    .print\:hidden { display: none !important; }
                    [data-print-shell="true"],
                    [data-print-wrapper="true"] {
                      width: 100% !important;
                      max-width: 100% !important;
                      margin: 0 !important;
                      padding: 0 !important;
                      height: auto !important;
                    }
                    [data-print-wrapper="true"] { overflow: visible !important; }
                    /* During print avoid fixed positioning so multi-page flow works */
                    .template-root { position: static !important; width: 100% !important; min-height: 100% !important; }
                    /* Ensure the content wrapper doesn't add extra margins when printing */
                    #resume-content { padding: 0 !important; margin: 0 !important; }
                    /* Remove any transform/scale applied for preview so printed layout matches full page */
                    #resume-content { transform: none !important; transform-origin: top left !important; width: 100% !important; height: 100% !important; }
                    /* Force background color/gradient to print across full page */
                    html, body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                    /* Ensure resume content spans full printable width */
                    #resume-content { left: 0 !important; right: 0 !important; width: 100% !important; }
                    #resume-content[data-template='obsidian-edge'] { background: ${obsidianGradient} !important; color: #f1f5f9 !important; }
                    /* Ensure obsidian background only applies when the obsidian template is active */
                    #resume-content[data-template='obsidian-edge'] .template-root { background: ${obsidianGradient} !important; }
                    /* Apply obsidian-only block-keep rules (persisted in OBSIDIAN_PRINT_CONFIG) */
                    ${isObsidianEdge ? OBSIDIAN_PRINT_CONFIG.avoidBreakSelectors.map((sel) => {
                      const safeSel = sel.replace('/', '\\/');
                      return `.template-root ${safeSel}`;
                    }).join(',\n                    ') + `,\n                    .template-root .grid > *,\n                    .template-root .space-y-4 > * {\n                      break-inside: avoid !important;\n                      page-break-inside: avoid !important;\n                      -webkit-column-break-inside: avoid !important;\n                    }\n                    /* Widows/orphans to reduce single-line orphans at page breaks */\n                    .template-root p, .template-root h3, .template-root h2 { widows: 2; orphans: 2; }` : ''}
                    /* Print-only full-bleed background fallback (hidden in preview) */
                    .print-bg-fallback { display: none !important; }
                    @media print {
                      .print-bg-fallback { display: block !important; position: fixed !important; inset: 0 !important; z-index: -1 !important; background: ${resumeBackground} !important; background-size: cover !important; }
                      /* preserve left gap in print for non-Obsidian templates */
                        #resume-content:not([data-template='obsidian-edge']) .resume-inner { padding-left: 0.3in !important; padding-right: 0.12in !important; box-sizing: border-box !important; }
                    }
                      /* Oversize compensation to counter right-side gutters (both edges) */
                        #resume-content, .template-root { width: calc(100% + 0.6in) !important; margin-left: -0.3in !important; margin-right: -0.3in !important; box-sizing: border-box !important; }
                        /* SteadyForm-specific: ensure full-bleed and avoid right gutter when column widths push overflow */
                        #resume-content[data-template='steady-form'],
                        #resume-content[data-template='steady-form'] .template-root {
                          width: calc(100% + 0.7in) !important;
                          margin-left: -0.35in !important;
                          margin-right: -0.35in !important;
                          box-sizing: border-box !important;
                          /* hide overflow so columns don't push a visible right gutter */
                          overflow: hidden !important;
                        }
                  }
                `
              }}
            />
            <style
              dangerouslySetInnerHTML={{
                __html: `
                  @media print {
                    .template-root section,
                    .template-root .section,
                    .template-root article,
                    .template-root .article,
                    .template-root .rounded-3xl,
                    .template-root .rounded-2xl,
                    .template-root .grid > *,
                    .template-root .space-y-2 > *,
                    .template-root .space-y-3 > *,
                    .template-root .space-y-4 > * {
                      break-inside: avoid !important;
                      page-break-inside: avoid !important;
                      -webkit-column-break-inside: avoid !important;
                    }

                    /* If an individual block exceeds a single page, allow it to break normally */
                    .template-root .allow-break { break-inside: auto !important; page-break-inside: auto !important; }
                  }
                `
              }}
            />
            <div className="print-bg-fallback" aria-hidden="true" />
            <div className="resume-inner" style={{ paddingLeft: isObsidianEdge ? '0' : '0.3in' }}>
              {renderTemplate()}
            </div>
          </div>
          {pageBoundaries.length > 0 && (
            <div className="pointer-events-none absolute inset-0 print:hidden" aria-hidden="true">
              {pageBoundaries.map((boundaryPx, idx) => {
                const topPx = Math.round(boundaryPx * scale);
                const indicatorColor = isObsidianEdge ? 'rgba(248, 250, 252, 0.9)' : 'rgba(17, 24, 39, 0.85)';
                const labelBg = isObsidianEdge ? 'rgba(2, 6, 23, 0.65)' : 'rgba(255, 255, 255, 0.9)';
                return (
                  <div key={`page-boundary-${idx}`} className="absolute left-0 right-0" style={{ top: `${topPx}px` }}>
                    <div
                      style={{
                        borderTop: `3px solid ${indicatorColor}`,
                        width: '100%'
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        right: '8px',
                        top: '6px',
                        fontSize: '0.65rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: indicatorColor,
                        backgroundColor: labelBg,
                        padding: '2px 6px',
                        borderRadius: '9999px'
                      }}
                    >
                      new page starts
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};