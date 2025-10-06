import { Card } from "@/components/ui/card"

interface CalculationResultsProps {
  values: {
    startDate: string
    endDate: string
    minValue: number
    maxValue: number
    category: string
    status: string
    priority: string
  }
  showResults: boolean
}

export function CalculationResults({ values, showResults }: CalculationResultsProps) {
  if (!showResults) {
    return null
  }

  const { minValue, maxValue, startDate, endDate } = values

  // Calculate date difference in days
  const daysDiff =
    startDate && endDate
      ? Math.abs(Math.floor((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)))
      : 0

  const calculations = [
    {
      id: 1,
      title: "Total Sum",
      value: minValue + maxValue,
      formula: "Min + Max",
      description: "Sum of minimum and maximum values",
      isRelevant: minValue > 0 || maxValue > 0,
    },
    {
      id: 2,
      title: "Average",
      value: ((minValue + maxValue) / 2).toFixed(2),
      formula: "(Min + Max) / 2",
      description: "Mean of min and max values",
      isRelevant: minValue > 0 || maxValue > 0,
    },
    {
      id: 3,
      title: "Difference",
      value: Math.abs(maxValue - minValue),
      formula: "Max - Min",
      description: "Range between extremes",
      isRelevant: minValue > 0 && maxValue > 0,
    },
    {
      id: 4,
      title: "Product",
      value: (minValue * maxValue).toLocaleString(),
      formula: "Min × Max",
      description: "Product of min and max values",
      isRelevant: minValue > 0 && maxValue > 0,
    },
    {
      id: 5,
      title: "Percentage",
      value: maxValue > 0 ? ((minValue / maxValue) * 100).toFixed(1) + "%" : "0%",
      formula: "(Min / Max) × 100",
      description: "Min as percentage of max",
      isRelevant: maxValue > 0,
    },
    {
      id: 6,
      title: "Days Between",
      value: daysDiff,
      formula: "End Date - Start Date",
      description: "Number of days in date range",
      isRelevant: daysDiff > 0,
    },
    {
      id: 7,
      title: "Growth Rate",
      value: minValue > 0 ? (((maxValue - minValue) / minValue) * 100).toFixed(1) + "%" : "0%",
      formula: "((Max - Min) / Min) × 100",
      description: "Percentage change from min to max",
      isRelevant: minValue > 0 && maxValue > 0,
    },
    {
      id: 8,
      title: "Daily Average",
      value: daysDiff > 0 ? ((minValue + maxValue) / 2 / daysDiff).toFixed(2) : "0",
      formula: "Average / Days",
      description: "Average value per day",
      isRelevant: daysDiff > 0 && (minValue > 0 || maxValue > 0),
    },
    {
      id: 9,
      title: "Ratio",
      value: minValue > 0 && maxValue > 0 ? `1:${(maxValue / minValue).toFixed(2)}` : "N/A",
      formula: "Min : Max",
      description: "Proportional relationship",
      isRelevant: minValue > 0 && maxValue > 0,
    },
  ]

  return (
    <Card className="p-6 bg-card border-border">
      <h2 className="text-2xl font-medium mb-6 text-foreground">Calculations</h2>

      <div className="space-y-3">
        {calculations.map((calc) => (
          <div key={calc.id} className="space-y-2">
            <div className="flex items-center gap-2">
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  calc.isRelevant ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                }`}
              >
                {calc.isRelevant ? "Relevant" : "Not Relevant"}
              </span>
            </div>
            <div
              className={`p-4 rounded-lg border border-border hover:opacity-90 transition-all ${
                calc.isRelevant ? "bg-green-50 dark:bg-green-950/30" : "bg-rose-50 dark:bg-rose-950/30"
              }`}
            >
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="text-sm font-medium text-foreground">{calc.title}</h3>
                <span className="text-xl font-semibold text-primary">{calc.value}</span>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-mono text-muted-foreground bg-background/50 px-2 py-1 rounded inline-block">
                  {calc.formula}
                </p>
                <p className="text-xs text-muted-foreground">{calc.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
