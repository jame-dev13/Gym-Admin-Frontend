import {
  Info,
  PhoneIcon,
  User,
  UserCircle,
  UserLock,
  EyeClosed,
  Eye,
} from "lucide-react";
import {
  useCallback,
  useId,
  useMemo,
  useState,
  type ChangeEvent,
  type FC,
} from "react";
import type {
  AreaCode,
  DateInputProps,
  EmailInputProps,
  InputProps,
  NumberInputProps,
  PhoneInputProps,
  TextInputProps,
} from "./InputTypes";
import { CommandBtn } from "@/components/buttons/Buttons";
import { AreaCodeSelector } from "./AreaCodeSelector";
import { AREA_CODES } from "./areaCodes";

export const Input: FC<InputProps> = ({
  labelText = "",
  Icon = Info,
  type = "text",
  className = "",
  error,
  id,
  "aria-describedby": ariaDescribedBy,
  ...props
}) => {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const describedBy = [ariaDescribedBy, error ? errorId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="group relative isolate w-full font-serif">
      <input
        type={type}
        id={inputId}
        inputMode="text"
        className={`block py-2.5 px-0 w-full text-left tracking-wide bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:text-accent peer ${error ? "border-danger focus:border-danger" : "border-border focus:border-accent"} ${className} invalid:focus:text-rose-500 invalid:focus:border-rose-500`}
        placeholder=" "
        required
        aria-describedby={describedBy || undefined}
        aria-invalid={Boolean(error) || undefined}
        {...props}
      />
      <label
        htmlFor={inputId}
        className={`inline-flex gap-x-1 items-center absolute tracking-wider duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:inset-s peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75
        peer-focus:text-accent peer-invalid:not-focus-visible:text-rose-500 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto`}
      >
        <Icon className="scale-75" />
        {labelText}
      </label>
      {error && (
        <p id={errorId} aria-live="polite" className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
};

export const TextInput: FC<TextInputProps> = (props) => {
  return (
    <Input
      type="text"
      inputMode="text"
      aria-label="Name input"
      labelText={props.labelText ?? "Name"}
      Icon={User}
      {...props}
    />
  );
};

export const EmailInput: FC<EmailInputProps> = (props) => {
  return (
    <Input
      type="email"
      inputMode="email"
      aria-label="Email input"
      labelText={props.labelText ?? "Email"}
      Icon={UserCircle}
      {...props}
    />
  );
};

export const DateInput: FC<DateInputProps> = (props) => {
  return <Input type="date" {...props} />;
};

export const NumberInput: FC<NumberInputProps> = (props) => {
  return (
    <Input
      type="number"
      inputMode="decimal"
      labelText={props.labelText ?? "Number"}
      {...props}
    />
  );
};

const PHONE_MAX_DIGITS = 10;

const splitPhoneValue = (raw: string, fallbackLada: AreaCode) => {
  const trimmed = String(raw ?? "").trim();
  const matched = AREA_CODES.find(({ value }) => trimmed.startsWith(value));
  const areaCode = matched?.value ?? fallbackLada;
  const digits = (matched ? trimmed.slice(matched.value.length) : trimmed)
    .replace(/\D/g, "")
    .slice(0, PHONE_MAX_DIGITS);
  return { areaCode, digits };
};

export const PhoneInput = ({
  defaultValue = "",
  onChange,
  lada = "+52",
  disabled = false,
  ...rest
}: PhoneInputProps) => {
  const [state, setState] = useState(() =>
    splitPhoneValue(String(defaultValue), lada),
  );

  const value = state.digits ? `${state.areaCode} ${state.digits}` : "";

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const raw = e.currentTarget.value;
      const matched = AREA_CODES.find(({ value }) => raw.startsWith(value));
      const areaCode = matched?.value ?? state.areaCode;
      const withoutLada = matched ? raw.slice(matched.value.length) : raw;
      const digits = withoutLada
        .replace(/\D/g, "")
        .slice(0, PHONE_MAX_DIGITS);
      e.currentTarget.value = digits ? `${areaCode} ${digits}` : "";
      setState({ areaCode, digits });
      onChange?.(e);
    },
    [onChange, state.areaCode],
  );

  const handleAreaCodeChange = useCallback((areaCode: AreaCode) => {
    setState((previous) => ({ ...previous, areaCode }));
  }, []);

  return (
    <div className="flex w-full items-end gap-2 sm:gap-3">
      <div className="w-24 shrink-0 sm:w-28">
        <AreaCodeSelector
          value={state.areaCode}
          onChange={handleAreaCodeChange}
          disabled={disabled}
          aria-label="Area code"
        />
      </div>
      <Input
        type="tel"
        inputMode="tel"
        Icon={PhoneIcon}
        labelText="Phone"
        autoComplete="tel"
        pattern="\+[0-9]{1,3} [0-9]{10}"
        maxLength={state.areaCode.length + 1 + PHONE_MAX_DIGITS}
        value={value}
        aria-label="Phone input."
        disabled={disabled}
        onChange={handleChange}
        {...rest}
      />
    </div>
  );
};

export const PasswordInput = ({
  name,
  className,
  labelText = "Password",
  error,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) => {
  const autoId = useId();
  const [type, setType] = useState<"text" | "password">(() => "password");
  const handleChangeType = useCallback(() => {
    setType((prev) => (prev === "password" ? "text" : "password"));
  }, []);

  const show = type === "text";
  const Icon = useMemo(() => (show ? Eye : EyeClosed), [show]);
  const errorId = `${autoId}-error`;
  const describedBy = [ariaDescribedBy, error ? errorId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <div className="group relative isolate w-full font-serif">
        <input
          type={type}
          id={autoId}
          inputMode="text"
          name={name}
          className={`block py-2.5 px-0 w-full text-left tracking-wide bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:text-accent peer ${error ? "border-danger focus:border-danger" : "border-border focus:border-accent"} ${className} invalid:focus:text-rose-500 invalid:focus:border-rose-500`}
          placeholder=" "
          required
          aria-describedby={describedBy || undefined}
          aria-invalid={Boolean(error) || undefined}
          {...props}
        />
        <label
          htmlFor={autoId}
          className={`inline-flex gap-x-1 items-center absolute tracking-wider duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:inset-s peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75
        peer-focus:text-accent peer-invalid:not-focus-visible:text-rose-500 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto`}
        >
          <UserLock className="scale-75" />
          {labelText}
        </label>
        <CommandBtn
          Icon={Icon}
          onClick={handleChangeType}
          aria-label="Button show/hide password"
          className="absolute right-0 top-0"
        >
          {""}
        </CommandBtn>
        {error && (
          <p id={errorId} aria-live="polite" className="text-sm text-danger">
            {error}
          </p>
        )}
      </div>
    </>
  );
};
