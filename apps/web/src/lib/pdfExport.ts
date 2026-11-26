import html2canvas from 'html2canvas';
import { generateFileName } from '@cv/shared';

export async function exportResumeAsImage(
  elementId: string,
  fullName: string,
  position: string,
  format: 'desktop' | 'mobile'
): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error('Element not found');
  }

  const canvas = await html2canvas(element, {
    scale: 2, // High resolution
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
  });

  const imgData = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = generateFileName(fullName, position, format, 'png');
  link.href = imgData;
  link.click();
}

export function exportResumeAsPrintPdf(): void {
  window.print();
}
