import React, { type FC } from "react";

export type TextAreaProps = {
  id: string;
  labelClassName?: string;
  textAreaClassName?: string;
  textAreaName: string;
  rows?: number;
  required?: boolean;
  defaultValue?: string;
  label?: string;
  full?: boolean
};

export const TextArea: FC<TextAreaProps> = ({
  id,
  textAreaName,
  defaultValue = "",
  labelClassName = "",
  required = false,
  rows = 4,
  textAreaClassName = "",
  label,
  full = true
}) => {
  return (
    <div className={`group relative isolate font-serif ${full ? "w-full": ""}`}>
      <textarea
        id={id}
        name={textAreaName}
        defaultValue={defaultValue}
        rows={rows}
        required={required}
        placeholder={""}
        className={`block py-2.5 px-0 w-full text-left tracking-wide bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:text-accent peer ${textAreaClassName} invalid:focus:text-rose-500 invalid:focus:border-rose-500`}
      />

      <label
        htmlFor={id}
        className={`inline-flex gap-x-1 items-center absolute tracking-wider duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:inset-s peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75
        peer-focus:text-accent peer-invalid:not-focus-visible:text-rose-500 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto ${labelClassName}`}
      >
        <span className={"text-sm font-medium text-text-secondary"}>
          {label ?? "Text"}
        </span>
      </label>
    </div>
  );
};
