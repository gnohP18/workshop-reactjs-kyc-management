import type { FC, InputHTMLAttributes } from "react";

type InputNumberProps = InputHTMLAttributes<HTMLInputElement>;

const InputNumber: FC<InputNumberProps> = ({ className = "", ...rest }) => {
  const baseClass =
    "bg-white border focus:bg-white duration:300 border-gray-300 focus:border-cyan-300 text-sm rounded-md  block w-full px-3 py-2.5 shadow-xs focus: placeholder:text-body";

  return (
    <input type="number" className={`${baseClass} ${className}`} {...rest} />
  );
};

export default InputNumber;
