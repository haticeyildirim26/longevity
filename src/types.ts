/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from 'react';

export interface Step {
  id: number;
  title: string;
  content: ReactNode;
}

export interface PromptItem {
  id: string;
  label: string;
  text: string;
  example?: string;
}

export interface AppState {
  activeTab: number;
  copiedId: string | null;
}
