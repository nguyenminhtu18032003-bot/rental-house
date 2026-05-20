import React from "react";
import { useSelector } from "react-redux";
import { Province, ItemSidebar, RelatedPost } from "../../components";
import { List, Pagination } from "./index";

const Homepage = () => {
  const { categories, prices, areas } = useSelector((state) => state.app);

  return (
    <div className="estate-container estate-section pt-2">
      {/* <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="card-surface overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-text-muted)]">
                Home Curated
              </p>
              <h2 className="mt-3 text-4xl leading-tight text-[var(--color-primary)] md:text-5xl">
                Khám phá khu vực thuê nổi bật theo bố cục gọn hơn
              </h2>
              <p className="section-subtitle mt-4 max-w-xl">
                Mình gom homepage thành các cụm nội dung ngắn, rõ và ít kéo dài hơn:
                khu vực nổi bật, danh sách tin và bộ lọc phụ đều nằm trong cùng một nhịp nhìn.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
                <div className="rounded-[18px] bg-[var(--color-primary-pale)] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                    Chuyên mục
                  </p>
                  <p className="mt-2 text-3xl text-[var(--color-primary)]">
                    {categories?.length || 0}
                  </p>
                </div>
                <div className="rounded-[18px] bg-white p-4 shadow-[var(--shadow-sm)]">
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                    Mốc giá
                  </p>
                  <p className="mt-2 text-3xl text-[var(--color-primary)]">
                    {prices?.length || 0}
                  </p>
                </div>
                <div className="rounded-[18px] bg-white p-4 shadow-[var(--shadow-sm)] col-span-2 md:col-span-1">
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                    Mốc diện tích
                  </p>
                  <p className="mt-2 text-3xl text-[var(--color-primary)]">
                    {areas?.length || 0}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[linear-gradient(135deg,rgba(10,102,64,0.1)_0%,rgba(15,25,35,0.06)_100%)] p-4 md:p-6">
              <Province />
            </div>
          </div>
        </section>

        <aside className="grid grid-cols-1 gap-4 content-start">
          <ItemSidebar content={categories} title="Danh sách cho thuê" />
          <div className="card-surface p-5">
            <h3 className="text-2xl text-[var(--color-primary)]">Đi nhanh theo nhu cầu</h3>
            <p className="section-subtitle mt-3">
              Chọn nhanh mức giá hoặc diện tích để vào đúng nhóm tin mà không phải cuộn sâu.
            </p>
          </div>
        </aside>
      </div> */}

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="min-w-0">
            <List />
          </div>
          <Pagination />
        </div>
        <div className="flex flex-col justify-start items-center gap-4 xl:sticky xl:top-6 h-fit">
          <ItemSidebar
            isDouble={true}
            type={"priceCode"}
            content={prices}
            title="Xem theo giá"
          />
          <ItemSidebar
            isDouble={true}
            type={"areaCode"}
            content={areas}
            title="Xem theo diện tích"
          />
          <RelatedPost />
        </div>
      </div>
    </div>
  );
};

export default Homepage;
