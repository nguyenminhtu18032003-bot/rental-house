import React, { memo } from "react";
import { createSearchParams, useNavigate } from "react-router-dom";
import { path } from "../ultils/constant";

const ProvinceButton = ({ name, image, provinceCode }) => {
  const navigate = useNavigate();
  const handleOnClick = () => {
    navigate({
      pathname: path.SEARCH,
      search: createSearchParams({ provinceCode }).toString(),
    });
  };

  return (
    <div
      onClick={handleOnClick}
      className="card-surface card-hover overflow-hidden text-stone-600 cursor-pointer group"
    >
      <img
        src={image}
        className="w-full h-[220px] object-cover transition-transform duration-500 group-hover:scale-105"
        alt={name}
      />
      <div className="flex items-center justify-between gap-3 p-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-text-muted)]">
            Khám phá nhanh
          </p>
          <div className="mt-2 text-lg font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
            {name}
          </div>
        </div>
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-pale)] text-[var(--color-primary)]">
          →
        </span>
      </div>
    </div>
  );
};

export default memo(ProvinceButton);
