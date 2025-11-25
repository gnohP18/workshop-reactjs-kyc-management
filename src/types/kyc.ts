export type KYC = {
  personal: {
    fullName: string;
    dob: string;
    idNumber: string;
    address: string;
    phone: string;
  };
  financial: {
    incomes: { type: 'Salary' | 'Investment' | 'Others'; amount: number }[];
    assets: { type: 'Bond' | 'Liquidity' | 'Real Estate' | 'Others'; amount: number }[];
    liabilities: { type: 'Personal Loan' | 'Real Estate Loan' | 'Others'; amount: number }[];
    sourceOfWealth: { type: 'Inheritance' | 'Donation'; amount: number }[];
    netWorth: number; // computed
  };
  investment: {
    experience: '<5' | '5-10' | '>10';
    riskTolerance: '10' | '30' | 'all';
  };
};

export interface KycSubmission {
  id: number;
  name: string;
  status: "Active" | "Pending" | "Inactive";
  date: string; // Định dạng YYYY-MM-DD
}
