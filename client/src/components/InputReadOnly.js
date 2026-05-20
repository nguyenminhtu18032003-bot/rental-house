import React from "react";

const InputReadOnly = ({ label, value, direction, editPhone }) => {
  return (
    <div className={`gap-3 flex ${direction ? direction : "flex-col"}`}>
      <label
        htmlFor="exactly-address"
        className="font-semibold text-[15px] text-[var(--color-text)] w-48 flex-none"
      >
        {label}
      </label>
      <div className=" flex-auto">
        <input
          value={value || ""}
          className="form-control readonly-control"
          id="exactly-address"
          type="text"
          readOnly
        ></input>
        {editPhone && (
          <small className="mt-2 inline-block text-[var(--color-primary-light)] italic cursor-pointer">
            Đổi số điện thoại
          </small>
        )}
      </div>
    </div>
  );
};

export default InputReadOnly;
