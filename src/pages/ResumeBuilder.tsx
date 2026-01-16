import React, { useState, useRef } from 'react';
import { ResumeProvider } from '../contexts/ResumeContext';
import { ResumeForm } from '../components/form/ResumeForm';
import { ResumePreview } from '../components/preview/ResumePreview';
import { Button } from '../components/ui/button';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Download, Eye, EyeOff, Palette, Settings, AlertTriangle, Upload, FileDown } from 'lucide-react';
import { cn } from '../lib/utils';
import { Tooltip, TooltipTrigger, TooltipContent } from '../components/ui/tooltip';
import { useResume } from '../contexts/ResumeContext';
import { exportResumeAsJSON, importResumeFromJSON } from '../utils/resumeImportExport';
import { useToast } from '../components/ui/use-toast';
import { useSearchParams } from 'react-router-dom';
import { resolveFontSize } from '../lib/typography';

const ResumeContent: React.FC = () => {
  const [showPreview, setShowPreview] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    // Show preview by default on large screens, show form on small screens
    return window.innerWidth >= 1024;
  });
  const [activePanel, setActivePanel] = useState<'form' | 'customize' | 'settings'>('form');
  const [pageOverflow, setPageOverflow] = useState(false);
  const { state, exportResumeData, importResumeData } = useResume();
  const { updateTemplate } = useResume();
  const resumeRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const [searchParams] = useSearchParams();

  React.useEffect(() => {
    const templateParam = searchParams.get('template');
    if (templateParam) {
      updateTemplate(templateParam as any);
      setActivePanel('form');
    }

    const checkOverflow = () => {
      const element = document.getElementById('resume-content');
      if (element) {
        const pageHeight = state.resumeData.pageFormat === 'a4' ? 297 * 3.779 : 11 * 96;
        const isOverflowing = element.scrollHeight > pageHeight * 1.1;
        setPageOverflow(isOverflowing);
      }
    };

    const timeoutId = setTimeout(checkOverflow, 500);
    return () => clearTimeout(timeoutId);
  }, [searchParams]);

  const handleDownloadPDF = async () => {
    try {
      const resumeElement = document.getElementById('resume-content');
      if (!resumeElement) return;

      const resumeClone = resumeElement.cloneNode(true) as HTMLElement;
      const printExclusions = resumeClone.querySelectorAll('[data-print-exclude="true"]');
      printExclusions.forEach((node) => node.parentElement?.removeChild(node));
      const resumeHTML = resumeClone.innerHTML;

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
      const pagePadding = '0';
      const baseFontSizeValue = resolveFontSize(state.resumeData.fontSize);
      const baseFontSize = `${baseFontSizeValue}px`;
      const baseLineHeight = 1.35;
      
      const printWindow = window.open('', '_blank');
      if (!printWindow) return;

      printWindow.document.write(`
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
              }
              
              html, body { 
                margin: 0;
                padding: 0;
                font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
                background: white;
                color: #1f2937;
                font-size: ${baseFontSize};
                line-height: ${baseLineHeight};
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
              
              .resume-content {
                width: ${pageWidth};
                min-height: ${pageHeight};
                padding: ${pagePadding};
                background: #ffffff;
                font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
                font-size: ${baseFontSize};
                line-height: ${baseLineHeight};
                color: #1f2937;
                box-sizing: border-box;
                -webkit-box-decoration-break: clone;
                box-decoration-break: clone;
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
            <div class="resume-content">${resumeHTML}</div>
          </body>
        </html>
      `);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.focus();
        printWindow.print();
        printWindow.addEventListener('afterprint', () => {
          printWindow.close();
        });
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
      toast({ title: "Resume Exported", description: "Your resume data has been saved as JSON file." });
    } else {
      toast({ title: "Export Failed", description: "There was an error exporting your resume.", variant: "destructive" });
    }
  };

  const handleImportJSON = () => fileInputRef.current?.click();

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const resumeData = await importResumeFromJSON(file);
      importResumeData(resumeData);
      toast({ title: "Resume Imported", description: "Your resume data has been loaded successfully." });
    } catch (error) {
      toast({ title: "Import Failed", description: "Invalid file format or corrupted data.", variant: "destructive" });
    }

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="min-h-screen bg-surface">
      <div className="container mx-auto px-4 py-6">
        {pageOverflow && (
          <Alert className="mb-4 border-warning bg-warning/10">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Your resume content exceeds one page. Consider removing some content or using a more compact template for better ATS compatibility.
            </AlertDescription>
          </Alert>
        )}

        <div className="lg:hidden">
          <div className="fixed bottom-4 right-4 z-50">
            <Button
              variant={showPreview ? "default" : "outline"}
              size="sm"
              onClick={() => setShowPreview(!showPreview)}
              className={`flex items-center gap-2 shadow-lg rounded-full px-4 py-2 ${showPreview ? 'bg-sky-400 text-white hover:opacity-90' : 'bg-white text-slate-800 border'}`}
              aria-label={showPreview ? 'Hide Preview' : 'Show Preview'}
            >
              {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span className="inline">Preview</span>
            </Button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 max-w-[1600px] mx-auto">
          <div className={cn(
            "w-full lg:w-[600px] lg:h-[750px] bg-card rounded-xl shadow-lg overflow-hidden flex flex-col",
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

          <div className={cn(
            "w-full lg:w-[900px] lg:h-[750px] bg-card rounded-xl shadow-lg overflow-hidden flex flex-col",
            "lg:flex",
            showPreview ? "flex" : "hidden lg:flex"
          )}>
            <div className="border-b border-border p-4 flex items-center justify-between flex-shrink-0">
              <h2 className="text-lg font-semibold">Live Preview</h2>
              <div className="flex items-center gap-3">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button size="sm" variant="outline" className="flex items-center gap-2 px-3 py-2" onClick={handleImportJSON}>
                      <Download className="w-4 h-4" />
                      <span>Import</span>
                      <span className="text-[10px] text-muted-foreground ml-2">Only JSON</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Import resumes from a JSON file (only .json)</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button size="sm" variant="outline" className="flex items-center gap-2 px-3 py-2" onClick={handleExportJSON}>
                      <Upload className="w-4 h-4" />
                      <span>Export</span>
                      <span className="text-[10px] text-muted-foreground ml-2">Only JSON</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Export your resume data as a JSON file</TooltipContent>
                </Tooltip>
                <Button size="sm" variant="default" className="flex items-center gap-2 px-3 py-2" onClick={handleDownloadPDF}>
                  <FileDown className="w-4 h-4" />
                  Download PDF
                </Button>
              </div>
            </div>

            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".json" style={{ display: 'none' }} />
            <div className="flex-1 overflow-hidden bg-surface-secondary">
              <ResumePreview />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ResumeBuilder: React.FC = () => {
  return (
    <ResumeProvider>
      <ResumeContent />
    </ResumeProvider>
  );
};

export default ResumeBuilder;
