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
import { calculateVAT } from "@/lib/tax-calculations";

const vatSchema = z.object({
  turnover: z.string().transform(val => parseFloat(val) || 0),
  vatRate: z.string(),
  purchases: z.string().transform(val => parseFloat(val) || 0),
  scheme: z.string(),
});

type VATFormData = z.infer<typeof vatSchema>;

export default function VATCalculator() {
  const [results, setResults] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const form = useForm<VATFormData>({
    resolver: zodResolver(vatSchema),
    defaultValues: {
      turnover: "0",
      vatRate: "20",
      purchases: "0",
      scheme: "standard",
    },
  });

  const onSubmit = async (data: VATFormData) => {
    setIsCalculating(true);
    try {
      const calculationResults = calculateVAT(data.turnover, parseFloat(data.vatRate), data.purchases, data.scheme);
      setResults(calculationResults);
    } catch (error) {
      console.error("VAT calculation error:", error);
    }
    setIsCalculating(false);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="border-l-4 border-primary pl-4">
          <h3 className="text-xl font-semibold mb-2">VAT Calculator & Threshold Checker</h3>
          <p className="text-muted-foreground">
            Calculate VAT liability, check registration thresholds, and estimate quarterly returns for your business.
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="turnover">Annual Turnover (£)</Label>
            <Input
              id="turnover"
              type="number"
              placeholder="e.g., 95000"
              {...form.register("turnover")}
              data-testid="input-vat-turnover"
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">Enter your annual business turnover</p>
          </div>

          <div>
            <Label htmlFor="vatRate">VAT Rate</Label>
            <Select onValueChange={(value) => form.setValue("vatRate", value)} defaultValue="20">
              <SelectTrigger data-testid="select-vat-rate" className="mt-1">
                <SelectValue placeholder="Select VAT rate" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="20">Standard Rate (20%)</SelectItem>
                <SelectItem value="5">Reduced Rate (5%)</SelectItem>
                <SelectItem value="0">Zero Rate (0%)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="purchases">Quarterly Purchases (VAT Included) (£)</Label>
            <Input
              id="purchases"
              type="number"
              placeholder="e.g., 5000"
              {...form.register("purchases")}
              data-testid="input-vat-purchases"
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">VAT on purchases you can reclaim</p>
          </div>

          <div>
            <Label htmlFor="scheme">VAT Scheme</Label>
            <Select onValueChange={(value) => form.setValue("scheme", value)} defaultValue="standard">
              <SelectTrigger data-testid="select-vat-scheme" className="mt-1">
                <SelectValue placeholder="Select VAT scheme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="standard">Standard VAT Accounting</SelectItem>
                <SelectItem value="flat">Flat Rate Scheme</SelectItem>
                <SelectItem value="cash">Cash Accounting</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            disabled={isCalculating}
            className="w-full"
            data-testid="button-calculate-vat"
          >
            <Calculator className="w-4 h-4 mr-2" />
            {isCalculating ? "Calculating..." : "Calculate VAT"}
          </Button>
        </form>
      </div>

      {results && (
        <div className="fade-in" data-testid="vat-results">
          <Card className="calculator-result text-accent-foreground mb-6">
            <CardHeader>
              <CardTitle className="text-lg">VAT Calculation Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span>Registration Required:</span>
                <span className="font-semibold" data-testid="text-vat-registration">
                  {results.registrationRequired}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Quarterly VAT Due:</span>
                <span className="font-semibold" data-testid="text-vat-quarterly">
                  £{results.quarterlyVAT.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Annual VAT Liability:</span>
                <span className="font-semibold" data-testid="text-vat-annual">
                  £{results.annualVAT.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
              <div className="flex justify-between">
                <span>VAT Reclaimable:</span>
                <span className="font-semibold" data-testid="text-vat-reclaim">
                  £{results.reclaimableVAT.toLocaleString('en-GB', {minimumFractionDigits: 2})}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted">
            <CardContent className="pt-6">
              <h5 className="font-semibold mb-2">Important Notes:</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• VAT registration threshold for 2024-25: £90,000</li>
                <li>• Standard rate applies to most goods and services</li>
                <li>• Flat rate scheme available for eligible businesses</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
