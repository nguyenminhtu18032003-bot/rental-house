import React, { useEffect, useState } from "react";
import { useParams, useNavigate, createSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getPostsLimit } from "../../store/actions";
import { ImgPostSlider, BoxInfo, RelatedPost, Map } from "../../components";
import icons from "../../ultils/icons";
import { path } from "../../ultils/constant";

const { SlLocationPin, PiMoneyWavyThin, CiCrop, CiStopwatch, CiHashtag } =
  icons;

const DetailPost = () => {
  const navigate = useNavigate();
  const { postId } = useParams();
  const dispatch = useDispatch();

  const { posts } = useSelector((state) => state.post);

  const [position, setPosition] = useState([21.0285, 105.8542]);

  const post = posts && posts.length > 0 ? posts[0] : null;

  const rawAddress = post?.address;
  const address = rawAddress?.replace(/^Địa chỉ:\s*/, "");

  // parse JSON an toàn
  const safeParseJSON = (data, defaultValue = []) => {
    try {
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      return Array.isArray(defaultValue) ? defaultValue : [defaultValue];
    }
  };

  const images = safeParseJSON(post?.images?.image, []);

  const descriptionData = safeParseJSON(post?.description, [post?.description]);
  const overviewRows = [
    { label: "Mã tin", value: post?.overviews?.code },
    { label: "Khu vực", value: post?.overviews?.area, accent: true },
    { label: "Loại tin rao", value: post?.overviews?.type },
    { label: "Đối tượng", value: post?.overviews?.target },
    { label: "Gói tin", value: post?.overviews?.bonus, highlight: true },
    { label: "Ngày đăng", value: post?.overviews?.created },
    { label: "Ngày hết hạn", value: post?.overviews?.expired },
  ];
  const contactRows = [
    { label: "Liên hệ", value: post?.user?.name },
    { label: "Điện thoại", value: post?.user?.phone },
    { label: "Zalo", value: post?.user?.zalo },
  ];

  useEffect(() => {
    if (postId) dispatch(getPostsLimit({ id: postId }));
  }, [postId, dispatch]);

  const handleFilterLabel = () => {
    navigate({
      pathname: `/${path.SEARCH}`,
      search: createSearchParams({
        labelCode: post?.labelData?.code,
      }).toString(),
    });
  };

  // lấy tọa độ từ address
  useEffect(() => {
    if (address) {
      fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          address
        )}`
      )
        .then((response) => response.json())
        .then((data) => {
          if (data && data.length > 0) {
            setPosition([parseFloat(data[0].lat), parseFloat(data[0].lon)]);
          }
        })
        .catch((error) => console.error("Lỗi khi lấy tọa độ:", error));
    }
  }, [address]);

  if (!post) return null;

  return (
    <div className="estate-container py-6">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 flex flex-col gap-6">
          <section className="card-surface overflow-hidden">
            <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-0">
              <div className="min-w-0 p-4 md:p-5">
                <ImgPostSlider images={images} />
              </div>
              <div className="border-t xl:border-t-0 xl:border-l border-[var(--color-border)] p-6 md:p-7 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(232,245,238,0.7)_100%)]">
                <span className="badge badge-primary">{post?.labelData?.value}</span>
                <h1 className="mt-4 text-3xl leading-tight text-[var(--color-primary)] md:text-4xl">
                  {post.title}
                </h1>
                <button
                  type="button"
                  onClick={handleFilterLabel}
                  className="mt-4 inline-flex items-center rounded-full bg-[var(--color-primary-pale)] px-4 py-2 text-sm font-semibold text-[var(--color-primary)]"
                >
                  Chuyên mục: {post?.labelData?.value}
                </button>
                <div className="mt-5 flex items-start gap-2 text-[var(--color-text-muted)]">
                  <SlLocationPin size={18} className="mt-1 flex-none" />
                  <span>{post.address}</span>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-[18px] bg-white p-4 shadow-[var(--shadow-sm)]">
                    <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
                      <PiMoneyWavyThin size={18} />
                      <span>Giá</span>
                    </div>
                    <p className="mt-2 text-xl font-bold text-[var(--color-primary)]">
                      {post?.attributes?.price}
                    </p>
                  </div>
                  <div className="rounded-[18px] bg-white p-4 shadow-[var(--shadow-sm)]">
                    <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
                      <CiCrop size={18} />
                      <span>Diện tích</span>
                    </div>
                    <p className="mt-2 text-xl font-bold text-[var(--color-text)]">
                      {post?.attributes?.acreage}
                    </p>
                  </div>
                  <div className="rounded-[18px] bg-white p-4 shadow-[var(--shadow-sm)]">
                    <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
                      <CiStopwatch size={18} />
                      <span>Đăng lúc</span>
                    </div>
                    <p className="mt-2 text-base font-semibold text-[var(--color-text)]">
                      {post?.attributes?.published}
                    </p>
                  </div>
                  <div className="rounded-[18px] bg-white p-4 shadow-[var(--shadow-sm)]">
                    <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
                      <CiHashtag size={18} />
                      <span>Hashtag</span>
                    </div>
                    <p className="mt-2 text-base font-semibold text-[var(--color-text)]">
                      {post?.attributes?.hashtag}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <section className="card-surface p-6 md:p-7">
              <h3 className="text-3xl text-[var(--color-primary)]">Thông tin mô tả</h3>
              <div className="mt-5 flex flex-col gap-3 text-[15px] leading-8 text-[var(--color-text-muted)]">
                {descriptionData?.map((item, index) => (
                  <p key={index} className="text-justify">
                    {item}
                  </p>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 gap-6">
              <section className="card-surface p-6">
                <h3 className="text-2xl text-[var(--color-primary)]">Đặc điểm tin đăng</h3>
                <div className="mt-4 divide-y divide-[var(--color-border)]">
                  {overviewRows.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-[130px_minmax(0,1fr)] gap-3 py-3 text-sm"
                    >
                      <span className="text-[var(--color-text-muted)]">{row.label}</span>
                      <span
                        className={`font-medium ${
                          row.highlight
                            ? "text-[var(--color-danger)]"
                            : row.accent
                            ? "text-[var(--color-primary)]"
                            : "text-[var(--color-text)]"
                        }`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="card-surface p-6">
                <h3 className="text-2xl text-[var(--color-primary)]">Thông tin liên hệ</h3>
                <div className="mt-4 divide-y divide-[var(--color-border)]">
                  {contactRows.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-[110px_minmax(0,1fr)] gap-3 py-3 text-sm"
                    >
                      <span className="text-[var(--color-text-muted)]">{row.label}</span>
                      <span className="font-medium text-[var(--color-text)]">{row.value}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          <section className="card-surface p-6 md:p-7">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <h3 className="text-3xl text-[var(--color-primary)]">Bản đồ</h3>
                <p className="section-subtitle mt-2">{rawAddress}</p>
              </div>
            </div>
            <div className="mt-5 overflow-hidden rounded-[var(--radius-lg)]">
              <Map position={position} address={address} />
            </div>
          </section>
        </div>

        <aside className="flex flex-col gap-5 xl:sticky xl:top-6 h-fit">
          <BoxInfo userData={post?.user} />
          {/* <RelatedPost />
          <RelatedPost newPost /> */}
        </aside>
      </div>
    </div>
  );
};

export default DetailPost;
