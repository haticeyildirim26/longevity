/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hospital } from 'lucide-react';

export function Header() {
  return (
    <header className="text-center mb-10">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-3xl shadow-2xl mb-6 transform -rotate-3 hover:rotate-0 transition-transform">
        <Hospital size={40} className="text-teal-medium" />
      </div>
      <h1 className="text-3xl md:text-4xl font-black text-gold mb-2 tracking-tight">
        Longevity Guide - IF ve Kilo Takibi
      </h1>
      <p className="text-white/80 text-lg font-medium">
        Prof. Dr. Müftüoğlu | Peakspan | 5 Altın Kural
      </p>
    </header>
  );
}
