import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import Dropdown from "../../components/ui/Dropdown";
import InputNumber from "../../components/ui/InputNumber";
import Validator from "../../components/ui/Validator";
import { assetTypeOptions } from "../../constants/profile";
import { ITEM_VARIANTS } from "../../shared/config/animation";
import ProfileWrapper from "./ProfileWrapper";

type Asset = {
  type: string | number;
  amount: number | string;
};

const AssetBWrapper = () => {
  const [assets, setAssets] = useState<Asset[]>([
    {
      type: assetTypeOptions[0].value,
      amount: "",
    },
  ]);

  // 🟦 Add new asset
  const handleAddAsset = () => {
    setAssets((prev) => [
      ...prev,
      {
        type: assetTypeOptions[0].value,
        amount: "",
      },
    ]);
  };

  // 🟥 Remove asset
  const handleRemoveAsset = (index: number) => {
    setAssets((prev) => prev.filter((_, i) => i !== index));
  };

  // 🟨 Update asset field
  const handleChangeField = (
    index: number,
    field: keyof Asset,
    value: string | number,
  ) => {
    setAssets((prev) =>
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
      title="Financial Status - Assets (B)"
      gridCols="grid-cols-1"
      variants={ITEM_VARIANTS}
    >
      <div className="grid grid-cols-1 gap-4">
        {assets.map((item, idx) => (
          <div
            key={idx}
            className="relative grid grid-cols-2 gap-3 rounded-md border border-gray-300 p-3 shadow duration-300 hover:shadow-lg"
          >
            {/* Remove button */}
            <button
              onClick={() => handleRemoveAsset(idx)}
              className="absolute -top-3 -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
            >
              <FaTimes />
            </button>

            {/* TYPE */}
            <Validator label="Asset Type" elementId={`asset_type_${idx}`}>
              <Dropdown
                options={assetTypeOptions}
                value={item.type}
                onChange={(value) => handleChangeField(idx, "type", value)}
                placeholder="Select Asset Type"
              />
            </Validator>

            {/* AMOUNT */}
            <Validator
              label="Amount (Currency)"
              elementId={`asset_amount_${idx}`}
            >
              <InputNumber
                id={`asset_amount_${idx}`}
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

      {/* ADD Asset button */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleAddAsset}
          className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700"
        >
          Add Asset
        </button>
      </div>
    </ProfileWrapper>
  );
};

export default AssetBWrapper;
