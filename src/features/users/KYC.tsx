import { useState } from "react";
import Dropdown from "../../components/ui/Dropdown";
import InputNumber from "../../components/ui/InputNumber";
import InputText from "../../components/ui/InputText";
import Validator from "../../components/ui/Validator";
import {
  assetTypeOptions,
  experienceOptions,
  incomeTypeOptions,
  liabilityTypeOptions,
  riskToleranceOptions,
  sourceOfWealthOptions,
} from "../../constants/profile";
import ProfileWrapper from "./ProfileWrapper";

const KYC = () => {
  const [selectedAsset, setSelectedAsset] = useState<number | string>("bond");

  return (
    <div className="flex flex-col gap-4">
      {/* 7. Financial Status - Incomes (A) (Multiple) */}
      <ProfileWrapper title="Financial Status - Incomes (A)">
        <Validator label="Type" elementId="income_type">
          <Dropdown
            options={incomeTypeOptions}
            value={incomeTypeOptions[0].value} // Salary
            onChange={() => {}}
            placeholder="Select Income Type"
          />
        </Validator>
        <Validator label="Amount (Currency)" elementId="income_amount">
          <InputNumber id="income_amount" placeholder="Enter amount" />
        </Validator>
        <div className="flex justify-end sm:col-span-2">
          <button className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700">
            Add Income
          </button>
        </div>
      </ProfileWrapper>

      {/* 8. Financial Status - Assets (B) (Multiple) */}
      <ProfileWrapper title="Financial Status - Assets (B)">
        <Validator label="Type" elementId="asset_type">
          <Dropdown
            options={assetTypeOptions}
            value={selectedAsset}
            onChange={setSelectedAsset} // Bond
            placeholder="Select Asset Type"
          />
        </Validator>
        <Validator label="Amount (Currency)" elementId="asset_amount">
          <InputNumber id="asset_amount" placeholder="Enter amount" />
        </Validator>
        <div className="flex justify-end sm:col-span-2">
          <button className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700">
            Add Asset
          </button>
        </div>
      </ProfileWrapper>

      {/* 9. Financial Status - Liabilities (C) (Multiple) */}
      <ProfileWrapper title="Financial Status - Liabilities (C)">
        <Validator label="Type" elementId="liability_type">
          <Dropdown
            options={liabilityTypeOptions}
            value={liabilityTypeOptions[0].value} // Personal Loan
            onChange={() => {}}
            placeholder="Select Liability Type"
          />
        </Validator>
        <Validator label="Amount (Currency)" elementId="liability_amount">
          <InputNumber id="liability_amount" placeholder="Enter amount" />
        </Validator>

        {/* Total Liabilities (Read-only) */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Total Liabilities
          </label>
          <InputText
            id="total_liabilities"
            value="Calculated Total"
            readOnly
            className="bg-gray-100 text-gray-500 dark:bg-gray-700"
          />
        </div>

        <div className="flex justify-end sm:col-span-2">
          <button className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700">
            Add Liability
          </button>
        </div>
      </ProfileWrapper>

      {/* 10. Financial Status - Source of Wealth (D) (Multiple) */}
      <ProfileWrapper title="Financial Status - Source of Wealth (D)">
        <Validator label="Type" elementId="source_type">
          <Dropdown
            options={sourceOfWealthOptions}
            value={sourceOfWealthOptions[0].value} // Inheritance
            onChange={() => {}}
            placeholder="Select Source Type"
          />
        </Validator>
        <Validator label="Amount (Currency)" elementId="source_amount">
          <InputNumber id="source_amount" placeholder="Enter amount" />
        </Validator>

        {/* Total Source of Wealth (Read-only) */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Total Source of Wealth
          </label>
          <InputText
            id="total_source"
            value="Calculated Total"
            readOnly
            className="bg-gray-100 text-gray-500 dark:bg-gray-700"
          />
        </div>

        <div className="flex justify-end sm:col-span-2">
          <button className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700">
            Add Source of Wealth
          </button>
        </div>
      </ProfileWrapper>

      {/* 11. Net Worth (Read-only) */}
      <ProfileWrapper title="Net Worth">
        {/* Net Worth = (A) + (B) - (C) + (D) */}
        <div className="flex flex-col sm:col-span-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Client Net Worth (A + B - C + D)
          </label>
          <InputText
            id="net_worth"
            value="Calculated Net Worth"
            readOnly
            className="bg-green-100 text-lg font-bold text-green-800 dark:bg-green-700"
          />
        </div>
      </ProfileWrapper>

      {/* 12. Investment Experience and Objectives */}
      <ProfileWrapper title="Investment Experience and Objectives">
        <Validator
          label="Experience in financial markets"
          elementId="experience"
        >
          <Dropdown
            options={experienceOptions}
            value={experienceOptions[0].value}
            onChange={() => {}}
            placeholder="Select Experience"
          />
        </Validator>
        <Validator label="Risk Tolerance" elementId="risk_tolerance">
          <Dropdown
            options={riskToleranceOptions}
            value={riskToleranceOptions[0].value}
            onChange={() => {}}
            placeholder="Select Risk Tolerance"
          />
        </Validator>
      </ProfileWrapper>
    </div>
  );
};

export default KYC;
