'use client'

import { Tabs } from '@base-ui/react/tabs'
import type { ReactNode } from 'react'

export interface ProductTab {
  id: string
  label: string
  content: ReactNode
}

/** Accessible tabs. Every panel stays in the page (hidden), so search engines can read all of them. */
export function ProductTabs({ tabs }: { tabs: ProductTab[] }) {
  return (
    <Tabs.Root defaultValue={tabs[0].id} className="space-y-4">
      <Tabs.List className="scrollbar-hide flex overflow-x-auto border-b border-border">
        {tabs.map((tab) => (
          <Tabs.Tab
            key={tab.id}
            value={tab.id}
            className="relative shrink-0 px-4 pb-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap text-muted-foreground outline-none transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-primary after:opacity-0 hover:text-foreground focus-visible:text-foreground focus-visible:after:opacity-40 data-[active]:text-primary data-[active]:after:opacity-100"
          >
            {tab.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      {tabs.map((tab) => (
        <Tabs.Panel
          key={tab.id}
          value={tab.id}
          keepMounted
          className="text-xs leading-relaxed text-muted-foreground outline-none"
        >
          {tab.content}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  )
}
