"use client";

import { SectionHeader } from "@/shared/components/SectionHeader";
import { Tabs } from "@/shared/components/Tabs";
import { usePopularRoutes } from "../../controllers/usePopularRoutes";
import { InterestLinks } from "../widget/InterestLinks";
import { Container } from "@/shared/components/Container";

export function PopularRoutes() {
  const { activeTab, setActiveTab, activeGroup, tabs } = usePopularRoutes();

  return (
    <section className="space-y-6 pb-10">
      <Container variant="flight-page">
        <SectionHeader title="Cek Penerbangan Pesawat, Pilihan Aneka Penerbangan Lengkap di Traveloka!" />

        <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
          {activeGroup && <InterestLinks items={activeGroup.items} />}
        </Tabs>
      </Container>
    </section>
  );
}
