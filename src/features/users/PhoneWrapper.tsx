import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import Dropdown from "../../components/ui/Dropdown";
import InputText from "../../components/ui/InputText";
import Validator from "../../components/ui/Validator";
import { phoneEmailOptions, preferredOptions } from "../../constants/profile";
import { ITEM_VARIANTS } from "../../shared/config/animation";
import ProfileWrapper from "./ProfileWrapper";

type PhoneItem = {
  phone: string;
  type: string | number;
  preferred: string | number;
};

const PhonesWrapper = () => {
  const [phones, setPhones] = useState<PhoneItem[]>([
    {
      phone: "",
      type: phoneEmailOptions[1].value, // Mobile mặc định chẳng hạn
      preferred: preferredOptions[0].value, // Yes default
    },
  ]);

  // 🟨 Update field
  const handleChangeField = (
    index: number,
    field: keyof PhoneItem,
    value: string | number,
  ) => {
    setPhones((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: value,
            }
          : // logic preferred — chỉ được 1 preferred
            field === "preferred"
            ? { ...item, preferred: preferredOptions[1].value } // No
            : item,
      ),
    );
  };

  // 🟩 Add phone
  const handleAddPhone = () => {
    setPhones((prev) => [
      ...prev,
      {
        phone: "",
        type: phoneEmailOptions[1].value,
        preferred: preferredOptions[1].value, // default No
      },
    ]);
  };

  // 🟥 Remove
  const handleRemovePhone = (index: number) => {
    setPhones((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <ProfileWrapper
      variants={ITEM_VARIANTS}
      title="Phones"
      gridCols="grid-cols-1"
    >
      <div className="grid grid-cols-1 gap-4">
        {phones.map((item, idx) => (
          <div
            key={idx}
            className="relative grid grid-cols-3 gap-3 rounded-md border border-gray-300 p-3 shadow duration-300 hover:shadow-lg"
          >
            {/* REMOVE */}
            <button
              onClick={() => handleRemovePhone(idx)}
              className="absolute -top-3 -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
            >
              <FaTimes />
            </button>

            {/* PHONE NUMBER */}
            <Validator
              label="Phone Number"
              isRequired
              elementId={`phone_number_${idx}`}
            >
              <InputText
                id={`phone_number_${idx}`}
                value={item.phone}
                placeholder="Enter phone number"
                onChange={(e) =>
                  handleChangeField(idx, "phone", e.target.value)
                }
              />
            </Validator>

            {/* TYPE */}
            <Validator label="Type" isRequired elementId={`phone_type_${idx}`}>
              <Dropdown
                options={phoneEmailOptions}
                value={item.type}
                onChange={(val) => handleChangeField(idx, "type", val)}
                placeholder="Select type"
              />
            </Validator>

            {/* PREFERRED */}
            <Validator
              label="Preferred"
              isRequired
              elementId={`phone_preferred_${idx}`}
            >
              <Dropdown
                options={preferredOptions}
                value={item.preferred}
                onChange={(val) => handleChangeField(idx, "preferred", val)}
                placeholder="Select preferred"
              />
            </Validator>
          </div>
        ))}
      </div>

      {/* ADD BUTTON */}
      <div className="flex justify-end sm:col-span-2">
        <button
          onClick={handleAddPhone}
          className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700"
        >
          Add Phone
        </button>
      </div>
    </ProfileWrapper>
  );
};

export default PhonesWrapper;
