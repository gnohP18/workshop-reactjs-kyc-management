import { useMemo, useState } from "react";
import { FaTimes } from "react-icons/fa";
import Dropdown from "../../components/ui/Dropdown";
import InputNumber from "../../components/ui/InputNumber";
import InputText from "../../components/ui/InputText";
import Validator from "../../components/ui/Validator";
import { liabilityTypeOptions } from "../../constants/profile";
import { ITEM_VARIANTS } from "../../shared/config/animation";
import ProfileWrapper from "./ProfileWrapper";

type Liability = {
  type: string | number;
  amount: number | string;
};

const LiabilitiesCWrapper = () => {
  const [liabilities, setLiabilities] = useState<Liability[]>([
    {
      type: liabilityTypeOptions[0].value, // Personal Loan
      amount: "",
    },
  ]);

  // 🟨 UPDATE FIELD
  const handleChangeField = (
    index: number,
    field: keyof Liability,
    value: string | number,
  ) => {
    setLiabilities((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  };

  // 🟦 ADD NEW LIABILITY
  const handleAddLiability = () => {
    setLiabilities((prev) => [
      ...prev,
      {
        type: liabilityTypeOptions[0].value,
        amount: "",
      },
    ]);
  };

  // 🟥 REMOVE LIABILITY
  const handleRemoveLiability = (index: number) => {
    setLiabilities((prev) => prev.filter((_, i) => i !== index));
  };

  // 🟫 TOTAL LIABILITIES (auto-calc)
  const totalLiabilities = useMemo(() => {
    return liabilities.reduce((sum, liab) => {
      const val = Number(liab.amount) || 0;
      return sum + val;
    }, 0);
  }, [liabilities]);

  return (
    <ProfileWrapper
      variants={ITEM_VARIANTS}
      title="Financial Status - Liabilities (C)"
      gridCols="grid-cols-1"
    >
      <div className="grid grid-cols-1 gap-4">
        {liabilities.map((item, idx) => (
          <div
            key={idx}
            className="relative grid grid-cols-2 gap-3 rounded-md border border-gray-300 p-3 shadow duration-300 hover:shadow-lg"
          >
            {/* REMOVE BUTTON */}
            <button
              onClick={() => handleRemoveLiability(idx)}
              className="absolute -top-3 -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
            >
              <FaTimes />
            </button>

            {/* TYPE */}
            <Validator
              label="Liability Type"
              elementId={`liability_type_${idx}`}
            >
              <Dropdown
                options={liabilityTypeOptions}
                value={item.type}
                onChange={(val) => handleChangeField(idx, "type", val)}
                placeholder="Select Liability Type"
              />
            </Validator>

            {/* AMOUNT */}
            <Validator
              label="Amount (Currency)"
              elementId={`liability_amount_${idx}`}
            >
              <InputNumber
                id={`liability_amount_${idx}`}
                value={item.amount}
                placeholder="Enter amount"
                onChange={(e) =>
                  handleChangeField(idx, "amount", e.target.value)
                }
              />
            </Validator>
          </div>
        ))}
      </div>

      {/* TOTAL LIABILITIES */}
      <div className="flex flex-col pt-2 sm:col-span-2">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Total Liabilities
        </label>
        <InputText
          id="total_liabilities"
          value={totalLiabilities.toLocaleString()}
          readOnly
          className="bg-gray-100 text-gray-500 dark:bg-gray-700"
        />
      </div>

      {/* ADD BUTTON */}
      <div className="flex justify-end pt-2 sm:col-span-2">
        <button
          onClick={handleAddLiability}
          className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700"
        >
          Add Liability
        </button>
      </div>
    </ProfileWrapper>
  );
};

export default LiabilitiesCWrapper;
