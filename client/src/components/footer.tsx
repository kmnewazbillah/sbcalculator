export default function Footer() {
  return (
    <footer className="bg-card mt-16 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">S&B</span>
              </div>
              <span className="text-xl font-bold">S&B Accountants</span>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              Professional accounting and tax services for individuals and businesses across the UK.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                LinkedIn
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Twitter
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Facebook
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Tax Calculators</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">VAT Calculator</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Self-Employment Tax</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Business Expenses</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Salary vs Dividend</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Take-Home Pay</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Self-Assessment</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Business Accounting</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">VAT Returns</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Company Formation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Tax Planning</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center">
                <span>📞 020 1234 5678</span>
              </div>
              <div className="flex items-center">
                <span>✉️ info@sandbaccountants.co.uk</span>
              </div>
              <div className="flex items-start">
                <span>📍 123 Business Street<br />London, EC1A 1BB</span>
              </div>
            </div>
          </div>
        </div>
        
        <hr className="border-border my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; 2024 S&B Accountants. All rights reserved. Registered in England & Wales.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
