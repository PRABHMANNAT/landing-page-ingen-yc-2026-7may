"use client";

import { useState } from "react";
import PricingHero from "./PricingHero";
import PricingCards from "./PricingCards";
import AgentsAddOn from "./AgentsAddOn";
import Platform from "./Platform";
import TrustBar from "./TrustBar";
import CompareTable from "./CompareTable";
import PricingFAQ from "./PricingFAQ";
import BillingGuide from "./BillingGuide";

export default function PricingShell() {
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");
  const [category, select] = useState(0);
  return (
    <>
      <div className="plans-stage">
        <PricingHero
          cycle={cycle}
          onCycleChange={setCycle}
          category={category}
          onCategory={select}
        />
        <PricingCards cycle={cycle} category={category} />
        <Platform />
      </div>
      <BillingGuide cycle={cycle} onCycleChange={setCycle} />

      <AgentsAddOn />
      <TrustBar />
      <CompareTable />
      <PricingFAQ />
    </>
  );
}
