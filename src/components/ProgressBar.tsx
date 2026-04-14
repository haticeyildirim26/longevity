/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = Math.round(((current + 1) / total) * 100);

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-white/70 text-sm font-bold">Adım {current + 1}/{total}</span>
        <span className="text-white/70 text-sm font-bold">{percentage}%</span>
      </div>
      <div className="w-full h-3 bg-teal-medium/50 rounded-full overflow-hidden border border-white/10">
        <motion.div 
          className="h-full bg-gold shadow-[0_0_10px_rgba(255,215,0,0.5)]"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );
}
