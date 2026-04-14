/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface TabNavProps {
  tabs: string[];
  activeTab: number;
  onTabChange: (index: number) => void;
}

export function TabNav({ tabs, activeTab, onTabChange }: TabNavProps) {
  return (
    <div className="flex overflow-x-auto pb-4 mb-8 gap-2 no-scrollbar scroll-smooth">
      {tabs.map((tab, idx) => (
        <button
          key={idx}
          onClick={() => onTabChange(idx)}
          className={`tab-btn ${activeTab === idx ? 'tab-btn-active' : 'tab-btn-inactive'}`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
