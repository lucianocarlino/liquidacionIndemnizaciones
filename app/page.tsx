"use client";

import { useState } from "react";
import { FilterForm } from "@/components/filter-form";
import { CalculationResults } from "@/components/calculation-results";

export default function Home() {
  const [formValues, setFormValues] = useState({
    startDate: "",
    endDate: "",
    minValue: 0,
    maxValue: 0,
    category: "",
    status: "",
    priority: "",
  });
  const [showResults, setShowResults] = useState(false);

  const handleCalculate = () => {
    setShowResults(true);
  };

  return (
    <main className="min-h-screen p-6 md:p-12 bg-[#ffeef3]">
      <div className="mx-auto max-w-xl">
        <div className="space-y-6">
          <FilterForm
            onValuesChange={setFormValues}
            onCalculate={handleCalculate}
          />
          <CalculationResults values={formValues} showResults={showResults} />
        </div>
      </div>
    </main>
  );
}
