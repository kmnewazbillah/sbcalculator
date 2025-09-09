import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import VATCalculator from "@/components/calculators/vat-calculator";
import EmploymentCalculator from "@/components/calculators/employment-calculator";
import ExpensesCalculator from "@/components/calculators/expenses-calculator";
import DividendCalculator from "@/components/calculators/dividend-calculator";
import TakeHomeCalculator from "@/components/calculators/takehome-calculator";
import ContactForm from "@/components/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import { Percent, Briefcase, Receipt, ChartLine, PoundSterling } from "lucide-react";

type CalculatorType = 'vat' | 'employment' | 'expenses' | 'dividend' | 'takehome';

export default function Home() {
  const [activeCalculator, setActiveCalculator] = useState<CalculatorType>('vat');

  const calculators = [
    { id: 'vat' as CalculatorType, name: 'VAT Calculator', icon: Percent },
    { id: 'employment' as CalculatorType, name: 'Self-Employed vs Employed', icon: Briefcase },
    { id: 'expenses' as CalculatorType, name: 'Business Expenses', icon: Receipt },
    { id: 'dividend' as CalculatorType, name: 'Salary vs Dividend', icon: ChartLine },
    { id: 'takehome' as CalculatorType, name: 'Take-Home Pay', icon: PoundSterling },
  ];

  const renderCalculator = () => {
    switch (activeCalculator) {
      case 'vat':
        return <VATCalculator />;
      case 'employment':
        return <EmploymentCalculator />;
      case 'expenses':
        return <ExpensesCalculator />;
      case 'dividend':
        return <DividendCalculator />;
      case 'takehome':
        return <TakeHomeCalculator />;
      default:
        return <VATCalculator />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Professional UK Tax Calculators</h2>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90">
            Accurate, up-to-date calculations for VAT, income tax, business expenses, and more
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-primary-foreground/20 px-4 py-2 rounded-full">
              ✓ 2024/25 Tax Rates
            </span>
            <span className="bg-primary-foreground/20 px-4 py-2 rounded-full">
              📱 Mobile Optimized
            </span>
            <span className="bg-primary-foreground/20 px-4 py-2 rounded-full">
              🔒 Secure & Private
            </span>
            <span className="bg-primary-foreground/20 px-4 py-2 rounded-full">
              📄 PDF Reports
            </span>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Card className="shadow-lg">
          <CardContent className="p-6">
            {/* Navigation Tabs */}
            <nav className="flex flex-wrap justify-center gap-2 mb-8">
              {calculators.map((calc) => {
                const Icon = calc.icon;
                return (
                  <button
                    key={calc.id}
                    onClick={() => setActiveCalculator(calc.id)}
                    data-testid={`button-${calc.id}-tab`}
                    className={`calculator-tab px-6 py-3 text-sm font-medium rounded-lg transition-all ${
                      activeCalculator === calc.id
                        ? 'active bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-2 inline" />
                    {calc.name}
                  </button>
                );
              })}
            </nav>

            {/* Calculator Content */}
            <div data-testid={`calculator-${activeCalculator}`}>
              {renderCalculator()}
            </div>

            {/* Contact Form */}
            <ContactForm />
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
