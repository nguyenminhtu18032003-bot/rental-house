import React, { memo } from "react";

const Button = ({
  text,
  textColor,
  bgColor,
  bdColor,
  bdWhidth,
  rounded,
  hover,
  onClick,
  fullWidth,
  px,
  Ic,
  IcBefore,
  type,
}) => {
  const variantClass = (() => {
    if ((bgColor || "").includes("red")) return "btn-danger";
    if ((bgColor || "").includes("white") || (textColor || "").includes("green"))
      return "btn-outline";
    if ((bgColor || "").includes("transparent")) return "btn-ghost";
    return "btn-primary";
  })();

  return (
    <button
      type={type || "button"}
      className={`${variantClass} ${px ? px : ""} ${textColor || ""} ${
        bgColor || ""
      } ${bdColor || ""} ${bdWhidth || ""} ${rounded || ""} ${
        hover || ""
      } ${fullWidth ? "w-full" : ""} outline-none`}
      onClick={onClick}
    >
      {IcBefore && (
        <span>
          <IcBefore />
        </span>
      )}
      <span>{text}</span>
      {Ic && (
        <span>
          <Ic />
        </span>
      )}
    </button>
  );
};

export default memo(Button);
