import React, { useCallback, useEffect, useState } from "react";
import { SearchItems, Modal, VoiceSearch } from "../../components";
import icons from "../../ultils/icons";
import { useSelector } from "react-redux";
import { useNavigate, createSearchParams, useLocation } from "react-router-dom";
import { path } from "../../ultils/constant";

const {
  BsChevronRight,
  HiOutlineLocationMarker,
  BiMoneyWithdraw,
  RiCrop2Line,
  FaWarehouse,
  IoIosSearch,
} = icons;

const Search = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isShowModal, setIsShowModal] = useState(false);
  const [content, setContent] = useState([]);
  const [name, setName] = useState("");
  const { provinces, areas, prices, categories } = useSelector(
    (state) => state.app
  );
  const [queries, setQueries] = useState({});
  const [arrMinMax, setArrMinMax] = useState({});
  const [defaultText, setDefaultText] = useState("");
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    if (!location?.pathname.includes(path.SEARCH)) {
      setArrMinMax({});
      setQueries({});
    }
  }, [location]);

  const handleShowModal = (content, name, defaultText) => {
    setContent(content);
    setName(name);
    setDefaultText(defaultText);
    setIsShowModal(true);
  };

  const handleSubmit = useCallback((e, query, arrMaxMin) => {
    e.stopPropagation();
    setQueries((prev) => ({ ...prev, ...query }));
    setIsShowModal(false);
    arrMaxMin && setArrMinMax((prev) => ({ ...prev, ...arrMaxMin }));
  }, []);

  const handleSearch = () => {
    const trimmedKeyword = keyword.trim();
    let queryCodesObj = {};

    if (!trimmedKeyword) {
      const queryCodes = Object.entries(queries)
        .filter((item) => item[0].includes("Number") || item[0].includes("Code"))
        .filter((item) => item[1]);

      queryCodes.forEach((item) => {
        queryCodesObj[item[0]] = item[1];
      });
    }

    if (trimmedKeyword) {
      queryCodesObj["keyword"] = trimmedKeyword;
    }

    queryCodesObj.page = 1;

    navigate({
      pathname: path.SEARCH,
      search: createSearchParams(queryCodesObj).toString(),
    });
  };

  return (
    <div>
      <div className="flex gap-4 p-4">

        {/* SIDEBAR */}
        <div className="w-[260px] bg-white rounded-xl shadow p-4 space-y-3">
          <h3 className="font-semibold text-lg">Bộ lọc</h3>

          <div onClick={() => handleShowModal(categories, "category", "Tìm tất cả")} className="cursor-pointer">
            <SearchItems
              FirstIcon={<FaWarehouse />}
              SecondIcon={<BsChevronRight />}
              text={queries.category}
              defaultText={"Danh mục"}
            />
          </div>

          <div onClick={() => handleShowModal(provinces, "province", "Toàn Quốc")} className="cursor-pointer">
            <SearchItems
              FirstIcon={<HiOutlineLocationMarker />}
              SecondIcon={<BsChevronRight />}
              text={queries.province}
              defaultText={"Khu vực"}
            />
          </div>

          <div onClick={() => handleShowModal(prices, "price", "Chọn giá")} className="cursor-pointer">
            <SearchItems
              FirstIcon={<BiMoneyWithdraw />}
              SecondIcon={<BsChevronRight />}
              text={queries.price}
              defaultText={"Giá"}
            />
          </div>

          <div onClick={() => handleShowModal(areas, "area", "Chọn diện tích")} className="cursor-pointer">
            <SearchItems
              FirstIcon={<RiCrop2Line />}
              SecondIcon={<BsChevronRight />}
              text={queries.area}
              defaultText={"Diện tích"}
            />
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="flex-1 bg-white rounded-xl shadow p-6">

          {/* SEARCH BAR */}
          <div className="flex items-center border rounded-xl px-4 py-3 shadow-sm">
            <IoIosSearch className="text-gray-400 mr-2" />

            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Nhập từ khóa..."
              className="flex-1 outline-none"
            />

            <VoiceSearch onVoiceInput={(value) => setKeyword(value)} />
          </div>

          {/* BUTTON */}
          <div className="mt-4">
            <button
              onClick={handleSearch}
              className="w-full py-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-white transition"
              style={{ backgroundColor: "#0a6640" }}
            >
              <IoIosSearch />
              Tìm kiếm
            </button>
          </div>
        </div>

        {/* MODAL */}
        {isShowModal && (
          <Modal
            handleSubmit={handleSubmit}
            queries={queries}
            arrMinMax={arrMinMax}
            content={content}
            name={name}
            setIsShowModal={setIsShowModal}
            defaultText={defaultText}
          />
        )}
      </div>
    </div>
  );
};

export default Search;