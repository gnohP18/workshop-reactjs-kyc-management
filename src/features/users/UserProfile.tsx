import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import LoadingPanel from "../../components/common/LoadingPanel";
import InputCalendar from "../../components/ui/InputCalendar";
import InputNumber from "../../components/ui/InputNumber";
import InputText from "../../components/ui/InputText";
import Validator from "../../components/ui/Validator";
import {
  CONTAINER_VARIANTS,
  ITEM_VARIANTS,
} from "../../shared/config/animation";
import { calculateAge } from "../../utils/date";
import ProfileWrapper from "./ProfileWrapper";
import { UserService } from "./user.service";

const UserProfile = () => {
  const params = useParams() as { id: string };
  const [isLoading, setIsLoading] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [maidenName, setMaidenName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [age, setAge] = useState(0);
  const [image, setImage] = useState("");

  useEffect(() => {
    if (!params.id) return;

    const fetchDetail = async () => {
      try {
        setIsLoading(true);
        await UserService.getDetailUser(params.id).then((res) => {
          setFirstName(res.firstName);
          setLastName(res.lastName);
          setMaidenName(res.maidenName);
          setBirthDate(res.birthDate);
          setImage(res.image);
          setAge(calculateAge(res.birthDate) ?? 0);
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetail();
  }, [params.id]);

  if (isLoading) {
    return <LoadingPanel />;
  }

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
      </div>
      <div className="flex flex-col gap-2">
        {/* 1. Basic Information (Đã có sẵn) */}
        <ProfileWrapper variants={ITEM_VARIANTS} title="Basic Information">
          <Validator label="First Name" isRequired elementId="first_name">
            <InputText
              id="first_name"
              value={firstName}
              placeholder="Enter your First name"
            />
          </Validator>
          <Validator label="Last Name" isRequired elementId="last_name">
            <InputText
              id="last_name"
              value={lastName}
              placeholder="Enter your Last name"
            />
          </Validator>
          <Validator label="Middle Name" elementId="middle_name">
            <InputText
              id="middle_name"
              value={maidenName}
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
      </div>
    </motion.div>
  );
};

export default UserProfile;
