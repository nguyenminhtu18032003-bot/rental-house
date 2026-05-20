import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as actions from "../../store/actions";
import moment from "moment";
import { Button, UpdatePost } from "../../components";
import { apiDeletePost } from "../../services";
import Swal from "sweetalert2";

const ManagePost = () => {
  const dispatch = useDispatch();
  const { postOfCurrent, dataEdit } = useSelector((state) => state.post);
  const [isEdit, setIsEdit] = useState(false);
  const [updateData, setUpdateData] = useState(false);
  const [statusPosts, setStatusPosts] = useState([]);
  const [status, setStatus] = useState(0);

  useEffect(() => {
    !dataEdit && dispatch(actions.getPostsLimitAdmin());
  }, [dataEdit, updateData]);

  useEffect(() => {
    setStatusPosts(postOfCurrent);
  }, [postOfCurrent]);

  useEffect(() => {
    !dataEdit && setIsEdit(false);
  }, [dataEdit]);

  const checkStatus = (datestring) =>
    moment(datestring, process.env.REACT_APP_FORMAT_DATE).isSameOrAfter(
      new Date().toDateString()
    );

  const handleDeletePost = async (postId) => {
    const response = await apiDeletePost(postId);
    if (response?.data.err === 0) {
      setUpdateData((prev) => !prev);
    } else {
      Swal.fire("Opps!", "Xóa tin đăng thất bại", "error");
    }
  };
  useEffect(() => {
    if (status === 1) {
      const activePost = postOfCurrent?.filter((item) =>
        checkStatus(item?.overviews?.expired.split(" ")[3])
      );
      setStatusPosts(activePost);
    } else if (status === 2) {
      const inactivePost = postOfCurrent?.filter(
        (item) => !checkStatus(item?.overviews?.expired.split(" ")[3])
      );
      setStatusPosts(inactivePost);
    } else if (!status) {
      setStatusPosts(postOfCurrent);
    }
  }, [status, postOfCurrent]);

  const totalPosts = postOfCurrent?.length || 0;
  const activeCount =
    postOfCurrent?.filter((item) =>
      checkStatus(item?.overviews?.expired.split(" ")[3])
    )?.length || 0;
  const expiredCount = totalPosts - activeCount;

  return (
    <div className="px-0 min-h-[1000px]">
      <div className="flex flex-col gap-6 ">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="card-surface p-5">
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
              Tổng số tin
            </p>
            <p className="mt-3 text-4xl text-[var(--color-primary)]">{totalPosts}</p>
          </div>
          <div className="card-surface p-5 bg-[linear-gradient(135deg,rgba(232,245,233,0.95)_0%,rgba(255,255,255,0.98)_100%)]">
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
              Đang hoạt động
            </p>
            <p className="mt-3 text-4xl text-[var(--color-success)]">{activeCount}</p>
          </div>
          <div className="card-surface p-5 bg-[linear-gradient(135deg,rgba(251,233,231,0.95)_0%,rgba(255,255,255,0.98)_100%)]">
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
              Đã hết hạn
            </p>
            <p className="mt-3 text-4xl text-[var(--color-warning)]">{expiredCount}</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
          <div>
            <h1 className="section-title">
            Quản lý tin đăng
          </h1>
            <p className="section-subtitle mt-2">Theo dõi trạng thái, cập nhật và quản trị tin đăng trong một bảng trực quan hơn.</p>
          </div>
          <select
            onChange={(e) => setStatus(+e.target.value)}
            value={status}
            className="form-control max-w-[220px]"
          >
            <option value="0">Lọc trạng thái</option>
            <option value="1">Đang hoạt động</option>
            <option value="2">Đã hết hạn</option>
          </select>
        </div>
        <div className="card-surface p-4 md:p-6 overflow-x-auto">
          <table className="w-full table-auto border-separate border-spacing-y-2 min-w-[900px]">
          <thead>
            <tr className="bg-[var(--color-primary-pale)] text-[var(--color-primary)]">
              <th className="p-3 rounded-l-[var(--radius-sm)]">Mã tin</th>
              <th className="p-3">Ảnh đại diện</th>
              <th className="p-3">Tiêu đề</th>
              <th className="p-3">Giá</th>
              <th className="p-3">Ngày bắt đầu</th>
              <th className="p-3">Ngày hết hạn</th>
              <th className="p-3">Trạng thái</th>
              <th className="p-3 rounded-r-[var(--radius-sm)] whitespace-nowrap">Tùy chọn</th>
            </tr>
          </thead>
          <tbody>
            {!statusPosts ? (
              <tr>
                <td>helu</td>
              </tr>
            ) : (
              statusPosts?.map((item) => {
                return (
                  <tr key={item.id} className="bg-white shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all">
                    <td className="text-center p-3 rounded-l-[var(--radius-sm)]">
                      {item?.overviews?.code}
                    </td>
                    <td className="p-3">
                      <img
                        src={JSON.parse(item?.images?.image)[0]}
                        alt="Avatar-post "
                        className="w-10 h-10 object-cover rounded-md"
                      ></img>
                    </td>
                    <td className="text-center p-3">
                      {`${item?.title.slice(0, 40)}...`}
                    </td>
                    <td className="text-center p-3">
                      {item?.attributes?.price}
                    </td>
                    <td className="text-center p-3">
                      {item?.overviews?.created}
                    </td>
                    <td className="text-center p-3">
                      {item?.overviews?.expired}
                    </td>
                    <td className="text-center p-3">
                      <span
                        className={`badge ${
                          checkStatus(item?.overviews?.expired.split(" ")[3])
                            ? "badge-success"
                            : "badge-warning"
                        }`}
                      >
                        {checkStatus(item?.overviews?.expired.split(" ")[3])
                          ? "Đang hoạt động"
                          : "Đã hết hạn"}
                      </span>
                    </td>
                    <td className="p-3 rounded-r-[var(--radius-sm)]">
                      <div className="flex items-center justify-center gap-2 whitespace-nowrap">
                      <Button
                        text="Chỉnh sửa"
                        rounded={"rounded-[var(--radius-sm)]"}
                        onClick={() => {
                          dispatch(actions.editData(item));
                          setIsEdit(true);
                        }}
                      ></Button>
                      <Button
                        text="Xóa"
                        bgColor="bg-red-500"
                        rounded={"rounded-[var(--radius-sm)]"}
                        onClick={() => handleDeletePost(item.id)}
                      ></Button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
          </table>
        </div>
        {isEdit && <UpdatePost setIsEdit={setIsEdit} />}
      </div>
    </div>
  );
};

export default ManagePost;
