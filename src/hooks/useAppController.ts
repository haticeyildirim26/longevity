/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';

export function useAppController() {
  const [activeTab, setActiveTab] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleTabChange = useCallback((index: number) => {
    setActiveTab(index);
  }, []);

  const copyToClipboard = useCallback((text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  }, []);

  const nextStep = useCallback(() => {
    setActiveTab((prev) => Math.min(7, prev + 1));
  }, []);

  const prevStep = useCallback(() => {
    setActiveTab((prev) => Math.max(0, prev - 1));
  }, []);

  return {
    activeTab,
    copiedId,
    handleTabChange,
    copyToClipboard,
    nextStep,
    prevStep
  };
}
