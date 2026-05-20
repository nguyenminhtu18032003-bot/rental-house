import React, { memo } from "react";
import { text } from "../ultils/dataIntro";
import icons from "../ultils/icons";
import { Button } from "../components/";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { formatVietnameseToString } from "../ultils/Common/formatVietnameseToString";

const { GrStar } = icons;
const star = [1, 2, 3, 4, 5];
const Intro = () => {
  const { categories } = useSelector((state) => state.app);

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 items-stretch">
      <div className="card-surface p-6 md:p-8">
        <span className="badge badge-primary mb-4">Lý do lựa chọn</span>
        <h3 className="section-title !text-4xl">{text.title}</h3>
        <p className="section-subtitle my-5">
        {`${text.description} ${text.description2}`}
        <span className="text-link">
          {categories?.length > 0 &&
            categories.map((item) => {
              return (
                <Link
                  to={`${formatVietnameseToString(item.value)}`}
                  key={item.code}
                  className="text-[var(--color-primary-light)] font-medium hover:text-[var(--color-primary)]"
                >
                  {`${item.value.toLowerCase()}, `}
                </Link>
              );
            })}
        </span>
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mt-6">
        {text.statistical.map((item, index) => {
          return (
            <div
              key={index}
              className="rounded-[var(--radius-md)] bg-[var(--color-primary-pale)] p-5 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-white mx-auto mb-3 flex items-center justify-center">
                <GrStar size={18} />
              </div>
              <h4 className="text-2xl text-[var(--color-primary)]">{item.value}</h4>
              <p className="text-[var(--color-text-muted)] mt-2">{item.name}</p>
            </div>
          );
        })}
        </div>
      </div>
      <div className="card-surface p-6 md:p-8 flex flex-col justify-between">
        <div>
          <h3 className="text-3xl text-[var(--color-primary)]">{text.price}</h3>
          <div className="flex items-center gap-3 py-5">
        {star.map((item) => {
          return (
            <span key={item}>
              <GrStar color="#f5a623" size={22} />
            </span>
          );
        })}
          </div>
          <p className="text-[var(--color-text-muted)] italic leading-7">{text.command}</p>
          <div className="mt-4 pl-4 border-l-4 border-[var(--color-primary-light)] text-[var(--color-text-muted)]">
            {text.author}
          </div>
        </div>
        <div className="mt-8">
          <h3 className="text-3xl text-[var(--color-primary)]">{text.question}</h3>
          <p className="text-[var(--color-text-muted)] italic py-4">{text.answer}</p>
          <Button text="Đăng tin ngay" />
        </div>
      </div>
    </div>
  );
};

export default memo(Intro);
