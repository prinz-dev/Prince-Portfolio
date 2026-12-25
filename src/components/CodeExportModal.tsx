import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import type { PortfolioData } from '../data/defaultPortfolio';
import {
  generatePortfolioCss,
  generatePortfolioHtml,
  generatePortfolioJs,
} from '../utils/portfolio';

interface CodeExportModalProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
}

type FileKey = 'index.html' | 'styles.css' | 'script.js';

export default function CodeExportModal({ open, data, onClose }: CodeExportModalProps) {
  const [activeFile, setActiveFile] = useState<FileKey>('index.html');
  const [copiedFile, setCopiedFile] = useState<FileKey | null>(null);

  const files = useMemo(
    () => ({
      'index.html': generatePortfolioHtml(data),
      'styles.css': generatePortfolioCss(),
      'script.js': generatePortfolioJs(),
    }),
    [data]
  );

  useEffect(() => {
    if (!open) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const activeContent = files[activeFile];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeContent);
      setCopiedFile(activeFile);
      window.setTimeout(() => setCopiedFile(null), 1800);
    } catch {
      setCopiedFile(null);
    }
  };

  const handleDownload = (filename: FileKey) => {
    const mimeMap: Record<FileKey, string> = {
      'index.html': 'text/html;charset=utf-8',
      'styles.css': 'text/css;charset=utf-8',
      'script.js': 'text/javascript;charset=utf-8',
    };
    const blob = new Blob([files[filename]], { type: mimeMap[filename] });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#2C293D] bg-[#13121A] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#262433] bg-[#0F0E15] px-6 py-4">
          <div>
            <h2
              id="export-modal-title"
              className="font-display text-lg font-semibold text-[#F5F4F9]"
            >
              Export Standalone HTML, CSS &amp; JS
            </h2>
            <p className="mt-0.5 text-sm text-[#B8B4C6]">
              Download three clean dark-mode files containing your current profile and projects. Place them in one folder and open{' '}
              <span className="font-mono text-xs text-[#F5F4F9]">index.html</span> in any browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close code export dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F4F9] text-[#0B0A10] hover:bg-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262433] bg-[#13121A] px-6 py-3">
          <div
            className="inline-flex rounded-lg bg-[#1B1926] p-1"
            role="tablist"
            aria-label="Exported source files"
          >
            {(['index.html', 'styles.css', 'script.js'] as FileKey[]).map((fileKey) => (
              <button
                key={fileKey}
                type="button"
                role="tab"
                aria-selected={activeFile === fileKey}
                onClick={() => setActiveFile(fileKey)}
                className={`rounded-md px-3.5 py-1.5 font-mono text-xs font-medium whitespace-nowrap transition-colors ${
                  activeFile === fileKey
                    ? 'bg-[#28253A] text-[#F5F4F9]'
                    : 'text-[#948FA5] hover:text-[#F5F4F9]'
                }`}
              >
                {fileKey}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2C293D] bg-[#1B1926] px-3.5 py-2 text-xs font-medium text-[#F5F4F9] whitespace-nowrap transition-colors hover:border-[#7C6CF6]"
            >
              {copiedFile === activeFile ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#A295FF]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy {activeFile}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleDownload(activeFile)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#7C6CF6] px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-[#6A5AE6]"
            >
              <Download className="h-3.5 w-3.5" />
              Download {activeFile}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-[#08070C] p-5 sm:p-6">
          <pre className="font-mono text-xs leading-relaxed text-[#E3E1EC] sm:text-[13px]">
            <code>{activeContent}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
