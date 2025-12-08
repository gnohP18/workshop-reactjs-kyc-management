import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import { useEffect, useState, type ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import { IoIosCloudUpload } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import InputCalendar from "../../components/ui/InputCalendar";
import InputNumber from "../../components/ui/InputNumber";
import InputText from "../../components/ui/InputText";
import Validator from "../../components/ui/Validator";
import { profileSchema } from "../../schemas/profile.schema";
import {
  CONTAINER_VARIANTS,
  ITEM_VARIANTS,
} from "../../shared/config/animation";
import type { AppDispatch, RootState } from "../../store";
import { getMeThunk } from "../../store/user-store";
import { fireSuccessAlert } from "../../utils/alert";
import { calculateAge, normalizeToISODate } from "../../utils/date";
import ProfileWrapper from "./ProfileWrapper";

const ProfilePage = () => {
  const { currentUser } = useSelector((state: RootState) => state.user);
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

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: currentUser?.firstName ?? "",
      lastName: currentUser?.lastName ?? "",
      maidenName: currentUser?.maidenName ?? "",
      birthDate: currentUser?.birthDate ?? "",
      age: currentUser ? calculateAge(currentUser.birthDate) : 0,
      image: currentUser?.image ?? "",
    },
  });

  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    if (!currentUser) {
      dispatch(getMeThunk())
        .unwrap()
        .then((res) => {
          setValue("firstName", res.firstName);
          setValue("lastName", res.lastName);
          setValue("maidenName", res.maidenName);
          setValue("birthDate", normalizeToISODate(res.birthDate));
          setImage(res.image);
          setAge(calculateAge(res.birthDate) ?? 0);
        });
    }
  }, [dispatch, currentUser, setValue]);

  const onSubmit = handleSubmit((data) => {
    console.log(data);
    fireSuccessAlert("Save profile successfully");
  });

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
      <form onSubmit={onSubmit} className="flex flex-col gap-2">
        {/* 1. Basic Information (Đã có sẵn) */}
        <ProfileWrapper variants={ITEM_VARIANTS} title="Basic Information">
          <Validator
            label="First Name"
            isRequired
            elementId="first_name"
            error={errors.firstName?.message}
          >
            <InputText
              id="first_name"
              {...register("firstName")}
              placeholder="Enter your First name"
            />
          </Validator>
          <Validator
            label="Last Name"
            isRequired
            elementId="last_name"
            error={errors.lastName?.message}
          >
            <InputText
              id="last_name"
              {...register("lastName")}
              placeholder="Enter your Last name"
            />
          </Validator>
          <Validator
            label="Middle Name"
            elementId="middle_name"
            error={errors.maidenName?.message}
          >
            <InputText
              id="middle_name"
              {...register("maidenName")}
              placeholder="Enter your Middle name"
            />
          </Validator>
          <Validator
            label="Date of birth"
            isRequired
            elementId="date_of_birth"
            error={errors.birthDate?.message}
          >
            <InputCalendar
              id="date_of_birth"
              {...register("birthDate")}
              placeholder="dd/mm/yyyy"
            />
          </Validator>
          <Validator label="Age" elementId="age" error={errors.age?.message}>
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
        <div className="flex w-full justify-start">
          <button className="rounded-xl bg-cyan-700 px-4 py-3 text-white duration-300 hover:bg-cyan-300 hover:text-slate-700">
            Save
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default ProfilePage;
