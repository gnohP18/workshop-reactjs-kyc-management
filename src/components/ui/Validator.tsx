import type { ReactNode } from "react";

interface ValidatorProps {
  isRequired?: boolean;
  label: string;
  elementId: string;
  children: ReactNode;
  labelClassName?: string;
  wrapperClassName?: string;
  error?: string;
}

const Validator = (props: ValidatorProps) => {
  return (
    <div className={`flex flex-col ${props.wrapperClassName}`}>
      <label
        htmlFor={props.elementId}
        className={`text-md text-mode-primary ${props.labelClassName} pb-2`}
      >
        {props.label}{" "}
        {props.isRequired ? <span className="text-red-500">*</span> : null}
      </label>
      {props.children}
      <div className="mt-2">
        {props.error ? (
          <small className="flex flex-row items-center gap-2 text-red-500">
            <i className="pi pi-info-circle" />
            {props.error}
          </small>
        ) : null}
      </div>
    </div>
  );
};

export default Validator;
