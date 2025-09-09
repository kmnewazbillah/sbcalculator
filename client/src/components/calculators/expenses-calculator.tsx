import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Receipt } from "lucide-react";
import { calculateBusinessExpenses } from "@/lib/tax-calculations";

const expensesSchema = z.object({
  income: z.string().transform(val => parseFloat(val) || 0),
  office: z.string().transform(val => parseFloat(val) || 0),
  travel: z.string().transform(val => parseFloat(val) || 0),
  professional: z.string().transform(val => parseFloat(val) || 0),
  marketing: z.string().transform(val => parseFloat(val) || 0),
  homeOfficePercent: z.string().transform(val => parseFloat(val) || 0),
  householdBills: z.string().transform(val => parseFloat(val) || 0),
  mileage: z.string().transform(val => parseFloat(val) || 0),
});

type ExpensesFormData = z.infer<typeof expensesSchema>;

export default function ExpensesCalculator() {
  const [results, setResults] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const form = useForm<ExpensesFormData>({
    resolver: zodResolver(expensesSchema),
    defaultValues: {
      income: "0",
      office: "0",
      travel: "0",
      professional: "0",
      marketing: "0",
      homeOfficePercent: "0",
      householdBills: "0",
      mileage: "0",
    },
  });

  const onSubmit = async (data: ExpensesFormData) => {
    setIsCalculating(true);
    try {
      const calculationResults = calculateBusinessExpenses(data);
      setResults(calculationResults);
    } catch (error) {
      console.error("Expenses calculation error:", error);
    }
    setIsCalculating(false);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="border-l-4 border-primary pl-4">
          <h3 className="text-xl font-semibold mb-2">Business Expenses Calculator</h3>
          <p className="text-muted-foreground">
            Track allowable business expenses, calculate tax deductions, and maximize your tax efficiency.
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="exp-income">Annual Business Income (£)</Label>
            <Input
              id="exp-income"
              type="number"
              placeholder="e.g., 45000"
              {...form.register("income")}
              data-testid="input-expenses-income"
              className="mt-1"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="exp-office">Office Supplies (£)</Label>
              <Input
                id="exp-office"
                type="number"
                placeholder="500"
                {...form.register("office")}
                data-testid="input-expenses-office"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="exp-travel">Travel & Subsistence (£)</Label>
              <Input
                id="exp-travel"
                type="number"
                placeholder="1200"
                {...form.register("travel")}
                data-testid="input-expenses-travel"
                className="mt-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="exp-professional">Professional Fees (£)</Label>
              <Input
                id="exp-professional"
                type="number"
                placeholder="800"
                {...form.register("professional")}
                data-testid="input-expenses-professional"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="exp-marketing">Marketing & Advertising (£)</Label>
              <Input
                id="exp-marketing"
                type="number"
                placeholder="600"
                {...form.register("marketing")}
                data-testid="input-expenses-marketing"
                className="mt-1"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="exp-homeoffice">Home Office Usage (%)</Label>
            <Input
              id="exp-homeoffice"
              type="number"
              placeholder="25"
              min="0"
              max="100"
              {...form.register("homeOfficePercent")}
              data-testid="input-expenses-homeoffice"
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">Percentage of home used exclusively for business</p>
          </div>

          <div>
            <Label htmlFor="exp-household">Annual Household Bills (£)</Label>
            <Input
              id="exp-household"
              type="number"
              placeholder="3000"
              {...form.register("householdBills")}
              data-testid="input-expenses-household"
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">Total annual heating, lighting, council tax, etc.</p>
          </div>

          <div>
            <Label htmlFor="exp-mileage">Business Mileage (miles/year)</Label>
            <Input
              id="exp-mileage"
              type="number"
              placeholder="5000"
              {...form.register("mileage")}
              data-testid="input-expenses-mileage"
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">Business miles driven per year</p>
          </div>

          <Button
            type="submit"
            disabled={isCalculating}
            className="w-full"
            data-testid="button-calculate-expenses"
          >
            <Receipt className="w-4 h-4 mr-2" />
            {isCalculating ? "Calculating..." : "Calculate Deductions"}
          </Button>
        </form>
      </div>

      {results && (
        <div className="space-y-6 fade-in" data-testid="expenses-results">
          <Card className="calculator-result text-accent-foreground">
            <CardHeader>
              <CardTitle className="text-lg">Allowable Business Expenses</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span>Office & Professional:</span>
                <span className="font-semibold" data-testid="text-expenses-office-total">
                  £{results.officeTotal.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Travel & Mileage:</span>
                <span className="font-semibold" data-testid="text-expenses-travel-total">
                  £{results.travelTotal.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Home Office:</span>
                <span className="font-semibold" data-testid="text-expenses-home-total">
                  £{results.homeOfficeTotal.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <hr className="border-accent-foreground/20" />
              <div className="flex justify-between text-lg">
                <span className="font-semibold">Total Deductions:</span>
                <span className="font-bold" data-testid="text-expenses-total-deductions">
                  £{results.totalDeductions.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted">
            <CardHeader>
              <CardTitle className="text-lg">Tax Savings Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span>Taxable Income:</span>
                <span data-testid="text-expenses-taxable-income">
                  £{results.taxableIncome.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Income Tax Saved:</span>
                <span className="text-accent font-semibold" data-testid="text-expenses-tax-saved">
                  £{results.taxSaved.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between">
                <span>NI Saved:</span>
                <span className="text-accent font-semibold" data-testid="text-expenses-ni-saved">
                  £{results.niSaved.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <hr className="border-border" />
              <div className="flex justify-between text-lg">
                <span className="font-semibold">Total Annual Savings:</span>
                <span className="font-bold text-accent" data-testid="text-expenses-total-savings">
                  £{results.totalSavings.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border border-primary/20">
            <CardContent className="pt-6">
              <h5 className="font-semibold mb-2">Mileage Calculation</h5>
              <p className="text-sm text-muted-foreground">
                HMRC rates: 45p/mile (first 10,000 miles), 25p/mile thereafter
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
