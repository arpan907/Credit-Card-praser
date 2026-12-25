import { useState, useEffect, type FormEvent } from 'react';
import { Loader2, X } from 'lucide-react';
import type { CardComparisonRecord, GroundedSource } from '../types/cards';
import { isValidCardUrl } from '../utils/cardMetrics';

interface ExtractUrlModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCardExtracted: (card: CardComparisonRecord, sources: GroundedSource[]) => void;
}

export function ExtractUrlModal({ isOpen, onClose, onCardExtracted }: ExtractUrlModalProps) {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setError(null);
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isLoading) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isLoading, onClose]);

  if (!isOpen) {
    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = url.trim();
    if (!isValidCardUrl(trimmed)) {
      setError('Enter a valid http:// or https:// card product page URL.');
      return;
    }

    setError(null);
    setIsLoading(true);
    try {
      const response = await fetch('/api/cards/extract-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: trimmed }),
      });
      const data = (await response.json()) as {
        card?: CardComparisonRecord;
        sources?: GroundedSource[];
        error?: string;
      };
      if (!response.ok || !data.card) {
        throw new Error(data.error || 'Could not extract card details from that URL.');
      }
      onCardExtracted(data.card, data.sources ?? []);
      setUrl('');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Extraction request failed.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/40 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="extract-modal-title"
      onClick={() => {
        if (!isLoading) onClose();
      }}
    >
      <div
        className="w-full max-w-[520px] border border-[#E2E8F0] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-4">
          <div>
            <h2
              id="extract-modal-title"
              className="font-display text-base font-semibold text-[#0F172A]"
            >
              Extract Card From URL
            </h2>
            <p className="mt-1 text-[12.5px] text-[#64748B]">
              Paste any credit or charge card page URL to extract all 12 comparison fields using live Google Search grounding.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            aria-label="Close extract URL dialog"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F1F5F9] disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5">
          <label htmlFor="card-url-input" className="block text-[12.5px] font-medium text-[#0F172A]">
            Product Page URL
          </label>
          <input
            id="card-url-input"
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError(null);
            }}
            placeholder="https://www.americanexpress.com/in/credit-cards/..."
            className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#006FCF] focus:outline-none focus:ring-2 focus:ring-[#006FCF]/20"
            disabled={isLoading}
          />
          {error && (
            <p role="alert" className="mt-2.5 text-[12.5px] font-medium text-[#B91C1C]">
              {error}
            </p>
          )}
          <div className="mt-5 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-[13px] font-medium text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center gap-2 rounded-md bg-[#002663] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#003A8C] disabled:opacity-60"
            >
              {isLoading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {isLoading ? 'Extracting...' : 'Extract Card'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
