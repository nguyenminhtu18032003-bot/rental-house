import React from "react";

const InputFormV2 = ({
  label,
  unit,
  value,
  setValue,
  name,
  small,
  invalidFields,
  setInvalidFields,
  direction,
}) => {
  return (
    <div className={`gap-3 flex ${direction ? direction : "flex-col"}`}>
      <label
        htmlFor="title"
        className="font-semibold text-[15px] text-[var(--color-text)] w-48 flex-none"
      >
        {label}
      </label>
      <div className="flex flex-auto flex-col items-center">
        <div className="flex w-full items-center">
          <input
            onFocus={() => setInvalidFields && setInvalidFields([])}
            value={value}
            onChange={(e) =>
              setValue((prev) => ({ ...prev, [name]: e.target.value }))
            }
            type="text"
            id="title"
            className={`form-control ${
              unit ? "rounded-r-none border-r-0" : ""
            } flex-auto`}
          ></input>
          {unit && (
            <span className="min-h-[46px] px-4 border border-[var(--color-border)] flex-none flex items-center justify-center rounded-r-[var(--radius-sm)] bg-[var(--color-primary-pale)] text-[var(--color-primary)] font-semibold">
              {unit}
            </span>
          )}
        </div>
        {invalidFields?.some((item) => item.name === name) && (
          <small className="text-red-600 block w-full italic">
            {invalidFields?.find((item) => item.name === name)?.message}
          </small>
        )}
      </div>
      {small && <small className="opacity-70 text-[var(--color-text-muted)]">{small}</small>}
    </div>
  );
};

export default InputFormV2;
