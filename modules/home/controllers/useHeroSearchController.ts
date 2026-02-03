"use client";

import { useCallback, useState } from "react";
import type { HeroTab, TripType } from "@/modules/home/models/hero.types";
import type { FlightSubTab } from "@/modules/home/components/hero/HeroTabs";

/**
 * Controller buat hero search section
 * Manage state active tab (Flights, Hotels, Trains, dll) dan trip type
 */
export function useHeroSearchController() {
    // State buat tab yang lagi aktif (Flights, Hotels, etc)
    const [activeTab, setActiveTab] = useState<HeroTab>("Flights");

    // State buat tipe trip (ONEWAY_ROUNDTRIP, MULTICITY)
    const [tripType, setTripType] = useState<TripType>("ONEWAY_ROUNDTRIP");

    // State buat flight sub-tab (flights, online-checkin, extra-baggage)
    const [flightSubTab, setFlightSubTab] = useState<FlightSubTab>("flights");

    const selectTab = useCallback((tab: HeroTab) => setActiveTab(tab), []);
    const selectTripType = useCallback((t: TripType) => setTripType(t), []);
    const selectFlightSubTab = useCallback((sub: FlightSubTab) => setFlightSubTab(sub), []);

    return { activeTab, tripType, flightSubTab, selectTab, selectTripType, selectFlightSubTab };
}
