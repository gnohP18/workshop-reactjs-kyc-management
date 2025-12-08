import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import InputText from "../../components/ui/InputText";
import Validator from "../../components/ui/Validator";
import { ITEM_VARIANTS } from "../../shared/config/animation";
import type { Address } from "../../types/user";
import ProfileWrapper from "./ProfileWrapper";

const AddressWrapper = () => {
  const [addresses, setAddresses] = useState<Address[]>([
    {
      country: "United States",
      city: "San Francisco",
      address: "123 Market Street",
      postalCode: "",
      type: "Mailing",
    },
    {
      country: "United States",
      city: "Virginia",
      address: "124 Market Street",
      postalCode: "",
      type: "Mailing",
    },
  ]);

  // 🔹 Thêm address mới
  const handleAddAddress = () => {
    setAddresses((prev) => [
      ...prev,
      {
        country: "",
        city: "",
        address: "",
        postalCode: "",
        type: "Mailing",
      },
    ]);
  };

  // 🔹 Xóa address theo index
  const handleRemoveAddress = (index: number) => {
    setAddresses((prev) => prev.filter((_, i) => i !== index));
  };

  // 🔹 Update field cho 1 address
  const handleChangeField = (
    index: number,
    field: keyof Address,
    value: string,
  ) => {
    setAddresses((prev) =>
      prev.map((addr, i) =>
        i === index
          ? {
              ...addr,
              [field]: value,
            }
          : addr,
      ),
    );
  };

  return (
    <ProfileWrapper
      variants={ITEM_VARIANTS}
      title="Addresses"
      gridCols="grid-cols-1"
    >
      <div className="grid grid-cols-1 gap-4">
        {addresses.map((a, idx) => (
          <div
            key={idx}
            className="relative grid grid-cols-2 gap-2 rounded-md border border-gray-300 p-3 shadow duration-300 hover:shadow-xl"
          >
            {/* XÓA */}
            <button
              onClick={() => handleRemoveAddress(idx)}
              className="absolute -top-3 -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
            >
              <FaTimes />
            </button>

            {/* COUNTRY */}
            <Validator label="Country" isRequired elementId={`country-${idx}`}>
              <InputText
                id={`country-${idx}`}
                value={a.country}
                name={`country_${idx}`}
                placeholder="Enter Country"
                onChange={(e) =>
                  handleChangeField(idx, "country", e.target.value)
                }
              />
            </Validator>

            {/* CITY */}
            <Validator label="City" isRequired elementId={`city-${idx}`}>
              <InputText
                id={`city-${idx}`}
                value={a.city}
                name={`city_${idx}`}
                placeholder="Enter City"
                onChange={(e) => handleChangeField(idx, "city", e.target.value)}
              />
            </Validator>

            {/* STREET */}
            <Validator label="Street" isRequired elementId={`street-${idx}`}>
              <InputText
                id={`street-${idx}`}
                name={`street_${idx}`}
                value={a.address}
                placeholder="Enter Street"
                onChange={(e) =>
                  handleChangeField(idx, "address", e.target.value)
                }
              />
            </Validator>

            {/* POSTAL CODE */}
            <Validator label="Postal code" elementId={`postal-${idx}`}>
              <InputText
                id={`postal-${idx}`}
                name={`postal_${idx}`}
                value={a.postalCode}
                placeholder="Enter Postal code"
                onChange={(e) =>
                  handleChangeField(idx, "postalCode", e.target.value)
                }
              />
            </Validator>
          </div>
        ))}
      </div>

      {/* BUTTON ADD */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleAddAddress}
          className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700"
        >
          Add Address
        </button>
      </div>
    </ProfileWrapper>
  );
};

export default AddressWrapper;
