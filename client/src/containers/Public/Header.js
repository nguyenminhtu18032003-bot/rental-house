import React, { useEffect, useRef, useState } from "react";
import { Button } from "../../components";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { path } from "../../ultils/constant";
import { useSelector, useDispatch } from "react-redux";
import * as actions from "../../store/actions/auth";
import Navigation from "./Navigation";
import menuManage from "../../ultils/menuManage";
import icons from "../../ultils/icons";
import anonAvatar from "../../assets//anonAvt.png";
import { blobToBase64 } from "../../ultils/Common/tobase64";

const { AiOutlineLogout, MdOutlineArrowDropDown } = icons;

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const headerRef = useRef();
  const [searchParams] = useSearchParams();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const [isShowMenu, setIsShowMenu] = useState(false);
  const { currentData } = useSelector((state) => state.user);

  useEffect(() => {
    headerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [searchParams.get("/")]);

  return (
    <div
      ref={headerRef}
      className="sticky top-0 left-0 right-0 w-full relative z-50 border-b border-white/10 bg-[linear-gradient(135deg,rgba(15,25,35,0.96)_0%,rgba(10,102,64,0.92)_100%)] backdrop-blur-sm shadow-[var(--shadow-md)]"
    >
      <div className="estate-container min-h-[88px] flex items-center gap-6 justify-between">
        <Link to={"/"} className="flex items-center gap-3 text-white">
          <div className="w-11 h-11 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm flex items-center justify-center text-xl">
            <span>⌂</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl leading-none">Rental House</span>
            <span className="text-xs tracking-[0.25em] uppercase text-white/70">
              Rental Platform
            </span>
          </div>
        </Link>
        <div className="flex-1 hidden lg:flex justify-center">
          <Navigation />
        </div>
        <div className="flex items-center gap-3 flex-1 justify-end">
        {!isLoggedIn && (
          <div className="flex items-center gap-2 text-base">
            <Button
              text="Đăng nhập"
              textColor="!text-white"
              bgColor="bg-transparent"
              bdColor={"border-white/25"}
              bdWhidth={"border"}
              rounded={"rounded-full"}
              hover={"hover:bg-white/10"}
              onClick={() => navigate(path.LOGIN)}
            />
            <Button
              text="Đăng ký"
              rounded={"rounded-full"}
              type="submit" // Đặt type cho nút form
              onClick={() => navigate(path.REGISTER)}
            />
          </div>
        )}
        {isLoggedIn && (
          <div className="flex items-center items-start gap-3 relative">
            {currentData && Object.keys(currentData).length > 0 && (
              <img
                src={blobToBase64(currentData?.avatar) || anonAvatar}
                alt="avatar"
                className="w-[56px] object-cover rounded-full h-[56px] border-2 shadow-md border-[var(--color-primary-light)]"
              />
            )}
            <div className="flex flex-col items-end gap-2">
              {currentData && Object.keys(currentData).length > 0 && (
                <span className="font-semibold text-white text-lg">
                  {currentData?.name}
                </span>
              )}
              <div className="flex items-center gap-2 ">
                <Button
                  text="Hồ sơ"
                  textColor="!text-white"
                  bgColor="bg-transparent"
                  bdColor={"border-white/25"}
                  bdWhidth={"border"}
                  hover={"hover:bg-white/10"}
                  rounded={"rounded-full"}
                  Ic={MdOutlineArrowDropDown}
                  type="submit" // Đặt type cho nút form
                  onClick={() => setIsShowMenu((prev) => !prev)}
                />
                {isShowMenu && (
                  <div className="absolute min-w-[240px] top-[calc(100%+12px)] bg-white shadow-[var(--shadow-lg)] rounded-[var(--radius-md)] p-4 right-0 flex flex-col backdrop-blur-md border border-[var(--color-border)]">
                    {menuManage.map((item) => {
                      return (
                        <Link
                          className="hover:text-[var(--color-primary)] flex items-center gap-2 text-[var(--color-text)] border-b border-[var(--color-border)] py-3"
                          key={item.id}
                          to={item?.path}
                        >
                          {item?.icon}
                          {item.text}
                        </Link>
                      );
                    })}
                    <span
                      className="cursor-pointer hover:text-[var(--color-primary)] text-[var(--color-text)] py-3 flex items-center gap-2"
                      onClick={() => {
                        setIsShowMenu(false);
                        dispatch(actions.logout());
                        navigate("/"); // Điều hướng về trang chủ
                        window.location.reload(); // Reload lại trang
                      }}
                    >
                      <AiOutlineLogout />
                      Đăng xuất
                    </span>
                  </div>
                )}
                <Button
                  text="Đăng tin"
                  rounded={"rounded-full"}
                  onClick={() => navigate(`/system/${path.CREATE_POST}`)}
                />
              </div>{" "}
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
    // </header>
  );
};

export default Header;
