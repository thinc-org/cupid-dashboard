"use client";
import { useI18n } from "@/lib/i18n/context";

import { useEffect, useState } from "react";
import { DailyDeckInsightsPanel } from "@/components/daily-deck-insights";
import { Button } from "@/components/ui/button";
import {
  defaultInsightsFilters,
  type InsightsFilters,
} from "@/lib/insights/filters";
import { AudiencePanel } from "./audience-panel";
import { EngagementPanel } from "./engagement-panel";
import { GlobalFilterBar } from "./global-filter-bar";

type DashboardTab = "audience" | "daily-decks" | "engagement";


const isDev = process.env.NODE_ENV !== "production";

export function InsightsDashboard() {
  const { messages: m } = useI18n();
  const [filters, setFilters] = useState<InsightsFilters | null>(null);
  const [activeTab, setActiveTab] = useState<DashboardTab>("audience");
  const [visitedDailyDecks, setVisitedDailyDecks] = useState(false);
  const [visitedEngagement, setVisitedEngagement] = useState(false);
  const [audienceLoading, setAudienceLoading] = useState(false);
  const [decksLoading, setDecksLoading] = useState(false);
  const [engagementLoading, setEngagementLoading] = useState(false);
  const [useDevMock, setUseDevMock] = useState(false);

  useEffect(() => {
    setFilters(defaultInsightsFilters());
  }, []);

  if (!filters) {
    return <p className="mt-6 text-sm text-muted-foreground">{m.loading}</p>;
  }

  return (
    <div className="mt-6 space-y-6">
      <GlobalFilterBar
        activeTab={activeTab}
        filters={filters}
        loading={audienceLoading || decksLoading || engagementLoading}
        onApply={setFilters}
        showDevMockToggle={
          isDev && (activeTab === "audience" || activeTab === "engagement")
        }
        onToggleDevMock={setUseDevMock}
      />

      <div
        className="inline-flex rounded-2xl border border-pink-100/90 bg-white p-1 shadow-[0_4px_12px_-2px_rgba(244,114,182,0.06)]"
        role="group"
        aria-label={m.sections}
      >
        <Button
          type="button"

          aria-pressed={activeTab === "audience"}
          variant={activeTab === "audience" ? "gradient" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("audience")}
        >
          {m.audience}
        </Button>
        <Button
          type="button"

          aria-pressed={activeTab === "daily-decks"}
          variant={activeTab === "daily-decks" ? "gradient" : "ghost"}
          size="sm"
          onClick={() => {
            setActiveTab("daily-decks");
            setVisitedDailyDecks(true);
          }}
        >
          {m.decks}
        </Button>
        <Button
          type="button"
          role="tab"
          aria-selected={activeTab === "engagement"}
          variant={activeTab === "engagement" ? "gradient" : "ghost"}
          size="sm"
          onClick={() => {
            setActiveTab("engagement");
            setVisitedEngagement(true);
          }}
        >
          Engagement
        </Button>
      </div>

      <div role="region" hidden={activeTab !== "audience"}>
        <AudiencePanel
          filters={filters}
          useDevMock={useDevMock}
          onLoadingChange={setAudienceLoading}
        />
      </div>
      {visitedDailyDecks ? (
        <div role="region" hidden={activeTab !== "daily-decks"}>
          <DailyDeckInsightsPanel
            filters={filters}
            onLoadingChange={setDecksLoading}
          />
        </div>
      ) : null}
      {visitedEngagement ? (
        <div role="tabpanel" hidden={activeTab !== "engagement"}>
          <EngagementPanel
            filters={filters}
            useDevMock={useDevMock}
            onLoadingChange={setEngagementLoading}
          />
        </div>
      ) : null}
    </div>
  );
}
