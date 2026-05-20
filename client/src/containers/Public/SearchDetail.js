import React, { useEffect, useRef } from "react";
import { List, Pagination, Search } from "./index";
import { ItemSidebar, RelatedPost, Province } from "../../components";
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

const SearchDetail = () => {
  const listRef = useRef();
  const [searchParams] = useSearchParams();
  const { prices, areas, categories } = useSelector((state) => state.app);

  console.log('[searchParams', searchParams)

  useEffect(() => {
    if (searchParams.get("page")) {
      listRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [searchParams.get("page")]);

  return (
    <div className="pt-16 gap-10">
      <div ref={listRef} className=" w-full flex gap-4 items-center justify-center">
        <div className="flex flex-col w-[70%] ">
          <List />
          <Pagination />
        </div>
        
      </div>
      <div className="flex flex-col items-center justify-between ">
        {/* <Province /> */}
      </div>
    </div>
  );
};

export default SearchDetail;
