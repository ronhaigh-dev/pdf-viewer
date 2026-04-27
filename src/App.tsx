import { useState, useCallback } from 'react';
import { ZoomIn, ZoomOut, FileText, Download } from 'lucide-react';

export default function App() {
  const [scale, setScale] = useState(100);

  const zoomIn = useCallback(() => {
    setScale(prev => Math.min(prev + 10, 200));
  }, []);

  const zoomOut = useCallback(() => {
    setScale(prev => Math.max(prev - 10, 50));
  }, []);

  const resetZoom = useCallback(() => {
    setScale(100);
  }, []);

  const downloadPDF = useCallback(async () => {
    try {
      const response = await fetch('/Lucid_Dreaming_in_Troubled_Times.pdf');
      if (!response.ok) throw new Error('Failed to fetch PDF');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Lucid_Dreaming_in_Troubled_Times.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to download PDF. Please try again.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 border-b border-slate-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-blue-400" />
            <div>
              <h1 className="text-2xl font-bold text-white">PDF Viewer</h1>
              <p className="text-sm text-slate-400">Lucid Dreaming in Troubled Times</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* PDF Display Area */}
        <div className="flex-1 overflow-auto bg-slate-950 flex items-center justify-center p-4">
          <iframe
            src={`/Lucid_Dreaming_in_Troubled_Times.pdf#zoom=${scale}`}
            className="w-full h-full rounded-lg shadow-2xl"
            style={{ minHeight: '500px' }}
            title="PDF Viewer"
          />
        </div>

        {/* Controls Footer */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 border-t border-slate-600 shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between flex-wrap">
              {/* Zoom Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={zoomOut}
                  disabled={scale <= 50}
                  className="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-slate-200"
                  title="Zoom out"
                >
                  <ZoomOut className="w-5 h-5" />
                </button>

                <div className="px-4 py-2 bg-slate-700 rounded-lg text-center min-w-[80px]">
                  <p className="text-sm text-slate-200 font-semibold">
                    {scale}%
                  </p>
                </div>

                <button
                  onClick={zoomIn}
                  disabled={scale >= 200}
                  className="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-slate-200"
                  title="Zoom in"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>

                <button
                  onClick={resetZoom}
                  className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors text-white text-sm font-medium"
                  title="Reset zoom to 100%"
                >
                  Reset
                </button>
              </div>

              {/* Download Button */}
              <button
                onClick={downloadPDF}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 transition-colors text-white font-medium"
                title="Download PDF"
              >
                <Download className="w-5 h-5" />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
