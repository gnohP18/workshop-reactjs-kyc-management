import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import Dropdown from "../../components/ui/Dropdown";
import InputCalendar from "../../components/ui/InputCalendar";
import Validator from "../../components/ui/Validator";
import { occupationOptions } from "../../constants/profile";
import { ITEM_VARIANTS } from "../../shared/config/animation";
import ProfileWrapper from "./ProfileWrapper";

type OccupationItem = {
  occupation: string | number;
  fromDate: string;
  toDate: string;
};

const OccupationEmploymentWrapper = () => {
  const [items, setItems] = useState<OccupationItem[]>([
    {
      occupation: occupationOptions[0].value, // Unemployed default
      fromDate: "",
      toDate: "",
    },
  ]);

  // 🟨 Update a field
  const handleChangeField = (
    index: number,
    field: keyof OccupationItem,
    value: string | number,
  ) => {
    setItems((prev) =>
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

  // 🟩 Add new item
  const handleAdd = () => {
    setItems((prev) => [
      ...prev,
      {
        occupation: occupationOptions[0].value,
        fromDate: "",
        toDate: "",
      },
    ]);
  };

  // 🟥 Remove
  const handleRemove = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <ProfileWrapper
      title="Occupation and Employment Information"
      gridCols="grid-cols-1"
      variants={ITEM_VARIANTS}
    >
      <div className="grid w-full grid-cols-1 gap-4">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="relative grid grid-cols-1 gap-3 rounded-md border border-gray-300 p-4 shadow duration-300 hover:shadow-lg md:grid-cols-3"
          >
            {/* REMOVE BUTTON */}
            <button
              onClick={() => handleRemove(idx)}
              className="absolute -top-3 -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
            >
              <FaTimes />
            </button>

            {/* OCCUPATION */}
            <Validator
              label="Occupation"
              isRequired
              elementId={`occupation_${idx}`}
            >
              <Dropdown
                options={occupationOptions}
                value={item.occupation}
                onChange={(val) => handleChangeField(idx, "occupation", val)}
                placeholder="Select Occupation"
              />
            </Validator>

            {/* FROM DATE */}
            <Validator
              label="From Date"
              isRequired
              elementId={`from_date_${idx}`}
            >
              <InputCalendar
                id={`from_date_${idx}`}
                value={item.fromDate}
                onChange={(e) =>
                  handleChangeField(idx, "fromDate", e.target.value)
                }
                placeholder="dd/mm/yyyy"
              />
            </Validator>

            {/* TO DATE */}
            <Validator label="To Date" elementId={`to_date_${idx}`}>
              <InputCalendar
                id={`to_date_${idx}`}
                value={item.toDate}
                onChange={(e) =>
                  handleChangeField(idx, "toDate", e.target.value)
                }
                placeholder="dd/mm/yyyy"
              />
            </Validator>
          </div>
        ))}
      </div>

      {/* ADD BUTTON */}
      <div className="flex justify-end md:col-span-3">
        <button
          onClick={handleAdd}
          className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700"
        >
          Add Occupation
        </button>
      </div>
    </ProfileWrapper>
  );
};

export default OccupationEmploymentWrapper;
