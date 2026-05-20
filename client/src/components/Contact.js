import React, { memo } from "react";
import { text } from "../ultils/dataContact";
import { path } from "../ultils/constant";
import { NavLink } from "react-router-dom";
import thumbnais from "../assets/thumbnais-removebg-preview.png";

const Contact = () => {
  return (
    <div className="py-4">
      <div className="card-surface p-6 md:p-8 gap-6 flex flex-col items-center justify-center bg-[linear-gradient(135deg,#0f1923_0%,#0a6640_100%)] text-white">
        <img
          src={thumbnais}
          alt="thumbnais"
          className="w-full max-w-[520px] object-contain"
        />
        <p className="text-center text-white/80 text-lg">{text.content}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          {text.contact.map((item, index) => {
            return (
              <div
                key={index}
                className="rounded-[var(--radius-md)] border border-white/10 bg-white/10 px-4 py-5 backdrop-blur-sm flex flex-col items-center justify-center"
              >
                <span className="font-semibold">{item.text}</span>
                <span className="text-[var(--color-accent)] text-[25px] font-semibold">
                  {item.phone}
                </span>
                <span className="text-[var(--color-accent)] text-[25px] font-semibold">
                  {item.zalo}
                </span>
              </div>
            );
          })}
        </div>
        <NavLink to={path.CONTACT}>
          <span className="btn-primary inline-flex">
            Gửi liên hệ
          </span>
        </NavLink>
      </div>
    </div>
  );
};

export default memo(Contact);
