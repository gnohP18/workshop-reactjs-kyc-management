import { useState } from "react";
// Giả sử các components UI này đã được định nghĩa
import { useSelector } from "react-redux";
import Dropdown from "../../components/ui/Dropdown";
import InputCalendar from "../../components/ui/InputCalendar";
import InputFile from "../../components/ui/InputFile";
import InputNumber from "../../components/ui/InputNumber";
import InputText from "../../components/ui/InputText";
import Validator from "../../components/ui/Validator";
import {
  addressOptions,
  identificationTypeOptions,
  occupationOptions,
  phoneEmailOptions,
  preferredOptions,
} from "../../constants/profile";
import type { RootState } from "../../store";
import ProfileWrapper from "./ProfileWrapper";

const ProfilePage = () => {
  const [selected, setSelected] = useState<number | string>("personal");
  // Các state quản lý dữ liệu Multiple sẽ phức tạp hơn, ở đây ta dùng state đơn giản cho demo
  const [emailType, setEmailType] = useState<number | string>(
    phoneEmailOptions[1].value,
  );
  const { currentUser } = useSelector((state: RootState) => state.user);
  const [firstName, setFirstName] = useState(currentUser?.firstName);
  const [maidenName, setMaidenName] = useState(currentUser?.maidenName);
  const [lastName, setLastName] = useState(currentUser?.lastName);
  const [email, setEmail] = useState(currentUser?.email);
  const [birthDate, setBirthDate] = useState(currentUser?.birthDate);
  const [phone, setPhone] = useState(currentUser?.phone);
  const [address, setAddress] = useState(currentUser?.address);
  const [age, setAge] = useState(currentUser?.age);

  return (
    <div className="flex flex-col gap-4">
      {/* 1. Basic Information (Đã có sẵn) */}
      <ProfileWrapper title="Basic Information">
        <Validator label="First Name" isRequired elementId="first_name">
          <InputText
            id="first_name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Enter your First name"
          />
        </Validator>
        <Validator label="Last Name" isRequired elementId="last_name">
          <InputText
            id="last_name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Enter your Last name"
          />
        </Validator>
        <Validator label="Middle Name" elementId="middle_name">
          <InputText
            id="middle_name"
            value={maidenName}
            onChange={(e) => setMaidenName(e.target.value)}
            placeholder="Enter your Middle name"
          />
        </Validator>
        <Validator label="Date of birth" isRequired elementId="date_of_birth">
          <InputCalendar
            id="date_of_birth"
            value={birthDate}
            placeholder="dd/mm/yyyy"
          />
        </Validator>
        <Validator label="Age" elementId="age">
          <InputNumber id="age" value={age} placeholder="Enter your Age" />
        </Validator>
      </ProfileWrapper>

      {/* 2. Addresses (Đã có sẵn) */}
      {currentUser && currentUser.address && (
        <ProfileWrapper title="Addresses">
          <Validator label="Country" isRequired elementId="country">
            <InputText
              id="country"
              value={address?.country}
              placeholder="Enter Country"
            />
          </Validator>
          <Validator label="City" isRequired elementId="city">
            <InputText
              id="city"
              placeholder="Enter City"
              value={address?.city}
            />
          </Validator>
          <Validator label="Street" isRequired elementId="street">
            <InputText
              id="street"
              placeholder="Enter Street"
              value={address?.address}
            />
          </Validator>
          <Validator label="Postal code" elementId="postal_code">
            <InputText
              id="postal_code"
              placeholder="Enter Postal code"
              value={address?.postalCode}
            />
          </Validator>
          <Validator label="Type" isRequired elementId="address_type">
            <Dropdown
              options={addressOptions}
              value={selected}
              onChange={setSelected}
              placeholder="Select type"
            />
          </Validator>
          <div />
          <div className="flex justify-end sm:col-span-2">
            <button className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700">
              Add Address
            </button>
          </div>
        </ProfileWrapper>
      )}

      {/* 3. Emails (Multiple) */}
      <ProfileWrapper title="Emails">
        <Validator label="Email Address" isRequired elementId="email_address">
          <InputText
            id="email_address"
            value={email}
            placeholder="Enter email address"
          />
        </Validator>
        <Validator label="Type" isRequired elementId="email_type">
          <Dropdown
            options={phoneEmailOptions}
            value={emailType}
            onChange={setEmailType}
            placeholder="Select type"
          />
        </Validator>
        <Validator label="Preferred" isRequired elementId="email_preferred">
          <Dropdown
            options={preferredOptions}
            value={preferredOptions[0].value} // Mặc định là Yes
            onChange={() => {}}
            placeholder="Select preferred"
          />
        </Validator>
        <div className="flex justify-end sm:col-span-2">
          <button className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700">
            Add Email
          </button>
        </div>
      </ProfileWrapper>

      {/* 4. Phones (Multiple) */}
      <ProfileWrapper title="Phones">
        <Validator label="Phone Number" isRequired elementId="phone_number">
          <InputText
            id="phone_number"
            value={phone}
            placeholder="Enter phone number"
          />
        </Validator>
        <Validator label="Type" isRequired elementId="phone_type">
          <Dropdown
            options={phoneEmailOptions}
            value={phoneEmailOptions[1].value}
            onChange={() => {}}
            placeholder="Select type"
          />
        </Validator>
        <Validator label="Preferred" isRequired elementId="phone_preferred">
          <Dropdown
            options={preferredOptions}
            value={preferredOptions[0].value}
            onChange={() => {}}
            placeholder="Select preferred"
          />
        </Validator>
        <div className="flex justify-end sm:col-span-2">
          <button className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700">
            Add Phone
          </button>
        </div>
      </ProfileWrapper>

      {/* 5. Identification Documents (Multiple) */}
      <ProfileWrapper
        title="Identification Documents"
        gridCols="grid-cols-1 md:grid-cols-3"
      >
        <Validator label="Type" isRequired elementId="doc_type">
          <Dropdown
            options={identificationTypeOptions}
            value={identificationTypeOptions[1].value} // National ID Card
            onChange={() => {}}
            placeholder="Select Document Type"
          />
        </Validator>
        <Validator label="Expiry Date" elementId="expiry_date">
          <InputCalendar id="expiry_date" placeholder="dd/mm/yyyy" />
        </Validator>
        <Validator label="Upload Document" isRequired elementId="upload_doc">
          <InputFile id="upload_doc" />
        </Validator>
        <div className="flex justify-end md:col-span-3">
          <button className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700">
            Add Identification Document
          </button>
        </div>
      </ProfileWrapper>

      {/* 6. Occupation and Employment Information (Multiple) */}
      <ProfileWrapper
        title="Occupation and Employment Information"
        gridCols="grid-cols-1 md:grid-cols-3"
      >
        <Validator label="Occupation" isRequired elementId="occupation">
          <Dropdown
            options={occupationOptions}
            value={occupationOptions[0].value} // Unemployed
            onChange={() => {}}
            placeholder="Select Occupation"
          />
        </Validator>
        <Validator label="From Date" isRequired elementId="from_date">
          <InputCalendar id="from_date" placeholder="dd/mm/yyyy" />
        </Validator>
        <Validator label="To Date" elementId="to_date">
          <InputCalendar id="to_date" placeholder="dd/mm/yyyy" />
        </Validator>
        <div className="flex justify-end md:col-span-3">
          <button className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700">
            Add Occupation
          </button>
        </div>
      </ProfileWrapper>
    </div>
  );
};

export default ProfilePage;
