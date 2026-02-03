'use client';

import { SectionHeader } from '@/shared/components/SectionHeader';
import { Tabs } from '@/shared/components/Tabs';
import { useInterests } from '../../controllers/useInterests';
import { InterestLinks } from './ui/InterestLinks';

export function Interests() {
  const { activeTab, setActiveTab, activeGroup, tabs } = useInterests();

  return (
    <section className="space-y-6">
      <SectionHeader title="What interests you?" />

      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
        {activeGroup && <InterestLinks items={activeGroup.items} />}
      </Tabs>
    </section>
  );
}
