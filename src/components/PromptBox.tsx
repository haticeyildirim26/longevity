/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Clipboard, Check } from 'lucide-react';

interface PromptBoxProps {
  id: string;
  text: string;
  isSmall?: boolean;
  copiedId: string | null;
  onCopy: (text: string, id: string) => void;
}

export function PromptBox({ id, text, isSmall = false, copiedId, onCopy }: PromptBoxProps) {
  const isCopied = copiedId === id;

  return (
    <div className={`prompt-box group relative ${isSmall ? '!p-3' : ''}`}>
      <pre className={`whitespace-pre-wrap ${isSmall ? 'text-xs' : 'text-[13px] md:text-sm'}`}>{text}</pre>
      <button 
        onClick={() => onCopy(text, id)}
        className="absolute top-2 right-2 p-2 bg-white/10 hover:bg-white/20 rounded-md transition-colors"
        aria-label="Kopyala"
      >
        {isCopied ? <Check size={18} className="text-green-400" /> : <Clipboard size={18} />}
      </button>
      {isCopied && (
        <div className="absolute top-12 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded animate-fade-in z-10">
          ✅ Kopyalandı!
        </div>
      )}
    </div>
  );
}
