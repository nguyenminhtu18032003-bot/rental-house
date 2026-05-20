import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { formatVietnameseToString } from "../../ultils/Common/formatVietnameseToString";
import { useDispatch, useSelector } from "react-redux";
import * as actions from "../../store/actions";
import { path } from "../../ultils/constant";
import icons from "../../ultils/icons";

const { MdOutlineArrowDropDown } = icons;

const notActie =
  "relative text-white/80 font-medium group py-2 transition-colors hover:text-white";
const active = "relative text-white font-semibold group py-2";

const Navigation = () => {
  const { isLoggedIn } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.app);

  useEffect(() => {
    dispatch(actions.getCategories());
  }, []);

  return (
    <div className="w-full flex justify-center items-center text-white">
      <div className="flex gap-6 items-center text-[15px] xl:text-base">
        <NavLink
          to={"/"}
          className={({ isActive }) => (isActive ? active : notActie)}
        >
          Trang chủ
          <span className="absolute left-0 bottom-[-4px] h-[2px] w-full bg-[var(--color-primary-light)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-in-out"></span>
        </NavLink>
        {categories.length > 0 && (
          <div className="relative group">
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-4 py-2 text-white/85 transition-colors hover:bg-white/10 hover:text-white"
            >
              Danh mục
              <MdOutlineArrowDropDown />
            </button>
            <div className="invisible absolute left-1/2 top-[calc(100%+14px)] z-50 w-[240px] -translate-x-1/2 rounded-[18px] border border-[var(--color-border)] bg-white p-3 opacity-0 shadow-[var(--shadow-lg)] transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <div className="grid grid-cols-1 gap-1">
                {categories.map((item) => (
                  <NavLink
                    key={item.code}
                    to={`${formatVietnameseToString(item.value)}`}
                    className={({ isActive }) =>
                      `rounded-[12px] px-4 py-3 text-sm transition-colors ${
                        isActive
                          ? "bg-[var(--color-primary-pale)] text-[var(--color-primary)] font-semibold"
                          : "text-[var(--color-text)] hover:bg-[var(--color-primary-pale)] hover:text-[var(--color-primary)]"
                      }`
                    }
                  >
                    {item.value}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
        )}
        {isLoggedIn && (
          <>
            {/* <NavLink
              to={path.CHAT}
              className={({ isActive }) => (isActive ? active : notActie)}
            >
              Nhắn tin
              <span className="pr-4 absolute left-0 bottom-[-4px] h-[2px] w-full bg-[var(--color-primary-light)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-in-out"></span>
            </NavLink> */}
            {/* <NavLink
              to={path.CHAT_ALL}
              className={({ isActive }) => (isActive ? active : notActie)}
            >
              Diễn đàn
              <span className="absolute left-0 bottom-[-4px] h-[2px] w-full bg-green-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-in-out"></span>
            </NavLink> */}
          </>
        )}
        {/* <NavLink
          to={path.CONTACT}
          className={({ isActive }) => (isActive ? active : notActie)}
        >
          Liên hệ
          <span className="absolute left-0 bottom-[-4px] h-[2px] w-full bg-[var(--color-primary-light)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-in-out"></span>
        </NavLink> */}
      </div>
    </div>
  );
};

export default Navigation;
