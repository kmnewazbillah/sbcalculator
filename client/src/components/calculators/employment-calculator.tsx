import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Scale } from "lucide-react";
import { calculateEmploymentComparison } from "@/lib/tax-calculations";

const employmentSchema = z.object({
  income: z.string().transform(val => parseFloat(val) || 0),
  expenses: z.string().transform(val => parseFloat(val) || 0),
  ir35Status: z.string(),
  pensionRate: z.string().transform(val => parseFloat(val) || 0),
  studentLoan: z.string(),
});

type EmploymentFormData = z.infer<typeof employmentSchema>;

export default function EmploymentCalculator() {
  const [results, setResults] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const form = useForm<EmploymentFormData>({
    resolver: zodResolver(employmentSchema),
    defaultValues: {
      income: "0",
      expenses: "0",
      ir35Status: "outside",
      pensionRate: "0",
      studentLoan: "none",
    },
  });

  const onSubmit = async (data: EmploymentFormData) => {
    setIsCalculating(true);
    try {
      const calculationResults = calculateEmploymentComparison(
        data.income,
        data.expenses,
        data.ir35Status,
        data.pensionRate,
        data.studentLoan
      );
      setResults(calculationResults);
    } catch (error) {
      console.error("Employment calculation error:", error);
    }
    setIsCalculating(false);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="border-l-4 border-primary pl-4">
          <h3 className="text-xl font-semibold mb-2">Self-Employment vs Employment Calculator</h3>
          <p className="text-muted-foreground">
            Compare net income, tax implications, and IR35 considerations when choosing between employment and self-employment.
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="emp-income">Annual Gross Income (£)</Label>
            <Input
              id="emp-income"
              type="number"
              placeholder="e.g., 50000"
              {...form.register("income")}
              data-testid="input-employment-income"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="emp-expenses">Annual Business Expenses (£)</Label>
            <Input
              id="emp-expenses"
              type="number"
              placeholder="e.g., 5000"
              {...form.register("expenses")}
              data-testid="input-employment-expenses"
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">Allowable business expenses if self-employed</p>
          </div>

          <div>
            <Label htmlFor="emp-ir35">IR35 Status</Label>
            <Select onValueChange={(value) => form.setValue("ir35Status", value)} defaultValue="outside">
              <SelectTrigger data-testid="select-employment-ir35" className="mt-1">
                <SelectValue placeholder="Select IR35 status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="outside">Outside IR35</SelectItem>
                <SelectItem value="inside">Inside IR35</SelectItem>
                <SelectItem value="uncertain">Uncertain</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="emp-pension">Pension Contribution (%)</Label>
            <Input
              id="emp-pension"
              type="number"
              placeholder="5"
              min="0"
              max="40"
              {...form.register("pensionRate")}
              data-testid="input-employment-pension"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="emp-student">Student Loan Plan</Label>
            <Select onValueChange={(value) => form.setValue("studentLoan", value)} defaultValue="none">
              <SelectTrigger data-testid="select-employment-student" className="mt-1">
                <SelectValue placeholder="Select student loan plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No Student Loan</SelectItem>
                <SelectItem value="plan1">Plan 1</SelectItem>
                <SelectItem value="plan2">Plan 2</SelectItem>
                <SelectItem value="postgrad">Postgraduate Loan</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            disabled={isCalculating}
            className="w-full"
            data-testid="button-calculate-employment"
          >
            <Scale className="w-4 h-4 mr-2" />
            {isCalculating ? "Calculating..." : "Compare Options"}
          </Button>
        </form>
      </div>

      {results && (
        <div className="space-y-6 fade-in" data-testid="employment-results">
          <Card className="calculator-result text-accent-foreground">
            <CardHeader>
              <CardTitle className="text-lg">Employment Option</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span>Net Take-Home:</span>
                <span className="font-semibold" data-testid="text-employment-net-employed">
                  £{results.employed.netTakeHome.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Income Tax:</span>
                <span data-testid="text-employment-tax-employed">
                  £{results.employed.incomeTax.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>National Insurance:</span>
                <span data-testid="text-employment-ni-employed">
                  £{results.employed.nationalInsurance.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-secondary/10 border border-secondary/20">
            <CardHeader>
              <CardTitle className="text-lg">Self-Employment Option</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span>Net Take-Home:</span>
                <span className="font-semibold" data-testid="text-employment-net-self">
                  £{results.selfEmployed.netTakeHome.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Income Tax:</span>
                <span data-testid="text-employment-tax-self">
                  £{results.selfEmployed.incomeTax.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>National Insurance:</span>
                <span data-testid="text-employment-ni-self">
                  £{results.selfEmployed.nationalInsurance.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-accent/10 border border-accent/20">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Net Difference:</span>
                <span 
                  className={`font-bold text-lg ${results.difference >= 0 ? 'text-accent' : 'text-destructive'}`}
                  data-testid="text-employment-difference"
                >
                  {results.difference >= 0 ? '+' : ''}£{results.difference.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
