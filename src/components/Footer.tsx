/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LayoutDashboard, BarChart3, Instagram, BookOpen } from 'lucide-react';
import { ReactNode } from 'react';

export function Footer() {
  return (
    <footer className="mt-20 pt-10 border-t border-white/10 text-center">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <FooterLink href="https://chatgpt.com/g/g-GKsuaDZUU-longevity-guide" icon={<LayoutDashboard className="text-gold" />} label="Longevity Guide" />
        <FooterLink href="https://chatgpt.com/g/g-SZqNg3QPk-msproject-pro" icon={<BarChart3 className="text-gold" />} label="MS Project Pro" />
        <FooterLink href="https://www.instagram.com/longevity.story/" icon={<Instagram className="text-gold" />} label="Instagram" />
        <FooterLink href="https://notebooklm.google.com/" icon={<BookOpen className="text-gold" />} label="NotebookLM" />
      </div>
      <p className="text-white/40 text-sm font-medium">
        Hazırlayan: <span className="text-gold">Cemil Aksel</span> | Üretken Yapay Zeka Eğitimi
      </p>
    </footer>
  );
}

function FooterLink({ href, icon, label }: { href: string; icon: ReactNode; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors">
      {icon}
      <span className="text-xs text-white/70 font-bold">{label}</span>
    </a>
  );
}
