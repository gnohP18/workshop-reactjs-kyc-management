import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import Dropdown from "../../components/ui/Dropdown";
import InputText from "../../components/ui/InputText";
import Validator from "../../components/ui/Validator";
import { phoneEmailOptions, preferredOptions } from "../../constants/profile";
import { ITEM_VARIANTS } from "../../shared/config/animation";
import ProfileWrapper from "./ProfileWrapper";

type EmailItem = {
  email: string;
  type: string | number;
  preferred: string | number;
};

const EmailsWrapper = () => {
  const [emails, setEmails] = useState<EmailItem[]>([
    {
      email: "",
      type: phoneEmailOptions[0].value,
      preferred: preferredOptions[0].value, // Yes
    },
  ]);

  // 🟦 Update a field
  const handleChangeField = (
    index: number,
    field: keyof EmailItem,
    value: string | number,
  ) => {
    setEmails((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]:
                field === "preferred"
                  ? value // only one preferred allowed
                  : value,
            }
          : // nếu set preferred, toàn bộ còn lại chuyển thành "No"
            field === "preferred"
            ? { ...item, preferred: preferredOptions[1].value }
            : item,
      ),
    );
  };

  // 🟩 Add email
  const handleAddEmail = () => {
    setEmails((prev) => [
      ...prev,
      {
        email: "",
        type: phoneEmailOptions[0].value,
        preferred: preferredOptions[1].value, // default No
      },
    ]);
  };

  // 🟥 Remove email
  const handleRemoveEmail = (index: number) => {
    setEmails((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <ProfileWrapper
      variants={ITEM_VARIANTS}
      title="Emails"
      gridCols="grid-cols-1"
    >
      <div className="grid grid-cols-1 gap-4">
        {emails.map((item, idx) => (
          <div
            key={idx}
            className="relative grid grid-cols-3 gap-3 rounded-md border border-gray-300 p-3 shadow duration-300 hover:shadow-lg"
          >
            {/* REMOVE */}
            <button
              onClick={() => handleRemoveEmail(idx)}
              className="absolute -top-3 -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
            >
              <FaTimes />
            </button>

            {/* Email */}
            <Validator
              label="Email Address"
              isRequired
              elementId={`email_${idx}`}
            >
              <InputText
                id={`email_${idx}`}
                value={item.email}
                onChange={(e) =>
                  handleChangeField(idx, "email", e.target.value)
                }
                placeholder="Enter email address"
              />
            </Validator>

            {/* Type */}
            <Validator label="Type" isRequired elementId={`email_type_${idx}`}>
              <Dropdown
                options={phoneEmailOptions}
                value={item.type}
                onChange={(val) => handleChangeField(idx, "type", val)}
                placeholder="Select type"
              />
            </Validator>

            {/* Preferred */}
            <Validator
              label="Preferred"
              isRequired
              elementId={`email_preferred_${idx}`}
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
          onClick={handleAddEmail}
          className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700"
        >
          Add Email
        </button>
      </div>
    </ProfileWrapper>
  );
};

export default EmailsWrapper;
