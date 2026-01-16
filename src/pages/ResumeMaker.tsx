import React, { useState, useRef } from 'react';
import { ResumeProvider } from '../contexts/ResumeContext';
import { ResumeForm } from '../components/form/ResumeForm';
import { ResumePreview } from '../components/preview/ResumePreview';
import { Button } from '../components/ui/button';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Download, Eye, EyeOff, Palette, Settings, AlertTriangle, Upload, FileDown } from 'lucide-react';
import { cn } from '../lib/utils';
import { useResume } from '../contexts/ResumeContext';
import { exportResumeAsJSON, importResumeFromJSON } from '../utils/resumeImportExport';
import { useToast } from '../components/ui/use-toast';
import { useSearchParams } from 'react-router-dom';

const ResumeContent: React.FC = () => {
  const [showPreview, setShowPreview] = useState(true);
  const [activePanel, setActivePanel] = useState<'form' | 'customize' | 'settings'>('form');
  const [pageOverflow, setPageOverflow] = useState(false);
  const { state, exportResumeData, importResumeData } = useResume();
  const { updateTemplate } = useResume();
  const resumeRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const [searchParams] = useSearchParams();

  // Check for page overflow
  React.useEffect(() => {
    // If a template query param is present, apply it and open Customize panel
    const templateParam = searchParams.get('template');
    if (templateParam) {
      updateTemplate(templateParam as any);
      setActivePanel('customize');
    }

    const checkOverflow = () => {
      const element = document.getElementById('resume-content');
      if (element) {
        const pageHeight = state.resumeData.pageFormat === 'a4' ? 297 * 3.779 : 11 * 96; // Convert to pixels
        const isOverflowing = element.scrollHeight > pageHeight * 1.1; // 10% tolerance
        setPageOverflow(isOverflowing);
      }
    };

    const timeoutId = setTimeout(checkOverflow, 500);
    return () => clearTimeout(timeoutId);
  }, [state.resumeData, state.resumeData.pageFormat]);

  const handleDownloadPDF = async () => {
    try {
      const resumeElement = document.getElementById('resume-content');
      if (!resumeElement) return;

      // If Obsidian Edge is selected, require user confirmation to use "Margins: None"
      if ((state.resumeData.template as any) === 'obsidian-edge') {
        const msg =
          "The 'Obsidian Edge' template is full-bleed and requires you to set 'Margins: None' and enable 'Background graphics' in the print dialog for correct PDF output.\n\nClick OK to continue to the print dialog, or Cancel to abort.";
        const proceed = window.confirm(msg);
        if (!proceed) return;
      }

      // Get the current styles from the main document
      const allStyles = Array.from(document.styleSheets)
        .map(styleSheet => {
          try {
            return Array.from(styleSheet.cssRules)
              .map(rule => rule.cssText)
              .join('\n');
          } catch (e) {
            return '';
          }
        })
        .join('\n');

      const pageSize = state.resumeData.pageFormat === 'a4' ? 'A4' : 'Letter';
      const pageWidth = state.resumeData.pageFormat === 'a4' ? '210mm' : '8.5in';
      const pageHeight = state.resumeData.pageFormat === 'a4' ? '297mm' : '11in';
      // exact capture size in CSS pixels for html2canvas
      const captureWidthPxBase = state.resumeData.pageFormat === 'a4' ? Math.round(210 * 3.779) : Math.round(8.5 * 96);
      const captureHeightPxBase = state.resumeData.pageFormat === 'a4' ? Math.round(297 * 3.779) : Math.round(11 * 96);
      // enlarge capture dimensions slightly to ensure full-bleed coverage in exported image
      const captureWidthPx = Math.round(captureWidthPxBase * 1.04);
      const captureHeightPx = Math.round(captureHeightPxBase * 1.04);
      
      // For Obsidian Edge use html2canvas + jsPDF to generate a full-bleed PDF image (avoids browser margins)
      if ((state.resumeData.template as any) === 'obsidian-edge') {
        // Prepare DOM so sections that would be split are forced to next page
        try { (window as any).__resume_prepare_for_print && (window as any).__resume_prepare_for_print(); } catch (e) {}
        const pdfWindow = window.open('', '_blank');
        if (!pdfWindow) return;

        pdfWindow.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>Resume PDF Export</title>
              <meta charset="UTF-8">
              <style>
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
                html,body{height:100%;margin:0;padding:0}
                .obsidian-bg-fallback{position:fixed;inset:0;z-index:0;background:linear-gradient(180deg,#0b1220 0%,#0b1120 100%);background-size:cover}
                .resume-content{position:relative;z-index:1;width:${captureWidthPx}px;height:${captureHeightPx}px;min-height:${captureHeightPx}px;box-sizing:border-box;padding:0;margin:0;overflow:hidden}
                ${allStyles}
              </style>
            </head>
            <body>
              <div class="obsidian-bg-fallback"></div>
              <div class="resume-content">${resumeElement.innerHTML}</div>
              <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
              <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
              <script>
                (async function(){
                  try{
                    const el = document.querySelector('.resume-content');
                    // allow styles to apply
                    await new Promise(r=>setTimeout(r,900));
                    const scale = Math.max(2, (window.devicePixelRatio || 1) * 1.5);
                    const canvas = await html2canvas(el, {scale:scale, useCORS:true, backgroundColor: null, logging:false, scrollY: 0, width: ${captureWidthPx}, height: ${captureHeightPx}, windowWidth: ${captureWidthPx}, windowHeight: ${captureHeightPx}});
                    const imgData = canvas.toDataURL('image/jpeg', 0.95);
                    const { jsPDF } = window.jspdf;
                    // use px units so canvas pixels map directly to PDF image pixels
                    const pdf = new jsPDF({unit: 'px', format: [${captureWidthPx}, ${captureHeightPx}] });
                    const pdfWidth = pdf.internal.pageSize.getWidth();
                    const pdfHeight = pdf.internal.pageSize.getHeight();
                    const bleedPx = Math.round(3 * 3.779); // ~3mm in px
                    pdf.addImage(imgData, 'JPEG', -bleedPx, -bleedPx, pdfWidth + bleedPx * 2, pdfHeight + bleedPx * 2, undefined, 'FAST');
                    pdf.save('resume.pdf');
                    window.close();
                    try { (window as any).__resume_cleanup_after_print && (window as any).__resume_cleanup_after_print(); } catch (e) {}
                  } catch (e) {
                    console.error(e);
                    alert('Automatic PDF export failed. Please try using the browser Print dialog with "Margins: None" and "Background graphics" enabled.');
                    try { (window as any).__resume_cleanup_after_print && (window as any).__resume_cleanup_after_print(); } catch (e) {}
                    window.close();
                  }
                })();
              </script>
            </body>
          </html>
        `);

        pdfWindow.document.close();
        return;
      }

      // Fallback: normal print window
      const printWindow = window.open('', '_blank');
      if (!printWindow) return;

      // Build HTML safely (avoid inline template expressions that can confuse the TSX parser)
      const obsidianFallbackHtml = (state.resumeData.template as any) === 'obsidian-edge' ? '<div class="obsidian-bg-fallback"></div>' : '';
      const fallbackHtml = `
        <!DOCTYPE html>
        <html>
          <head>
            <title>Resume</title>
            <meta charset="UTF-8">
            <style>
              @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
              
              @page { 
                size: ${pageSize}; 
                margin: 0;
                padding: 0;
              }
              
              * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
              }
              
              body { 
                margin: 0;
                padding: 0;
                font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
                background: white;
                color: #1f2937;
                font-size: 11px;
                line-height: 1.35;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
              
              .resume-content {
                width: ${pageWidth};
                min-height: ${pageHeight};
                padding: 0;
                background: white;
                font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
                font-size: 11px;
                line-height: 1.35;
                color: #1f2937;
              }
              /* Nudge printed fallback wider to avoid right-side crop/gutter in some printers */
              @media print {
                .resume-content { width: calc(${pageWidth} + 0.5in) !important; margin-left: -0.25in !important; }
              }
              
              ${allStyles}
              
              @media print {
                body, .resume-content { 
                  -webkit-print-color-adjust: exact;
                  print-color-adjust: exact;
                }
                
                .resume-content {
                  box-shadow: none !important;
                  border-radius: 0 !important;
                }
              }
            </style>
          </head>
          <body>
            ${obsidianFallbackHtml}
            <div class="resume-content">${resumeElement.innerHTML}</div>
          </body>
        </html>
      `;
      printWindow.document.write(fallbackHtml);

      printWindow.document.close();
      
      // Wait for fonts and styles to load
      setTimeout(() => {
        printWindow.focus();
        printWindow.print();
        
        // Close the print window after printing and ensure we stay on current page
        printWindow.addEventListener('afterprint', () => {
          printWindow.close();
        });
        
        // Fallback close after timeout
        setTimeout(() => {
          if (!printWindow.closed) {
            printWindow.close();
          }
        }, 500);
      }, 1000);
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast({
        title: "PDF Generation Failed",
        description: "There was an error generating your PDF. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleExportJSON = () => {
    const success = exportResumeAsJSON(exportResumeData());
    if (success) {
      toast({
        title: "Resume Exported",
        description: "Your resume data has been saved as JSON file.",
      });
    } else {
      toast({
        title: "Export Failed",
        description: "There was an error exporting your resume.",
        variant: "destructive",
      });
    }
  };

  const handleImportJSON = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const resumeData = await importResumeFromJSON(file);
      importResumeData(resumeData);
      toast({
        title: "Resume Imported",
        description: "Your resume data has been loaded successfully.",
      });
    } catch (error) {
      toast({
        title: "Import Failed",
        description: "Invalid file format or corrupted data.",
        variant: "destructive",
      });
    }

    // Reset the input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      
      <div className="container mx-auto px-4 py-6">
        {/* Page overflow warning */}
        {pageOverflow && (
          <Alert className="mb-4 border-warning bg-warning/10">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Your resume content exceeds one page. Consider removing some content or using a more compact template for better ATS compatibility.
            </AlertDescription>
          </Alert>
        )}

        {/* Mobile toggle buttons */}
        <div className="lg:hidden mb-4 flex gap-2">
          <Button
            variant={showPreview ? "default" : "outline"}
            size="sm"
            onClick={() => setShowPreview(!showPreview)}
            className="flex items-center gap-2"
          >
            {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showPreview ? 'Hide Preview' : 'Show Preview'}
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 max-w-[1600px] mx-auto">
            {/* Form Panel */}
            <div className={cn(
              "w-full lg:w-[600px] h-[750px] bg-card rounded-xl shadow-lg overflow-hidden flex flex-col",
              "lg:block",
              showPreview ? "hidden lg:flex" : "flex"
            )}>
              <div className="border-b border-border flex-shrink-0">
                <div className="flex items-center">
                  <Button
                    variant={activePanel === 'form' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setActivePanel('form')}
                    className="rounded-none border-r border-border px-6 py-3"
                  >
                    Content
                  </Button>
                  <Button
                    variant={activePanel === 'customize' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setActivePanel('customize')}
                    className="rounded-none border-r border-border px-6 py-3"
                  >
                    <Palette className="w-4 h-4 mr-2" />
                    Customize
                  </Button>
                  <Button
                    variant={activePanel === 'settings' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setActivePanel('settings')}
                    className="rounded-none px-6 py-3"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                </div>
              </div>
              
              <div className="flex-1 overflow-hidden">
                <ResumeForm activePanel={activePanel} />
              </div>
            </div>

            {/* Preview Panel */}
            <div className={cn(
              "w-full lg:w-[900px] h-[750px] bg-card rounded-xl shadow-lg overflow-hidden flex flex-col",
              "lg:flex",
              showPreview ? "flex" : "hidden lg:flex"
            )}>
              <div className="border-b border-border p-4 flex items-center justify-between flex-shrink-0">
                <h2 className="text-lg font-semibold">Live Preview</h2>
                <div className="flex items-center gap-3">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="flex items-center gap-2 px-3 py-2"
                    onClick={handleImportJSON}
                  >
                    <Upload className="w-4 h-4" />
                    Import
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="flex items-center gap-2 px-3 py-2"
                    onClick={handleExportJSON}
                  >
                    <FileDown className="w-4 h-4" />
                    Export
                  </Button>
                  <Button 
                    size="sm" 
                    variant="default" 
                    className="flex items-center gap-2 px-3 py-2"
                    onClick={handleDownloadPDF}
                  >
                    <Download className="w-4 h-4" />
                    PDF
                  </Button>
                </div>
              </div>

              {/* Hidden file input for JSON import */}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".json"
                style={{ display: 'none' }}
              />
              
              <div className="flex-1 overflow-hidden bg-surface-secondary">
                <ResumePreview />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
};

export { default } from './ResumeBuilder';
