import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-card shadow-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">S&B</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">S&B Accountants</h1>
              <p className="text-sm text-muted-foreground">Professional Tax Calculators</p>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
              Contact Us
            </a>
            <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">
              Services
            </a>
            <Button data-testid="button-get-quote">
              Get Quote
            </Button>
          </div>
          <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-menu">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}
