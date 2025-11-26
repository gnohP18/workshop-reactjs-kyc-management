import { useMemo, useState } from "react";
import { FaTimes } from "react-icons/fa";
import Dropdown from "../../components/ui/Dropdown";
import InputNumber from "../../components/ui/InputNumber";
import InputText from "../../components/ui/InputText";
import Validator from "../../components/ui/Validator";
import { sourceOfWealthOptions } from "../../constants/profile";
import { ITEM_VARIANTS } from "../../shared/config/animation";
import ProfileWrapper from "./ProfileWrapper";

type SourceWealth = {
  type: string | number;
  amount: number | string;
};

const SourceOfWealthWrapper = () => {
  const [sources, setSources] = useState<SourceWealth[]>([
    {
      type: sourceOfWealthOptions[0].value,
      amount: "",
    },
  ]);

  // 🟨 Update field
  const handleChangeField = (
    index: number,
    field: keyof SourceWealth,
    value: string | number,
  ) => {
    setSources((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  };

  // 🟦 Add new source
  const handleAddSource = () => {
    setSources((prev) => [
      ...prev,
      {
        type: sourceOfWealthOptions[0].value,
        amount: "",
      },
    ]);
  };

  // 🟥 Remove source
  const handleRemoveSource = (index: number) => {
    setSources((prev) => prev.filter((_, i) => i !== index));
  };

  // 🟫 Total Source of Wealth (auto-calc)
  const totalSources = useMemo(() => {
    return sources.reduce((sum, item) => {
      const val = Number(item.amount) || 0;
      return sum + val;
    }, 0);
  }, [sources]);

  return (
    <ProfileWrapper
      title="Financial Status - Source of Wealth (D)"
      variants={ITEM_VARIANTS}
      gridCols="grid-cols-1"
    >
      <div className="grid grid-cols-1 gap-4">
        {sources.map((item, idx) => (
          <div
            key={idx}
            className="relative grid grid-cols-2 gap-3 rounded-md border border-gray-300 p-3 shadow duration-300 hover:shadow-lg"
          >
            {/* REMOVE BUTTON */}
            <button
              onClick={() => handleRemoveSource(idx)}
              className="absolute -top-3 -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
            >
              <FaTimes />
            </button>

            {/* TYPE */}
            <Validator label="Source Type" elementId={`source_type_${idx}`}>
              <Dropdown
                options={sourceOfWealthOptions}
                value={item.type}
                onChange={(val) => handleChangeField(idx, "type", val)}
                placeholder="Select Source Type"
              />
            </Validator>

            {/* AMOUNT */}
            <Validator
              label="Amount (Currency)"
              elementId={`source_amount_${idx}`}
            >
              <InputNumber
                id={`source_amount_${idx}`}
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

      {/* TOTAL SOURCE OF WEALTH */}
      <div className="flex flex-col pt-2 sm:col-span-2">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Total Source of Wealth
        </label>
        <InputText
          id="total_source"
          value={totalSources.toLocaleString()}
          readOnly
          className="bg-gray-100 text-gray-500 dark:bg-gray-700"
        />
      </div>

      {/* ADD BUTTON */}
      <div className="flex justify-end pt-2 sm:col-span-2">
        <button
          onClick={handleAddSource}
          className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700"
        >
          Add Source of Wealth
        </button>
      </div>
    </ProfileWrapper>
  );
};

export default SourceOfWealthWrapper;
