"use client";

import { useState } from "react";
import FeaturedWorkCard from "./FeaturedWorkCard";
import WorkGridSection from "./WorkGridSection";
import WorkHeaderAndTabs, { type WorkCategory } from "./WorkHeaderAndTabs";

export default function WorkPageContent() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All work");

  return (
    <div className="mx-auto max-w-[1380px] px-6 text-white lg:px-8">
      <WorkHeaderAndTabs
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <FeaturedWorkCard />
      <WorkGridSection activeCategory={activeCategory} />
    </div>
  );
}
