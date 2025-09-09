import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator } from "lucide-react";
import { calculateTakeHomePay } from "@/lib/tax-calculations";

const takeHomeSchema = z.object({
  salary: z.string().transform(val => parseFloat(val) || 0),
  pensionPercent: z.string().transform(val => parseFloat(val) || 0),
  studentLoan: z.string(),
  benefits: z.string().transform(val => parseFloat(val) || 0),
  otherDeductions: z.string().transform(val => parseFloat(val) || 0),
  taxCode: z.string(),
});

type TakeHomeFormData = z.infer<typeof takeHomeSchema>;

export default function TakeHomeCalculator() {
  const [results, setResults] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const form = useForm<TakeHomeFormData>({
    resolver: zodResolver(takeHomeSchema),
    defaultValues: {
      salary: "0",
      pensionPercent: "0",
      studentLoan: "none",
      benefits: "0",
      otherDeductions: "0",
      taxCode: "1257L",
    },
  });

  const onSubmit = async (data: TakeHomeFormData) => {
    setIsCalculating(true);
    try {
      const calculationResults = calculateTakeHomePay(data);
      setResults(calculationResults);
    } catch (error) {
      console.error("Take-home calculation error:", error);
    }
    setIsCalculating(false);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="border-l-4 border-primary pl-4">
          <h3 className="text-xl font-semibold mb-2">Take-Home Pay Calculator</h3>
          <p className="text-muted-foreground">
            Calculate your net salary after income tax, National Insurance, pension contributions, and other deductions.
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="th-salary">Annual Gross Salary (£)</Label>
            <Input
              id="th-salary"
              type="number"
              placeholder="e.g., 35000"
              {...form.register("salary")}
              data-testid="input-takehome-salary"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="th-pension">Pension Contribution (%)</Label>
            <Input
              id="th-pension"
              type="number"
              placeholder="5"
              min="0"
              max="40"
              step="0.1"
              {...form.register("pensionPercent")}
              data-testid="input-takehome-pension"
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">Percentage of gross salary contributed to pension</p>
          </div>

          <div>
            <Label htmlFor="th-student">Student Loan Plan</Label>
            <Select onValueChange={(value) => form.setValue("studentLoan", value)} defaultValue="none">
              <SelectTrigger data-testid="select-takehome-student" className="mt-1">
                <SelectValue placeholder="Select student loan plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No Student Loan</SelectItem>
                <SelectItem value="plan1">Plan 1 (9% over £22,015)</SelectItem>
                <SelectItem value="plan2">Plan 2 (9% over £27,295)</SelectItem>
                <SelectItem value="plan4">Plan 4 Scotland (9% over £27,660)</SelectItem>
                <SelectItem value="plan5">Plan 5 (9% over £25,000)</SelectItem>
                <SelectItem value="postgrad">Postgraduate Loan (6% over £21,000)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="th-benefits">Benefits in Kind (£/year)</Label>
            <Input
              id="th-benefits"
              type="number"
              placeholder="0"
              {...form.register("benefits")}
              data-testid="input-takehome-benefits"
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">Company car, private medical insurance, etc.</p>
          </div>

          <div>
            <Label htmlFor="th-other">Other Deductions (£/year)</Label>
            <Input
              id="th-other"
              type="number"
              placeholder="0"
              {...form.register("otherDeductions")}
              data-testid="input-takehome-other"
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">Union fees, salary sacrifice schemes, etc.</p>
          </div>

          <div>
            <Label htmlFor="th-taxcode">Tax Code</Label>
            <Input
              id="th-taxcode"
              type="text"
              placeholder="1257L"
              {...form.register("taxCode")}
              data-testid="input-takehome-taxcode"
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">Your tax code from P45, P60, or payslip</p>
          </div>

          <Button
            type="submit"
            disabled={isCalculating}
            className="w-full"
            data-testid="button-calculate-takehome"
          >
            <Calculator className="w-4 h-4 mr-2" />
            {isCalculating ? "Calculating..." : "Calculate Take-Home Pay"}
          </Button>
        </form>
      </div>

      {results && (
        <div className="space-y-6 fade-in" data-testid="takehome-results">
          <Card className="calculator-result text-accent-foreground">
            <CardHeader>
              <CardTitle className="text-lg">Annual Take-Home Pay</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-4" data-testid="text-takehome-annual-net">
                £{results.annualNet.toLocaleString('en-GB', {minimumFractionDigits: 2})}
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Monthly Take-Home:</span>
                  <span className="font-semibold" data-testid="text-takehome-monthly-net">
                    £{results.monthlyNet.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Weekly Take-Home:</span>
                  <span className="font-semibold" data-testid="text-takehome-weekly-net">
                    £{results.weeklyNet.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted">
            <CardHeader>
              <CardTitle className="text-lg">Deduction Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span>Gross Salary:</span>
                <span data-testid="text-takehome-gross">
                  £{results.grossSalary.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between text-destructive">
                <span>Income Tax:</span>
                <span data-testid="text-takehome-income-tax">
                  -£{results.incomeTax.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between text-destructive">
                <span>National Insurance:</span>
                <span data-testid="text-takehome-ni">
                  -£{results.nationalInsurance.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between text-destructive">
                <span>Pension Contribution:</span>
                <span data-testid="text-takehome-pension-amount">
                  -£{results.pensionContribution.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between text-destructive">
                <span>Student Loan:</span>
                <span data-testid="text-takehome-student-amount">
                  -£{results.studentLoanPayment.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between text-destructive">
                <span>Other Deductions:</span>
                <span data-testid="text-takehome-other-amount">
                  -£{results.otherDeductions.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <hr className="border-border" />
              <div className="flex justify-between font-semibold">
                <span>Total Deductions:</span>
                <span className="text-destructive" data-testid="text-takehome-total-deductions">
                  -£{results.totalDeductions.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border border-primary/20">
            <CardContent className="pt-6">
              <h5 className="font-semibold mb-2">Tax Efficiency</h5>
              <div className="flex justify-between">
                <span>Effective Tax Rate:</span>
                <span className="font-semibold" data-testid="text-takehome-effective-rate">
                  {results.effectiveRate}%
                </span>
              </div>
              <div className="flex justify-between">
                <span>Marginal Tax Rate:</span>
                <span className="font-semibold" data-testid="text-takehome-marginal-rate">
                  {results.marginalRate}%
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
