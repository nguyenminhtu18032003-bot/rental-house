import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../../components";
import { path } from "../../ultils/constant";

const pageMap = {
  [path.CREATE_POST]: {
    title: "Đăng tin mới",
    subtitle: "Tạo bài đăng mới với bố cục biên tập trực quan hơn.",
  },
  [path.MANAGE_POST]: {
    title: "Quản lý tin đăng",
    subtitle: "Theo dõi trạng thái, hiệu suất và cập nhật bài đăng nhanh hơn.",
  },
  [path.EDIT_ACCOUNT]: {
    title: "Thông tin tài khoản",
    subtitle: "Chỉnh sửa hồ sơ cá nhân trong một không gian quản trị gọn gàng.",
  },
};

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPage =
    Object.entries(pageMap).find(([route]) => location.pathname.includes(route))?.[1] ||
    pageMap[path.CREATE_POST];

  return (
    <div className="card-surface overflow-hidden">
      <div className="flex flex-col gap-5 bg-[linear-gradient(135deg,rgba(255,255,255,0.98)_0%,rgba(232,245,238,0.92)_100%)] p-5 md:p-6 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-start gap-4">
          <Link
            to={"/"}
            className="hidden md:flex h-14 w-14 items-center justify-center rounded-[18px] bg-[var(--color-dark)] text-2xl text-white shadow-[var(--shadow-sm)]"
          >
            ⌂
          </Link>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-text-muted)]">
              Dashboard Workspace
            </p>
            <h1 className="mt-2 text-3xl text-[var(--color-primary)] md:text-4xl">
              {currentPage.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--color-text-muted)] md:text-base">
              {currentPage.subtitle}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            text="Về trang chủ"
            rounded="rounded-full"
            bgColor="bg-white"
            textColor="!text-[var(--color-primary)]"
            bdColor="border-[var(--color-primary)]"
            bdWhidth="border"
            onClick={() => navigate("/")}
          />
          <Button
            text="Đăng tin mới"
            rounded="rounded-full"
            onClick={() => navigate(`/system/${path.CREATE_POST}`)}
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
