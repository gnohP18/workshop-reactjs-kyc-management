import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import Dropdown from "../../components/ui/Dropdown";
import InputNumber from "../../components/ui/InputNumber";
import Validator from "../../components/ui/Validator";
import { incomeTypeOptions } from "../../constants/profile";
import { ITEM_VARIANTS } from "../../shared/config/animation";
import ProfileWrapper from "./ProfileWrapper";

type Income = {
  type: string | number;
  amount: number | string;
};

const IncomeAWrapper = () => {
  const [incomes, setIncomes] = useState<Income[]>([
    {
      type: incomeTypeOptions[0].value,
      amount: "",
    },
  ]);

  // 🟦 Thêm income mới
  const handleAddIncome = () => {
    setIncomes((prev) => [
      ...prev,
      {
        type: incomeTypeOptions[0].value,
        amount: "",
      },
    ]);
  };

  // 🟥 Xóa income
  const handleRemoveIncome = (index: number) => {
    setIncomes((prev) => prev.filter((_, i) => i !== index));
  };

  // 🟨 Update field
  const handleChangeField = (
    index: number,
    field: keyof Income,
    value: string | number,
  ) => {
    setIncomes((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: value,
            }
          : item,
      ),
    );
  };

  return (
    <ProfileWrapper
      title="Financial Status - Incomes (A)"
      variants={ITEM_VARIANTS}
      gridCols="grid-cols-1"
    >
      <div className="grid grid-cols-1 gap-4">
        {incomes.map((item, idx) => (
          <div
            key={idx}
            className="relative grid grid-cols-2 gap-3 rounded-md border border-gray-300 p-3 shadow duration-300 hover:shadow-lg"
          >
            {/* Remove button */}
            <button
              onClick={() => handleRemoveIncome(idx)}
              className="absolute -top-3 -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
            >
              <FaTimes />
            </button>

            {/* TYPE */}
            <Validator label="Income Type" elementId={`income_type_${idx}`}>
              <Dropdown
                options={incomeTypeOptions}
                value={item.type}
                onChange={(value) => handleChangeField(idx, "type", value)}
                placeholder="Select Income Type"
              />
            </Validator>

            {/* AMOUNT */}
            <Validator
              label="Amount (Currency)"
              elementId={`income_amount_${idx}`}
            >
              <InputNumber
                id={`income_amount_${idx}`}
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

      {/* ADD Income button */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleAddIncome}
          className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700"
        >
          Add Income
        </button>
      </div>
    </ProfileWrapper>
  );
};

export default IncomeAWrapper;
