import * as pdfjsLib from 'pdfjs-dist';

// Use the locally served worker matching our exact pdfjs-dist version
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

/**
 * Extracts raw textual content from an uploaded PDF file's ArrayBuffer.
 */
export async function extractTextFromPdf(
  arrayBuffer: ArrayBuffer,
  onProgress?: (percent: number) => void
): Promise<string> {
  try {
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    const maxPages = Math.min(pdf.numPages, 10); // Limit to 10 pages for optimal API tokens
    let extractedText = '';

    for (let i = 1; i <= maxPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageLines = textContent.items.map((item: any) => item.str).join(' ');
      extractedText += pageLines + '\n\n';

      if (onProgress) {
        onProgress(Math.round((i / maxPages) * 100));
      }
    }

    if (!extractedText.trim()) {
      throw new Error("No text found. The document might be an image/scanned resume.");
    }

    return extractedText.trim();
  } catch (error: any) {
    console.error('PDF parsing error:', error);
    throw new Error(error.message || 'Failed to parse PDF document.');
  }
}
