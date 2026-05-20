import React, { memo } from "react";

const SearchItems = ({
  FirstIcon,
  SecondIcon,
  text,
  fontWeight,
  defaultText,
}) => {
  return (
    <div className="bg-white py-3 px-4 w-full rounded-[999px] border border-[var(--color-border)] text-[var(--color-text-muted)] text-sm flex items-center justify-between hover:bg-[var(--color-primary-pale)] transition-colors">
      <div className="flex items-center gap-1 w-full">
        {FirstIcon}
        <span
          className={`${
            fontWeight && "font-medium text-[var(--color-text)]"
          } w-[100px] overflow-hidden text-ellipsis whitespace-nowrap
          ${text ? "font-medium text-[var(--color-text)]" : ""}`}
        >
          {text || defaultText}
        </span>
      </div>
      {SecondIcon}
    </div>
  );
};

export default memo(SearchItems);
