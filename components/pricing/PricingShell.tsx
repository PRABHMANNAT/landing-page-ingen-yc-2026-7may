"use client";

import { useState } from "react";
import PricingHero from "./PricingHero";
import PricingCards from "./PricingCards";
import AgentsAddOn from "./AgentsAddOn";
import TrustBar from "./TrustBar";
import CompareTable from "./CompareTable";
import PricingFAQ from "./PricingFAQ";
import BillingGuide from "./BillingGuide";

export default function PricingShell() {
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");
  return (
    <>
      <div className="plans-stage">
        <PricingHero cycle={cycle} onCycleChange={setCycle} />
        <PricingCards cycle={cycle} />
      </div>
      <BillingGuide cycle={cycle} onCycleChange={setCycle} />

      <AgentsAddOn />
      <TrustBar />
      <CompareTable />
      <PricingFAQ />
    </>
  );
}
