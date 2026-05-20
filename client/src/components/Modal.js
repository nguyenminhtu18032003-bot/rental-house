import React, { memo, useState, useEffect } from "react";
import icons from "../ultils/icons";
import { getNumbersPrice, getNumbersArea } from "../ultils/Common/getNumbers";
import { getCodes, getCodesArea } from "../ultils/Common/getCodes";

const { GrLinkPrevious } = icons;

const Modal = ({
  setIsShowModal,
  content,
  name,
  handleSubmit,
  queries,
  arrMinMax,
  defaultText,
}) => {
  const [persent1, setPersent1] = useState(
    name === "price" && arrMinMax?.priceArr
      ? arrMinMax?.priceArr[0]
      : name === "area" && arrMinMax?.areaArr
      ? arrMinMax?.areaArr[0]
      : 0
  );

  const [persent2, setPersent2] = useState(
    name === "price" && arrMinMax?.priceArr
      ? arrMinMax?.priceArr[1]
      : name === "area" && arrMinMax?.areaArr
      ? arrMinMax?.areaArr[1]
      : 100
  );

  const [activedE, setActivedE] = useState(null);

  useEffect(() => {
    const el = document.getElementById("track-active");
    if (!el) return;

    if (persent2 <= persent1) {
      el.style.left = `${persent2}%`;
      el.style.right = `${100 - persent1}%`;
    } else {
      el.style.left = `${persent1}%`;
      el.style.right = `${100 - persent2}%`;
    }
  }, [persent1, persent2]);

  const handleClickTrack = (e, value) => {
    const track = document.getElementById("track");
    const rect = track.getBoundingClientRect();

    let percent =
      value ??
      Math.round(((e.clientX - rect.left) * 100) / rect.width);

    if (Math.abs(percent - persent1) <= Math.abs(percent - persent2)) {
      setPersent1(percent);
    } else {
      setPersent2(percent);
    }
  };

  const convert100toTarget = (percent) => {
    return name === "price"
      ? (Math.ceil(Math.round(percent * 1.5) / 5) * 5) / 10
      : Math.ceil(Math.round(percent * 0.9) / 5) * 5;
  };

  const convertto100 = (percent) => {
    const target = name === "price" ? 15 : 90;
    return Math.floor((percent / target) * 100);
  };

  const handleActive = (code, value) => {
    setActivedE(code);

    let arr =
      name === "price"
        ? getNumbersPrice(value)
        : getNumbersArea(value);

    if (arr.length === 1) {
      if (arr[0] === 1) {
        setPersent1(0);
        setPersent2(convertto100(1));
      }
      if (arr[0] === 20) {
        setPersent1(0);
        setPersent2(convertto100(20));
      }
      if (arr[0] === 15 || arr[0] === 90) {
        setPersent1(100);
        setPersent2(100);
      }
    }

    if (arr.length === 2) {
      setPersent1(convertto100(arr[0]));
      setPersent2(convertto100(arr[1]));
    }
  };

  const handleBeforeSubmit = (e) => {
    let min = Math.min(persent1, persent2);
    let max = Math.max(persent1, persent2);

    let arrMinMax =
      persent1 === persent2 && persent1 === 100
        ? [convert100toTarget(min), 9999]
        : [convert100toTarget(min), convert100toTarget(max)];

    handleSubmit(
      e,
      {
        [`${name}Number`]: arrMinMax,
        [name]: `Từ ${convert100toTarget(min)} - ${convert100toTarget(
          max
        )} ${name === "price" ? "triệu" : "m2"}`,
      },
      {
        [`${name}Arr`]: [min, max],
      }
    );
  };

  return (
    <div
      onClick={() => setIsShowModal(false)}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
    >
      {/* MODAL */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-[720px] max-h-[80vh] bg-white rounded-2xl shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-in-out]"
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <div className="flex items-center gap-2">
            <GrLinkPrevious
              size={22}
              className="cursor-pointer"
              onClick={() => setIsShowModal(false)}
            />
            <h2 className="font-semibold text-lg capitalize">
              {name === "price"
                ? "Chọn khoảng giá"
                : name === "area"
                ? "Chọn diện tích"
                : "Chọn danh mục"}
            </h2>
          </div>

          <button
            onClick={() => setIsShowModal(false)}
            className="text-gray-400 hover:text-black"
          >
            ✕
          </button>
        </div>

        {/* BODY */}
        <div className="p-5 overflow-y-auto max-h-[60vh]">
          {/* CATEGORY / PROVINCE */}
          {(name === "category" || name === "province") && (
            <div className="space-y-2">
              <div
                onClick={(e) =>
                  handleSubmit(e, {
                    [name]: defaultText,
                    [`${name}Code`]: null,
                  })
                }
                className="p-3 border rounded-xl cursor-pointer hover:bg-gray-50 flex justify-between"
              >
                <span>{defaultText}</span>
              </div>

              {content?.map((item) => (
                <div
                  key={item.code}
                  onClick={(e) =>
                    handleSubmit(e, {
                      [name]: item.value,
                      [`${name}Code`]: item.code,
                    })
                  }
                  className="p-3 border rounded-xl cursor-pointer hover:bg-gray-50 flex justify-between"
                >
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          )}

          {/* PRICE / AREA SLIDER */}
          {(name === "price" || name === "area") && (
            <div className="space-y-8">
              {/* VALUE */}
              <div className="text-center text-green-600 font-semibold text-lg">
                {convert100toTarget(persent1)} -{" "}
                {convert100toTarget(persent2)}{" "}
                {name === "price" ? "triệu" : "m2"}
              </div>

              {/* SLIDER */}
              <div className="relative h-2 bg-gray-200 rounded-full">
                <div
                  id="track"
                  onClick={handleClickTrack}
                  className="absolute inset-0"
                />
                <div
                  id="track-active"
                  className="absolute h-2 bg-green-500 rounded-full"
                />
              </div>

              <div className="flex justify-between text-sm text-gray-500">
                <span onClick={(e) => handleClickTrack(e, 0)}>0</span>
                <span onClick={(e) => handleClickTrack(e, 100)}>
                  {name === "price" ? "15 triệu+" : "90m2+"}
                </span>
              </div>

              {/* QUICK OPTIONS */}
              <div className="flex flex-wrap gap-2 justify-center">
                {content?.map((item) => (
                  <button
                    key={item.code}
                    onClick={() => handleActive(item.code, item.value)}
                    className={`px-3 py-1 rounded-full border text-sm transition ${
                      activedE === item.code
                        ? "bg-green-500 text-white"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {item.value}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        {(name === "price" || name === "area") && (
          <div className="p-4 border-t">
            <button
              onClick={handleBeforeSubmit}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold transition"
            >
              ÁP DỤNG
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(Modal);