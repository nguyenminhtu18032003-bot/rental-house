import React, { useEffect, useRef, useState } from "react";
import { Button, Item } from "../../components";
import { getPostsLimit } from "../../store/actions/post";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

const List = ({ categoryCode }) => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { posts } = useSelector((state) => state.post);
  const [sort, setSort] = useState(0);

  console.log('posts', posts)

  //  const [searchParams] = useSearchParams();
  const listRef = useRef();
  useEffect(() => {
    if (searchParams.get("page")) {
      if (listRef.current) {
        listRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        console.error("listRef.current is undefined");
      }
    }
  }, [searchParams]);

  useEffect(() => {
    const searchParamsObject = Object.fromEntries([...searchParams.entries()]);
    console.log('searchParamsObject',searchParamsObject)
    if (categoryCode) searchParamsObject.categoryCode = categoryCode;
    if (sort === 1) searchParamsObject.order = "createdAt,DESC";
    dispatch(getPostsLimit(searchParamsObject));
  }, [searchParams, categoryCode, sort]);

  return (
    <div ref={listRef} className="w-full">
      <div className="card-surface p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[var(--color-text-muted)]">
              Danh mục cho thuê
            </p>
            <h4 className="section-title !text-4xl pt-2">Danh sách tin đăng</h4>
          </div>
          <div className="text-sm text-[var(--color-text-muted)]">Sắp xếp thông minh theo nhu cầu tìm kiếm</div>
        </div>
        {/* <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="text-[var(--color-text-muted)]">Sắp xếp:</span>
          <div>
          <Button
            text={"Mặc Định"}
            rounded={"rounded-full"}
            bgColor={sort === 0 ? "" : "bg-white"}
            textColor={sort === 0 ? "" : "!text-[var(--color-primary)]"}
            bdColor={sort === 0 ? "" : "border-[var(--color-primary)]"}
            bdWhidth={sort === 0 ? "" : "border"}
            type="submit"
            onClick={() => setSort(0)}
          />
        </div>
          <div>
          <Button
            text={"Mới Nhất"}
            rounded={"rounded-full"}
            bgColor={sort === 1 ? "" : "bg-white"}
            textColor={sort === 1 ? "" : "!text-[var(--color-primary)]"}
            bdColor={sort === 1 ? "" : "border-[var(--color-primary)]"}
            bdWhidth={sort === 1 ? "" : "border"}
            type="submit"
            onClick={() => setSort(1)}
          />
        </div>
        </div> */}
        <div className="item flex flex-col gap-5">
        {posts.length > 0 &&
          posts?.map((item) => {
            return (
              <Item
                key={item?.id}
                address={item?.address}
                attributes={item?.attributes}
                description={
                  typeof item?.description === "string"
                    ? item.description
                    : ""
                }
                images={
                  item?.images?.image
                    ? JSON.parse(item.images.image)
                    : []
                }
                star={item?.star}
                title={item?.title}
                user={item?.user}
                id={item.id}
              />
            );
          })}
        {posts.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-white/70 px-6 py-10 text-center text-[var(--color-text-muted)]">
            Khong tim thay bai post phu hop voi tu khoa tim kiem cua ban.
          </div>
        )}
        </div>
      </div>
    </div>
  );
};

export default List;
