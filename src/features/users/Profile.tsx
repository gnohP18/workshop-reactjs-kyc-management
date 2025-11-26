import { useEffect, useState, type ChangeEvent } from "react";
// Giả sử các components UI này đã được định nghĩa
import { motion } from "motion/react";
import { IoIosCloudUpload } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import InputCalendar from "../../components/ui/InputCalendar";
import InputNumber from "../../components/ui/InputNumber";
import InputText from "../../components/ui/InputText";
import Validator from "../../components/ui/Validator";
import {
  CONTAINER_VARIANTS,
  ITEM_VARIANTS,
} from "../../shared/config/animation";
import type { AppDispatch, RootState } from "../../store";
import { getMeThunk } from "../../store/user-store";
import { calculateAge, normalizeToISODate } from "../../utils/date";
import ProfileWrapper from "./ProfileWrapper";

const ProfilePage = () => {
  const { currentUser } = useSelector((state: RootState) => state.user);
  const [firstName, setFirstName] = useState(currentUser?.firstName);
  const [maidenName, setMaidenName] = useState(currentUser?.maidenName);
  const [lastName, setLastName] = useState(currentUser?.lastName);
  const [birthDate, setBirthDate] = useState(currentUser?.birthDate);
  const [age, setAge] = useState(0);
  const [image, setImage] = useState(currentUser?.image);

  const handleUploadImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Giới hạn dung lượng (nếu muốn)
    if (file.size > 800 * 1024) {
      alert("Ảnh vượt quá 800KB!");
      return;
    }

    const preview = URL.createObjectURL(file);
    setImage(preview);
  };

  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    if (!currentUser) {
      dispatch(getMeThunk())
        .unwrap()
        .then((res) => {
          setFirstName(res.firstName);
          setLastName(res.lastName);
          setMaidenName(res.maidenName);
          setBirthDate(normalizeToISODate(res.birthDate));
          setImage(res.image);
          setAge(calculateAge(res.birthDate) ?? 0);
        });
    }
  }, [dispatch, currentUser]);

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={CONTAINER_VARIANTS}
      className="flex flex-col gap-4"
    >
      <div className="flex gap-3">
        <img
          src={image}
          alt="a"
          height={100}
          width={100}
          className="rounded-2xl border border-gray-200"
        />
        <input
          type="file"
          accept="image/png, image/jpeg, image/gif"
          id="upload-image"
          className="hidden"
          onChange={handleUploadImage}
        />
        <div className="flex flex-col">
          <div className="flex flex-col">
            <h3>Profile picture</h3>
            <small>JPG, GIF or PNG. Max size of 800KB</small>
          </div>
          <div className="flex gap-2 pt-4">
            <button
              onClick={() => document.getElementById("upload-image")?.click()}
              className="flex items-center gap-2 rounded-md bg-blue-900 px-4 py-2 font-semibold text-white transition duration-150 hover:bg-blue-700"
            >
              <IoIosCloudUpload /> Upload picture
            </button>
            <button className="rounded-md border border-gray-300 bg-white px-4 py-2 font-semibold text-slate-300 transition duration-150 hover:bg-blue-700">
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* 1. Basic Information (Đã có sẵn) */}
      <ProfileWrapper variants={ITEM_VARIANTS} title="Basic Information">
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
            onChange={(e) => setBirthDate(normalizeToISODate(e.target.value))}
            placeholder="dd/mm/yyyy"
          />
        </Validator>
        <Validator label="Age" elementId="age">
          <InputNumber
            id="age"
            readOnly
            disabled
            value={age}
            className="bg-slate-300!"
            placeholder="Enter your Age"
          />
        </Validator>
      </ProfileWrapper>
    </motion.div>
  );
};

export default ProfilePage;
