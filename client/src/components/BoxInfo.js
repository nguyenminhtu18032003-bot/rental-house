import React, { memo } from "react";
import { useSelector } from "react-redux"; // Kết nối Redux
import anonAvatar from "../assets/anonAvt.png";
import icons from "../ultils/icons";
import { Button } from "./";
import { useNavigate, createSearchParams } from "react-router-dom";
import { path } from "../ultils/constant";
import { blobToBase64 } from "../ultils/Common/tobase64";

const { BsDot, FiPhoneCall, SiZalo } = icons;

const BoxInfo = ({ userData }) => {
  const { isLoggedIn } = useSelector((state) => state.auth);
  const onlineUser = useSelector((state) => state.auth.onlineUser);
  // console.log(onlineUser);
  const isOnline = onlineUser?.includes(userData?.id);
  const navigate = useNavigate();

  const handleChat = () => {
    navigate({
      pathname: `/${path.CHAT}`,
      search: createSearchParams({ userId: userData?.id }).toString(),
    });
  };

  return (
    <div className="card-surface w-full p-5 md:p-6 flex flex-col items-center justify-center gap-4">
      <img
        src={blobToBase64(userData?.avatar) || anonAvatar}
        alt="avt"
        className="w-24 h-24 object-cover rounded-full border-[3px] border-[var(--color-primary-pale)]"
      ></img>
      <h3 className="text-3xl text-[var(--color-primary)]">{userData?.name}</h3>
      <a
        href="/"
        className="btn-primary w-full text-base"
      >
        <FiPhoneCall />
        {userData?.phone}
      </a>
      <a
        href={`https://zalo.me/${userData?.zalo}`}
        target="_blank"
        rel="noreferrer"
        className="btn-outline w-full text-base"
      >
        <SiZalo color="blue" size={35} />
      </a>
      {/* {isLoggedIn && (
        <a
          onClick={handleChat}
          className="btn-outline w-full text-base cursor-pointer"
        >
          Nhắn tin
        </a>
      )} */}
    </div>
  );
};

export default memo(BoxInfo);
