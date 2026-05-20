import React from "react";
import anonAvatar from "../../assets//anonAvt.png";
import { useSelector, useDispatch } from "react-redux";
import menuSidebar from "../../ultils/menuSidebar";
import { NavLink } from "react-router-dom";
import * as actions from "../../store/actions";
import { AiOutlineLogout } from "react-icons/ai";
import { blobToBase64 } from "../../ultils/Common/tobase64";

const Sidebar = () => {
  const dispatch = useDispatch();
  const { currentData } = useSelector((state) => state.user);
  return (
    <aside className="relative hidden xl:flex min-h-screen flex-col overflow-hidden border-r border-white/10 bg-[linear-gradient(180deg,#0f1923_0%,#113b2a_100%)] px-6 py-8 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(18,165,90,0.2),transparent_28%)]" />
      <div className="relative flex h-full flex-col">
        <div className="rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
          <p className="text-xs uppercase tracking-[0.32em] text-white/50">
            Rental House
          </p>
          <h2 className="mt-3 text-3xl text-white">Control Room</h2>
          <p className="mt-3 text-sm leading-6 text-white/70">
            Một không gian riêng để đăng bài, theo dõi tin và cập nhật tài khoản mà không dùng lại bố cục public cũ.
          </p>
        </div>

        <div className="relative mt-6 rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
          <div className="flex items-center gap-4">
          <img
            src={blobToBase64(currentData?.avatar) || anonAvatar}
            alt="avatar"
            className="h-[68px] w-[68px] rounded-full border-2 border-[var(--color-primary-light)] object-cover"
          />
          <div className="flex flex-col justify-center">
            <span className="font-semibold text-white">{currentData?.name}</span>
            <small className="text-white/70">{currentData?.phone}</small>
          </div>
        </div>
          <div className="mt-5 flex items-center justify-between rounded-[20px] bg-black/10 px-4 py-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                Mã thành viên
              </p>
              <p className="mt-1 text-lg font-semibold">
                #{currentData?.id?.match(/\d/g).join("")?.slice(0, 6)}
              </p>
            </div>
            <span className="badge bg-emerald-400/20 text-emerald-200">
              Active
            </span>
          </div>
        </div>

        <div className="relative mt-6 flex-1 rounded-[28px] border border-white/10 bg-black/10 p-4">
          <p className="px-3 pb-3 text-xs uppercase tracking-[0.28em] text-white/50">
            Điều hướng
          </p>
          <nav className="flex flex-col gap-2">
            {menuSidebar.map((item) => {
              return (
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-3 rounded-[18px] bg-[var(--color-primary)] px-4 py-3.5 font-semibold text-white shadow-[var(--shadow-sm)]"
                      : "flex items-center gap-3 rounded-[18px] px-4 py-3.5 text-white/70 transition-all hover:bg-white/10 hover:text-white"
                  }
                  key={item.id}
                  to={item?.path}
                >
                  <span className="text-lg">{item?.icon}</span>
                  <span>{item.text}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <button
          onClick={() => dispatch(actions.logout())}
          className="relative mt-6 flex items-center justify-center gap-3 rounded-[18px] border border-white/10 bg-white/10 px-4 py-3.5 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
          type="button"
        >
          <AiOutlineLogout />
          Thoát
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
