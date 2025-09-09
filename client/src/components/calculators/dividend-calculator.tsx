import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart } from "lucide-react";
import { calculateSalaryVsDividend } from "@/lib/tax-calculations";

const dividendSchema = z.object({
  profit: z.string().transform(val => parseFloat(val) || 0),
  salary: z.string().transform(val => parseFloat(val) || 0),
  otherIncome: z.string().transform(val => parseFloat(val) || 0),
  corpRate: z.string(),
});

type DividendFormData = z.infer<typeof dividendSchema>;

export default function DividendCalculator() {
  const [results, setResults] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const form = useForm<DividendFormData>({
    resolver: zodResolver(dividendSchema),
    defaultValues: {
      profit: "0",
      salary: "12570",
      otherIncome: "0",
      corpRate: "19",
    },
  });

  const setOptimalSalary = () => {
    form.setValue("salary", "12570");
  };

  const setPersonalAllowance = () => {
    form.setValue("salary", "12570");
  };

  const onSubmit = async (data: DividendFormData) => {
    setIsCalculating(true);
    try {
      const calculationResults = calculateSalaryVsDividend(data.profit, data.salary, data.otherIncome, data.corpRate);
      setResults(calculationResults);
    } catch (error) {
      console.error("Dividend calculation error:", error);
    }
    setIsCalculating(false);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="border-l-4 border-primary pl-4">
          <h3 className="text-xl font-semibold mb-2">Salary vs Dividend Calculator</h3>
          <p className="text-muted-foreground">
            Find the optimal salary and dividend combination for company directors to maximize tax efficiency.
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="div-profit">Annual Company Profit (£)</Label>
            <Input
              id="div-profit"
              type="number"
              placeholder="e.g., 60000"
              {...form.register("profit")}
              data-testid="input-dividend-profit"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="div-salary">Desired Annual Salary (£)</Label>
            <Input
              id="div-salary"
              type="number"
              placeholder="12570"
              {...form.register("salary")}
              data-testid="input-dividend-salary"
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Recommended: £12,570 (personal allowance) for tax efficiency
            </p>
          </div>

          <div>
            <Label htmlFor="div-other">Other Income (£)</Label>
            <Input
              id="div-other"
              type="number"
              placeholder="0"
              {...form.register("otherIncome")}
              data-testid="input-dividend-other"
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">Income from employment, rental, etc.</p>
          </div>

          <div>
            <Label htmlFor="div-corp-rate">Corporation Tax Rate</Label>
            <Select onValueChange={(value) => form.setValue("corpRate", value)} defaultValue="19">
              <SelectTrigger data-testid="select-dividend-corp-rate" className="mt-1">
                <SelectValue placeholder="Select corporation tax rate" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="19">Small Companies Rate (19%)</SelectItem>
                <SelectItem value="25">Main Rate (25%)</SelectItem>
                <SelectItem value="marginal">Marginal Relief (19-25%)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Card className="bg-muted">
            <CardContent className="pt-6">
              <h5 className="font-semibold mb-2">Quick Options:</h5>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  onClick={setOptimalSalary}
                  variant="secondary"
                  size="sm"
                  data-testid="button-optimal-salary"
                >
                  Optimal Salary
                </Button>
                <Button
                  type="button"
                  onClick={setPersonalAllowance}
                  variant="secondary"
                  size="sm"
                  data-testid="button-personal-allowance"
                >
                  Personal Allowance
                </Button>
              </div>
            </CardContent>
          </Card>

          <Button
            type="submit"
            disabled={isCalculating}
            className="w-full"
            data-testid="button-calculate-dividend"
          >
            <PieChart className="w-4 h-4 mr-2" />
            {isCalculating ? "Calculating..." : "Calculate Optimal Mix"}
          </Button>
        </form>
      </div>

      {results && (
        <div className="space-y-6 fade-in" data-testid="dividend-results">
          <Card className="calculator-result text-accent-foreground">
            <CardHeader>
              <CardTitle className="text-lg">Optimal Strategy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span>Recommended Salary:</span>
                <span className="font-semibold" data-testid="text-dividend-rec-salary">
                  £{results.recommendedSalary.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Available for Dividends:</span>
                <span className="font-semibold" data-testid="text-dividend-available">
                  £{results.availableForDividends.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Net Dividend After Tax:</span>
                <span className="font-semibold" data-testid="text-dividend-net-dividend">
                  £{results.netDividend.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <hr className="border-accent-foreground/20" />
              <div className="flex justify-between text-lg">
                <span className="font-semibold">Total Take-Home:</span>
                <span className="font-bold" data-testid="text-dividend-total-net">
                  £{results.totalTakeHome.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted">
            <CardHeader>
              <CardTitle className="text-lg">Tax Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Corporation Tax:</span>
                <span data-testid="text-dividend-corp-tax">
                  £{results.corporationTax.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Income Tax on Salary:</span>
                <span data-testid="text-dividend-income-tax">
                  £{results.incomeTax.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Employee NI:</span>
                <span data-testid="text-dividend-employee-ni">
                  £{results.employeeNI.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Employer NI:</span>
                <span data-testid="text-dividend-employer-ni">
                  £{results.employerNI.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Dividend Tax:</span>
                <span data-testid="text-dividend-dividend-tax">
                  £{results.dividendTax.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <hr className="border-border" />
              <div className="flex justify-between font-semibold">
                <span>Total Tax:</span>
                <span data-testid="text-dividend-total-tax">
                  £{results.totalTax.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-accent/10 border border-accent/20">
            <CardContent className="pt-6">
              <h5 className="font-semibold mb-2">Tax Efficiency:</h5>
              <div className="flex justify-between">
                <span>Effective Tax Rate:</span>
                <span className="font-semibold" data-testid="text-dividend-effective-rate">
                  {results.effectiveTaxRate}%
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
