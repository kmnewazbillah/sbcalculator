// UK Tax Calculations Library - 2024/25 Tax Year

export const TAX_RATES = {
  personalAllowance: 12570,
  basicRate: 0.20,
  basicRateLimit: 37700,
  higherRate: 0.40,
  higherRateLimit: 125140,
  additionalRate: 0.45,
  niEmployee: 0.12,
  niEmployer: 0.138,
  niThreshold: 12570,
  niUpperLimit: 50270,
  vatThreshold: 90000,
  studentLoanPlan1Threshold: 22015,
  studentLoanPlan2Threshold: 27295,
  studentLoanPlan4Threshold: 27660,
  studentLoanPlan5Threshold: 25000,
  studentLoanPostgradThreshold: 21000,
  dividendAllowance: 500,
  dividendBasicRate: 0.0875,
  dividendHigherRate: 0.3375,
  dividendAdditionalRate: 0.39375,
  corporationTaxSmall: 0.19,
  corporationTaxMain: 0.25,
  mileageRate1: 0.45, // First 10,000 miles
  mileageRate2: 0.25, // Over 10,000 miles
};

export interface VATCalculationResult {
  registrationRequired: string;
  quarterlyVAT: number;
  annualVAT: number;
  reclaimableVAT: number;
}

export interface EmploymentComparisonResult {
  employed: {
    netTakeHome: number;
    incomeTax: number;
    nationalInsurance: number;
  };
  selfEmployed: {
    netTakeHome: number;
    incomeTax: number;
    nationalInsurance: number;
  };
  difference: number;
}

export interface BusinessExpensesResult {
  officeTotal: number;
  travelTotal: number;
  homeOfficeTotal: number;
  totalDeductions: number;
  taxableIncome: number;
  taxSaved: number;
  niSaved: number;
  totalSavings: number;
}

export interface SalaryDividendResult {
  recommendedSalary: number;
  availableForDividends: number;
  netDividend: number;
  totalTakeHome: number;
  corporationTax: number;
  incomeTax: number;
  employeeNI: number;
  employerNI: number;
  dividendTax: number;
  totalTax: number;
  effectiveTaxRate: string;
}

export interface TakeHomePayResult {
  annualNet: number;
  monthlyNet: number;
  weeklyNet: number;
  grossSalary: number;
  incomeTax: number;
  nationalInsurance: number;
  pensionContribution: number;
  studentLoanPayment: number;
  otherDeductions: number;
  totalDeductions: number;
  effectiveRate: string;
  marginalRate: string;
}

export function calculateIncomeTax(taxableIncome: number): number {
  if (taxableIncome <= 0) return 0;
  
  let tax = 0;
  
  // Basic rate
  const basicRateIncome = Math.min(taxableIncome, TAX_RATES.basicRateLimit);
  tax += basicRateIncome * TAX_RATES.basicRate;
  
  // Higher rate
  if (taxableIncome > TAX_RATES.basicRateLimit) {
    const higherRateIncome = Math.min(
      taxableIncome - TAX_RATES.basicRateLimit,
      TAX_RATES.higherRateLimit - TAX_RATES.basicRateLimit
    );
    tax += higherRateIncome * TAX_RATES.higherRate;
  }
  
  // Additional rate
  if (taxableIncome > TAX_RATES.higherRateLimit) {
    const additionalRateIncome = taxableIncome - TAX_RATES.higherRateLimit;
    tax += additionalRateIncome * TAX_RATES.additionalRate;
  }
  
  return tax;
}

export function calculateNationalInsurance(income: number, isEmployee: boolean = true): number {
  if (income <= TAX_RATES.niThreshold) return 0;
  
  const rate = isEmployee ? TAX_RATES.niEmployee : 0.09; // Class 4 NI for self-employed
  const niableIncome = Math.min(income - TAX_RATES.niThreshold, TAX_RATES.niUpperLimit - TAX_RATES.niThreshold);
  
  return niableIncome * rate;
}

export function calculateStudentLoan(income: number, plan: string): number {
  let threshold = 0;
  let rate = 0.09;
  
  switch (plan) {
    case 'plan1':
      threshold = TAX_RATES.studentLoanPlan1Threshold;
      break;
    case 'plan2':
      threshold = TAX_RATES.studentLoanPlan2Threshold;
      break;
    case 'plan4':
      threshold = TAX_RATES.studentLoanPlan4Threshold;
      break;
    case 'plan5':
      threshold = TAX_RATES.studentLoanPlan5Threshold;
      break;
    case 'postgrad':
      threshold = TAX_RATES.studentLoanPostgradThreshold;
      rate = 0.06;
      break;
    default:
      return 0;
  }
  
  return Math.max(0, (income - threshold) * rate);
}

export function calculateVAT(
  turnover: number,
  rate: number,
  purchases: number,
  scheme: string
): VATCalculationResult {
  const registrationRequired = turnover > TAX_RATES.vatThreshold ? 'Yes' : 'No';
  
  let annualVAT = turnover * (rate / 100);
  let reclaimableVAT = purchases * (rate / 100);
  
  if (scheme === 'flat') {
    // Simplified flat rate calculation
    annualVAT = turnover * 0.165; // Average flat rate
    reclaimableVAT = 0; // Cannot reclaim VAT under flat rate scheme
  }
  
  const quarterlyVAT = annualVAT / 4;
  
  return {
    registrationRequired,
    quarterlyVAT,
    annualVAT,
    reclaimableVAT,
  };
}

export function calculateEmploymentComparison(
  income: number,
  expenses: number,
  ir35Status: string,
  pensionRate: number,
  studentLoan: string
): EmploymentComparisonResult {
  // Employment calculation
  const pensionContributionEmp = income * (pensionRate / 100);
  const taxableIncomeEmp = Math.max(0, income - TAX_RATES.personalAllowance - pensionContributionEmp);
  const incomeTaxEmp = calculateIncomeTax(taxableIncomeEmp);
  const niEmp = calculateNationalInsurance(income, true);
  const studentLoanEmp = calculateStudentLoan(income, studentLoan);
  const netEmployed = income - incomeTaxEmp - niEmp - pensionContributionEmp - studentLoanEmp;
  
  // Self-employment calculation
  const profitSelf = income - expenses;
  const taxableIncomeSelf = Math.max(0, profitSelf - TAX_RATES.personalAllowance);
  const incomeTaxSelf = calculateIncomeTax(taxableIncomeSelf);
  const niClass2Self = profitSelf > 6515 ? 164 : 0; // Annual flat rate
  const niClass4Self = calculateNationalInsurance(profitSelf, false);
  const studentLoanSelf = calculateStudentLoan(profitSelf, studentLoan);
  const netSelf = profitSelf - incomeTaxSelf - niClass2Self - niClass4Self - studentLoanSelf;
  
  return {
    employed: {
      netTakeHome: netEmployed,
      incomeTax: incomeTaxEmp,
      nationalInsurance: niEmp,
    },
    selfEmployed: {
      netTakeHome: netSelf,
      incomeTax: incomeTaxSelf,
      nationalInsurance: niClass2Self + niClass4Self,
    },
    difference: netSelf - netEmployed,
  };
}

export function calculateBusinessExpenses(data: {
  income: number;
  office: number;
  travel: number;
  professional: number;
  marketing: number;
  homeOfficePercent: number;
  householdBills: number;
  mileage: number;
}): BusinessExpensesResult {
  const officeTotal = data.office + data.professional + data.marketing;
  
  // Mileage calculation
  const mileageAllowance = Math.min(data.mileage, 10000) * TAX_RATES.mileageRate1 +
                          Math.max(0, data.mileage - 10000) * TAX_RATES.mileageRate2;
  const travelTotal = data.travel + mileageAllowance;
  
  const homeOfficeTotal = (data.householdBills * data.homeOfficePercent) / 100;
  
  const totalDeductions = officeTotal + travelTotal + homeOfficeTotal;
  const taxableIncome = Math.max(0, data.income - totalDeductions);
  
  // Tax savings calculation
  const originalTaxableIncome = Math.max(0, data.income - TAX_RATES.personalAllowance);
  const newTaxableIncome = Math.max(0, taxableIncome - TAX_RATES.personalAllowance);
  
  const originalIncomeTax = calculateIncomeTax(originalTaxableIncome);
  const newIncomeTax = calculateIncomeTax(newTaxableIncome);
  const taxSaved = originalIncomeTax - newIncomeTax;
  
  const originalNI = calculateNationalInsurance(data.income, false);
  const newNI = calculateNationalInsurance(taxableIncome, false);
  const niSaved = originalNI - newNI;
  
  return {
    officeTotal,
    travelTotal,
    homeOfficeTotal,
    totalDeductions,
    taxableIncome,
    taxSaved,
    niSaved,
    totalSavings: taxSaved + niSaved,
  };
}

export function calculateSalaryVsDividend(
  profit: number,
  salary: number,
  otherIncome: number,
  corpRateStr: string
): SalaryDividendResult {
  let corpTaxRate = TAX_RATES.corporationTaxSmall;
  if (corpRateStr === '25') corpTaxRate = TAX_RATES.corporationTaxMain;
  else if (corpRateStr === 'marginal') corpTaxRate = 0.22; // Simplified marginal rate
  
  // Employer NI calculation
  const employerNI = Math.max(0, salary - TAX_RATES.niThreshold) * TAX_RATES.niEmployer;
  
  // Corporation tax calculation
  const corporationTax = (profit - salary - employerNI) * corpTaxRate;
  const availableForDividends = profit - salary - employerNI - corporationTax;
  
  // Personal tax on salary
  const taxableIncome = Math.max(0, salary - TAX_RATES.personalAllowance);
  const incomeTax = calculateIncomeTax(taxableIncome);
  const employeeNI = calculateNationalInsurance(salary, true);
  const netSalary = salary - incomeTax - employeeNI;
  
  // Dividend tax calculation
  const totalPersonalIncome = salary + otherIncome;
  const taxableDividends = Math.max(0, availableForDividends - TAX_RATES.dividendAllowance);
  
  let dividendTax = 0;
  
  // Basic rate band
  if (totalPersonalIncome < TAX_RATES.basicRateLimit + TAX_RATES.personalAllowance) {
    const basicRateDividends = Math.min(
      taxableDividends,
      TAX_RATES.basicRateLimit + TAX_RATES.personalAllowance - totalPersonalIncome
    );
    dividendTax += basicRateDividends * TAX_RATES.dividendBasicRate;
    
    // Higher rate band
    const remainingDividends = taxableDividends - basicRateDividends;
    if (remainingDividends > 0) {
      const higherRateDividends = Math.min(
        remainingDividends,
        TAX_RATES.higherRateLimit - TAX_RATES.basicRateLimit
      );
      dividendTax += higherRateDividends * TAX_RATES.dividendHigherRate;
      
      // Additional rate
      const additionalRateDividends = remainingDividends - higherRateDividends;
      if (additionalRateDividends > 0) {
        dividendTax += additionalRateDividends * TAX_RATES.dividendAdditionalRate;
      }
    }
  } else {
    // All dividends in higher/additional rate
    dividendTax = taxableDividends * TAX_RATES.dividendHigherRate;
  }
  
  const netDividend = availableForDividends - dividendTax;
  const totalTakeHome = netSalary + netDividend;
  const totalTax = corporationTax + incomeTax + employerNI + dividendTax;
  const effectiveTaxRate = ((totalTax / profit) * 100).toFixed(1);
  
  return {
    recommendedSalary: salary,
    availableForDividends,
    netDividend,
    totalTakeHome,
    corporationTax,
    incomeTax,
    employeeNI,
    employerNI,
    dividendTax,
    totalTax,
    effectiveTaxRate,
  };
}

export function calculateTakeHomePay(data: {
  salary: number;
  pensionPercent: number;
  studentLoan: string;
  benefits: number;
  otherDeductions: number;
  taxCode: string;
}): TakeHomePayResult {
  const pensionContribution = data.salary * (data.pensionPercent / 100);
  const taxableIncome = data.salary + data.benefits - pensionContribution;
  
  // Parse tax code for personal allowance (simplified)
  let personalAllowance = TAX_RATES.personalAllowance;
  const taxCodeNumber = parseInt(data.taxCode.replace(/[^0-9]/g, ''));
  if (taxCodeNumber) {
    personalAllowance = taxCodeNumber * 10;
  }
  
  const taxableForIncomeTax = Math.max(0, taxableIncome - personalAllowance);
  const incomeTax = calculateIncomeTax(taxableForIncomeTax);
  
  const nationalInsurance = calculateNationalInsurance(data.salary, true);
  const studentLoanPayment = calculateStudentLoan(data.salary, data.studentLoan);
  
  const totalDeductions = incomeTax + nationalInsurance + pensionContribution + 
                         studentLoanPayment + data.otherDeductions;
  const annualNet = data.salary - totalDeductions;
  
  const effectiveRate = ((totalDeductions / data.salary) * 100).toFixed(1);
  
  let marginalRate = '0';
  if (data.salary > TAX_RATES.higherRateLimit) {
    marginalRate = '47'; // 45% income tax + 2% NI
  } else if (data.salary > TAX_RATES.basicRateLimit + TAX_RATES.personalAllowance) {
    marginalRate = '42'; // 40% income tax + 2% NI
  } else if (data.salary > TAX_RATES.personalAllowance) {
    marginalRate = '32'; // 20% income tax + 12% NI
  }
  
  return {
    annualNet,
    monthlyNet: annualNet / 12,
    weeklyNet: annualNet / 52,
    grossSalary: data.salary,
    incomeTax,
    nationalInsurance,
    pensionContribution,
    studentLoanPayment,
    otherDeductions: data.otherDeductions,
    totalDeductions,
    effectiveRate,
    marginalRate,
  };
}
