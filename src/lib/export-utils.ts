import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import * as XLSX from 'xlsx';
import { stringify } from 'csv-stringify/browser/esm/sync';
/**
 * Exports an array of objects to a CSV file.
 */
export function exportToCSV<T extends object>(data: T[], filename: string): void {
  try {
    const csvContent = stringify(data, { header: true });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('CSV Export Error:', error);
  }
}
/**
 * Exports an array of objects to an Excel file.
 */
export function exportToExcel<T extends object>(data: T[], filename: string): void {
  try {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    XLSX.writeFile(workbook, `${filename}.xlsx`);
  } catch (error) {
    console.error('Excel Export Error:', error);
  }
}
/**
 * Exports a DOM element to a branded PDF.
 */
export async function exportToPDF(elementId: string, filename: string): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id ${elementId} not found`);
    return;
  }
  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    // Header branding
    pdf.setFontSize(10);
    pdf.setTextColor(100, 116, 139);
    pdf.text('ZenithFlow Enterprise Analytics', 10, 10);
    pdf.text(`Report Generated: ${new Date().toLocaleString()}`, 10, 15);
    // Add image
    pdf.addImage(imgData, 'PNG', 0, 25, pdfWidth, pdfHeight);
    // Watermark
    pdf.setFontSize(40);
    pdf.setTextColor(200, 200, 200);
    pdf.text('ZENITHFLOW CONFIDENTIAL', 35, pdf.internal.pageSize.getHeight() - 20, { angle: 45, opacity: 0.1 } as any);
    pdf.save(`${filename}.pdf`);
  } catch (error) {
    console.error('PDF Export Error:', error);
  }
}