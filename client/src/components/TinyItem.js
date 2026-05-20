import React, { memo } from "react";
import moment from "moment";
import "moment/locale/vi";
import { path } from "../ultils/constant";
import { Link } from "react-router-dom";
import { formatVietnameseToString } from "../ultils/Common/formatVietnameseToString";
import icons from "../ultils/icons";

const { GrStar } = icons;
const TinyItem = ({ title, price, image, createdAt, id, star }) => {
  const formatTime = (createdAt) => {
    return moment(createdAt).fromNow();
  };

  return (
    <div className="w-full flex items-center gap-4 border-b border-[var(--color-border)] py-3">
      <Link
        to={`${path.DETAIL_POST}${formatVietnameseToString(
          title?.replaceAll("/", "")
        )}/${id}`}
      >
        <img
          src={image[0]}
          alt="anh"
          className="w-[108px] h-[82px] flex-none rounded-[12px] object-cover"
        />
      </Link>
      <div className="flex flex-auto flex-col justify-between gap-4 w-full">
        <h4 className="text-[var(--color-primary)] text-base leading-6">
          {`${title?.slice(0, 60)}...`}
        </h4>
        <div className="flex items-center justify-between w-full">
          <span className="font-medium text-sm">{price}</span>
          <span className="text-[var(--color-text-muted)] text-sm">
            {formatTime(createdAt)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default memo(TinyItem);
