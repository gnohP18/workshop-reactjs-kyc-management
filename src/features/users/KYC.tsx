import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import Dropdown from "../../components/ui/Dropdown";
import InputText from "../../components/ui/InputText";
import Validator from "../../components/ui/Validator";
import {
  experienceOptions,
  riskToleranceOptions,
} from "../../constants/profile";
import { CONTAINER_VARIANTS } from "../../shared/config/animation";
import AddressWrapper from "./AddressWrapper";
import AssetBWrapper from "./AssetBWrapper";
import EmailsWrapper from "./EmailsWrapper";
import IdentificationDocumentsWrapper from "./IdentificationDocumentsWrapper";
import IncomeAWrapper from "./IncomeAWrapper";
import LiabilitiesCWrapper from "./LiabilitiesCWrapper";
import OccupationEmploymentWrapper from "./OccupationEmploymentWrapper";
import PhonesWrapper from "./PhoneWrapper";
import ProfileWrapper from "./ProfileWrapper";
import SourceOfWealthWrapper from "./SourceOfWealthWrapper";

const KYC = () => {
  const {
    // register,
    // handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("DATA:", data);
  };

  return (
    <motion.div initial="hidden" animate="show" variants={CONTAINER_VARIANTS}>
      <form action={onSubmit} id="kyc_form" className="flex flex-col gap-4">
        {/* 2. Addresses */}
        <AddressWrapper />

        {/* 3. Emails */}
        <EmailsWrapper />

        {/* 4.Phone */}
        <PhonesWrapper />

        {/* 5. Identification Documents (Multiple) */}
        <IdentificationDocumentsWrapper />

        {/* 6. Occupation and Employment Information (Multiple) */}
        <OccupationEmploymentWrapper />

        {/* 7. Financial Status - Incomes (A) (Multiple) */}
        <IncomeAWrapper />

        {/* 8. Financial Status - Assets (B) (Multiple) */}
        <AssetBWrapper />

        {/* 9. Financial Status - Liabilities (C) (Multiple) */}
        <LiabilitiesCWrapper />
        {/* 10. Financial Status - Source of Wealth (D) (Multiple) */}
        <SourceOfWealthWrapper />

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
        <div className="flex items-center justify-end py-2">
          <button
            type="submit"
            className="rounded-xl border border-blue-950 bg-blue-950 px-3 py-2 text-white"
          >
            Submit
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default KYC;
