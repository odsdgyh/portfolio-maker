import React from 'react';
import { ResumeData, TemplateIdType } from '@cv/shared';
import { buildThemeVariables } from './themes';
import { ModernTemplate } from './ModernTemplate';
import { ClassicTemplate } from './ClassicTemplate';
import { MinimalTemplate } from './MinimalTemplate';
import { CreativeTemplate } from './CreativeTemplate';
import { AtsTemplate } from './AtsTemplate';

export interface ResumeRendererProps {
  data: ResumeData;
  format?: 'desktop' | 'mobile';
  scale?: number;
  className?: string;
}

const TEMPLATE_COMPONENTS: Record<TemplateIdType, React.FC<{ data: ResumeData; format: 'desktop' | 'mobile' }>> = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  ats: AtsTemplate,
};

export const ResumeRenderer: React.FC<ResumeRendererProps> = ({
  data,
  format = 'desktop',
  scale = 1,
  className = '',
}) => {
  const templateId = data.design?.templateId || 'modern';
  const Component = TEMPLATE_COMPONENTS[templateId] || ModernTemplate;
  const themeVars = buildThemeVariables(data.design?.themeId, data.design?.customAccent);

  // Font family mapping
  const fontClass =
    data.design?.font === 'spectral'
      ? 'font-editorial'
      : data.design?.font === 'inter'
      ? 'font-sans'
      : 'font-editorial';

  // Font sizing scale
  const fontSizeStyle = {
    fontSize: data.design?.fontSize === 'S' ? '0.92rem' : data.design?.fontSize === 'L' ? '1.08rem' : '1rem',
  };

  if (format === 'mobile') {
    return (
      <div
        id="resume-printable-doc"
        style={{ ...themeVars, ...fontSizeStyle }}
        className={`resume-doc-mobile w-[390px] min-h-[600px] bg-white text-stone-900 rounded-md border border-stone-200 shadow-md overflow-hidden ${fontClass} ${className}`}
      >
        <Component data={data} format="mobile" />
      </div>
    );
  }

  // Desktop A4 (794px x 1123px standard A4 at 96dpi)
  const a4Width = 794;
  const a4Height = 1123;

  return (
    <div
      style={{
        width: `${a4Width * scale}px`,
        height: `${a4Height * scale}px`,
        position: 'relative',
      }}
      className="shrink-0 mx-auto"
    >
      <div
        id="resume-printable-doc"
        style={{
          ...themeVars,
          ...fontSizeStyle,
          width: `${a4Width}px`,
          minHeight: `${a4Height}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
        className={`resume-doc-a4 bg-white text-stone-900 shadow-[0_1px_3px_rgba(0,0,0,0.06),0_12px_28px_-6px_rgba(0,0,0,0.12)] border border-stone-100 ${fontClass} ${className}`}
      >
        <Component data={data} format="desktop" />
      </div>
    </div>
  );
};
