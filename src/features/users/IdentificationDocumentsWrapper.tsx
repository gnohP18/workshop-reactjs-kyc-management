import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import Dropdown from "../../components/ui/Dropdown";
import InputCalendar from "../../components/ui/InputCalendar";
import InputFile from "../../components/ui/InputFile";
import Validator from "../../components/ui/Validator";
import { identificationTypeOptions } from "../../constants/profile";
import { ITEM_VARIANTS } from "../../shared/config/animation";
import ProfileWrapper from "./ProfileWrapper";

type IdentificationDocument = {
  type: string | number;
  expiryDate: string;
  file?: File | null;
  fileName?: string;
};

const IdentificationDocumentsWrapper = () => {
  const [documents, setDocuments] = useState<IdentificationDocument[]>([
    {
      type: identificationTypeOptions[1].value, // National ID Card
      expiryDate: "",
      file: null,
      fileName: "",
    },
  ]);

  // 🟨 Update any field
  const handleChangeField = (
    index: number,
    field: keyof IdentificationDocument,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    value: any,
  ) => {
    setDocuments((prev) =>
      prev.map((doc, i) =>
        i === index
          ? {
              ...doc,
              [field]: value,
            }
          : doc,
      ),
    );
  };

  // 🟩 Add document
  const handleAddDocument = () => {
    setDocuments((prev) => [
      ...prev,
      {
        type: identificationTypeOptions[1].value,
        expiryDate: "",
        file: null,
        fileName: "",
      },
    ]);
  };

  // 🟥 Remove
  const handleRemoveDocument = (index: number) => {
    setDocuments((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <ProfileWrapper
      variants={ITEM_VARIANTS}
      title="Identification Documents"
      gridCols="grid-cols-1"
    >
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-1">
        {documents.map((doc, idx) => (
          <div
            key={idx}
            className="relative grid grid-cols-1 gap-3 rounded-md border border-gray-300 p-4 shadow duration-300 hover:shadow-lg md:grid-cols-3"
          >
            {/* XÓA */}
            <button
              onClick={() => handleRemoveDocument(idx)}
              className="absolute -top-3 -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
            >
              <FaTimes />
            </button>

            {/* TYPE */}
            <Validator label="Type" isRequired elementId={`doc_type_${idx}`}>
              <Dropdown
                options={identificationTypeOptions}
                value={doc.type}
                onChange={(val) => handleChangeField(idx, "type", val)}
                placeholder="Select Document Type"
              />
            </Validator>

            {/* EXPIRY DATE */}
            <Validator label="Expiry Date" elementId={`expiry_date_${idx}`}>
              <InputCalendar
                id={`expiry_date_${idx}`}
                value={doc.expiryDate}
                onChange={(e) =>
                  handleChangeField(idx, "expiryDate", e.target.value)
                }
                placeholder="dd/mm/yyyy"
              />
            </Validator>

            {/* FILE UPLOAD */}
            <Validator
              label="Upload Document"
              isRequired
              elementId={`upload_doc_${idx}`}
            >
              <InputFile
                id={`upload_doc_${idx}`}
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  handleChangeField(idx, "file", file);
                  handleChangeField(idx, "fileName", file?.name || "");
                }}
              />
              {doc.fileName && (
                <p className="mt-1 text-xs text-gray-500">{doc.fileName}</p>
              )}
            </Validator>
          </div>
        ))}
      </div>

      {/* ADD NEW DOCUMENT */}
      <div className="flex justify-end md:col-span-3">
        <button
          onClick={handleAddDocument}
          className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700"
        >
          Add Identification Document
        </button>
      </div>
    </ProfileWrapper>
  );
};

export default IdentificationDocumentsWrapper;
