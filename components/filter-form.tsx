"use client"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface FilterFormProps {
  onValuesChange: (values: {
    startDate: string
    endDate: string
    minValue: number
    maxValue: number
    category: string
    status: string
    priority: string
  }) => void
  onCalculate: () => void
}

export function FilterForm({ onValuesChange, onCalculate }: FilterFormProps) {
  const handleChange = (field: string, value: string | number) => {
    const currentForm = {
      startDate: (document.getElementById("start-date") as HTMLInputElement)?.value || "",
      endDate: (document.getElementById("end-date") as HTMLInputElement)?.value || "",
      minValue: Number((document.getElementById("min-value") as HTMLInputElement)?.value) || 0,
      maxValue: Number((document.getElementById("max-value") as HTMLInputElement)?.value) || 0,
      category: "",
      status: "",
      priority: "",
    }
    onValuesChange({ ...currentForm, [field]: value })
  }

  return (
    <Card className="p-6 bg-card border-border">
      <h2 className="text-2xl font-medium mb-6 text-foreground">Filters</h2>

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        {/* Date Inputs */}
        <div className="space-y-2">
          <Label htmlFor="start-date" className="text-sm font-medium text-foreground">
            Start Date
          </Label>
          <Input
            id="start-date"
            type="date"
            className="bg-background border-border text-foreground"
            onChange={(e) => handleChange("startDate", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="end-date" className="text-sm font-medium text-foreground">
            End Date
          </Label>
          <Input
            id="end-date"
            type="date"
            className="bg-background border-border text-foreground"
            onChange={(e) => handleChange("endDate", e.target.value)}
          />
        </div>

        {/* Number Inputs */}
        <div className="space-y-2">
          <Label htmlFor="min-value" className="text-sm font-medium text-foreground">
            Minimum Value
          </Label>
          <Input
            id="min-value"
            type="number"
            placeholder="0"
            className="bg-background border-border text-foreground"
            onChange={(e) => handleChange("minValue", Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="max-value" className="text-sm font-medium text-foreground">
            Maximum Value
          </Label>
          <Input
            id="max-value"
            type="number"
            placeholder="100"
            className="bg-background border-border text-foreground"
            onChange={(e) => handleChange("maxValue", Number(e.target.value))}
          />
        </div>

        {/* Select Inputs */}
        <div className="space-y-2">
          <Label htmlFor="category" className="text-sm font-medium text-foreground">
            Category
          </Label>
          <Select onValueChange={(value) => handleChange("category", value)}>
            <SelectTrigger id="category" className="bg-background border-border text-foreground">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="design">Design</SelectItem>
              <SelectItem value="development">Development</SelectItem>
              <SelectItem value="marketing">Marketing</SelectItem>
              <SelectItem value="business">Business</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status" className="text-sm font-medium text-foreground">
            Status
          </Label>
          <Select onValueChange={(value) => handleChange("status", value)}>
            <SelectTrigger id="status" className="bg-background border-border text-foreground">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="priority" className="text-sm font-medium text-foreground">
            Priority
          </Label>
          <Select onValueChange={(value) => handleChange("priority", value)}>
            <SelectTrigger id="priority" className="bg-background border-border text-foreground">
              <SelectValue placeholder="Select priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          type="button"
          onClick={onCalculate}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Calculate
        </Button>
      </form>
    </Card>
  )
}
