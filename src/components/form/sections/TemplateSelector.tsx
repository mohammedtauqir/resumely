import React from 'react';
import { useResume } from '../../../contexts/ResumeContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { TEMPLATE_CONFIGS, TemplateType } from '../../../types/resume';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TemplateSelector: React.FC = () => {
  const { state, updateTemplate } = useResume();
  const { template: selectedTemplate } = state.resumeData;

  const selectTemplate = (templateId: TemplateType) => {
    updateTemplate(templateId);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Choose Template</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <h3 className="font-semibold text-base">Current Template</h3>
            <p className="text-sm text-muted-foreground">{TEMPLATE_CONFIGS.find(t => t.id === selectedTemplate)?.name || 'Default'}</p>
          </div>
        </div>

        <div className="mt-3">
          <Link to="/resume-templates">
            <Button size="sm" variant="default" className="w-full justify-center bg-sky-100 text-sky-700 hover:bg-sky-200">Browse template</Button>
          </Link>
        </div>

        <div className="mt-6 p-4 bg-muted rounded-lg">
          <h4 className="font-medium mb-2">Template Guidelines</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• All templates are ATS-friendly and designed to fit on one page</li>
            <li>• You can switch templates anytime without losing your data</li>
            <li>• Each template is optimized for different career types and industries</li>
            <li>• Colors and fonts can be customized for each template</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};