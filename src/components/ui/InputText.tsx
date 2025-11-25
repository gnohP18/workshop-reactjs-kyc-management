import type { FC, InputHTMLAttributes } from "react";

type InputTextProps = InputHTMLAttributes<HTMLInputElement>;

const InputText: FC<InputTextProps> = ({ className = "", ...rest }) => {
  const baseClass =
    "bg-white border duration:300 border-gray-300 focus:border focus:border-cyan-300 text-sm rounded-md  block w-full px-3 py-2.5 shadow-xs focus: placeholder:text-body";

  return <input className={`${baseClass} ${className}`} {...rest} />;
};

export default InputText;
