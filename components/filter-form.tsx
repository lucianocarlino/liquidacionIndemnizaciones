// ...existing code...
"use client";
import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface FilterFormProps {
  onValuesChange: (values: {
    startDate: string;
    endDate: string;
    minValue: number;
    maxValue: number;
    causa: string;
    preaviso: string;
    prueba: string;
  }) => void;
  onCalculate: () => void;
}

export function FilterForm({ onValuesChange, onCalculate }: FilterFormProps) {
  const [form, setForm] = useState({
    startDate: "",
    endDate: "",
    minValue: 0,
    maxValue: 0,
    causa: "",
    preaviso: "",
    prueba: "",
  });

  useEffect(() => {
    onValuesChange(form);
  }, [form, onValuesChange]);

  const handleChange = (field: keyof typeof form, value: string | number) => {
    setForm((prev) => ({
      ...prev,
      [field]:
        field === "minValue" || field === "maxValue"
          ? Number(value) || 0
          : String(value),
    }));
  };

  return (
    <Card className="p-6 bg-white min-h-screen border-border">
      <h2 className="text-2xl font-medium mb-6 text-foreground">Datos</h2>

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        {/* Date Inputs */}
        <div className="space-y-2">
          <Label
            htmlFor="start-date"
            className="text-sm font-medium text-foreground"
          >
            Fecha ingreso
          </Label>
          <Input
            id="start-date"
            type="date"
            value={form.startDate}
            className="bg-background border-border text-foreground"
            onChange={(e) => handleChange("startDate", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="end-date"
            className="text-sm font-medium text-foreground"
          >
            Fecha Despido
          </Label>
          <Input
            id="end-date"
            type="date"
            value={form.endDate}
            className="bg-background border-border text-foreground"
            onChange={(e) => handleChange("endDate", e.target.value)}
          />
        </div>

        {/* Number Inputs */}
        <div className="space-y-2">
          <Label
            htmlFor="min-value"
            className="text-sm font-medium text-foreground"
          >
            Remuneracion
          </Label>
          <Input
            id="min-value"
            type="number"
            placeholder="0"
            value={form.minValue}
            className="bg-background border-border text-foreground"
            onChange={(e) => handleChange("minValue", Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="max-value"
            className="text-sm font-medium text-foreground"
          >
            Remuneracion Maxima (Convenio x 3)
          </Label>
          <Input
            id="max-value"
            type="number"
            placeholder="100"
            value={form.maxValue}
            className="bg-background border-border text-foreground"
            onChange={(e) => handleChange("maxValue", Number(e.target.value))}
          />
        </div>

        {/* Select Inputs */}
        <div className="space-y-2">
          <Label
            htmlFor="causa"
            className="text-sm font-medium text-foreground"
          >
            El despido fue
          </Label>
          <Select
            value={form.causa}
            onValueChange={(value) => handleChange("causa", value)}
          >
            <SelectTrigger
              id="causa"
              className="bg-background border-border text-foreground"
            >
              <SelectValue placeholder="Con causa o sin causa" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Con causa">Con causa</SelectItem>
              <SelectItem value="Sin causa">Sin causa</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="preaviso"
            className="text-sm font-medium text-foreground"
          >
            Se dió pre aviso?
          </Label>
          <Select
            value={form.preaviso}
            onValueChange={(value) => handleChange("preaviso", value)}
          >
            <SelectTrigger
              id="preaviso"
              className="bg-background border-border text-foreground"
            >
              <SelectValue placeholder="Si / No" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Si">Si</SelectItem>
              <SelectItem value="No">No</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="prueba"
            className="text-sm font-medium text-foreground"
          >
            El trabajador estaba en periodo de prueba?
          </Label>
          <Select
            value={form.prueba}
            onValueChange={(value) => handleChange("prueba", value)}
          >
            <SelectTrigger
              id="prueba"
              className="bg-background border-border text-foreground"
            >
              <SelectValue placeholder="Si / No" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Si">Si</SelectItem>
              <SelectItem value="No">No</SelectItem>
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
  );
}
