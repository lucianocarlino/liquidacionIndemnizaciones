import { Card } from "@/components/ui/card";

interface CalculationResultsProps {
  values: {
    startDate: string;
    endDate: string;
    minValue: number;
    maxValue: number;
    causa: string;
    preaviso: string;
    prueba: string;
  };
  showResults: boolean;
}

function calculateDaysUntilEndOfMonth(dateStr: string) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return 0;
  const lastDayOfMonth = new Date(
    d.getFullYear(),
    d.getMonth() + 1,
    0
  ).getDate();
  const remaining = lastDayOfMonth - d.getDate();
  return remaining - 1;
}

function calculateYearsWorked(startStr: string, endStr: string): number {
  const start = new Date(startStr);
  const end = new Date(endStr);
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0;

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    // tomar días del mes anterior al 'end'
    const prevMonthLastDay = new Date(
      end.getFullYear(),
      end.getMonth(),
      0
    ).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  if (months > 3) {
    years += 1;
  }

  return years;
}

export function CalculationResults({
  values,
  showResults,
}: CalculationResultsProps) {
  if (!showResults) {
    return null;
  }

  const { minValue, maxValue, startDate, endDate, causa, preaviso, prueba } =
    values;

  const anosDiff = calculateYearsWorked(startDate, endDate);

  const daysWorkedMonth = new Date(endDate).getDate() + 1;
  const daysWorkedSemester =
    new Date(endDate).getMonth() > 6
      ? (new Date(endDate).getMonth() - 6) * 30 + daysWorkedMonth
      : new Date(endDate).getMonth() * 30 + daysWorkedMonth;

  const daysWorkedYear = new Date(endDate).getMonth() * 30 + daysWorkedMonth;

  const daysToNextMonth = calculateDaysUntilEndOfMonth(endDate);

  let diasVacaciones = 14;
  if (anosDiff >= 5 && anosDiff < 10) {
    diasVacaciones = 21;
  } else if (anosDiff >= 10 && anosDiff < 20) {
    diasVacaciones = 28;
  } else if (anosDiff >= 20) {
    diasVacaciones = 35;
  }

  let diasPreaviso = 0;
  if (prueba) {
    diasPreaviso = 15;
  } else if (anosDiff < 5) {
    diasPreaviso = 30;
  } else {
    diasPreaviso = 60;
  }

  const haberesMensuales = daysWorkedMonth * (minValue / 30);
  const sacProporcional = (daysWorkedSemester * minValue) / 360;
  const vacacionesProporcionales =
    (diasVacaciones * daysWorkedYear * minValue) / 9125;
  const indemnizacionAntiguedad =
    causa == "Sin causa" ? Math.min(minValue, maxValue) * anosDiff : 0.0;
  const indemnizacionPreaviso =
    preaviso == "No" ? (minValue * diasPreaviso) / 30 : 0.0;
  const integracionMesDespido =
    daysToNextMonth > 0 ? (minValue * daysToNextMonth) / 30 : 0.0;
  const sacSobrePreaviso =
    preaviso == "No" ? (minValue * diasPreaviso) / 360 : 0.0;
  const sacSobreIntegracion =
    daysToNextMonth > 0 ? (minValue * daysToNextMonth) / 360 : 0.0;

  const totalLiquidacion =
    haberesMensuales +
    sacProporcional +
    vacacionesProporcionales +
    indemnizacionAntiguedad +
    indemnizacionPreaviso +
    integracionMesDespido +
    sacSobrePreaviso +
    sacSobreIntegracion;

  const calculations = [
    {
      id: 1,
      title: "Haberes del mes",
      value: haberesMensuales.toFixed(2),
      formula: "Remuneracion / 30 * Dias trabajados del mes",
      isRelevant: true,
    },
    {
      id: 2,
      title: "SAC proporcional a haberes del mes",
      value: sacProporcional.toFixed(2),
      formula: "Remuneracion / 2 * Dias trabajados del semestre /  180 ",
      isRelevant: true,
    },
    {
      id: 3,
      title: "Vacaciones proporcionales",
      value: vacacionesProporcionales.toFixed(2),
      formula:
        "Remuneracion / 25 * Dias trabajados del año * Dias de vacaciones (Art 150)/  365 ",
      description: `Le corresponden ${diasVacaciones} dias de vacaciones`,
      isRelevant: true,
    },
    {
      id: 4,
      title: "Indemnización por antigüedad",
      value: indemnizacionAntiguedad.toFixed(2),
      formula: "Remuneracion * Años de servicio",
      description: `Le corresponde por ser un despido ${causa}. De remuneracion uso ${Math.min(
        minValue,
        maxValue
      )}. Si su remuneracion es mayor a la maxima, se toma la maxima. Si trabajo una fraccion mayor a 3 meses, se suma un año`,
      isRelevant: causa == "Sin causa" ? true : false,
    },
    {
      id: 5,
      title: "Indemnización sustitutiva del preaviso",
      value: indemnizacionPreaviso.toFixed(2),
      formula: "Remuneracion / 30 * Dias legales de preaviso",
      description: `Le corresponden ${diasPreaviso} dias de preaviso`,
      isRelevant: preaviso == "No" ? true : false,
    },
    {
      id: 6,
      title: "Integracion del mes de despido",
      value: integracionMesDespido.toFixed(2),
      formula: "Remuneracion / 30 * Dias faltantes del mes",
      description:
        "Solo se paga si se despide un dia distinto al ultimo dia del mes",
      isRelevant: daysToNextMonth > 0 ? true : false,
    },
    {
      id: 7,
      title: "SAC Sobre preaviso",
      value: sacSobrePreaviso.toFixed(2),
      formula: "Remuneracion / 2 * Dias legales de preaviso /  180 ",
      description: `Le corresponden ${diasPreaviso} dias de preaviso`,
      isRelevant: preaviso == "No" ? true : false,
    },
    {
      id: 8,
      title: "SAC Sobre integracion del mes de despido",
      value: sacSobreIntegracion.toFixed(2),
      formula: "Remuneracion / 2 * Dias faltantes del mes /  180 ",
      description:
        "Solo se paga si se despide un dia distinto al ultimo dia del mes",
      isRelevant: daysToNextMonth > 0 ? true : false,
    },
    {
      id: 9,
      title: "Total de liquidacion",
      value: totalLiquidacion.toFixed(2),
      formula: "Suma de los conceptos anteriores",
      isRelevant: true,
    },
  ];

  return (
    <Card className="p-6 bg-white border-border">
      <h2 className="text-2xl font-medium mb-6 text-foreground">Resultados</h2>

      <div className="space-y-3">
        {calculations.map((calc) => (
          <div key={calc.id} className="space-y-2">
            <div className="flex items-center gap-2">
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  calc.isRelevant
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {calc.isRelevant ? "Relevant" : "Not Relevant"}
              </span>
            </div>
            <div
              className={`p-4 rounded-lg border border-border hover:opacity-90 transition-all ${
                calc.isRelevant
                  ? "bg-green-50 dark:bg-green-950/30"
                  : "bg-rose-50 dark:bg-rose-950/30"
              }`}
            >
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="text-sm font-medium text-foreground">
                  {calc.title}
                </h3>
                <span className="text-xl font-semibold text-primary">
                  {calc.value}
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-mono text-muted-foreground bg-background/50 px-2 py-1 rounded inline-block">
                  {calc.formula}
                </p>
                <p className="text-xs text-muted-foreground">
                  {calc.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
