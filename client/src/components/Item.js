import React, { memo } from "react";
import { Link } from "react-router-dom";
import icons from "../ultils/icons";
import { formatVietnameseToString } from "../ultils/Common/formatVietnameseToString";
import { path } from "../ultils/constant";
import { blobToBase64 } from "../ultils/Common/tobase64";
import anonAvatar from "../assets//anonAvt.png";

const { FiPhoneCall, SiZalo, CiCrop } = icons;

const Item = ({
  images,
  user,
  title,
  description,
  attributes,
  address,
  id,
}) => {
  const link = `${path.DETAIL_POST}${formatVietnameseToString(
    title?.replaceAll("/", "")
  )}/${id}`;

  return (
    <div className="w-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition border border-[var(--color-border)]">

      {/* IMAGE SECTION - FULL WIDTH, NO BREAK */}
      <Link to={link} className="block w-full h-[240px] relative group">
        <img
          src={images?.[0]}
          alt="main"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        {/* overlay images count */}
        <div className="absolute top-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
          {images?.length} ảnh
        </div>
      </Link>

      {/* CONTENT SECTION */}
      <div className="p-5 flex flex-col gap-3">

        {/* TITLE */}
        <Link to={link}>
          <h2 className="text-lg md:text-xl font-bold text-[var(--color-text)] hover:underline line-clamp-2">
            {title}
          </h2>
        </Link>

        {/* INFO */}
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <span className="font-bold text-[var(--color-primary)]">
            {attributes?.price}
          </span>

          <span className="flex items-center gap-1 text-[var(--color-text-muted)]">
            <CiCrop /> {attributes?.acreage}
          </span>

          <span className="text-[var(--color-text-muted)] truncate">
            {address?.split(",").slice(-2).join(",")}
          </span>
        </div>

        {/* DESCRIPTION */}
        <p className="text-sm text-[var(--color-text-muted)] line-clamp-3">
          {description}
        </p>

        {/* USER + ACTIONS */}
        <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border)]">

          {/* USER */}
          <div className="flex items-center gap-3">
            <img
              src={blobToBase64(user?.avatar) || anonAvatar}
              className="w-10 h-10 rounded-full object-cover border"
              alt="avatar"
            />
            <div>
              <p className="font-medium text-sm">{user?.name}</p>
              <p className="text-xs text-[var(--color-text-muted)]">
                Người đăng
              </p>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex gap-2">
            <a
              href={`tel:${user?.phone}`}
              className="px-3 py-2 rounded-lg bg-[var(--color-primary)] text-white text-sm flex items-center gap-2"
            >
              <FiPhoneCall />
              Gọi
            </a>

            <a
              href={`https://zalo.me/${user?.zalo}`}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 rounded-lg border border-[var(--color-primary)] text-[var(--color-primary)] text-sm flex items-center gap-2"
            >
              <SiZalo />
              Zalo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(Item);